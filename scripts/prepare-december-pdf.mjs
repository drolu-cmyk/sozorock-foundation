import { createHash } from "node:crypto";
import { readFile, rename, rm, writeFile } from "node:fs/promises";
import december from "../src/outlooks/december-2026.json" with { type: "json" };

const publicPath = "/media/outlooks/december-2026/sozorock-outlook-december-2026.pdf";
const destination = new URL(`../public${publicPath}`, import.meta.url);
const source = "https://raw.githubusercontent.com/drolu-cmyk/sozorock-health/109b51d0ab62f573d31a46e6d2511adfc3250368/infrastructure/assets/publications/economic-outlook-december-2026.pdf";
const approvedDigest = "7bda5bac9c71ccb2eda62d5c0334bdbb8818f20bf3bc536100d11ef1623691ba";

function isApproved(bytes) {
  return createHash("sha256").update(bytes).digest("hex") === approvedDigest;
}

async function prepare() {
  if (!december.publicPdf) {
    await rm(destination, { force: true });
    return;
  }
  if (december.publicPdf !== publicPath) throw new Error("The December PDF path differs from the approved release.");
  try {
    if (isApproved(await readFile(destination))) return;
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }

  const response = await fetch(source, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`The December PDF source returned ${response.status}.`);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (!isApproved(bytes)) throw new Error("The December PDF differs from the approved 18-page edition.");
  const temporary = new URL(`${destination.href}.${process.pid}.tmp`);
  try {
    await writeFile(temporary, bytes);
    await rename(temporary, destination);
  } finally {
    await rm(temporary, { force: true });
  }
}

await prepare();
