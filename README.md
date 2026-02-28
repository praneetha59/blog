# Next.js MDX Blog

A high-performance, SEO-optimized blog platform built with Next.js (Pages Router), MDX, and Tailwind CSS.
Containerized with Docker for seamless deployment.

## Features

- **Static Site Generation (SSG):** Pages pre-rendered via `getStaticProps` and `getStaticPaths`.
- **MDX Support:** Markdown combined with React components, with custom `data-testid` implementations.
- **Pagination:** Automatic pagination logic for the blog list.
- **Dark Mode:** A responsive `theme-toggle` implementation.
- **SEO & RSS/Sitemap:** Fully dynamic Open Graph SEO tags and automatic XML generation on build.
- **Dockerized:** Runs reliably anywhere via `docker-compose`.

## Getting Started

1. **Clone the repository.**
2. **Copy `.env.example`** to `.env` if necessary.

### Running with Docker (Recommended)

To build and run the entire application cleanly in a container:

```bash
docker-compose up --build -d
```

The app will be available at [http://localhost:3000](http://localhost:3000) once completely built and marked as `healthy` by the Docker healthcheck.

### Running Locally without Docker

1. Install dependencies:
   ```bash
   npm install
   ```
2. Build the project (This also generates `rss.xml` and `sitemap.xml`):
   ```bash
   npm run build
   ```
3. Start the server:
   ```bash
   npm start
   ```

## Architecture

- **`/pages`**: Holds all Next.js routes using the Pages router.
  - `index.js`: Statically generated homepage.
  - `blog/index.js` & `blog/[page].js`: The paginated list of all posts.
  - `posts/[slug].js`: The dynamically generated individual post. Uses `getStaticPaths` to pre-generate pages and `next-mdx-remote` for markdown content.
- **`/components`**: Reusable React components including the layouts, SEO tags, and pagination UI.
- **`/lib`**: Data fetching layer (`api.js`) which parses the local MDX files using `gray-matter`.
- **`/posts`**: Local `.mdx` database of content.
- **`/scripts`**: Build-time scripts for generating sitemaps (`generate-rss-sitemap.js`).
