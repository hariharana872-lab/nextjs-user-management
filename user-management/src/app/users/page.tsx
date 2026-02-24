import { getUsers } from "@/app/services/userService";
import UserTable from "@/app/components/UserTable";

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Users</h1>
      <UserTable users={users} />
    </div>
  );
}
