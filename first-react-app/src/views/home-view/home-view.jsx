import { Link } from "react-router";
import CounterStore from "../../components/counter-store";

export default function HomeView() {
    return (
        <div>
            <h1 className="font-bold text-3xl">Home</h1>
            <Link to="/post-list" className="text-blue-600">
                Posts
            </Link>
            <CounterStore />
        </div>
    );
}
