import "./product-list-view.css";
import useProductList from "../../hooks/useProductList";

export default function ProductListView() {
    const { productList, isLoading, error } = useProductList();

    if (isLoading) return <div className="loader"></div>;

    if (error)
        return <div className="bg-red-400 py-2 px-4 text-red-800">{error}</div>;

    return (
        <div>
            {productList.map((product) => (
                <div key={product.id}>
                    <p>{product.title}</p>
                </div>
            ))}
        </div>
    );
}
