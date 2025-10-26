"use client";

/* NEXT */
import { ReactNode } from "react";

/* PLUGINS */
import { ClassValue } from "clsx";

/* STORE */
import { useSidebarStore } from "@/app/_stores/useSidebarStore";

interface Props {
    children: ReactNode;
    className?: ClassValue;
}

const Main = ({ children, className }: Props) => {
    const is_sidebar_open = useSidebarStore((state) => state.is_sidebar_open);

    return (
        <main
            className={`duration-500 w-full min-h-dvh flex flex-col ${
                is_sidebar_open ? "pl-[200]" : "pl-[56]"
            } ${className || ""}`}
        >
            {children}
        </main>
    );
};

export default Main;
