import { fetchApi } from "@/lib/api";

interface SignUpDto {
  email: string;
  password: string;
  username: string;
  name: string;
  bio?: string;
}

interface SignInDto {
  email: string;
  password: string;
}

export async function signUp(data: SignUpDto): Promise<void> {
  await fetchApi<{ message: string }>("/api/sign-up", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export async function signIn(data: SignInDto): Promise<void> {
  await fetchApi<{ message: string }>("/api/sign-in", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export async function signOut(): Promise<void> {
  await fetchApi<{ message: string }>("/api/sign-out", { method: "POST" });
}
