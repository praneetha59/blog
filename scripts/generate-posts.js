const fs = require('fs');
const path = require('path');

const postsDir = path.join(process.cwd(), 'posts');

if (!fs.existsSync(postsDir)) {
    fs.mkdirSync(postsDir);
}

for (let i = 1; i <= 12; i++) {
    const content = `---
title: 'Sample Post ${i}'
date: '2023-11-${String(i).padStart(2, '0')}'
author: 'Jane Doe'
tags: ['Next.js', 'Sample']
excerpt: 'This is sample post number ${i} for testing pagination.'
---

# Sample Post ${i}

Here is the content for sample post ${i}.

This post explores the power of **Next.js** and *MDX*.
`;
    fs.writeFileSync(path.join(postsDir, `sample-post-${i}.mdx`), content);
}

console.log('Successfully generated 12 sample posts.');
