import Size from "../types/size";

interface ButtonProps {
    variant: "error" | "warning" | "success";
    text: string | number;
    size: Size;
    click: () => void;
}

export default function Button({ variant, text, size, click }: ButtonProps) {
    if (variant === "error") {
        return (
            <button
                className={`bg-red-400 ${size === Size.Small ? "w-12" : size === Size.Medium ? "w-24" : "w-48"}`}
                onClick={click}
            >
                {text}
            </button>
        );
    }

    if (variant === "success") {
        return (
            <button className="bg-green-400" onClick={click}>
                {text}
            </button>
        );
    }

    if (variant === "warning") {
        return (
            <button className="bg-yellow-400" onClick={click}>
                {text}
            </button>
        );
    }

    return <div>Button</div>;
}
