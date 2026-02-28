import Link from 'next/link';

export default function Pagination({ totalPages, currentPage }) {
    if (totalPages <= 1) return null;

    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    return (
        <div data-testid="pagination" className="flex justify-center gap-2 mt-8">
            {currentPage > 1 && (
                <Link
                    href={`/blog/${currentPage - 1 === 1 ? '' : currentPage - 1}`}
                    data-testid="pagination-prev"
                    className="px-4 py-2 bg-gray-200 dark:bg-gray-800 rounded hover:bg-gray-300 dark:hover:bg-gray-700"
                >
                    Previous
                </Link>
            )}

            {pages.map(page => (
                <Link
                    key={page}
                    href={`/blog/${page === 1 ? '' : page}`}
                    data-testid={`pagination-page-${page}`}
                    className={`px-4 py-2 rounded ${currentPage === page ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700'}`}
                >
                    {page}
                </Link>
            ))}

            {currentPage < totalPages && (
                <Link
                    href={`/blog/${currentPage + 1}`}
                    data-testid="pagination-next"
                    className="px-4 py-2 bg-gray-200 dark:bg-gray-800 rounded hover:bg-gray-300 dark:hover:bg-gray-700"
                >
                    Next
                </Link>
            )}
        </div>
    );
}
