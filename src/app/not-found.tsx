import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="page space-y-3">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p>
        There is no page at this address. <Link href="/">See all sessions</Link>.
      </p>
    </div>
  );
}
