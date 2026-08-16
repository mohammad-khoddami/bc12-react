import { useContext } from "react";
import LevelTwo from "./level-two";
import UserContext from "../../context/user-context";

export default function LevelOne() {
    const { name } = useContext(UserContext);
    return (
        <div className="bg-amber-200 h-40 p-10">
            <p>{name}</p>
            <LevelTwo />
        </div>
    );
}
