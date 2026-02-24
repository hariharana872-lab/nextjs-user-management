import { User } from "@/app/types/user";
import UserRow from "./UserRow";

export default function UserTable({ users }: { users: User[] }) {
  return (
    <table className="w-full border">
      <thead className="bg-gray-200">
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Company</th>
          <th>Department</th>
          <th>Title</th>
        </tr>
      </thead>

      <tbody>
        {users.map((user) => (
          <UserRow key={user.id} user={user} />
        ))}
      </tbody>
    </table>
  );
}
