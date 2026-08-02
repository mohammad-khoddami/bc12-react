import { useEffect, useState } from "react";

export default function Products() {
    const [products, setProducts] = useState([]);
    const [toggle, setToggle] = useState(false);

    function getData() {
        fetch("https://dummyjson.com/products")
            .then((res) => res.json())
            .then((data) => setProducts(data.products));
    }

    useEffect(() => {
        getData();
    }, [toggle]);

    return (
        <div>
            <button onClick={() => setToggle(!toggle)}>Toogle</button>
            <ul>
                {products.map((item) => (
                    <li key={item.id}>{item.title}</li>
                ))}
            </ul>
        </div>
    );
}
