import { useEffect, useState } from "react";

const useProductList = () => {
    const [productList, setProductList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getProducts = async () => {
            try {
                const resp = await fetch("https://dummyjson.com/products");
                if (!resp.ok) throw new Error("Internet Connection");
                const result = await resp.json();
                setProductList(result.products);
            } catch (error) {
                console.log(error);
                setError(error.message);
            } finally {
                setIsLoading(false);
            }
        };
        getProducts();
    }, []);

    return {
        productList,
        isLoading,
        error,
    };
};

export default useProductList;
