import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router";
import ThemeContext from "../../context/theme-context";
import { useLike } from "../../store/like-store";

export default function SinglePostView() {
    const { toggleLike, postList } = useLike();

    const { theme } = useContext(ThemeContext);
    const { id } = useParams();
    const [post, setPost] = useState();

    useEffect(() => {
        const getData = async () => {
            const resp = await fetch(`https://dummyjson.com/posts/${id}`);
            const result = await resp.json();
            setPost(result);
        };
        getData();
    }, [id]);

    const handleToggleLike = () => {
        toggleLike(post);
    };

    const isLike = postList.some((p) => p.id === post?.id);

    return (
        <div>
            <div className="flex justify-between items-center mb-5">
                <h2
                    className={`text-3xl ${theme === "light" ? "text-gray-700" : "text-gray-200"}`}
                >
                    {post?.title}
                </h2>
                <button
                    className={`border px-4 py-1 rounded-sm cursor-pointer ${isLike && "bg-red-600"}`}
                    onClick={handleToggleLike}
                >
                    Like
                </button>
            </div>
            <p
                className={`${theme === "light" ? "text-gray-700" : "text-gray-200"}`}
            >
                {post?.body}
            </p>
        </div>
    );
}
