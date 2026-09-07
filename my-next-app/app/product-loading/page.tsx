import getProduct from "../lib/getProduct";

export default async function ProductLoadingPage() {
    const products = await getProduct();
    return (
        <div>
            <h1>Product Loading</h1>
            {products.map((product) => (
                <p key={product.id}>{product.title}</p>
            ))}
        </div>
    );
}
