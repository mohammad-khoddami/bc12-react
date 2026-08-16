import { useContext } from "react";
import ThemeContext from "../../context/theme-context";
import UserContext from "../../context/user-context";

export default function LevelThree() {
    const theme = useContext(ThemeContext);
    const { name } = useContext(UserContext);
    return (
        <div className="bg-gray-400 h-10">
            <p>{name}</p>
        </div>
    );
}
