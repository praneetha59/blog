import Layout from '../components/Layout';
import Link from 'next/link';

export default function Custom404() {
    return (
        <Layout>
            <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
                <h1 className="text-6xl font-extrabold text-blue-500 mb-4">404</h1>
                <h2
                    className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6"
                    data-testid="not-found-message"
                >
                    Page Not Found
                </h2>
                <p className="text-gray-500 mb-8 max-w-md">
                    Oops! The page you are looking for doesn't exist or has been moved.
                </p>
                <Link
                    href="/"
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
                >
                    Go Back Home
                </Link>
            </div>
        </Layout>
    );
}
