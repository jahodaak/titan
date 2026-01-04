"use client";

import { useEffect, useState } from "react";
import { Logger } from "../../lib/logger";

type Log = {
    time: string;
    level: string;
    message: string;
};

export default function WebConsole() {
    const [logs, setLogs] = useState<Log[]>([]);

    useEffect(() => {
        const unsub = Logger.subscribe(e => {
            setLogs(l => [...l.slice(-200), e]);
        });

        Logger.log("INFO", "WebConsole initialized");
        return unsub;
    }, []);

    return (
        <div className="web-console">
            {logs.map((l, i) => (
                <div key={i} className="log-line">
                    [{l.time}] [{l.level}] {l.message}
                </div>
            ))}
        </div>
    );
}
Logger.log("INFO", "Test message");

