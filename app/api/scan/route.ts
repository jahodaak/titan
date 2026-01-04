import { NextResponse } from "next/server";
import net from "net";

const PORTS = [
    21, 22, 23, 25, 53,
    80, 110, 139, 143,
    443, 445, 3306, 8096, 8080
];

function checkPort(port: number, host: string) {
    return new Promise<boolean>(resolve => {
        const socket = new net.Socket();
        socket.setTimeout(700);

        socket.on("connect", () => {
            socket.destroy();
            resolve(true);
        });

        socket.on("timeout", () => {
            socket.destroy();
            resolve(false);
        });

        socket.on("error", () => {
            resolve(false);
        });

        socket.connect(port, host);
    });
}

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const host = searchParams.get("host") || "127.0.0.1";

    const results = [];

    for (const port of PORTS) {
        const open = await checkPort(port, host);
        results.push({ port, open });
    }

    return NextResponse.json({
        host,
        results
    });
}
