import { create } from "zustand";
import { User } from "../types";
import { persist } from "zustand/middleware";
import { LoginResponse } from "@/models/Session/types";

type UserState = {
  accessToken: string | null;
  user: User | null;
};

type UserActions = {
  signIn: (authData: LoginResponse) => void;
  signOut: () => void;
};

type UserStore = UserState & UserActions;

const useUser = create<UserStore>()(
  persist(
    (set) => ({
      accessToken: null,
      user: null,
      signIn: (authData: LoginResponse) =>
        set({ accessToken: authData.accessToken, user: authData.user }),
      signOut: () => set({ accessToken: null, user: null }),
    }),
    {
      name: "auth",
      storage: {
        getItem: (name) => {
          const item = sessionStorage.getItem(name);
          return item ? JSON.parse(item) : null;
        },
        setItem: (name, value) => {
          sessionStorage.setItem(name, JSON.stringify(value));
        },
        removeItem: (name) => {
          sessionStorage.removeItem(name);
        },
      },
    }
  )
);

export default useUser;
