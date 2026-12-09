
const STRAPI_URL =
  import.meta.env.VITE_STRAPI_URL || "http://localhost:1337";

export async function getCourses() {
  const response = await fetch(`${STRAPI_URL}/api/courses`);

  if (!response.ok) {
    throw new Error("Failed to fetch courses from Strapi");
  }

  const result = await response.json();

  return result.data;
}
