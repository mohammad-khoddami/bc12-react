function Button(props) {
    function getVariant() {
        if (props.variant === "error") return "bg-red-600";
        else if (props.variant === "success") return "bg-green-600";
        else if (props.variant === "warning") return "bg-orange-500";
        return "bg-sky-200";
    }
    return (
        <button className={"m-2 p-2 border cursor-pointer " + getVariant()}>
            {props.text}
        </button>
    );
}

export default Button;
