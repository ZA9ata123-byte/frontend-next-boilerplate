import { http } from "./http";

export async function getPing() {
  const { data } = await http.get("/ping");
  return data;
}

export async function getUser() {
  const { data } = await http.get("/user");
  return data;
}

export async function loginUser(email: string, password: string) {
  const { data } = await http.post("/login", { email, password });
  return data;
}

export async function logoutUser() {
  const { data } = await http.post("/logout");
  return data;
}
