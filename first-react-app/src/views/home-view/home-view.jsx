import { Link } from "react-router";
import CounterStore from "../../components/counter-store";
import CounterState from "../../components/counter-state";
import RefExample from "../../components/built-in-hooks/ref-example";
import MemoExample from "../../components/built-in-hooks/memo-example";
import CallbackExample from "../../components/built-in-hooks/callback-example";
import useProductList from "../../hooks/useProductList";
import SaveInputLocalStorage from "../../components/save-input-local-storage";
export default function HomeView() {
    // const { productList } = useProductList();

    return (
        <div>
            <h1 className="font-bold text-3xl">Home</h1>
            <Link to="/post-list" className="text-blue-600">
                Posts
            </Link>
            {/* <CounterStore /> */}
            {/* <CounterState /> */}
            {/* <RefExample /> */}
            {/* <MemoExample /> */}
            {/* <CallbackExample /> */}
            {/* <div>
                {productList.map((product) => (
                    <div key={product.id}>
                        <p>{product.title}</p>
                    </div>
                ))}
            </div> */}
            <SaveInputLocalStorage />
        </div>
    );
}
