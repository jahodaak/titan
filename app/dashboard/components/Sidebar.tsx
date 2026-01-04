"use client";

import { useRouter } from "next/navigation";

export default function Sidebar() {
    const router = useRouter();

    return (
        <div className="sidebar">
            <h2>TITAN</h2>

            <div
                style={{ cursor: "pointer", marginBottom: 8 }}
                onClick={() => router.push("/dashboard")}
            >
                Dashboard
            </div>

            <div
                style={{ cursor: "pointer", marginBottom: 8, color: "#00ff41" }}
                onClick={() => router.push("/scan")}
            >
                Scan
            </div>

            <div
                style={{ cursor: "pointer" }}
                onClick={() => router.push("/ssh")}
            >
                SSH
            </div>
        </div>
    );
}
