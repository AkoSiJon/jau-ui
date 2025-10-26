/* REACT */
import type { Metadata } from "next";
import { Figtree } from "next/font/google";

/* CSS */
import "@/app/_styles/globals.css";

const figtree = Figtree({
    variable: "--font-figtree",
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
    title: "JAU Clinic",
    description: "JAU Clinic Management System",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${figtree.variable}`}>{children}</body>
        </html>
    );
}
