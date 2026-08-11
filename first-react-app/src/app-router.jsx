import { BrowserRouter, Route, Routes } from "react-router";
import HomeView from "./views/home-view/home-view";
import PostListView from "./views/post-view/post-list-view";
import SinglePostView from "./views/post-view/single-post-view";
import NotFoundView from "./views/404/not-found-view";
import DefaultPostView from "./views/post-view/default-post-view";
import MainLayout from "./layouts/main-layout";

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<MainLayout />}>
                    <Route index element={<HomeView />} />
                    <Route path="/post-list" element={<PostListView />}>
                        <Route index element={<DefaultPostView />} />
                        <Route
                            path="/post-list/:id"
                            element={<SinglePostView />}
                        />
                    </Route>
                    <Route path="*" element={<NotFoundView />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
