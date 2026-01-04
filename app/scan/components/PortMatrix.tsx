"use client";

import { useEffect, useState } from "react";

type PortState = "WAIT" | "SCAN" | "OPEN" | "CLOSED";

export default function PortMatrix({
    ports,
    scanning
}: {
    ports: number[];
    scanning: boolean;
}) {
    const [states, setStates] = useState<Record<number, PortState>>({});
    const [cursor, setCursor] = useState(0);

    useEffect(() => {
        if (!scanning) return;

        setStates({});
        setCursor(0);

        let i = 0;
        const interval = setInterval(() => {
            const port = ports[i];
            setStates(s => ({ ...s, [port]: "SCAN" }));

            setTimeout(() => {
                setStates(s => ({
                    ...s,
                    [port]: Math.random() > 0.6 ? "OPEN" : "CLOSED"
                }));
            }, 200);

            setCursor(i);
            i++;

            if (i >= ports.length) clearInterval(interval);
        }, 400);

        return () => clearInterval(interval);
    }, [scanning]);

    return (
        <div className="grid">
            {ports.map((p, i) => {
                const state = states[p] || "WAIT";

                let color = "#222";
                if (state === "SCAN") color = "#00ff41";
                if (state === "OPEN") color = "#00aa00";
                if (state === "CLOSED") color = "#aa0000";

                return (
                    <div
                        key={p}
                        className="card"
                        style={{
                            borderColor: color,
                            boxShadow: state === "SCAN"
                                ? "0 0 15px #00ff41"
                                : "none"
                        }}
                    >
                        <strong>PORT {p}</strong>
                        <div>{state}</div>
                    </div>
                );
            })}
        </div>
    );
}
