import { useState } from "react";
import Button from "./components/button";
import ProductList from "./components/product-list";
import Size from "./types/size";

function App() {
    const [count, setCount] = useState<number>(0);

    const handleClick = () => {
        setCount(count + 1);
    };
    return (
        <>
            <Button
                variant="error"
                text={count}
                click={handleClick}
                size={Size.Small}
            />
            <ProductList />
        </>
    );
}

export default App;
