import { useContext, useState } from "react";
import { NavLink, Outlet } from "react-router";
import ThemeContext from "../context/theme-context";
import { useLike } from "../store/like-store";
import LikePostList from "../components/like-post-list";

export default function MainLayout() {
    const { postList } = useLike();
    const { theme, setTheme } = useContext(ThemeContext);

    const [showLike, setShowLike] = useState(false);

    const handleChangeTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    };

    return (
        <div>
            <header className="bg-gray-50 border-b border-gray-300 px-8 py-4 flex justify-between">
                <nav className="flex gap-4">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive
                                ? "text-2xl underline font-bold"
                                : "text-2xl hover:underline"
                        }
                    >
                        Home
                    </NavLink>
                    <NavLink
                        to="/post-list"
                        className={({ isActive }) =>
                            isActive
                                ? "text-2xl underline font-bold"
                                : "text-2xl hover:underline"
                        }
                    >
                        Posts
                    </NavLink>
                    <NavLink
                        to="/products"
                        className={({ isActive }) =>
                            isActive
                                ? "text-2xl underline font-bold"
                                : "text-2xl hover:underline"
                        }
                    >
                        Products
                    </NavLink>
                </nav>
                <div className="flex gap-4 items-center">
                    {postList.length > 0 && (
                        <div
                            onMouseEnter={() => setShowLike(true)}
                            onMouseLeave={() => setShowLike(false)}
                        >
                            Liks: {postList.length}
                            {showLike && <LikePostList />}
                        </div>
                    )}

                    <button onClick={handleChangeTheme}>{theme}</button>
                </div>
            </header>
            <main
                className={`px-8 py-4 ${theme === "dark" ? "bg-black" : "bg-white"}`}
            >
                <Outlet />
            </main>
        </div>
    );
}
