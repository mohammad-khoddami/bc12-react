import { useState } from "react";

const user = {
    userName: "mohammad",
    password: "123456",
};

export default function CheckLogin() {
    const [loggedIn, setLoggedIn] = useState(false);

    const discount = false;

    const handleLogout = () => {
        setLoggedIn(false);
    };

    const handleLogin = () => {
        setLoggedIn(true);
    };

    if (loggedIn) {
        return (
            <button
                onClick={handleLogout}
                className="border rounded-md bg-sky-700"
            >
                Logout
            </button>
        );
    }
    return (
        <>
            <button
                onClick={handleLogin}
                className="border rounded-md bg-green-300"
            >
                Login
            </button>
            <button className="border rounded-md bg-amber-300">Register</button>

            {discount && <p>20%</p>}
        </>
    );
}
