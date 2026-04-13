import Link from "next/link";
import { notFound } from "next/navigation";

async function getPost(id) {
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

  if (!response.ok) {
    return null;
  }

  const post = await response.json();
  return post?.id ? post : null;
}

export default async function BlogDetailPage({ params }) {
  const resolvedParams = await Promise.resolve(params);
  const id = resolvedParams?.id;

  if (!id) {
    notFound();
  }

  const post = await getPost(id);

  if (!post) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl p-6">
      <Link
        href="/"
        className="mb-6 inline-block rounded-lg bg-gray-100 px-4 py-2 text-sm text-gray-700 hover:bg-gray-200"
      >
        Back to Blog
      </Link>

      <h1 className="mb-4 text-3xl font-bold text-gray-900">{post.title}</h1>
      <p className="text-lg leading-relaxed text-gray-700">{post.body}</p>
    </main>
  );
}
