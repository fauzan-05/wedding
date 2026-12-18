import Link from "next/link";
export default function Missing() {
  return (
    <main className="p-12 text-center">
      <h1 className="mb-10 text-5xl">Page not found</h1>
      <Link className="button" href="/">
        View invitation
      </Link>
    </main>
  );
}
