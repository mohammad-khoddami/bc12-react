import { useEffect, useState } from "react";

function WindowResize() {
    const [size, setSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight,
    });

    function resizer() {
        setSize({ width: window.innerWidth, height: window.innerHeight });
        console.log(window.innerWidth, window.innerHeight);
    }

    useEffect(() => {
        // setup function
        window.addEventListener("resize", resizer);

        //cleanup function
        return () => {
            window.removeEventListener("resize", resizer);
            console.log("unsubscribe");
        };
    }, []);

    return (
        <div>
            <p>Width: {size.width}</p>
            <p>Height: {size.height}</p>
        </div>
    );
}

export default function WindowResizeWrapper() {
    const [toggle, setToggle] = useState(false);

    return (
        <div>
            <button onClick={() => setToggle(!toggle)}>Toggle Btn</button>
            {toggle && <WindowResize />}
        </div>
    );
}
