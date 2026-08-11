import { useState } from "react";
import Search from "./components/app-users/search";
import UserList from "./components/app-users/user-list";

export default function AppUsers() {
    const [search, setSearch] = useState("");

    const handleChange = (e) => {
        setSearch(e.target.value);
    };

    return (
        <div className="p-4">
            <Search search={search} change={handleChange} />
            <UserList search={search} />
        </div>
    );
}
