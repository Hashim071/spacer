// src/lib/api.js
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
const API_TOKEN = process.env.NEXT_PUBLIC_API_TOKEN;
const ADMIN_SECRET = process.env.NEXT_PUBLIC_ADMIN_SECRET;

// ✅ Common fetch function
async function apiFetch(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const defaultHeaders = {
    Authorization: `Bearer ${API_TOKEN}`,
    "Admin-Secret": ADMIN_SECRET,
    "Content-Type": "application/json",
  };

  const response = await fetch(url, {
    ...options,
    headers: { ...defaultHeaders, ...options.headers },
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return data?.data || data;
}

// ✅ Specific API calls
export const fetchCompletedOrders = (limit = 10) =>
  apiFetch(`/admin/all-orders?page=1&limit=${limit}&createdBy=user&sort=desc&sortBy=CreatedAt`);

export const fetchHotPicks = (limit = 3) =>
  apiFetch(`/admin/all-orders?page=1&limit=${limit}&createdBy=user&sort=desc&sortBy=CreatedAt`);

export const fetchPartnerIcons = (limit = 10) =>
  apiFetch(`/order/get-scraping-icons?page=1&limit=${limit}`);
