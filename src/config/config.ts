import Constants from "expo-constants";
import { getHostname } from "../utils/host";

type Extra = { API_BASE_URL?: string };
const extra = (Constants.expoConfig?.extra ?? {}) as Extra;

/**
 * Lecture de la configuration injectée par Expo.
 */
function resolveFromExpo(): string | undefined {
  const val = extra.API_BASE_URL?.trim();
  return val ? val.replace(/\/+$/, "") : undefined;
}

/**
 * Lecture via variables d'environnement process.env
 * (compatible Metro / Hermes)
 */
function resolveFromRuntime(): string | undefined {
  try {
    const raw =
      typeof process !== "undefined"
        ? process.env?.VITE_API_BASE_URL
        : undefined;
    return raw && raw.trim().length > 0
      ? raw.trim().replace(/\/+$/, "")
      : undefined;
  } catch {
    return undefined;
  }
}

/**
 * Détection automatique de l’adresse IP LAN locale
 * utilisée par le backend sur le réseau Wi-Fi.
 */
function resolveFromLan(): string | undefined {
  const host = getHostname?.();
  if (!host) return undefined;
  return `http://${host}:8000`;
}

/**
 * Résolution finale hiérarchique :
 * 1. Expo Extra
 * 2. process.env
 * 3. IP LAN
 * 4. Fallback localhost / prod
 */
export function resolveApiBaseUrl(): string {
  const fallback =
    typeof __DEV__ !== "undefined" && __DEV__
      ? "http://192.168.0.133:8000"
      : "https://api.konan.tld";

  return (
    resolveFromExpo() ??
    resolveFromRuntime() ??
    resolveFromLan() ??
    fallback
  );
}

export const API_BASE_URL = resolveApiBaseUrl();

export const apiConfig = {
  baseUrl: API_BASE_URL,
  defaultHeaders: {
    "Content-Type": "application/json",
  },
} as const;

console.log("🔗 KONAN API_BASE_URL =", API_BASE_URL);

