import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
            <h2 className="text-3xl font-bold mb-4 text-neutral-900 dark:text-white">Page Not Found</h2>
            <p className="text-neutral-600 dark:text-neutral-400 mb-8">Could not find requested resource</p>
            <Link
                href="/"
                className="px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
            >
                Return Home
            </Link>
        </div>
    );
}
