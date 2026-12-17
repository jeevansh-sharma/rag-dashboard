
const API_BASE_URL =  "http://localhost:3000";

export interface AuthUser {
  id: number;
  name: string;
  email: string;
}

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
}

async function authRequest<T>(
  endpoint: string,
  body: object
): Promise<T> {
  const response = await fetch(
    `${API_BASE_URL}/middleware/v1/auth/api/${endpoint}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(body),
    }
  );

  const result: ApiResponse<T> = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Something went wrong");
  }

  if (!result.data) {
    throw new Error("Invalid server response");
  }

  return result.data;
}

export async function signup(
  name: string,
  email: string,
  password: string
) {
  return authRequest<{ user: AuthUser }>("signup", {
    name,
    email,
    password,
  });
}

export async function login(email: string, password: string) {
  return authRequest<{
    user: AuthUser;
    accessToken: string;
    tokenType: string;
    expiresIn: number;
  }>("login", {
    email,
    password,
  });
}

export async function logout(){
  return authRequest("logout",{});
}

export async function refreshAccessToken(){
    const response = await fetch(
        `${API_BASE_URL}/middleware/v1/auth/api/refresh`,
        {
            method: "POST",
            credentials: "include"
        }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.message || "Session expired");
    }

    return result.data.accessToken as string;
}

export async function getCurrentUser(accessToken: string){
  const response = await fetch(
    `${API_BASE_URL}/middleware/v1/auth/api/me`,
        {
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        }
  )
  const result = await response.json();
  if(!response.ok || !result.success){
    throw new Error("Unable to restore the session");
  }
  return result.data.user as AuthUser
}