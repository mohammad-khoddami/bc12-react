import React from "react";
import { useCount } from "../store/counter-store";

export default function CounterStore() {
    const { count, increase, decrease } = useCount();

    const handleDecrease = () => {
        decrease(5);
    };

    return (
        <div>
            <button onClick={handleDecrease}>-</button>
            <span>{count}</span>
            <button onClick={() => increase(5)}>+</button>
        </div>
    );
}
