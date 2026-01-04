const net = require("net");
const { exec } = require("child_process");

function checkPort(port, host = "127.0.0.1") {
    return new Promise(resolve => {
        const s = new net.Socket();
        s.setTimeout(500);

        s.on("connect", () => {
            s.destroy();
            resolve(true);
        });

        s.on("timeout", () => {
            s.destroy();
            resolve(false);
        });

        s.on("error", () => {
            resolve(false);
        });

        s.connect(port, host);
    });
}

function checkProcess(name) {
    return new Promise(resolve => {
        exec(`tasklist`, (err, stdout) => {
            if (err) return resolve(false);
            resolve(stdout.toLowerCase().includes(name.toLowerCase()));
        });
    });
}

module.exports = { checkPort, checkProcess };


------< (⚠️ tasklist = Windows
Na Linuxu se to pak vymění za ps aux)>---------
