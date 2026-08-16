import { create } from "zustand";

export const useCount = create((set) => {
    return {
        count: 0,

        increase: (payload) => {
            set((oldState) => {
                return {
                    count: oldState.count + payload,
                };
            });
        },

        decrease: (payload) => {
            set((oldState) => {
                return {
                    count: oldState.count - payload,
                };
            });
        },
    };
});
