
import { authClient } from "@/lib/auth-client";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export interface MenuItem {
  name: string;
  description?: string;
  category: string;
  image?: string;
}

export interface PackageInput {
  name: string;
  description: string;
  categoryId: string;
  pricePerPerson: number;
  minGuests: number;
  maxGuests: number;
  images: string[];
  menuItems: MenuItem[];
}

export interface CateringPackage extends PackageInput {
  _id: string;
  managerId: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  total?: number;
  data?: T;
}

async function getAuthHeaders(): Promise<Headers> {
  const result = await authClient.token();

  if (result.error || !result.data?.token) {
    throw new Error("Authentication required. Please login again.");
  }

  const headers = new Headers();
  headers.set("Content-Type", "application/json");
  headers.set("Authorization", `Bearer ${result.data.token}`);

  return headers;
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const headers = await getAuthHeaders();

  if (options.headers) {
    new Headers(options.headers).forEach((value, key) => {
      headers.set(key, value);
    });
  }

  let response: Response;

  try {
    response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      credentials: "include",
      headers,
    });
  } catch {
    throw new Error("Unable to connect to the server. Please try again.");
  }

  let result: ApiResponse<T>;

  try {
    result = await response.json();
  } catch {
    throw new Error("Invalid server response. Please try again.");
  }

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Something went wrong.");
  }

  return result;
}

// Get manager's packages
export async function getManagerPackages() {
  return request<CateringPackage[]>("/api/packages/mine");
}

// Create package
export async function createPackage(data: PackageInput) {
  return request<CateringPackage>("/api/packages", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// Update package
export async function updatePackage(
  id: string,
  data: Partial<PackageInput>
) {
  return request<CateringPackage>(`/api/packages/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

// Deactivate package
export async function deactivatePackage(id: string) {
  return request<null>(`/api/packages/${id}`, {
    method: "DELETE",
  });
}
