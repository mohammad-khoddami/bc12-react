import React, { memo, useCallback, useState } from "react";

export default function CallbackExample() {
    const [show, setShow] = useState(false);
    const [text, setText] = useState("");

    const handleChange = (e) => {
        setText(e.target.value);
    };

    const handleClick = useCallback(() => {
        setShow(!show);
    }, [show]);

    return (
        <div>
            <input value={text} onChange={handleChange} />
            <MyButton clicked={handleClick} show={show} />
        </div>
    );
}

const MyButton = memo(function MyButton({ clicked, show }) {
    console.log("rerender");
    return <button onClick={clicked}>{show ? "show" : "hide"}</button>;
});
