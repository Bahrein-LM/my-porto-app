/**
 * REST API client for decoupled Frontend <-> Backend architecture.
 *
 * Configure `VITE_API_BASE_URL` (e.g. `https://api.yourdomain.com`) when the
 * standalone REST API backend is deployed. Until configured (or if unreachable),
 * read endpoints automatically return synchronized local fallback data from
 * `src/data/backendData.js`.
 */

import {
  platformStats,
  serviceOfferings,
  featuredCaseStudies,
  leadClientTypes,
} from "../../data/backendData.js";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "")
  .trim()
  .replace(/\/+$/, "");

const DEFAULT_TIMEOUT_MS = 6000;

export function getApiBaseUrl() {
  return API_BASE_URL;
}

export function isRemoteApiEnabled() {
  return API_BASE_URL.length > 0;
}

async function fetchJson(path, options = {}) {
  const controller = new AbortController();
  const timeoutId = setTimeout(
    () => controller.abort(),
    options.timeoutMs ?? DEFAULT_TIMEOUT_MS
  );

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        Accept: "application/json",
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...(options.headers || {}),
      },
      signal: controller.signal,
    });

    const payload = await response.json().catch(() => null);
    if (!response.ok) {
      const error = new Error(
        payload?.error || `API request failed with status ${response.status}`
      );
      error.status = response.status;
      error.payload = payload;
      throw error;
    }

    return payload;
  } finally {
    clearTimeout(timeoutId);
  }
}

async function getWithFallback(path, fallbackData) {
  if (!isRemoteApiEnabled()) {
    return { success: true, source: "local", data: fallbackData };
  }

  try {
    const payload = await fetchJson(path, { method: "GET" });
    return {
      success: Boolean(payload?.success ?? true),
      source: "remote",
      data: payload?.data ?? fallbackData,
    };
  } catch {
    return { success: true, source: "fallback", data: fallbackData };
  }
}

export async function getApiHealth() {
  if (!isRemoteApiEnabled()) {
    return {
      status: "local",
      source: "local",
      timestamp: new Date().toISOString(),
    };
  }

  try {
    const payload = await fetchJson("/api/health", { method: "GET" });
    return { ...payload, source: "remote" };
  } catch {
    return {
      status: "offline",
      source: "fallback",
      timestamp: new Date().toISOString(),
    };
  }
}

export function getStats() {
  return getWithFallback("/api/stats", platformStats);
}

export function getServices() {
  return getWithFallback("/api/services", serviceOfferings);
}

export function getPortfolioCaseStudies() {
  return getWithFallback("/api/portfolio", featuredCaseStudies);
}

export async function submitLead(input) {
  if (!isRemoteApiEnabled()) {
    return {
      success: false,
      source: "local",
      error:
        "REST API backend belum dikonfigurasi (set VITE_API_BASE_URL untuk mengaktifkan pengiriman leads).",
    };
  }

  const clientType = leadClientTypes.includes(
    String(input?.client_type || "").toLowerCase()
  )
    ? String(input.client_type).toLowerCase()
    : "general";

  return fetchJson("/api/leads", {
    method: "POST",
    body: JSON.stringify({
      name: String(input?.name || "").trim(),
      email: String(input?.email || "").trim(),
      company_or_brand: String(input?.company_or_brand || "").trim(),
      client_type: clientType,
      budget_range: String(input?.budget_range || "").trim(),
      message: String(input?.message || "").trim(),
    }),
  });
}
