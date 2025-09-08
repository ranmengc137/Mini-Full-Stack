import { useEffect, useState } from "react";
import { api } from "./api";

export default function UsersPage() {
    const [page, setPage] = useState(0);
    const [data, setData] = useState({ content: [], totalPages: 0 });
    const [form, setForm] = useState({ name: "", age: "", email: "" });
    const [editing, setEditing] = useState(null);
    const [msg, setMsg] = useState("");

    async function load(p=page){ setData(await api.listUsers(p, 10)); }
    useEffect(() => { load(0); }, []);

    async function submit(e){
        e.preventDefault();
        try {
            if (editing) {
                await api.updateUser(editing.id, form);
                setMsg("Updated!");
            } else {
                await api.createUser(form);
                setMsg("Created!");
            }
            setForm({ name:"", age:"", email:"" }); setEditing(null); load(0);
        } catch (err) { setMsg(err.message); }
    }
    async function remove(id){ await api.deleteUser(id); setMsg("Deleted!"); load(page); }
    function startEdit(u){ setEditing(u); setForm({ name:u.name, age:u.age, email:u.email }); }

    return (
        <div style={{ maxWidth: 720, margin: "40px auto", fontFamily: "system-ui" }}>
            <h1>Users</h1>
            <form onSubmit={submit} style={{ display:"grid", gap:8, gridTemplateColumns:"1fr 1fr 1fr auto" }}>
                <input placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})}/>
                <input placeholder="Age" type="number" value={form.age||""} onChange={e=>setForm({...form, age:Number(e.target.value)||""})}/>
                <input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})}/>
                <button type="submit">{editing ? "Save" : "Create"}</button>
            </form>
            {msg && <p>{msg}</p>}

            <table border="1" cellPadding="6" style={{ marginTop:12, width:"100%" }}>
                <thead><tr><th>ID</th><th>Name</th><th>Age</th><th>Email</th><th>Actions</th></tr></thead>
                <tbody>
                {data.content.map(u=>(
                    <tr key={u.id}>
                        <td>{u.id}</td><td>{u.name}</td><td>{u.age}</td><td>{u.email}</td>
                        <td>
                            <button onClick={()=>startEdit(u)}>Edit</button>{" "}
                            <button onClick={()=>remove(u.id)}>Delete</button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            <div style={{ marginTop:8 }}>
                <button disabled={page<=0} onClick={()=>{ setPage(p=>p-1); load(page-1); }}>Prev</button>
                <span style={{ margin:"0 8px" }}>Page {page+1} / {data.totalPages}</span>
                <button disabled={page>=data.totalPages-1} onClick={()=>{ setPage(p=>p+1); load(page+1); }}>Next</button>
            </div>
        </div>
    );
}