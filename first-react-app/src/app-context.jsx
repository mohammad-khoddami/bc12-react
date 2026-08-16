import LevelOne from "./components/level/level-one";
import ThemeContext from "./context/theme-context";
import UserContext from "./context/user-context";

const user = {
    name: "nima",
};

export default function AppContext() {
    return (
        <>
            <ThemeContext.Provider value="light">
                <UserContext.Provider value={user}>
                    <LevelOne />
                </UserContext.Provider>
            </ThemeContext.Provider>
        </>
    );
}
