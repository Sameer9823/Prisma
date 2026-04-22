import { prisma } from "@/lib/db";
import { createPostAction } from "@/actions";

export default async function Home() {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-black dark:to-zinc-900 p-6">
      
      {/* Header */}
      <div className="max-w-2xl mx-auto text-center mb-10">
        <h1 className="text-4xl font-bold text-zinc-800 dark:text-white">
          🚀 Prisma Blog
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 mt-2">
          Create and view posts using Next.js + Prisma
        </p>
      </div>

      {/* Form */}
      <div className="max-w-2xl mx-auto bg-white dark:bg-zinc-800 shadow-lg rounded-2xl p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-zinc-700 dark:text-white">
          Add New Post
        </h2>

        <form action={createPostAction} className="flex flex-col gap-4">
          <input
            type="text"
            name="title"
            placeholder="Enter title..."
            className="p-3 rounded-lg border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-900 dark:border-zinc-700 dark:text-white"
          />

          <textarea
            name="content"
            placeholder="Write your content..."
            className="p-3 rounded-lg border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-900 dark:border-zinc-700 dark:text-white"
          />

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition"
          >
            Create Post
          </button>
        </form>
      </div>

      {/* Posts */}
      <div className="max-w-2xl mx-auto grid gap-4">
        {posts.length === 0 ? (
          <p className="text-center text-zinc-500 dark:text-zinc-400">
            No posts yet 😔
          </p>
        ) : (
          posts.map((post: any) => (
            <div
              key={post.id}
              className="bg-white dark:bg-zinc-800 p-5 rounded-2xl shadow-md hover:shadow-xl transition"
            >
              <h3 className="text-lg font-semibold text-zinc-800 dark:text-white">
                {post.title}
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 mt-2">
                {post.content}
              </p>
              <p className="text-xs text-zinc-400 mt-3">
                {new Date(post.createdAt).toLocaleString()}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}