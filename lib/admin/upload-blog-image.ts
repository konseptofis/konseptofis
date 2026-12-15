import { createClient } from "@/lib/supabase/client";
import { toSlug } from "@/lib/slug";

export const BLOG_IMAGES_BUCKET = "blog-images";

/**
 * Yüklenen dosyanın adını SEO dostu tutar: "Şirket Kurarken Yasal Adres.webp"
 * → "sirket-kurarken-yasal-adres-x7k2.webp". Sondaki kısa ek, aynı adla
 * yüklenen dosyaların birbirinin üzerine yazmasını önler.
 */
function storageFileName(original: string): string {
  const dot = original.lastIndexOf(".");
  const base = dot > 0 ? original.slice(0, dot) : original;
  const ext = (dot > 0 ? original.slice(dot + 1) : "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  const slug = toSlug(base).slice(0, 80).replace(/-+$/, "") || "gorsel";
  const suffix = Math.random().toString(36).slice(2, 6);
  return `${slug}-${suffix}.${ext}`;
}

/** Öne çıkan görsel ve editör içi görseller — aynı Supabase bucket. */
export async function uploadBlogImage(file: File): Promise<string> {
  const supabase = createClient();
  const name = storageFileName(file.name);
  const { data, error } = await supabase.storage.from(BLOG_IMAGES_BUCKET).upload(name, file, {
    cacheControl: "3600",
    upsert: false,
  });
  if (error) throw error;
  const { data: urlData } = supabase.storage.from(BLOG_IMAGES_BUCKET).getPublicUrl(data.path);
  return urlData.publicUrl;
}
