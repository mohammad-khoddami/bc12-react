import { useState } from "react";

const user = {
    userName: "mohammad",
    password: "123456",
    fullName: "mohammad khoddami",
};

function Profile({ handleLogout }) {
    return (
        <div>
            <button onClick={handleLogout} className="border rounded-md">
                Logout
            </button>
            <h1>{user.fullName}</h1>
        </div>
    );
}

export default function App2() {
    const [username, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [login, setLogin] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();

        if (user.userName === username && user.password === password) {
            setLogin(true);
        }
    }

    function logout() {
        setLogin(false);
    }

    if (login) {
        return <Profile handleLogout={logout} />;
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div>
                    <label for="username">UserName</label>
                    <input
                        type="text"
                        id="username"
                        className="border rounded-md"
                        onChange={(e) => setUserName(e.target.value)}
                    />
                </div>
                <div>
                    <label for="password">password</label>
                    <input
                        type={showPassword ? "text" : "password"}
                        id="password"
                        className="border rounded-md"
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? "hide" : "show"}
                    </button>
                </div>
                <div>
                    <button className="border rounded-md bg-sky-200 cursor-pointer">
                        Submit
                    </button>
                </div>
            </form>
        </div>
    );
}
