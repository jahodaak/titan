"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { startMatrix } from "./lib/matrix";
import { login } from "./lib/auth";

export default function LoginPage() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [u, setU] = useState("");
    const [p, setP] = useState("");
    const router = useRouter();

    useEffect(() => {
        if (canvasRef.current) startMatrix(canvasRef.current);
    }, []);

    function submit() {
        if (login(u, p)) router.push("/dashboard");
    }

    return (
        <>
            <canvas ref={canvasRef} className="matrix-canvas" />
            <div className="login-frame">
                <h1>TITAN PRIME</h1>
                <input placeholder="IDENTITY" onChange={e => setU(e.target.value)} />
                <input type="password" placeholder="PASSPHRASE" onChange={e => setP(e.target.value)} />
                <button onClick={submit}>INITIALIZE</button>
            </div>
        </>
    );
}
