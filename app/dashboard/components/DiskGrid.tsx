const disks = [
    { name: "sata1", used: 440, total: 915 },
    { name: "sata2", used: 110, total: 1780 },
    { name: "system", used: 70, total: 914 },
];

export default function DiskGrid() {
    return (
        <div className="card">
            <h3>STORAGE</h3>
            {disks.map(d => {
                const pct = Math.round((d.used / d.total) * 100);
                return (
                    <div key={d.name}>
                        <p>{d.name} – {pct}%</p>
                        <div className="disk-bar">
                            <div className="disk-bar-fill" style={{ width: `${pct}%` }} />
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
