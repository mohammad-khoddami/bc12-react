export interface SingleProducctType {
    id: number;
    title: string;
    images: string[];
}

export default async function getSingleProduct(id: string) {
    try {
        const result = await fetch(`https://dummyjson.com/products/${id}`);

        if (!result.ok) {
            throw new Error("Connection Time out");
        }
        const singleProduct: SingleProducctType = await result.json();

        return {
            ok: true,
            result: singleProduct,
        };
    } catch (error) {
        return {
            ok: false,
            message: "Error",
        };
    }
}
