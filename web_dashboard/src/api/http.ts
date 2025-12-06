const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5421";

export async function apiGet<T>(
  path: string,
  params: Record<string, any> = {}
): Promise<T> {
  const url = new URL(API_BASE_URL + path);

  // attach query params
  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    url.searchParams.append(key, String(value));
  });

  const res = await fetch(url.toString(), {
    method: "GET",
    cache: "no-store",
  });

  if (!res.ok) {
    const text = await res.text();  
    console.error("API ERROR:", text);
    throw new Error(`GET ${path} failed: ${res.status}`);
  }

  return res.json();
}
