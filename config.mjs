// Shared constants for the Vox voice extension.
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

export const PUBLIC_PORT = 4321;
export const DIR = dirname(fileURLToPath(import.meta.url));
export const REGISTRY = join(DIR, "registry.json");
export const KOKORO_TTS_URL = "http://127.0.0.1:8880/v1/audio/speech";
export const KOKORO_TTS_VOICE = process.env.VOX_TTS_VOICE || "af_heart";
