import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <h1 className="font-serif text-6xl md:text-8xl font-bold text-brand-green mb-4">404</h1>
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-brand-navy mb-4">
          Page Not Found
        </h2>
        <p className="text-brand-navy/80 mb-8">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-block bg-brand-green text-white px-8 py-3 rounded-full font-bold hover:bg-green-800 transition-colors"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
