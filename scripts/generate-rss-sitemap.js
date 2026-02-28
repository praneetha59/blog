const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const postsDirectory = path.join(process.cwd(), 'posts');
const publicDirectory = path.join(process.cwd(), 'public');
const SITE_URL = process.env.BASE_URL || 'http://localhost:3000';

function getPosts() {
    const fileNames = fs.readdirSync(postsDirectory);
    const posts = fileNames
        .filter(fileName => fileName.endsWith('.mdx'))
        .map(fileName => {
            const fullPath = path.join(postsDirectory, fileName);
            const fileContents = fs.readFileSync(fullPath, 'utf8');
            const { data } = matter(fileContents);
            return {
                slug: fileName.replace(/\.mdx$/, ''),
                frontmatter: data,
            };
        })
        .sort((post1, post2) => (post1.frontmatter.date > post2.frontmatter.date ? -1 : 1));
    return posts;
}

function generateSitemap(posts) {
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}</loc>
  </url>
  <url>
    <loc>${SITE_URL}/blog</loc>
  </url>
  ${posts.map(post => `
  <url>
    <loc>${SITE_URL}/posts/${post.slug}</loc>
  </url>`).join('')}
</urlset>
`;
    fs.writeFileSync(path.join(publicDirectory, 'sitemap.xml'), sitemap);
    console.log('generated sitemap.xml');
}

function generateRss(posts) {
    const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>My Awesome Blog</title>
    <link>${SITE_URL}</link>
    <description>A blog about web development and Next.js.</description>
    ${posts.map(post => `
    <item>
      <title><![CDATA[${post.frontmatter.title}]]></title>
      <link>${SITE_URL}/posts/${post.slug}</link>
      <description><![CDATA[${post.frontmatter.excerpt}]]></description>
      <pubDate>${new Date(post.frontmatter.date).toUTCString()}</pubDate>
    </item>`).join('')}
  </channel>
</rss>
`;
    fs.writeFileSync(path.join(publicDirectory, 'rss.xml'), rss);
    console.log('generated rss.xml');
}

const posts = getPosts();
generateSitemap(posts);
generateRss(posts);
