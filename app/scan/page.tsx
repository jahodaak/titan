"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Logger } from "../lib/logger";
import MatrixOverlay from "../dashboard/components/MatrixOverlay";

type Result = {
    port: number;
    open: boolean;
};

export default function ScanPage() {
    const router = useRouter();

    const [host, setHost] = useState("127.0.0.1");
    const [results, setResults] = useState<Result[]>([]);
    const [scanning, setScanning] = useState(false);
    const [customHost, setCustomHost] = useState("");

    function onPortClick(port: number, open: boolean) {
        if (!open) return;

        if (port === 22) {
            router.push("/ssh");
            return;
        }

        if (port === 80 || port === 443) {
            window.open(`http://${host}:${port}`, "_blank");
        }
    }

    async function startScan(target?: string) {
        const scanHost = target ?? host;
        setHost(scanHost);

        setResults([]);
        setScanning(true);

        Logger.log("SCAN", `Starting scan on ${scanHost}`);

        const res = await fetch(`/api/scan?host=${scanHost}`);
        const data = await res.json();

        for (const r of data.results) {
            setResults(prev => [...prev, r]);

            Logger.log(
                "SCAN",
                `${scanHost}:${r.port} → ${r.open ? "OPEN" : "CLOSED"}`
            );

            await new Promise(resolve => setTimeout(resolve, 250)); // původní sweep
        }

        Logger.log("SCAN", "Scan finished");
        setScanning(false);
    }

    return (
        <div style={{ display: "flex", padding: 20, gap: 20 }}>
            {/* MAIN */}
            <div style={{ flex: 1 }}>
                <div style={{ marginBottom: 10 }}>
                    <button onClick={() => router.push("/dashboard")}>← BACK</button>
                </div>

                <h1>PORT SCANNER</h1>

                <div className="grid" style={{ marginTop: 20 }}>
                    {results.map((r, i) => (
                        <div
                            key={`${r.port}-${i}`}
                            className="card"
                            onClick={() => onPortClick(r.port, r.open)}
                            style={{
                                cursor: r.open ? "pointer" : "default",
                                borderColor: r.open ? "#00ff41" : "#ff3333",
                                boxShadow: r.open
                                    ? "0 0 15px #00ff41"
                                    : "0 0 15px #550000"
                            }}
                        >
                            <MatrixOverlay active={scanning} intensity={1.5} />
                            <strong>PORT {r.port}</strong>
                            <div>{r.open ? "OPEN" : "CLOSED"}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* RIGHT PANEL */}
            <div style={{ width: 260 }}>
                <div className="card" style={{ marginBottom: 10 }}>
                    <strong>jury-server</strong>
                    <div style={{ fontSize: 12, opacity: 0.7 }}>
                        84.242.64.94
                    </div>
                    <button
                        style={{ marginTop: 6, width: "100%" }}
                        onClick={() => startScan("84.242.64.94")}
                    >
                        SCAN
                    </button>
                </div>

                <div className="card" style={{ marginBottom: 10 }}>
                    <strong>denny-pc</strong>
                    <div style={{ fontSize: 12, opacity: 0.7 }}>
                        78.108.108.159
                    </div>
                    <button
                        style={{ marginTop: 6, width: "100%" }}
                        onClick={() => startScan("78.108.108.159")}
                    >
                        SCAN
                    </button>
                </div>

                <div className="card">
                    <strong>Custom target</strong>

                    <input
                        value={customHost}
                        onChange={e => setCustomHost(e.target.value)}
                        placeholder="IP / hostname"
                        style={{
                            marginTop: 6,
                            width: "100%",
                            background: "black",
                            color: "#00ff41",
                            border: "1px solid #00ff41",
                            padding: 6
                        }}
                    />

                    <button
                        style={{ marginTop: 6, width: "100%" }}
                        disabled={!customHost}
                        onClick={() => startScan(customHost)}
                    >
                        SCAN
                    </button>
                </div>
            </div>
        </div>
    );
}
