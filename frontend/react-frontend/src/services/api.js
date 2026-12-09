const STRAPI_URL = (
  import.meta.env.VITE_STRAPI_URL || "http://localhost:1337"
).replace(/\/$/, "");

export function getStrapiMediaUrl(url) {
  if (!url) return "";
  return /^(https?:)?\/\//.test(url) ? url : `${STRAPI_URL}${url}`;
}

// Turns a Strapi "Blocks" (rich text) field into plain text
function blocksToText(blocks) {
  if (!Array.isArray(blocks)) return "";
  return blocks
    .map((block) =>
      Array.isArray(block.children)
        ? block.children.map((child) => child.text || "").join("")
        : ""
    )
    .join(" ")
    .trim();
}

// Works with Strapi v4 (attributes + data) and v5 (flat)
function normalizeArticle(item) {
  const a = item.attributes ? { id: item.id, ...item.attributes } : item;

  const coverRaw = a.cover?.data?.attributes || a.cover?.data || a.cover || null;
  const categoryRaw = a.category?.data?.attributes || a.category?.data || a.category || null;

  const description =
    typeof a.description === "string"
      ? a.description
      : blocksToText(a.description);

  return {
    id: a.id,
    documentId: a.documentId,
    title: a.title || "Untitled",
    description,
    cover: coverRaw
      ? { url: coverRaw.url, alternativeText: coverRaw.alternativeText }
      : null,
    category: categoryRaw ? { name: categoryRaw.name } : null,
  };
}

async function fetchCollection(path, params = {}, signal) {
  const query = new URLSearchParams(params).toString();
  const url = `${STRAPI_URL}/api/${path}${query ? `?${query}` : ""}`;

  let response;
  try {
    response = await fetch(url, { signal });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new Error(
      `Cannot reach Strapi at ${STRAPI_URL}. Make sure it is running and CORS allows this site.`
    );
  }

  if (!response.ok) {
    let detail = "";
    try {
      detail = (await response.json())?.error?.message || "";
    } catch {
      /* response was not JSON */
    }
    const hint =
      response.status === 403
        ? ' Enable "find" for the Public role (Settings > Users & Permissions > Roles > Public).'
        : response.status === 404
        ? " Check the plural API ID of the collection."
        : "";
    throw new Error(`Request failed (${response.status}). ${detail}${hint}`.trim());
  }

  const result = await response.json();
  return result.data ?? [];
}

export async function getArticles(signal) {
  const data = await fetchCollection(
    "articles",
    { populate: "*", sort: "createdAt:desc", "pagination[pageSize]": "6" },
    signal
  );
  return data.map(normalizeArticle);
}

export function getCourses(signal) {
  return fetchCollection("courses", {}, signal);
}