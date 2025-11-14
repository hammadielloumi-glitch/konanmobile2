// src/utils/env.js
// Centralise les clés et URLs pour éviter le hard-coding.
export const API_BASE_URL = "http://192.168.0.133:8000"; // FastAPI local
export const STRIPE_PUBLISHABLE_KEY = "pk_test_FAKE_FOR_SIM";
// Garde-fous simples
if (!API_BASE_URL) {
  throw new Error("API_BASE_URL manquant dans src/utils/env.js");
}
export const APP_CONFIG = {
  freeChatQuota: 20, // nombre de messages gratuits avant blocage
};
