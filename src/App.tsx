import { useEffect, useState } from "react";

type User = { id: number; nombre: string; email: string; created_at: string };

export default function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");

  async function load() {
    const res = await fetch("/api/users");
    const data = await res.json();
    setUsers(data);
  }

  useEffect(() => { load(); }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, email })
    });
    setNombre(""); setEmail("");
    load();
  }

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold">Usuarios</h1>

        <form onSubmit={onSubmit} className="bg-white p-4 rounded-xl shadow space-y-3">
          <input
            className="w-full border rounded p-2"
            placeholder="Nombre"
            value={nombre}
            onChange={e => setNombre(e.target.value)}
            required
          />
          <input
            className="w-full border rounded p-2"
            placeholder="email@dominio.com"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <button className="px-4 py-2 rounded bg-black text-white">Agregar</button>
        </form>

        <ul className="bg-white rounded-xl shadow divide-y">
          {users.map(u => (
            <li key={u.id} className="p-3 flex justify-between">
              <div>
                <p className="font-medium">{u.nombre}</p>
                <p className="text-sm text-slate-500">{u.email}</p>
              </div>
              <span className="text-xs text-slate-400">{new Date(u.created_at).toLocaleString()}</span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
