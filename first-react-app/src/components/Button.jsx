function Button({ variant, text, children, whenClick }) {
    function getVariant() {
        if (variant === "error") return "bg-red-600";
        else if (variant === "success") return "bg-green-600";
        else if (variant === "warning") return "bg-orange-500";
        return "bg-sky-200";
    }

    // function handleClick(event) {
    //     console.log(index);
    // }

    return (
        <button
            className={"m-2 p-2 border cursor-pointer " + getVariant()}
            style={{ border: "5px solid black", borderRadius: "10px" }}
            onClick={whenClick}
        >
            {text || children || ""}
        </button>
    );
}

export default Button;
