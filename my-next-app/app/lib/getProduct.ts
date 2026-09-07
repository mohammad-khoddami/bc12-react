export type Product = {
    id: number;
    title: string;
};

export default async function getProduct() {
    const data = await fetch("https://dummyjson.com/products");
    const result = await data.json();
    const products: Product[] = result.products;

    return products;
}
