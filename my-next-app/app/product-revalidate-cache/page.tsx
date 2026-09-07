import { Product } from "../lib/getProduct";

export default async function ProductRevalidateCachePage() {
    const data = await fetch("https://dummyjson.com/products", {
        next: { revalidate: 5 },
    });
    const result = await data.json();
    const products: Product[] = result.products;
    return (
        <div>
            <h1>Cache</h1>
            {products.map((product) => (
                <p key={product.id}>{product.title}</p>
            ))}
        </div>
    );
}
