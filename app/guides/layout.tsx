import type { Metadata } from "next";
import { SalesFonts } from "@/components/expandlab/SalesFonts";
import { baseOpenGraph } from "@/content/og";

export const metadata: Metadata = {
  title: { absolute: "Guides for Experts Building Online Courses · The Expand Lab" },
  description:
    "Straight answers for coaches, consultants and experts building a course, cohort or membership: pricing, launch options, completion, CE courses and more.",
  alternates: { canonical: "/guides" },
  openGraph: { ...baseOpenGraph, title: "Guides · The Expand Lab", url: "/guides" },
  robots: { index: true, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SalesFonts />
      {children}
    </>
  );
}
