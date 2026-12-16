import type { AxiosInstance } from "axios";
import axios from "axios";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useAuth, useClerk } from "@clerk/clerk-react";

// const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";


interface Usage {
    used: number;
    limit: number | null;
    remaining: number | null;
}

interface User {
    id: string;
    name: string;
    email: string;
    plan: "free" | "pro";
    usage: {
        analyses: Usage;
        keywords: Usage;
    };
}

interface AppContextType {
    user: User | null;
    isSignedIn: boolean;
    loading: boolean;
    api: AxiosInstance;
    refreshUser: () => Promise<void>;
    logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
    const { getToken, isLoaded, isSignedIn, userId, has } = useAuth();
    const { signOut } = useClerk();
    const [userData, setUserData] = useState<User | null>(null);
    // Which Clerk user our userData belongs to (null = not loaded yet)
    const [loadedFor, setLoadedFor] = useState<string | null>(null);

    // Axios instance: attaches a fresh Clerk token to every request
    const api = useMemo(() => {
        const instance = axios.create({ baseURL: BACKEND_URL });
        instance.interceptors.request.use(async (config) => {
            const token = await getToken();
            if (token) config.headers.Authorization = `Bearer ${token}`;
            return config;
        });
        return instance;
    }, [getToken]);

    const refreshUser = useCallback(async () => {
        try {
            await getToken({ skipCache: true }); // fresh token so a new Pro plan shows up immediately
            const { data } = await api.get("/api/auth/user");
            if (data.success) setUserData(data.user);
        } catch {
            setUserData(null);
        }
    }, [api, getToken]);

    // Load the user once per Clerk user. State is only set inside the async
    // callback, never synchronously in the effect body.
    useEffect(() => {
        if (!isLoaded || !isSignedIn || !userId) return;
        let cancelled = false;
        api.get("/api/auth/user")
            .then(({ data }) => {
                if (!cancelled && data.success) setUserData(data.user);
            })
            .catch(() => {
                if (!cancelled) setUserData(null);
            })
            .finally(() => {
                if (!cancelled) setLoadedFor(userId);
            });
        return () => {
            cancelled = true;
        };
    }, [isLoaded, isSignedIn, userId, api]);

    // Does Clerk say this user has the Pro plan?
    const clerkIsPro = isLoaded && isSignedIn ? !!has?.({ plan: "pro_plan" }) : false;

    // Remember the last Pro status, so we only refresh when it really changes
    const lastClerkIsPro = useRef<boolean | null>(null);

    // When the plan changes in Clerk (after payment), reload the user from our backend
    useEffect(() => {
        if (!isLoaded || !isSignedIn || !userId) return;

        // first run: just remember the value, the normal load above already fetched the user
        if (lastClerkIsPro.current === null) {
            lastClerkIsPro.current = clerkIsPro;
            return;
        }

        if (lastClerkIsPro.current !== clerkIsPro) {
            lastClerkIsPro.current = clerkIsPro;
            refreshUser();
        }
    }, [clerkIsPro, isLoaded, isSignedIn, userId, refreshUser]);

    // Derived values (no extra state or effects needed)
    const ready = isLoaded && (!isSignedIn || loadedFor === userId);
    const loading = !ready;
    const user = isSignedIn && loadedFor === userId ? userData : null;

    const logout = () => {
        signOut();
    };

    const value = { user, isSignedIn: !!isSignedIn, loading, api, refreshUser, logout };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
    const context = useContext(AppContext);
    if (!context) throw new Error("useApp must be used within AppProvider");
    return context;
}