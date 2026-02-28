import Layout from '../../components/Layout';
import SEO from '../../components/SEO';
import { getPostBySlug, getPostSlugs } from '../../lib/api';
import { MDXRemote } from 'next-mdx-remote';
import { serialize } from 'next-mdx-remote/serialize';
import Image from 'next/image';
import { format, parseISO } from 'date-fns';

const components = {
    pre: (props) => <pre data-testid="code-block" className="bg-gray-800 text-white p-4 rounded-md overflow-x-auto my-4" {...props} />,
    img: (props) => (
        <span className="block relative w-full h-96 my-8">
            <Image
                {...props}
                fill
                className="object-contain"
                data-testid="optimized-image"
                alt={props.alt || 'Post Image'}
            />
        </span>
    ),
    h1: (props) => <h1 className="text-3xl font-bold mt-8 mb-4" {...props} />,
    h2: (props) => <h2 className="text-2xl font-bold mt-8 mb-4 border-b pb-2 border-gray-200 dark:border-gray-700" {...props} />,
    h3: (props) => <h3 className="text-xl font-bold mt-6 mb-3" {...props} />,
    p: (props) => <p className="mb-4 leading-relaxed text-gray-800 dark:text-gray-300" {...props} />,
    ul: (props) => <ul className="list-disc pl-8 mb-4 text-gray-800 dark:text-gray-300" {...props} />,
    li: (props) => <li className="mb-1" {...props} />,
    a: (props) => <a className="text-blue-500 hover:underline" {...props} />,
    blockquote: (props) => <blockquote className="border-l-4 border-gray-300 dark:border-gray-600 pl-4 py-2 italic text-gray-700 dark:text-gray-400 my-4" {...props} />,
};

export default function BlogPost({ frontmatter, mdxSource, slug }) {
    return (
        <Layout>
            <SEO
                title={`${frontmatter.title} | My Awesome Blog`}
                description={frontmatter.excerpt}
                url={`http://localhost:3000/posts/${slug}`}
                openGraphType="article"
            />

            <article data-testid="blog-post" className="max-w-prose mx-auto py-8">
                <header className="mb-10 text-center">
                    <h1 data-testid="post-title" className="text-4xl sm:text-5xl font-extrabold mb-4 text-gray-900 dark:text-gray-50 tracking-tight">
                        {frontmatter.title}
                    </h1>
                    <div className="flex justify-center items-center gap-4 text-gray-500 dark:text-gray-400 font-medium">
                        <time dateTime={frontmatter.date}>
                            {format(parseISO(frontmatter.date), 'MMMM dd, yyyy')}
                        </time>
                        <span>•</span>
                        <span data-testid="reading-time">{frontmatter.readingTime}</span>
                    </div>
                </header>

                <div data-testid="post-content" className="prose dark:prose-invert max-w-none">
                    <MDXRemote {...mdxSource} components={components} />
                </div>
            </article>
        </Layout>
    );
}

export async function getStaticPaths() {
    const slugs = getPostSlugs();
    const paths = slugs.map((slug) => ({
        params: { slug },
    }));

    return {
        paths,
        fallback: false, // Return 404 for unknown slugs
    };
}

export async function getStaticProps({ params }) {
    const post = getPostBySlug(params.slug);
    const mdxSource = await serialize(post.content);

    return {
        props: {
            frontmatter: post.frontmatter,
            mdxSource,
            slug: params.slug,
        },
    };
}
