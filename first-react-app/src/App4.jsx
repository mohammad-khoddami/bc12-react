import { Link, Route, Routes } from "react-router";
import HomeView from "./views/home-view/home-view";
import PostsView from "./views/post-view/posts-view";

export default function App4() {
    return (
        <>
            <Link to="/">
                <h6 className="m-2">Home</h6>
            </Link>
            <Link to="/posts">
                <h6 className="m-2">Posts</h6>
            </Link>
            <Routes>
                <Route path="/" element={<HomeView />} />
                <Route path="/posts" element={<PostsView />} />
            </Routes>
        </>
    );
}
