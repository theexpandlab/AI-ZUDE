"use client";

import { bodyText, Eyebrow, PageShell, SERIF, SiteFooter, SiteNav, wrap } from "@/components/expandlab/chrome";
import { GUIDES } from "@/content/guides";

export default function Page() {
  return (
    <PageShell>
      <SiteNav />
      <section style={{ padding: "clamp(72px,10vw,130px) 24px clamp(56px,7vw,96px)" }}>
        <div style={wrap}>
          <Eyebrow size={13} tracking="0.22em" mb={26}>
            Guides
          </Eyebrow>
          <h1 style={{ fontFamily: SERIF, fontWeight: 400, fontSize: "clamp(34px,5.4vw,64px)", lineHeight: 1.06, margin: 0, color: "#F3F6FF" }}>
            Straight answers for experts building a course, cohort or membership.
          </h1>
          <ul style={{ listStyle: "none", padding: 0, margin: "48px 0 0", display: "grid", gap: 28 }}>
            {GUIDES.map((g) => (
              <li key={g.slug}>
                <a href={`/guides/${g.slug}`} style={{ fontFamily: SERIF, fontSize: "clamp(20px,2.4vw,28px)", color: "#F3F6FF", textDecoration: "none", borderBottom: "1px solid rgba(124,150,232,0.5)" }}>
                  {g.h1}
                </a>
                <p style={{ ...bodyText("70ch"), margin: "10px 0 0" }}>{g.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <SiteFooter />
    </PageShell>
  );
}
