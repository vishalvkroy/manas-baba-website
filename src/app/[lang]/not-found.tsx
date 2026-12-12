import Link from "@/components/Link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="h-section text-accent">पृष्ठ नहीं मिला / Page not found</h1>
      <Link href="/" className="btn btn-primary mt-8">मुख्य पृष्ठ / Home</Link>
    </div>
  );
}
