import { useEffect, useState } from "react";
import { Link, Outlet } from "react-router";

export default function PostListView() {
    const [postList, setPostList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const getPost = async () => {
            const response = await fetch("https://dummyjson.com/posts");
            const result = await response.json();
            setPostList(result.posts);
            setIsLoading(false);
        };
        getPost();
    }, []);

    return (
        <div>
            <h1 className="font-bold text-3xl">Posts</h1>
            <Link to="/" className="text-blue-600">
                Home
            </Link>

            {isLoading ? (
                <p>Loading...</p>
            ) : (
                <div className="flex p-4 gap-4">
                    <aside className="bg-gray-100 border rounded-sm p-4">
                        {postList.map((post) => (
                            <p
                                key={post.id}
                                className="m-2 text-gray-700 transition duration-200 hover:text-black hover:font-bold"
                            >
                                <Link to={`${post.id}`}>{post.title}</Link>
                            </p>
                        ))}
                    </aside>
                    <section className="bg-gray-100 border rounded-sm p-4 w-full">
                        <Outlet />
                    </section>
                </div>
            )}
        </div>
    );
}
