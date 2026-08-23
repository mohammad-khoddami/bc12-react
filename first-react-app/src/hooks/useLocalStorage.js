import { useEffect, useState } from "react";

const useLocalStorage = (key) => {
    const [text, setText] = useState("");

    const handleChange = (e) => {
        let newText = e.target.value;
        setText(newText);
        localStorage.setItem(key, JSON.stringify(newText));
    };

    useEffect(() => {
        const lsText = JSON.parse(localStorage.getItem(key));
        setText(lsText);
    }, []);

    return {
        text,
        handleChange,
    };
};

export default useLocalStorage;
