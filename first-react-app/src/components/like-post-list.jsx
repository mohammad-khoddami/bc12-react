import { Link } from "react-router";
import { useLike } from "../store/like-store";

export default function LikePostList() {
    const { postList, toggleLike, clearLike } = useLike();

    return (
        <div className="absolute bg-white w-100 right-10 p-4 shadow-md rounded-md">
            <button onClick={clearLike} className="text-sky-500 cursor-pointer">
                Clear All
            </button>
            {postList.map((post) => (
                <div className="flex gap-2 items-center" key={post.id}>
                    <Link to={`/post-list/${post.id}`} className="py-2">
                        <p>{post.title}</p>
                    </Link>
                    <button
                        className={`border px-4 rounded-sm cursor-pointer bg-red-600`}
                        onClick={() => toggleLike(post)}
                    >
                        Like
                    </button>
                </div>
            ))}
        </div>
    );
}
