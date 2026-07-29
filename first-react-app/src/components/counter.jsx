import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    function handleIncrease() {
        setCount(count + 1);
    }

    function handleDecrease() {
        setCount(count - 1);
    }

    return (
        <>
            <button onClick={handleIncrease} className="border cursor-pointer">
                Increase
            </button>
            <button onClick={handleDecrease} className="border cursor-pointer">
                Decrease
            </button>
            <div className="flex justify-center">
                <p className="bg-red-300 p-2">{count}</p>
            </div>
        </>
    );
}

export default Counter;
