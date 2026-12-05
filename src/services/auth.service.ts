import type { User } from "@/src/context/AuthContext";

export async function getCurrentUser(): Promise<User | null> {
  const response = await fetch("/api/auth/me", {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });

  if (response.status === 401) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Failed to get current user");
  }

  const data = await response.json();

  // Adjust this mapping to match your backend response.
  return data.user as User;
}
