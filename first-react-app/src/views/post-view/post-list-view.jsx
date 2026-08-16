import { useContext, useEffect, useState } from "react";
import { Link, Outlet } from "react-router";
import ThemeContext from "../../context/theme-context";

export default function PostListView() {
    const { theme } = useContext(ThemeContext);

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
            <h1
                className={`font-bold text-3xl ${theme === "light" ? "text-gray-700" : "text-gray-200"}`}
            >
                Posts
            </h1>
            <Link to="/" className="text-blue-600">
                Home
            </Link>

            {isLoading ? (
                <p>Loading...</p>
            ) : (
                <div className="flex p-4 gap-4">
                    <aside
                        className={`border rounded-sm p-4 ${theme === "light" ? "bg-gray-100" : "bg-gray-800"}`}
                    >
                        {postList.map((post) => (
                            <p
                                key={post.id}
                                className={`m-2  transition duration-200 hover:text-black hover:font-bold ${theme === "light" ? "text-gray-700" : "text-gray-200"}`}
                            >
                                <Link to={`${post.id}`}>{post.title}</Link>
                            </p>
                        ))}
                    </aside>
                    <section
                        className={` border rounded-sm p-4 w-full ${theme === "light" ? "bg-gray-100" : "bg-gray-800"}`}
                    >
                        <Outlet />
                    </section>
                </div>
            )}
        </div>
    );
}
