import { createHash } from "node:crypto";
import { realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const previewHost = "127.0.0.1";
export const previewPort = 3112;
export const previewBasePath = "/bosing-projects";
export const previewOrigin = `http://${previewHost}:${previewPort}`;
export const previewRoot = realpathSync(fileURLToPath(new URL("../", import.meta.url)));
export const previewHeader = "x-bosing-dev-workspace";
export const previewIdentity = createHash("sha256").update(previewRoot).digest("hex");
