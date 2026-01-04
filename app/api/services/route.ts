import { NextResponse } from "next/server";
import net from "net";

const SERVICES = [
  { id: "ssh", name: "SSH", port: 22 },
  { id: "jellyfin", name: "Jellyfin", port: 8096 },
  { id: "smb", name: "SMB", port: 445 },
  { id: "ftp", name: "FTP", port: 21 },
];

function checkPort(port: number, host = "127.0.0.1") {
  return new Promise<boolean>(resolve => {
    const socket = new net.Socket();
    socket.setTimeout(600);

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

export async function GET() {
  const result = [];

  for (const s of SERVICES) {
    const active = await checkPort(s.port);
    result.push({ ...s, active });
  }

  return NextResponse.json(result);
}
