export function enterSystem(done: () => void) {
    document.body.classList.add("entering");
    setTimeout(done, 1200);
}
