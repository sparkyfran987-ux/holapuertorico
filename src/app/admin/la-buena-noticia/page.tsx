
import Link from "next/link";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";

import {
  LA_BUENA_NOTICIA_BUCKET,
  LA_BUENA_NOTICIA_POSITION,
} from "@/lib/laBuenaNoticia";

export const dynamic = "force-dynamic";

interface HeroSponsorRow {
  id: string;
  name: string;
  image_url: string;
  target_url: string | null;
  is_active: boolean;
}

interface NoticiaRow {
  id: string;
  title: string;
  slug: string;
  category: string;
  author: string;
  status: string;
  featured: boolean;
  published_at: string | null;
}

function adminUrl(params: Record<string, string>) {
  const query = new URLSearchParams(params).toString();
  return `/admin/la-buena-noticia${query ? `?${query}` : ""}`;
}

function generarSlug(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function urlValida(valor: string) {
  if (!valor) return true;

  try {
    const url = new URL(valor);
    return ["http:", "https:"].includes(url.protocol);
  } catch {
    return false;
  }
}

async function crearNoticia(formData: FormData) {
  "use server";

  await requireAdmin();

  const supabase = await createClient();

  const title = String(formData.get("title") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const author = String(formData.get("author") ?? "").trim();
  const excerpt = String(formData.get("excerpt") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const backlink = String(formData.get("backlink") ?? "").trim();
  const facebookUrl = String(formData.get("facebook_url") ?? "").trim();

  const status = String(formData.get("status") ?? "draft");
  const featured = formData.get("featured") === "on";
  const breaking = formData.get("breaking") === "on";

  // Imagen principal seleccionada desde el dispositivo.
  const image = formData.get("image_file");
  const imageFile = image instanceof File && image.size > 0 ? image : null;

  if (!title || !category || !author || !content) {
    redirect(
      adminUrl({
        error: "Completa el título, la categoría, el autor y el contenido.",
      })
    );
  }

  if (!["published", "draft"].includes(status)) {
    redirect(adminUrl({ error: "El estado de la noticia no es válido." }));
  }

  if (!urlValida(backlink) || !urlValida(facebookUrl)) {
    redirect(
      adminUrl({
        error: "Verifica los enlaces. Deben comenzar con https:// o http://.",
      })
    );
  }

  if (imageFile) {
    const allowedMimeTypes = [
      "image/png",
      "image/jpeg",
      "image/webp",
      "image/gif",
    ];

    if (!allowedMimeTypes.includes(imageFile.type)) {
      redirect(
        adminUrl({
          error: "La imagen debe ser PNG, JPG, WEBP o GIF.",
        })
      );
    }

    if (imageFile.size > 8 * 1024 * 1024) {
      redirect(
        adminUrl({
          error: "La imagen principal no puede superar los 8 MB.",
        })
      );
    }
  }

  const slug = generarSlug(title);

  if (!slug) {
    redirect(adminUrl({ error: "No se pudo generar el enlace de la noticia." }));
  }

  // Subir la imagen a Supabase Storage.
  let imageUrl: string | null = null;
  let uploadedImagePath: string | null = null;

  if (imageFile) {
    const extensionByMimeType: Record<string, string> = {
      "image/png": "png",
      "image/jpeg": "jpg",
      "image/webp": "webp",
      "image/gif": "gif",
    };

    const extension = extensionByMimeType[imageFile.type];
    const filePath = `la-buena-noticia/noticias/${crypto.randomUUID()}.${extension}`;

    const { error: uploadError } = await supabase.storage
      .from(LA_BUENA_NOTICIA_BUCKET)
      .upload(filePath, imageFile, {
        contentType: imageFile.type,
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      redirect(
        adminUrl({
          error: `No se pudo subir la imagen principal: ${uploadError.message}`,
        })
      );
    }

    const { data: publicData } = supabase.storage
      .from(LA_BUENA_NOTICIA_BUCKET)
      .getPublicUrl(filePath);

    imageUrl = publicData.publicUrl;
    uploadedImagePath = filePath;
  }

  const publishedAt =
    status === "published" ? new Date().toISOString() : null;

  const { error } = await supabase.from("la_buena_noticia").insert({
    title,
    slug,
    excerpt: excerpt || null,
    backlink: backlink || null,
    image_url: imageUrl,
    category,
    author,
    status,
    featured,
    breaking,
    published_at: publishedAt,
    content,
    facebook_url: facebookUrl || null,
  });

  if (error) {
    console.error("Error creando noticia:", error);

    // Evitar dejar una imagen sin noticia si falla la inserción.
    if (uploadedImagePath) {
      await supabase.storage
        .from(LA_BUENA_NOTICIA_BUCKET)
        .remove([uploadedImagePath]);
    }

    if (error.code === "23505") {
      redirect(
        adminUrl({
          error: "Ya existe una noticia con ese enlace. Modifica el título.",
        })
      );
    }

    redirect(
      adminUrl({
        error: `No se pudo crear la noticia: ${error.message}`,
      })
    );
  }

  revalidatePath("/");
  revalidatePath("/la-buena-noticia");
  revalidatePath(`/la-buena-noticia/${slug}`);
  revalidatePath("/admin/la-buena-noticia");

  redirect(
    adminUrl({
      success: "La noticia se creó correctamente.",
    })
  );
}

async function guardarPatrocinador(formData: FormData) {
  "use server";

  await requireAdmin();

  const supabase = await createClient();

  const name = String(formData.get("name") ?? "").trim();
  const targetUrl = String(formData.get("target_url") ?? "").trim();
  const isActive = formData.get("is_active") === "on";
  const image = formData.get("logo");

  if (!name) {
    redirect(adminUrl({ error: "Escribe el nombre del patrocinador." }));
  }

  if (!urlValida(targetUrl)) {
    redirect(adminUrl({ error: "El enlace del patrocinador no es válido." }));
  }

  const imageFile = image instanceof File && image.size > 0 ? image : null;

  if (imageFile) {
    const allowedMimeTypes = [
      "image/png",
      "image/jpeg",
      "image/webp",
      "image/gif",
    ];

    if (!allowedMimeTypes.includes(imageFile.type)) {
      redirect(adminUrl({ error: "El logo debe ser PNG, JPG, WEBP o GIF." }));
    }

    if (imageFile.size > 8 * 1024 * 1024) {
      redirect(adminUrl({ error: "El logo no puede superar los 8 MB." }));
    }
  }

  const { data: existingData, error: existingError } = await supabase
    .from("sponsors")
    .select("id, name, image_url, target_url, is_active")
    .eq("position", LA_BUENA_NOTICIA_POSITION)
    .order("updated_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (existingError) {
    redirect(
      adminUrl({
        error: `No se pudo consultar el patrocinador: ${existingError.message}`,
      })
    );
  }

  const existing = (existingData ?? null) as HeroSponsorRow | null;

  if (!existing && !imageFile) {
    redirect(adminUrl({ error: "Selecciona el logo del patrocinador." }));
  }

  let imageUrl = existing?.image_url ?? "";

  if (imageFile) {
    const extensionByMimeType: Record<string, string> = {
      "image/png": "png",
      "image/jpeg": "jpg",
      "image/webp": "webp",
      "image/gif": "gif",
    };

    const extension = extensionByMimeType[imageFile.type] ?? "png";
    const filePath = `la-buena-noticia/${crypto.randomUUID()}.${extension}`;

    const { error: uploadError } = await supabase.storage
      .from(LA_BUENA_NOTICIA_BUCKET)
      .upload(filePath, imageFile, {
        contentType: imageFile.type,
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      redirect(
        adminUrl({
          error: `No se pudo subir el logo: ${uploadError.message}`,
        })
      );
    }

    const { data: publicData } = supabase.storage
      .from(LA_BUENA_NOTICIA_BUCKET)
      .getPublicUrl(filePath);

    imageUrl = publicData.publicUrl;
  }

  if (!imageUrl) {
    redirect(adminUrl({ error: "El patrocinador necesita un logo." }));
  }

  if (existing) {
    const { error: updateError } = await supabase
      .from("sponsors")
      .update({
        name,
        image_url: imageUrl,
        target_url: targetUrl || null,
        is_active: isActive,
        updated_at: new Date().toISOString(),
      })
      .eq("id", existing.id);

    if (updateError) {
      redirect(
        adminUrl({
          error: `No se pudo guardar el patrocinador: ${updateError.message}`,
        })
      );
    }
  } else {
    const { error: insertError } = await supabase.from("sponsors").insert({
      name,
      image_url: imageUrl,
      format: "1024x1024",
      position: LA_BUENA_NOTICIA_POSITION,
      target_url: targetUrl || null,
      is_active: isActive,
      updated_at: new Date().toISOString(),
    });

    if (insertError) {
      redirect(
        adminUrl({
          error: `No se pudo guardar el patrocinador: ${insertError.message}`,
        })
      );
    }
  }

  if (imageFile && existing?.image_url) {
    const marker = `/storage/v1/object/public/${LA_BUENA_NOTICIA_BUCKET}/`;
    const markerIndex = existing.image_url.indexOf(marker);

    if (markerIndex !== -1) {
      const oldPath = decodeURIComponent(
        existing.image_url.slice(markerIndex + marker.length).split("?")[0] ?? ""
      );

      if (oldPath) {
        await supabase.storage
          .from(LA_BUENA_NOTICIA_BUCKET)
          .remove([oldPath]);
      }
    }
  }

  revalidatePath("/");
  revalidatePath("/la-buena-noticia");
  revalidatePath("/admin/la-buena-noticia");
  revalidatePath("/admin/auspiciadores");

  redirect(
    adminUrl({
      success: "Patrocinador de La Buena Noticia guardado correctamente.",
    })
  );
}

interface AdminPageProps {
  searchParams: Promise<{
    error?: string;
    success?: string;
  }>;
}

export default async function LaBuenaNoticiaAdminPage({
  searchParams,
}: AdminPageProps) {
  await requireAdmin();

  const params = await searchParams;
  const supabase = await createClient();

  const [
    { data: sponsorData, error: sponsorError },
    { data: newsData, error: newsError },
  ] = await Promise.all([
    supabase
      .from("sponsors")
      .select("id, name, image_url, target_url, is_active")
      .eq("position", LA_BUENA_NOTICIA_POSITION)
      .order("updated_at", { ascending: false })
      .limit(1)
      .maybeSingle(),

    supabase
      .from("la_buena_noticia")
      .select("id, title, slug, category, author, status, featured, published_at")
      .order("created_at", { ascending: false })
      .limit(50),
  ]);

  if (sponsorError) {
    console.error("Error cargando patrocinador:", sponsorError);
  }

  if (newsError) {
    console.error("Error cargando noticias:", newsError);
  }

  const sponsor = (sponsorData ?? null) as HeroSponsorRow | null;
  const noticias = (newsData ?? []) as NoticiaRow[];

  return (
    <main className="min-h-screen bg-[#f5f6f8] text-[#071428]">
      <header className="bg-[#071428] text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8 sm:py-12">
          <Link
            href="/admin"
            className="text-xs font-bold text-white/60 transition hover:text-white"
          >
            ← Volver al panel administrativo
          </Link>

          <p className="mt-5 text-xs font-black uppercase tracking-[0.22em] text-[#ff647f]">
            Administración editorial
          </p>

          <h1 className="mt-2 text-4xl font-black tracking-[-0.04em] sm:text-5xl">
            La Buena Noticia
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">
            Administra las publicaciones de La Buena Noticia y el patrocinador
            que aparece en la página de inicio de ¡Hola Puerto Rico!
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-[1200px] space-y-10 px-5 py-8 sm:px-8">
        {params.success && (
          <div
            role="status"
            className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"
          >
            {params.success}
          </div>
        )}

        {params.error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            <p className="font-semibold">No se pudo completar la operación</p>
            <p className="mt-1 break-words">{params.error}</p>
          </div>
        )}

        {/* CREAR NOTICIA */}
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 p-6 sm:p-8">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#bf0a30]">
              Publicaciones
            </p>

            <h2 className="mt-2 text-2xl font-black">
              Crear una noticia
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Completa los datos para publicar una nueva noticia en La Buena
              Noticia.
            </p>
          </div>

          <form
  action={crearNoticia}
  className="space-y-6 p-6 sm:p-8"
>
            <div className="grid gap-5 md:grid-cols-2">
              <div className="md:col-span-2">
                <label
                  htmlFor="title"
                  className="mb-2 block text-sm font-semibold"
                >
                  Título de la noticia *
                </label>

                <input
                  id="title"
                  name="title"
                  required
                  maxLength={250}
                  placeholder="Escribe el titular de la noticia"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#bf0a30] focus:ring-4 focus:ring-red-500/10"
                />
              </div>

              <div>
                <label
                  htmlFor="category"
                  className="mb-2 block text-sm font-semibold"
                >
                  Categoría *
                </label>

                <input
                  id="category"
                  name="category"
                  required
                  maxLength={80}
                  placeholder="Ej. Puerto Rico, Entretenimiento"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#bf0a30]"
                />
              </div>

              <div>
                <label
                  htmlFor="author"
                  className="mb-2 block text-sm font-semibold"
                >
                  Autor *
                </label>

                <input
                  id="author"
                  name="author"
                  required
                  maxLength={120}
                  placeholder="Nombre del autor"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#bf0a30]"
                />
              </div>

              <div className="md:col-span-2">
                <label
                  htmlFor="excerpt"
                  className="mb-2 block text-sm font-semibold"
                >
                  Resumen de la noticia
                </label>

                <textarea
                  id="excerpt"
                  name="excerpt"
                  rows={3}
                  maxLength={500}
                  placeholder="Escribe una breve introducción..."
                  className="w-full resize-y rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#bf0a30]"
                />
              </div>

              {/* SUBIDA DE IMAGEN PRINCIPAL */}
              <div className="md:col-span-2">
                <label
                  htmlFor="image_file"
                  className="mb-2 block text-sm font-semibold"
                >
                  Imagen principal de la noticia
                </label>

                <input
                  id="image_file"
                  name="image_file"
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  className="block w-full cursor-pointer rounded-xl border border-gray-300 text-sm file:mr-4 file:border-0 file:bg-[#071428] file:px-5 file:py-3 file:text-xs file:font-black file:text-white"
                />

                <p className="mt-2 text-xs text-gray-500">
                  Selecciona una fotografía desde tu dispositivo. PNG, JPG,
                  WEBP o GIF · Máximo 8 MB.
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  La imagen se subirá automáticamente al crear la noticia.
                </p>
              </div>

              <div className="md:col-span-2">
                <label
                  htmlFor="content"
                  className="mb-2 block text-sm font-semibold"
                >
                  Contenido de la noticia *
                </label>

                <textarea
                  id="content"
                  name="content"
                  required
                  rows={12}
                  placeholder="Escribe aquí el contenido completo de la noticia..."
                  className="w-full resize-y rounded-xl border border-gray-300 px-4 py-4 text-sm leading-7 outline-none focus:border-[#bf0a30]"
                />
              </div>

              <div>
                <label
                  htmlFor="backlink"
                  className="mb-2 block text-sm font-semibold"
                >
                  Enlace de referencia
                </label>

                <input
                  id="backlink"
                  name="backlink"
                  type="url"
                  placeholder="https://ejemplo.com"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#bf0a30]"
                />
              </div>

              <div>
                <label
                  htmlFor="facebook_url"
                  className="mb-2 block text-sm font-semibold"
                >
                  Enlace de Facebook
                </label>

                <input
                  id="facebook_url"
                  name="facebook_url"
                  type="url"
                  placeholder="https://facebook.com/..."
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#bf0a30]"
                />
              </div>

              <div className="md:col-span-2">
                <label
                  htmlFor="status"
                  className="mb-2 block text-sm font-semibold"
                >
                  Estado de la noticia
                </label>

                <select
                  id="status"
                  name="status"
                  defaultValue="draft"
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#bf0a30]"
                >
                  <option value="draft">Borrador</option>
                  <option value="published">Publicar ahora</option>
                </select>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4">
                <input
                  type="checkbox"
                  name="featured"
                  className="mt-1 h-4 w-4 accent-red-600"
                />

                <span>
                  <span className="block text-sm font-bold">
                    Noticia destacada
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-gray-500">
                    Podrá aparecer como noticia principal en la página.
                  </span>
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4">
                <input
                  type="checkbox"
                  name="breaking"
                  className="mt-1 h-4 w-4 accent-red-600"
                />

                <span>
                  <span className="block text-sm font-bold">
                    Última hora
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-gray-500">
                    Identifica la publicación como noticia de última hora.
                  </span>
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#bf0a30] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#a00828]"
            >
              Crear noticia
              <span aria-hidden="true">→</span>
            </button>
          </form>
        </section>

        {/* LISTADO DE NOTICIAS */}
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-6 sm:p-8">
            <div>
              <h2 className="text-xl font-black">Noticias existentes</h2>
              <p className="mt-1 text-sm text-gray-500">
                Tus últimas 50 publicaciones y borradores.
              </p>
            </div>

            <span className="rounded-full bg-[#071428] px-4 py-2 text-xs font-bold text-white">
              {noticias.length} noticias
            </span>
          </div>

          {newsError ? (
            <p className="p-6 text-sm text-red-600">
              No se pudieron cargar las noticias.
            </p>
          ) : noticias.length === 0 ? (
            <p className="p-8 text-center text-sm text-gray-500">
              Todavía no tienes noticias creadas.
            </p>
          ) : (
            <div className="divide-y divide-gray-100">
              {noticias.map((noticia) => (
                <div
                  key={noticia.id}
                  className="flex flex-wrap items-center justify-between gap-4 p-5 sm:px-8"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-black uppercase ${
                          noticia.status === "published"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {noticia.status === "published"
                          ? "Publicada"
                          : noticia.status}
                      </span>

                      {noticia.featured && (
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-[10px] font-black uppercase text-blue-700">
                          Destacada
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 truncate text-sm font-bold text-[#071428]">
                      {noticia.title}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      {noticia.category} · {noticia.author}
                    </p>
                  </div>

                  {noticia.status === "published" && (
                    <Link
                      href={`/la-buena-noticia/${noticia.slug}`}
                      target="_blank"
                      className="shrink-0 rounded-lg border border-gray-200 px-4 py-2 text-xs font-bold text-[#071428] transition hover:border-[#bf0a30] hover:text-[#bf0a30]"
                    >
                      Ver noticia ↗
                    </Link>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* PATROCINADOR */}
        <section className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#bf0a30]">
              Publicidad
            </p>

            <h2 className="mt-2 text-xl font-black">
              {sponsor ? "Editar patrocinador" : "Añadir patrocinador"}
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Gestiona el logo que aparece debajo del botón «La Buena Noticia»
              en el hero de la página de inicio.
            </p>

            <form
              action={guardarPatrocinador}
              className="mt-6 space-y-5"
            >
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold"
                >
                  Nombre del patrocinador
                </label>

                <input
                  id="name"
                  name="name"
                  required
                  maxLength={120}
                  defaultValue={sponsor?.name ?? ""}
                  placeholder="Ej. Restaurante La Isla"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label
                  htmlFor="target_url"
                  className="mb-2 block text-sm font-semibold"
                >
                  Enlace del patrocinador (opcional)
                </label>

                <input
                  id="target_url"
                  name="target_url"
                  type="url"
                  defaultValue={sponsor?.target_url ?? ""}
                  placeholder="https://www.ejemplo.com"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label
                  htmlFor="logo"
                  className="mb-2 block text-sm font-semibold"
                >
                  Logo del patrocinador
                </label>

                <input
                  id="logo"
                  name="logo"
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  required={!sponsor}
                  className="block w-full cursor-pointer rounded-xl border border-gray-300 text-sm file:mr-4 file:border-0 file:bg-[#071428] file:px-5 file:py-3 file:text-xs file:font-black file:text-white"
                />

                <p className="mt-2 text-xs text-gray-500">
                  PNG, JPG, WEBP o GIF · Máximo 8 MB.
                </p>

                {sponsor && (
                  <div className="mt-4 rounded-xl border border-gray-200 bg-gray-50 p-4">
                    <p className="mb-3 text-xs font-semibold uppercase text-gray-500">
                      Logo actual
                    </p>

                    <div className="flex min-h-28 items-center justify-center rounded-lg bg-[#071428] p-4">
                      <span className="inline-flex items-center rounded-md bg-white px-4 py-2">
                        <img
                          src={sponsor.image_url}
                          alt={sponsor.name}
                          className="max-h-16 max-w-full object-contain"
                        />
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
                <input
                  type="checkbox"
                  name="is_active"
                  defaultChecked={sponsor?.is_active ?? true}
                  className="mt-1 h-4 w-4 accent-red-600"
                />

                <span>
                  <span className="block text-sm font-semibold">
                    Mostrar en el hero
                  </span>
                  <span className="mt-1 block text-xs text-gray-500">
                    Desactívalo para ocultar el patrocinador en la página de
                    inicio.
                  </span>
                </span>
              </label>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#071428] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#bf0a30]"
              >
                {sponsor ? "Guardar cambios" : "Guardar patrocinador"}
              </button>
            </form>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#bf0a30]">
              Vista previa
            </p>

            <h2 className="mt-2 text-lg font-black">
              Así se verá en el hero
            </h2>

            <div className="mt-5 rounded-2xl bg-[linear-gradient(115deg,#071428_0%,#0b1f4a_55%,#bf0a30_100%)] p-6 text-white">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-black text-[#071428]">
                La Buena Noticia →
              </span>

              <div className="mt-3 flex items-center gap-2.5 pl-1">
                <span className="text-[10px] font-black uppercase tracking-[0.18em] text-white/55">
                  Patrocinado por
                </span>

                {sponsor ? (
                  <span className="inline-flex items-center rounded-md bg-white/95 px-3 py-1.5 shadow-sm">
                    <img
                      src={sponsor.image_url}
                      alt={sponsor.name}
                      className="h-7 w-auto max-w-[130px] object-contain"
                    />
                  </span>
                ) : (
                  <span className="rounded-md border border-dashed border-white/35 px-3 py-1.5 text-[10px] font-semibold text-white/50">
                    Tu logo aquí
                  </span>
                )}
              </div>
            </div>

            <p className="mt-4 text-xs leading-6 text-gray-500">
              El logo aparece debajo del botón «La Buena Noticia», dentro del
              bloque de bienvenida del hero.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
