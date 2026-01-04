"use client";

export default function ScanHeader({
    host,
    setHost,
    onBack
}: {
    host: string;
    setHost: (v: string) => void;
    onBack: () => void;
}) {
    return (
        <div style={{ display: "flex", gap: 10, marginBottom: 15 }}>
            <button onClick={onBack}>← BACK</button>

            <input
                value={host}
                onChange={e => setHost(e.target.value)}
                placeholder="manual IP / hostname"
                style={{
                    flex: 1,
                    background: "black",
                    color: "#00ff41",
                    border: "1px solid #00ff41",
                    padding: 6
                }}
            />
        </div>
    );
}
