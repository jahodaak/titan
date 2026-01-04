export function login(u: string, p: string) {
    if (u === "denny" && p === "denny") {
        localStorage.setItem("titan-auth", "1");
        return true;
    }
    return false;
}

export function isLoggedIn() {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("titan-auth") === "1";
}

export function logout() {
    localStorage.removeItem("titan-auth");
}
