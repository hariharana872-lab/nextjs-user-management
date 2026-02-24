import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-xl p-10 text-center">
        <h1 className="text-3xl font-bold mb-4 text-gray-800">
          User Management Dashboard
        </h1>

        <p className="text-gray-600 mb-6">
          View users and explore their details.
        </p>

        <Link
          href="/users"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          View Users →
        </Link>
      </div>
    </main>
  );
}
