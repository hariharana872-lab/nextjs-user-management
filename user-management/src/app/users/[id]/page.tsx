import { getUserById } from "@/app/services/userService";
import Link from "next/link";

export default async function UserDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getUserById(id);

return (
    <main className="min-h-screen bg-gray-50 p-8">
      {/* Back Button */}
      <Link
        href="/users"
        className="inline-block mb-6 px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300"
      >
        ← Back to Users
      </Link>

      {/* Card */}
      <div className="max-w-xl bg-white shadow-lg rounded-xl p-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          {user.name}
        </h2>

        <div className="space-y-2 text-gray-700">
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Website:</strong> {user.website}</p>
          <p><strong>Company:</strong> {user.company.name}</p>
          <p>
            <strong>Address:</strong>{" "}
            {user.address.street}, {user.address.city}
          </p>
        </div>
      </div>
    </main>
  );
}
