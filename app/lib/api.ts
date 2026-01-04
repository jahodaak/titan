export async function fetchServices() {
    try {
        const res = await fetch("http://localhost:3000/api/services");
        if (!res.ok) throw new Error("API error");
        return await res.json();
    } catch {
        return [];
    }
}
