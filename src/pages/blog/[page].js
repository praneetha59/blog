import Layout from '../../components/Layout';
import PostCard from '../../components/PostCard';
import Pagination from '../../components/Pagination';
import SEO from '../../components/SEO';
import { getAllPosts } from '../../lib/api';

const POSTS_PER_PAGE = 10;

export default function BlogPage({ posts, totalPages, currentPage }) {
    return (
        <Layout>
            <SEO
                title={`All Posts - Page ${currentPage} | My Awesome Blog`}
                description={`Browse all articles on My Awesome Blog - Page ${currentPage}.`}
                url={`http://localhost:3000/blog/${currentPage}`}
            />
            <h1 className="text-3xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-teal-500">
                All Posts - Page {currentPage}
            </h1>
            <div data-testid="post-list" className="grid gap-6">
                {posts.map(post => (
                    <PostCard key={post.slug} post={post} />
                ))}
            </div>
            <Pagination totalPages={totalPages} currentPage={currentPage} />
        </Layout>
    );
}

export async function getStaticPaths() {
    const allPosts = getAllPosts();
    const totalPages = Math.ceil(allPosts.length / POSTS_PER_PAGE);

    const paths = Array.from({ length: totalPages - 1 }, (_, i) => ({
        params: { page: (i + 2).toString() },
    }));

    return {
        paths,
        fallback: false,
    };
}

export async function getStaticProps({ params }) {
    const currentPage = parseInt(params.page, 10);
    const allPosts = getAllPosts();
    const totalPages = Math.ceil(allPosts.length / POSTS_PER_PAGE);

    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    const endIndex = startIndex + POSTS_PER_PAGE;
    const posts = allPosts.slice(startIndex, endIndex);

    return {
        props: {
            posts,
            totalPages,
            currentPage,
        },
    };
}
