"use client";

import React, { useState } from "react";
import { Product } from "../lib/getProduct";
import Link from "next/link";

export default function ProductList({ products }: { products: Product[] }) {
    const [isLike, setIsLike] = useState(false);
    return (
        <div>
            {products.map((product) => (
                <div key={product.id} className="flex gap-5">
                    <Link href={`product/${product.id}`}>{product.title}</Link>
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
