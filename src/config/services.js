module.exports = [
    {
        id: "wireguard",
        name: "WireGuard",
        type: "process",
        process: "wg"
    },
    {
        id: "ssh",
        name: "SSH",
        type: "port",
        port: 22
    },
    {
        id: "jellyfin",
        name: "Jellyfin",
        type: "port",
        port: 8096
    },
    {
        id: "docker",
        name: "Docker",
        type: "process",
        process: "docker"
    },
    {
        id: "smb",
        name: "SMB",
        type: "port",
        port: 445
    },
    {
        id: "ftp",
        name: "FTP",
        type: "port",
        port: 21
    }
];
