const API_BASE = "https://localhost:44346/umbraco/delivery/api/v2/content"

/* ---------------------------------------
   GENERIC FETCH
--------------------------------------- */
async function fetchApi() {
  const res = await fetch(API_BASE)

  if (!res.ok) {
    throw new Error(`API Error: ${res.status}`)
  }

  return res.json()
}

/* ---------------------------------------
   HOME PAGE ✅ FIXED
--------------------------------------- */
export async function getHomePage() {
  const data = await fetchApi()

  const home = data.items?.find((item: any) =>
    item.route?.path === "/"
  )

  return home || null
}

/* ---------------------------------------
   INTERMEDIARY PAGE (OPTIONAL SAFE)
--------------------------------------- */
export async function getIntermediaryPage() {
  const data = await fetchApi()

  return data.items?.find((item: any) =>
    item.route?.path === "/intermediary/"
  ) || null
}

/* ---------------------------------------
   RESIDENTIAL PAGE ✅ FIXED
--------------------------------------- */
export async function getResidentialPage() {
  const data = await fetchApi()

  const page = data.items?.find((item: any) =>
    item.route?.path === "/intermediary/residential-products/"
  )

  return page?.properties || null
}

/* ---------------------------------------
   PRODUCTS API ✅ SAFE
--------------------------------------- */
export async function getProducts(apiUrl?: string) {

  if (!apiUrl) {
    console.error("❌ productApiUrl is missing")
    return { products: [] }
  }

  const fullUrl = apiUrl.startsWith("http")
    ? apiUrl
    : `https://localhost:44346${apiUrl}`

  const res = await fetch(fullUrl)

  if (!res.ok) {
    console.error("❌ Product API failed:", res.status)
    return { products: [] }
  }

  return res.json()
}