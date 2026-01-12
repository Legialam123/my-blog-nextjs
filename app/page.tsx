export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Hero Section */}
      <section className="flex min-h-[80vh] items-center justify-center px-4 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">
            Welcome to My Blog
          </h1>
          <p className="mb-8 text-lg leading-relaxed text-slate-600 md:text-xl">
            Sharing thoughts, insights, and stories about technology, life, and
            everything in between.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <a
              href="#posts"
              className="inline-flex h-12 items-center justify-center rounded-full bg-blue-500 px-8 text-white transition-colors hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Read My Posts
            </a>
            <a
              href="#about"
              className="inline-flex h-12 items-center justify-center rounded-full border border-slate-300 bg-white px-8 text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-4 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="mb-6 text-3xl font-bold md:text-4xl">About Me</h2>
              <p className="mb-4 text-lg leading-relaxed text-slate-600">
                Hi, I am a passionate writer and developer who loves exploring
                new ideas and sharing knowledge with the community.
              </p>
              <p className="text-lg leading-relaxed text-slate-600">
                Through this blog, I aim to provide valuable insights,
                tutorials, and personal reflections on various topics that
                interest me.
              </p>
            </div>
            <div className="flex justify-center">
              <div className="h-64 w-64 rounded-full bg-slate-200"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts Section */}
      <section id="posts" className="bg-white px-4 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">
            Featured Posts
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {/* Post 1 */}
            <article className="rounded-lg border border-slate-200 bg-slate-50 p-6 transition-shadow hover:shadow-lg">
              <h3 className="mb-3 text-xl font-semibold">
                Getting Started with Next.js
              </h3>
              <p className="mb-4 text-slate-600">
                Learn the basics of building modern web applications with
                Next.js and React.
              </p>
              <a
                href="#"
                className="text-blue-500 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Read more →
              </a>
            </article>
            {/* Post 2 */}
            <article className="rounded-lg border border-slate-200 bg-slate-50 p-6 transition-shadow hover:shadow-lg">
              <h3 className="mb-3 text-xl font-semibold">
                The Art of Clean Code
              </h3>
              <p className="mb-4 text-slate-600">
                Discover principles and practices for writing maintainable and
                readable code.
              </p>
              <a
                href="#"
                className="text-blue-500 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Read more →
              </a>
            </article>
            {/* Post 3 */}
            <article className="rounded-lg border border-slate-200 bg-slate-50 p-6 transition-shadow hover:shadow-lg">
              <h3 className="mb-3 text-xl font-semibold">
                Exploring TypeScript
              </h3>
              <p className="mb-4 text-slate-600">
                A deep dive into TypeScript features and how they improve
                JavaScript development.
              </p>
              <a
                href="#"
                className="text-blue-500 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Read more →
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="px-4 py-16 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-6 text-3xl font-bold md:text-4xl">Get in Touch</h2>
          <p className="mb-8 text-lg text-slate-600">
            Have a question or want to collaborate? I would love to hear from
            you.
          </p>
          <a
            href="mailto:hello@myblog.com"
            className="inline-flex h-12 items-center justify-center rounded-full bg-blue-500 px-8 text-white transition-colors hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Send an Email
          </a>
        </div>
      </section>
    </div>
  );
}
