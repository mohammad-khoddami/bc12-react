import { useEffect, useState } from "react";
import { useParams } from "react-router";

export default function SinglePostView() {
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

    return (
        <div>
            <h2 className="text-3xl mb-5">{post?.title}</h2>
            <p>{post?.body}</p>
        </div>
    );
}
