import React, { useEffect, useState } from "react";

interface Review {
    rating: number;
    comment: string;
    date: string;
    reviewerName: string;
    reviewerEmail: string;
}

interface Product {
    id: number;
    title: string;
    description: string;
    category: string;
    tags: string[];
    reviews: Review[];
}

export default function ProductList() {
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        fetch("https://dummyjson.com/products")
            .then((res) => res.json())
            .then((json) => setProducts(json.products));
    }, []);

    return (
        <div>
            {products.map((product) => (
                <div className="border rounded-sm" key={product.id}>
                    <p>{product.title}</p>
                    <span>{product.tags.join(" - ")}</span>
                    <br />
                    {product.reviews.map((review, index) => {
                        return (
                            <div key={index}>
                                <span>{review.rating}</span>
                            </div>
                        );
                    })}
                </div>
            ))}
        </div>
    );
}
