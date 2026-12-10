// Pings IndexNow (Bing, Yandex, Seznam, Naver) with every URL in the sitemap
// after a production build on Vercel, so new and changed pages get crawled
// within hours. Never fails the build.

const HOST = "build.theexpandlab.com";
const KEY = "b4a5dabd03928ed1923cf117fe43f89e";

if (process.env.VERCEL_ENV !== "production") {
  console.log("[indexnow] skipped (not a production build)");
  process.exit(0);
}

try {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  if (!urlList.length) throw new Error("no URLs in sitemap");
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
  });
  console.log(`[indexnow] submitted ${urlList.length} URLs, status ${res.status}`);
} catch (e) {
  console.log(`[indexnow] skipped: ${e.message}`);
}
