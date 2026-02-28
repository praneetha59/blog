import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

export default function Layout({ children }) {
    return (
        <div className="min-h-screen flex flex-col items-center p-4 sm:p-8">
            <nav className="w-full max-w-4xl flex justify-between items-center mb-8 border-b pb-4 border-gray-200 dark:border-gray-700">
                <Link href="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-teal-400">
                    My Awesome Blog
                </Link>
                <div className="flex gap-4 items-center">
                    <Link href="/blog" className="hover:text-blue-500 transition-colors">
                        All Posts
                    </Link>
                    <ThemeToggle />
                </div>
            </nav>
            <main className="w-full max-w-4xl flex-grow">
                {children}
            </main>
            <footer className="w-full max-w-4xl mt-12 py-6 border-t border-gray-200 dark:border-gray-700 text-center text-gray-500 text-sm">
                © {new Date().getFullYear()} My Awesome Blog. Built with Next.js.
            </footer>
        </div>
    );
}
