"use client";

import { useEffect } from "react";
import { Logger } from "../../lib/logger";
import PortMatrix from "./PortMatrix";

const PORTS = [
    21, 22, 23, 25, 53, 80, 110, 139, 143, 443, 445, 3306, 8080
];

export default function ScanController({
    target,
    scanning,
    onFinish
}: {
    target: string;
    scanning: boolean;
    onFinish: () => void;
}) {

    useEffect(() => {
        if (!scanning) return;

        let cancelled = false;

        async function run() {
            Logger.log("SCAN", `Starting scan on ${target}`);

            for (const port of PORTS) {
                if (cancelled) break;

                Logger.log("SCAN", `Scanning ${target}:${port}`);
                await new Promise(r => setTimeout(r, 300 + Math.random() * 500));

                const open = Math.random() > 0.6;
                Logger.log(
                    "SCAN",
                    `${target}:${port} ${open ? "OPEN" : "CLOSED"}`
                );
            }

            Logger.log("SCAN", "Scan finished");
            onFinish();
        }

        run();
        return () => { cancelled = true; };
    }, [scanning]);

    return <PortMatrix ports={PORTS} scanning={scanning} />;
}
