import Layout from '../../components/Layout';
import PostCard from '../../components/PostCard';
import Pagination from '../../components/Pagination';
import SEO from '../../components/SEO';
import { getAllPosts } from '../../lib/api';

const POSTS_PER_PAGE = 10;

export default function BlogIndex({ posts, totalPages, currentPage }) {
    return (
        <Layout>
            <SEO
                title="All Posts | My Awesome Blog"
                description="Browse all articles on My Awesome Blog."
                url="http://localhost:3000/blog"
            />
            <h1 className="text-3xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-teal-500">
                All Posts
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

export async function getStaticProps() {
    const allPosts = getAllPosts();
    const totalPages = Math.ceil(allPosts.length / POSTS_PER_PAGE);
    const posts = allPosts.slice(0, POSTS_PER_PAGE);

    return {
        props: {
            posts,
            totalPages,
            currentPage: 1,
        },
    };
}
