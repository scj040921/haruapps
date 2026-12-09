import { writeFile, readFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import { products } from "../content/products.mjs";

const target = fileURLToPath(
  new URL("../content/releases.json", import.meta.url),
);
const headers = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "User-Agent": "haruapps",
};
if (process.env.GITHUB_TOKEN)
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

export function selectReleases(releases, repo) {
  const valid = releases
    .filter(
      (r) =>
        !r.draft &&
        r.assets?.some((a) =>
          /(?:Setup.*\.exe|HaruMusic-[^/]*-win-x64\.exe|\.apk|(?:portable|windows-x64)\.zip)$/i.test(
            a.name,
          ),
        ),
    )
    .sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at));
  const normalize = (release) =>
    release
      ? {
          tag: release.tag_name,
          name: release.name || release.tag_name,
          channel: release.prerelease ? "nightly" : "stable",
          published: release.published_at,
          url: release.html_url,
          body: (release.body || "").replace(/<!--[\s\S]*?-->/g, "").trim(),
          assets: release.assets
            .filter((a) =>
              /(?:Setup.*\.exe|HaruMusic-[^/]*-win-x64\.exe|\.apk|(?:portable|windows-x64)\.zip|SHA256SUMS\.txt)$/i.test(
                a.name,
              ),
            )
            .map((a) => {
              const prefix = `https://github.com/${repo}/releases/download/`;
              if (!a.browser_download_url.startsWith(prefix))
                throw new Error(`Untrusted release URL: ${a.name}`);
              return {
                name: a.name,
                size: a.size,
                url: a.browser_download_url,
                sha256: a.digest?.startsWith("sha256:")
                  ? a.digest.slice(7)
                  : null,
              };
            }),
        }
      : null;
  // Platforms may ship in separate releases; retain each platform's newest channel build.
  const supplemental = [];
  for (const prerelease of [false, true]) {
    const primary = valid.find((r) => r.prerelease === prerelease);
    for (const pattern of [/\.apk$/i, /Setup.*\.exe$/i]) {
      const latest = valid.find(
        (r) =>
          r.prerelease === prerelease &&
          r.assets.some((a) => pattern.test(a.name)),
      );
      if (
        latest &&
        latest !== primary &&
        !supplemental.some((r) => r.tag === latest.tag_name)
      )
        supplemental.push(normalize(latest));
    }
  }
  return {
    supplemental,
    stable: normalize(valid.find((r) => !r.prerelease)),
    nightly: normalize(valid.find((r) => r.prerelease)),
    history: valid
      .filter((r) => !r.prerelease)
      .slice(0, 5)
      .map(normalize),
  };
}

async function main() {
  async function fetchReleases(repo) {
    const response = await fetch(
      `https://api.github.com/repos/${repo}/releases?per_page=100`,
      {
        headers,
        signal: AbortSignal.timeout(30000),
      },
    );
    if (!response.ok)
      throw new Error(`${repo}: GitHub HTTP ${response.status}`);
    return response.json();
  }

  // Write only after every configured release source succeeds.
  const results = await Promise.all(
    products.map(async (product) => {
      const selected = selectReleases(
        await fetchReleases(product.repo),
        product.repo,
      );
      if (product.prereleaseChannel === "preview" && selected.nightly) {
        selected.preview = { ...selected.nightly, channel: "preview" };
        selected.nightly = null;
      }
      if (!selected.stable && !selected.preview)
        throw new Error(`${product.repo}: no downloadable release`);
      if (product.androidRepo) {
        const releases = (await fetchReleases(product.androidRepo)).filter(
          (r) =>
            r.tag_name.startsWith(`${product.id}-android-`) &&
            r.assets.some((asset) =>
              /^HaruMusic-.*-android-release\.apk$/i.test(asset.name),
            ),
        );
        const android = selectReleases(releases, product.androidRepo);
        if (!android.stable)
          throw new Error(
            `${product.id}: no downloadable Android Stable release`,
          );
        selected.supplemental.push(
          ...[android.stable, android.nightly].filter(Boolean),
        );
      }
      console.log(
        `${product.id}: ${[
          selected.stable,
          selected.nightly,
          selected.preview,
          ...selected.supplemental,
        ]
          .filter(Boolean)
          .map((r) => `${r.channel} ${r.tag}`)
          .join("; ")}`,
      );
      return [product.id, selected];
    }),
  );
  const data = {
    checkedAt: new Date().toISOString(),
    products: Object.fromEntries(results),
  };
  // Avoid rewriting a snapshot solely for its timestamp when versions and assets are unchanged.
  const previous = await readFile(target, "utf8")
    .then(JSON.parse)
    .catch(() => null);
  if (JSON.stringify(previous?.products) === JSON.stringify(data.products))
    console.log("Release data unchanged.");
  else await writeFile(target, `${JSON.stringify(data, null, 2)}\n`);
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
) {
  main().catch((error) => {
    console.error(`Release sync failed: ${error.message}`);
    process.exitCode = 1;
  });
}
