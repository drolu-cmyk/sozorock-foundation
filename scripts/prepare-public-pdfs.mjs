import { createHash } from "node:crypto";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";

// Every SozoRock report is open to every reader. Each PDF is pinned to an approved
// release of the publication store and checked by digest before it is served.
const SOURCE = "https://raw.githubusercontent.com/drolu-cmyk/sozorock-health/109b51d0ab62f573d31a46e6d2511adfc3250368/infrastructure/assets/publications";

export const publicPdfs = [
  { path: "/media/outlooks/december-2026/sozorock-outlook-december-2026.pdf", file: "economic-outlook-december-2026.pdf", digest: "7bda5bac9c71ccb2eda62d5c0334bdbb8818f20bf3bc536100d11ef1623691ba" },
  { path: "/media/outlooks/october-2026/sozorock-outlook-october-2026.pdf", file: "economic-outlook-october-2026.pdf", digest: "68d37c4ed099129afe4e569af4e64fa68c493be08b65afd1670c1368b91b23b0" },
  { path: "/media/publications/health-systems-assurance-volume-1.pdf", file: "health-systems-assurance-volume-1.pdf", digest: "b66ac486459dad192c36639ab554b77dc2d81353094d0ba589a85e56f30b9a8b" },
  { path: "/media/publications/rethinking-rural-governance-volume-1.pdf", file: "rethinking-rural-governance-volume-1.pdf", digest: "c9d6c00b58c66d4103c42c882f0de8b162a3d84aa274a71a51ced7473197dae9" },
  { path: "/media/publications/rural-equity-blueprint-volume-1.pdf", file: "rural-equity-blueprint-volume-1.pdf", digest: "3bfe2203a47248bdf349982bce6c1d18c9faf7f404ec64d0ed09513de5704362" },
];

const matches = (bytes, digest) => createHash("sha256").update(bytes).digest("hex") === digest;

async function prepare({ path, file, digest }) {
  const destination = new URL(`../public${path}`, import.meta.url);
  try {
    if (matches(await readFile(destination), digest)) return;
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  const response = await fetch(`${SOURCE}/${file}`, { signal: AbortSignal.timeout(60000) });
  if (!response.ok) throw new Error(`${file} source returned ${response.status}.`);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (!matches(bytes, digest)) throw new Error(`${file} differs from the approved edition.`);
  await mkdir(new URL(".", destination), { recursive: true });
  const temporary = new URL(`${destination.href}.${process.pid}.tmp`);
  try {
    await writeFile(temporary, bytes);
    await rename(temporary, destination);
  } finally {
    await rm(temporary, { force: true });
  }
}

for (const pdf of publicPdfs) await prepare(pdf);
