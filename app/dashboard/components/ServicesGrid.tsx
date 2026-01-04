"use client";

import { useEffect, useState } from "react";
import { fetchServices } from "../../lib/api";
import { Logger } from "../../lib/logger";
import MatrixOverlay from "./MatrixOverlay";

type Service = {
    id: string;
    name: string;
    active: boolean;
};

export default function ServicesGrid() {
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState(true);

    async function loadServices() {
        setLoading(true);

        try {
            const data = await fetchServices();
            setServices(data);

            data.forEach(s => {
                Logger.log(
                    "INFO",
                    `SERVICE ${s.name} → ${s.active ? "ONLINE" : "OFFLINE"}`
                );
            });
        } catch (e) {
            Logger.log("ERROR", "Failed to fetch services");
        }

        setLoading(false);
    }

    useEffect(() => {
        loadServices();
        const interval = setInterval(loadServices, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="card">
            <h3>SERVICES</h3>

            {loading && <p>Checking services…</p>}

            {!loading &&
                services.map(service => (
                    <div
                        key={service.id}
                        className="card"
                        style={{
                            marginBottom: 10,
                            borderColor: service.active ? "#00ff41" : "#ff3333"
                        }}
                    >
                        {/* MATRIX OVERLAY – jen když je problém */}
                        <MatrixOverlay
                            active={!service.active}
                            intensity={2}
                        />

                        <div style={{ position: "relative", zIndex: 2 }}>
                            <strong>{service.name}</strong>
                            <div>
                                Status:{" "}
                                <span style={{ color: service.active ? "#00ff41" : "#ff3333" }}>
                                    {service.active ? "ONLINE" : "OFFLINE"}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
        </div>
    );
}
