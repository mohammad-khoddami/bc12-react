import React, { useEffect, useRef, useState } from "react";

// export default function RefExample() {
//     const inputRef = useRef();

//     const handleClick = () => {
//         console.log(inputRef.current.value);
//     };

//     return (
//         <div>
//             <input ref={inputRef} type="text" className="border rounded-sm" />
//             <button onClick={handleClick}>Show Ref</button>
//         </div>
//     );
// }

// export default function RefExample() {
//     const refCount = useRef(0);
//     const [count, setCount] = useState(0);
//     let letCount = 0;

//     const handleIncreaseRef = () => {
//         refCount.current = refCount.current + 1;
//         console.log(refCount.current);
//     };

//     const handleIncreaseLet = () => {
//         letCount = letCount + 1;
//         console.log(letCount);
//     };

//     const handleIncreaseState = () => {
//         setCount(count + 1);
//     };

//     return (
//         <div>
//             <p>let Count: {letCount}</p>
//             <button
//                 onClick={handleIncreaseLet}
//                 className="border rounded-sm w-10 cursor-pointer ml-10 active:bg-gray-400"
//             >
//                 inc let
//             </button>
//             {/* eslint-disable-next-line */}
//             <p>Ref Count: {refCount.current}</p>
//             <button
//                 onClick={handleIncreaseRef}
//                 className="border rounded-sm w-10 cursor-pointer ml-10 active:bg-gray-400"
//             >
//                 inc Ref
//             </button>
//             <p>State Count: {count}</p>
//             <button
//                 onClick={handleIncreaseState}
//                 className="border rounded-sm w-10 cursor-pointer ml-10 active:bg-gray-400"
//             >
//                 inc State
//             </button>
//         </div>
//     );
// }

export default function RefExample() {
    const inputRef = useRef();

    useEffect(() => {
        inputRef.current.focus();
    }, []);

    return (
        <div>
            <input ref={inputRef} />
        </div>
    );
}
