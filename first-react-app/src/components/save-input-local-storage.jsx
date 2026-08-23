import useLocalStorage from "../hooks/useLocalStorage";

export default function SaveInputLocalStorage() {
    const { text, handleChange } = useLocalStorage("text");

    return (
        <div>
            <input
                className="border rounded-sm"
                onChange={handleChange}
                value={text}
            />
        </div>
    );
}
