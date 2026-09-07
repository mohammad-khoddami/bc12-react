import ProductList from "../components/product-list";
import getProduct from "../lib/getProduct";

export default async function ProductPage() {
    const products = await getProduct();
    return (
        <div>
            <h1>Product</h1>

            <ProductList products={products} />
        </div>
    );
}
