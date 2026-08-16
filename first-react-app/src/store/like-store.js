import { create } from "zustand";

export const useLike = create((set, get) => {
    return {
        postList: [],

        toggleLike: (post) => {
            const list = get().postList;
            const foundPost = list.find((p) => p.id === post.id);
            if (foundPost) {
                set(() => {
                    return {
                        postList: list.filter((p) => p.id !== post.id),
                    };
                });
            } else {
                set(() => {
                    return {
                        postList: [...list, post],
                    };
                });
            }
        },

        clearLike: () => {
            set(() => {
                return {
                    postList: [],
                };
            });
        },
    };
});
