"use client";

import { ComparePage } from "@/components/expandlab/ComparePage";
import { GUIDE_BY_SLUG } from "@/content/guides";

export default function Page({ params }: { params: { slug: string } }) {
  return <ComparePage data={GUIDE_BY_SLUG[params.slug]} />;
}
