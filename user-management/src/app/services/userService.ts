import { UsersResponse, User } from "@/app/types/user";

const BASE_URL = "https://dummyjson.com/users";

export async function getUsers(): Promise<User[]> {
  const res = await fetch(`${BASE_URL}?limit=50`, { cache: 'no-store' });

  if (!res.ok) throw new Error("Failed to fetch users");

  const data: UsersResponse = await res.json();
  return data.users;
}

export async function getUserById(id: string): Promise<User> {
  const res = await fetch(`${BASE_URL}/${id}`, { cache: 'no-store' });

  if (!res.ok) throw new Error("Failed to fetch user");

  return res.json();
}