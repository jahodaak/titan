"use client";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import NodeGrid from "./components/NodeGrid";
import DiskGrid from "./components/DiskGrid";
import ServicesGrid from "./components/ServicesGrid";
import WebConsole from "./components/WebConsole";

export default function Dashboard() {
    return (
        <div className="dashboard-layout">
            <Sidebar />
            <div className="main">
                <Header />
                <div className="grid">
                    <NodeGrid />
                    <DiskGrid />
                    <ServicesGrid />
                </div>
            </div>
            <WebConsole />
        </div>
    );
}
