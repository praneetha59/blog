import { NextSeo } from 'next-seo';

export default function SEO({ title, description, url, openGraphType = 'article' }) {
    return (
        <NextSeo
            title={title}
            description={description}
            openGraph={{
                type: openGraphType,
                url: url,
                title: title,
                description: description,
            }}
        />
    );
}
