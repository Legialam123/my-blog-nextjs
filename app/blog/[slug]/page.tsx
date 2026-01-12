type Props = {
  params: Promise<{ slug: string }>;
};

const posts = [
  {
    slug: "nextjs-15",
    title: "Next.js 15 Rendering",
    content: "Rendering types...",
  },
  {
    slug: "app-router",
    title: "Understanding App Router",
    content: "App Router explained...",
  },
];

function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return <h1>Post not found</h1>;
  }

  return (
    <>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </>
  );
}
