import { Link } from "react-router";

export default function HomeView() {
    return (
        <div>
            <h1 className="font-bold text-3xl">Home</h1>
            <Link to="/post-list" className="text-blue-600">
                Posts
            </Link>
        </div>
    );
}
