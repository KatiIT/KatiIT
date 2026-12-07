import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ReferenceDetail } from "@/components/ReferenceDetail";
import { refData } from "@/data/references";
import { isLocale, locales } from "@/i18n/config";
import { trust } from "@/i18n/trust";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => refData.map((r) => ({ lang, slug: r.id })));
}

type P = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const r = trust[lang].refs.find((x) => x.id === slug);
  if (!r) return {};
  const title = `${r.name}: ${r.kind}`;
  return {
    title,
    description: r.summary,
    alternates: { canonical: `/${lang}/references/${slug}`, languages: { de: `/de/references/${slug}`, en: `/en/references/${slug}`, "x-default": `/de/references/${slug}` } },
    openGraph: { title, description: r.summary, url: `/${lang}/references/${slug}` },
  };
}

export default async function ReferenceRoute({ params }: P) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const t = trust[lang];
  const i = t.refs.findIndex((x) => x.id === slug);
  if (i < 0) notFound();
  const r = t.refs[i];
  const n = t.refs.length;
  const prev = t.refs[(i - 1 + n) % n];
  const next = t.refs[(i + 1) % n];
  const others = t.refs.filter((x) => x.id !== r.id);
  const related = [...others.filter((x) => x.category === r.category), ...others.filter((x) => x.category !== r.category)].slice(0, 3);
  return <ReferenceDetail r={r} prev={prev} next={next} related={related} lang={lang} labels={t.labels} />;
}
