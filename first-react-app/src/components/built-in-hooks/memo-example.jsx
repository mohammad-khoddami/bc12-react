import React, { useMemo, useState } from "react";

const expensiveCalc = () => {
    console.log("calc start");
    for (let i = 0; i < 100_000_000; i++) {
        for (let j = 0; j < 10; j++) {}
    }
    console.log("calc end");
    return "expensive looop";
};

//memoization
export default function MemoExample() {
    const [toggle, setToggle] = useState(false);
    const [text, setText] = useState("");

    const result = useMemo(() => expensiveCalc(), [text]);
    // const result = expensiveCalc();

    return (
        <div>
            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="border"
            />
            <button onClick={() => setToggle(!toggle)}>
                {toggle ? "show" : "hide"}
            </button>
            <p>{result}</p>
        </div>
    );
}
