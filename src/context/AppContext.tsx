"use client";

import { createContext, ReactNode, useContext, useState } from "react";

type AppContextType = {
    muted: boolean;
    setMuted: React.Dispatch<React.SetStateAction<boolean>>;
    mutedSource: string;
    setMutedSource: React.Dispatch<React.SetStateAction<string>>;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: {children: ReactNode}) {
    const [muted, setMuted] = useState(true);
    const [mutedSource, setMutedSource] = useState("");

    const values = {
        muted,
        setMuted,
        mutedSource,
        setMutedSource
    }

    return (
        <AppContext.Provider value={values}>
            {children}
        </AppContext.Provider>
    );
}

export function useAppContext() {
    const context = useContext(AppContext);

    if (!context) {
        throw new Error("useAppContext must be used within AppProvider");
    }

    return context;
}
