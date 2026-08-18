import React, { useState } from "react";

export default function CounterState() {
    const [count, setCount] = useState(0);

    // const handleIncrease = () => {
    //     // setCount(count + 1);
    //     setTimeout(() => {
    //         // setCount(count + 1);
    //         // setCount((a) => {
    //         //     return a + 1;
    //         // });
    //         setCount((a) => a + 1);
    //     }, 1000);
    // };

    const handleIncrease = () => {
        // setCount(count + 1);
        // setCount(count + 1);
        // setCount(count + 1);
        setCount((a) => a + 1);
        setCount((a) => a + 1);
        setCount((a) => a + 1);
    };

    return (
        <div>
            <span>{count}</span>
            <button
                onClick={handleIncrease}
                className="border rounded-sm w-10 cursor-pointer ml-10 active:bg-gray-400"
            >
                +
            </button>
        </div>
    );
}
