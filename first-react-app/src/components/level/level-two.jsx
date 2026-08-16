import { useContext } from "react";
import LevelThree from "./level-three";
import UserContext from "../../context/user-context";

export default function LevelTwo() {
    const { name } = useContext(UserContext);
    return (
        <div className="bg-sky-300 h-20 p-5">
            <p>{name}</p>
            <LevelThree />
        </div>
    );
}
