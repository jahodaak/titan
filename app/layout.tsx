"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { isLoggedIn } from "./lib/auth";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();

    useEffect(() => {
        if (!isLoggedIn()) router.push("/");
    }, []);

    return (
        <html lang="cs">
            <body>
                {children}
            </body>
        </html>
    );
}
