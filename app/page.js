import BlogCard from "../components/BlogCard";

async function getPosts() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  return response.json();
}

export default async function HomePage() {
  const posts = await getPosts();
  const firstTwelvePosts = posts.slice(0, 12);

  return (
    <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3">
      {firstTwelvePosts.map((post) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>
  );
}
