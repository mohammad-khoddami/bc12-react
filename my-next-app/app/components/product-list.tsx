"use client";

import React, { useState } from "react";
import { Product } from "../lib/getProduct";

export default function ProductList({ products }: { products: Product[] }) {
    const [isLike, setIsLike] = useState(false);
    return (
        <div>
            {products.map((product) => (
                <div key={product.id} className="flex gap-5">
                    <p>{product.title}</p>
                    <button
                        onClick={() => setIsLike(!isLike)}
                        className={`border rounded-sm ${isLike && "bg-red-500"}`}
                    >
                        Link
                    </button>
                </div>
            ))}
        </div>
    );
}
