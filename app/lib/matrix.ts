export function startMatrix(canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext("2d")!;
    const chars = "01DENNYTITAN█▓▒░";
    const size = 14;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const cols = Math.floor(canvas.width / size);
    const drops = Array(cols).fill(1);

    setInterval(() => {
        ctx.fillStyle = "rgba(0,0,0,0.1)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#00ff41";
        ctx.font = `${size}px monospace`;

        drops.forEach((y, i) => {
            const text = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(text, i * size, y * size);
            if (y * size > canvas.height && Math.random() > 0.97) drops[i] = 0;
            drops[i]++;
        });
    }, 33);
}
