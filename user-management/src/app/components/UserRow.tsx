import Link from "next/link";
import { User } from "@/app/types/user";

export default function UserRow({ user }: { user: User }) {
  return (
    <tr className="border">
      <td className="text-blue-600 underline">
        <Link href={`/users/${user.id}`}>
          {user.firstName} {user.lastName}
        </Link>
      </td>
      <td>{user.email}</td>
      <td>{user.phone}</td>
      <td>{user.company.name}</td>
      <td>{user.company.department}</td>
      <td>{user.company.title}</td>
    </tr>
  );
}
