"use client";

const TARGETS = [
    { name: "jury-server", ip: "84.242.64.94" },
    { name: "denny-pc", ip: "78.108.108.159" }
];

export default function ScanTargets({
    onScan
}: {
    onScan: (ip: string) => void;
}) {
    return (
        <div className="card">
            <h3>TARGETS</h3>

            {TARGETS.map(t => (
                <div
                    key={t.ip}
                    className="card"
                    style={{ marginBottom: 10 }}
                >
                    <strong>{t.name}</strong>
                    <div style={{ fontSize: 12, opacity: 0.7 }}>{t.ip}</div>

                    <button
                        onClick={() => onScan(t.ip)}
                        style={{
                            marginTop: 6,
                            width: "100%",
                            background: "black",
                            color: "#00ff41",
                            border: "1px solid #00ff41",
                            cursor: "pointer"
                        }}
                    >
                        SCAN
                    </button>
                </div>
            ))}
        </div>
    );
}
