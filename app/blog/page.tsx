const posts = [
  { slug: "nextjs-15", title: "Next.js 15 Rendering" },
  { slug: "app-router", title: "Understanding App Router" },
];

export default function BlogPage() {
  return (
    <>
      <h1>Blog Page</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.slug}>
            <a href={`/blog/${post.slug}`}>{post.title}</a>
          </li>
        ))}
      </ul>
    </>
  );
}
