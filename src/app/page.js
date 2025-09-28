
import Link from "next/link";
export default function Landing(){
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-xl w-full card p-8 text-center">
        <h1 className="text-4xl font-extrabold text-blue-400 mb-2">⏳ TimeBlock</h1>
        <p className="text-gray-300 mb-8">Plan your day with time blocks. Track tasks. Get insights.</p>
        <div className="flex gap-3 justify-center">
          <Link className="btn btn-primary" href="/signup">Create Account</Link>
          <Link className="btn bg-gray-700 hover:bg-gray-600" href="/login">Login</Link>
        </div>
      </div>
    </main>
  );
}
