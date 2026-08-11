import { useEffect, useState } from "react";

export default function UserList({ search }) {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const getUsers = async () => {
            const resp = await fetch("https://fakestoreapi.com/users");
            const userList = await resp.json();
            setUsers(userList);
            return userList;
        };
        getUsers();
        // fetch("https://fakestoreapi.com/users")
        //     .then((response) => response.json())
        //     .then((json) => setUsers(json));
    }, []);

    const filterUsers = users.filter((user) => {
        const fullname = `${user.name.firstname} ${user.name.lastname}`;

        return fullname.includes(search);
    });

    return (
        <div className="p-4">
            {filterUsers.map((user) => (
                <p
                    key={user.id}
                >{`${user.name.firstname} ${user.name.lastname}`}</p>
            ))}
        </div>
    );
}
