import Layout from '../components/Layout';
import PostCard from '../components/PostCard';
import { getAllPosts } from '../lib/api';
import SEO from '../components/SEO';

export default function Home({ recentPosts }) {
    return (
        <Layout>
            <SEO
                title="Home | My Awesome Blog"
                description="Welcome to my awesome Next.js MDX blog. Featuring the latest articles on web development."
                url="http://localhost:3000/"
            />
            <section className="mb-12 text-center py-10 bg-gradient-to-r from-blue-50 to-teal-50 dark:from-gray-800 dark:to-gray-800 rounded-2xl">
                <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-teal-500">
                    Welcome to the Blog
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-300">
                    Discover high-performance articles built with Next.js and MDX.
                </p>
            </section>

            <section>
                <h2 className="text-2xl font-bold mb-6 border-b pb-2 dark:border-gray-700">Recent Posts</h2>
                <div data-testid="post-list" className="grid gap-6">
                    {recentPosts.map(post => (
                        <PostCard key={post.slug} post={post} />
                    ))}
                </div>
            </section>
        </Layout>
    );
}

export async function getStaticProps() {
    const allPosts = getAllPosts();
    // Display only the 5 most recent posts on the homepage
    const recentPosts = allPosts.slice(0, 5);

    return {
        props: {
            recentPosts,
        },
    };
}
