import { NavLink, Outlet } from "react-router";

export default function MainLayout() {
    return (
        <div>
            <header className="bg-gray-50 border-b border-gray-300 px-8 py-4">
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
                </nav>
            </header>
            <main className="px-8 py-4">
                <Outlet />
            </main>
        </div>
    );
}
