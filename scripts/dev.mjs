import { spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import { previewBasePath, previewHeader, previewHost, previewIdentity, previewOrigin, previewPort, previewRoot } from "./dev-preview.mjs";

async function probePreview() {
  try {
    const response = await fetch(`${previewOrigin}${previewBasePath}/favicon.ico`, { method: "HEAD", redirect: "manual", signal: AbortSignal.timeout(8000) });
    return response.headers.get(previewHeader) === previewIdentity ? "bosing" : "occupied";
  } catch (error) {
    return error.cause?.code === "ECONNREFUSED" ? "free" : "occupied";
  }
}

function reportRunningPreview() {
  console.log(`BOSING is already running for this workspace: ${previewOrigin}${previewBasePath}/`);
}

const preview = await probePreview();
if (preview === "bosing") {
  reportRunningPreview();
} else if (preview === "occupied") {
  console.error(`Port ${previewPort} is occupied by another server. Stop that server to start this BOSING workspace.`);
  process.exitCode = 1;
} else {
  const require = createRequire(import.meta.url);
  const next = spawn(process.execPath, [require.resolve("next/dist/bin/next"), "dev", "--webpack", "-H", previewHost, "--port", String(previewPort)], {
    cwd: previewRoot,
    stdio: "inherit",
  });
  const [exitCode, signal] = await once(next, "close");
  if (exitCode === 1 && await probePreview() === "bosing") {
    reportRunningPreview();
  } else {
    process.exitCode = exitCode ?? (signal === "SIGINT" ? 130 : 1);
  }
}
