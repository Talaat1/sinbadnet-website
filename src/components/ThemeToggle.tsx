"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = React.useState(false);

    // useEffect only runs on the client, so now we can safely show the UI
    React.useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <button className="p-2 rounded-full text-neutral-400 bg-neutral-100 dark:bg-neutral-800 border border-transparent">
                <Sun size={20} />
            </button>
        );
    }

    return (
        <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-full text-neutral-600 hover:text-primary-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:text-primary-400 dark:hover:bg-neutral-800 transition-all border border-transparent dark:border-neutral-800"
            aria-label="Toggle Theme"
        >
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 hidden dark:block" />
            <Moon className="h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 block dark:hidden" />

            {/* Fallback for simple toggling if animation is tricky */}
            <span className="sr-only">Toggle theme</span>
            {theme === 'dark' ? (
                <Sun size={20} className="block" />
            ) : (
                <Moon size={20} className="block" />
            )}
        </button>
    );
}
