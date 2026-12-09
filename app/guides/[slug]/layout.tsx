import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { SalesFonts } from "@/components/expandlab/SalesFonts";
import { JsonLd, breadcrumb, faqPage } from "@/components/JsonLd";
import { GUIDES, GUIDE_BY_SLUG } from "@/content/guides";
import { baseOpenGraph } from "@/content/og";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const g = GUIDE_BY_SLUG[params.slug];
  if (!g) return {};
  const path = `/guides/${g.slug}`;
  return {
    title: { absolute: g.title },
    description: g.description,
    alternates: { canonical: path },
    openGraph: { ...baseOpenGraph, title: g.h1, description: g.description, url: path },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080F26",
};

export default function Layout({ children, params }: { children: React.ReactNode; params: { slug: string } }) {
  const g = GUIDE_BY_SLUG[params.slug];
  if (!g) notFound();
  return (
    <>
      <SalesFonts />
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: g.crumb, path: `/guides/${g.slug}` },
        ])}
      />
      <JsonLd data={faqPage(g.faq)} />
      {children}
    </>
  );
}
