const BASE = "http://localhost:8080/api";

async function http(path, options = {}) {
    const res = await fetch(`${BASE}${path}`, {
        headers: { "Content-Type": "application/json", ...(options.headers||{}) },
        ...options,
    });
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
    return res.json().catch(() => ({}));
}

export const api = {
    listUsers: (page=0,size=10) => http(`/users?page=${page}&size=${size}`),
    createUser: (body) => http(`/users`, { method: "POST", body: JSON.stringify(body) }),
    updateUser: (id, body) => http(`/users/${id}`, { method: "PUT", body: JSON.stringify(body) }),
    deleteUser: (id) => fetch(`${BASE}/users/${id}`, { method: "DELETE" }),
};