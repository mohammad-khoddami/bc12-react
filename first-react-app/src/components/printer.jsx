import { useState } from "react";

function Printer() {
    const [result, setResult] = useState("");

    function handleChange(event) {
        const value = event.target.value;
        setResult(value);
    }

    return (
        <div>
            <input onChange={handleChange} className="border" />
            <p>{result}</p>
        </div>
    );
}

export default Printer;
