import Link from 'next/link';
import { format, parseISO } from 'date-fns';

export default function PostCard({ post }) {
    return (
        <article
            data-testid={`post-card-${post.slug}`}
            className="p-6 mb-6 rounded-lg border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-shadow bg-white dark:bg-gray-800/50"
        >
            <h2 className="text-xl font-bold mb-2">
                <Link href={`/posts/${post.slug}`} className="hover:text-blue-500 transition-colors">
                    {post.frontmatter.title}
                </Link>
            </h2>
            <div className="text-sm text-gray-500 dark:text-gray-400 mb-4 flex items-center gap-2">
                <time dateTime={post.frontmatter.date}>
                    {format(parseISO(post.frontmatter.date), 'MMMM dd, yyyy')}
                </time>
                <span>•</span>
                <span>{post.frontmatter.readingTime}</span>
            </div>
            <p className="mb-4 text-gray-700 dark:text-gray-300">
                {post.frontmatter.excerpt}
            </p>
            <Link
                href={`/posts/${post.slug}`}
                data-testid={`read-more-${post.slug}`}
                className="text-blue-500 font-semibold hover:underline"
            >
                Read More &rarr;
            </Link>
        </article>
    );
}
