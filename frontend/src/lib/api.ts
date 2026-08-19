import type { Service } from "@/types/service";
import type { NewsArticle, NewsArticleDetail } from "@/types/news";
import type { Project } from "@/types/project";

const getBaseUrl = (): string => {
  const url = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (!url) {
    throw new Error("NEXT_PUBLIC_API_BASE_URL is not set");
  }
  return url;
};

/** Base URL for API (from env). Use apiFetch or the get* / submit* helpers instead of building URLs manually. */
export const getApiBaseUrl = getBaseUrl;

function buildUrl(path: string, lang?: string): string {
  const base = getBaseUrl();
  const url = `${base}${path}`;
  if (lang) {
    const sep = path.includes("?") ? "&" : "?";
    return `${url}${sep}lang=${lang}`;
  }
  return url;
}

/** Reusable fetch wrapper: builds full URL from NEXT_PUBLIC_API_BASE_URL + path. */
export function apiFetch(path: string, init?: RequestInit): Promise<Response> {
  const url = `${getBaseUrl()}${path}`;
  return fetch(url, init);
}

export async function getServices(locale?: string): Promise<Service[]> {
  const res = await fetch(buildUrl("/services/", locale), {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch services: ${res.status}`);
  }

  const data = await res.json();
  return data.results ?? data ?? [];
}

export async function getServiceBySlug(slug: string, locale?: string): Promise<Service> {
  const res = await fetch(buildUrl(`/services/${slug}/`, locale), {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    if (res.status === 404) {
      throw new Error("Service not found");
    }
    throw new Error(`Failed to fetch service: ${res.status}`);
  }

  return res.json();
}

export async function getNews(locale?: string): Promise<NewsArticle[]> {
  const res = await fetch(buildUrl("/news/", locale), {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch news: ${res.status}`);
  }

  const data = await res.json();
  return data.results ?? data ?? [];
}

export async function getNewsBySlug(slug: string, locale?: string): Promise<NewsArticleDetail | null> {
  const res = await fetch(buildUrl(`/news/${encodeURIComponent(slug)}/`, locale), {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    if (res.status === 404) return null;
    throw new Error(`Failed to fetch news: ${res.status}`);
  }

  return res.json();
}

export async function getProjects(locale?: string): Promise<Project[]> {
  const res = await fetch(buildUrl("/projects/", locale), {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch projects: ${res.status}`);
  }

  const data = await res.json();
  return data.results ?? data ?? [];
}

export async function getProjectBySlug(slug: string, locale?: string): Promise<Project | null> {
  const res = await fetch(buildUrl(`/projects/${encodeURIComponent(slug)}/`, locale), {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    if (res.status === 404) return null;
    throw new Error(`Failed to fetch project: ${res.status}`);
  }

  return res.json();
}

/** Submit quote request. Returns raw Response so caller can handle 400 field errors. */
export function submitQuote(payload: {
  service_type: string;
  origin: string;
  destination: string;
  cargo_description: string;
  weight: number;
  volume: number | null;
  company_name: string;
  contact_person: string;
  email: string;
  phone: string;
}): Promise<Response> {
  return apiFetch("/quotes/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

/** Submit contact form. Returns raw Response for the caller to check res.ok and body. */
export function submitContact(payload: {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
}): Promise<Response> {
  return apiFetch("/contact/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}
