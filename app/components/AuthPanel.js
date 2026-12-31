
"use client";
import { useEffect, useState } from "react";
export default function AuthPanel() {
  const [me, setMe] = useState(null);
  const [form, setForm] = useState({ name: "Raj Khemani", email: "", password: "", tenantSlug: "luxor9", tenantName: "LUXOR9" });
  const [msg, setMsg] = useState("");
  async function load() { const r = await fetch("/api/auth/me"); setMe(await r.json()); }
  useEffect(() => { load(); }, []);
  async function submit(path) {
    const r = await fetch(path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(form) });
    const data = await r.json();
    setMsg(r.ok ? "Authenticated as " + data.user.email + " · tenant " + data.organization.slug + " · " + data.persistence : data.error || "Auth failed");
    await load();
  }
  async function logout() { await fetch("/api/auth/logout", { method: "POST" }); setMsg("Logged out"); await load(); }
  return (
    <section className="card" id="auth">
      <h2>Real Auth and Database Persistence</h2>
      <p className="note">Email password auth, scrypt password hash, database session, httpOnly cookie, tenant membership. Persistence: {me ? me.persistence : "checking"} · Require auth: {me && me.requireAuth ? "on" : "demo optional"}</p>
      {me && me.authenticated ? <div className="job-box"><b>{me.session.user.email}</b><span>Tenant: {me.session.organization.slug} · Role: {me.session.role}</span><button className="live-btn small" onClick={logout}>Logout</button></div> : (
        <div className="live-grid">
          <input className="live-input" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="live-input" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input className="live-input" placeholder="Password 10+ chars" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <input className="live-input" placeholder="Tenant slug" value={form.tenantSlug} onChange={(e) => setForm({ ...form, tenantSlug: e.target.value })} />
          <button className="live-btn" onClick={() => submit("/api/auth/register")}>Register tenant owner</button>
          <button className="live-btn" onClick={() => submit("/api/auth/login")}>Login</button>
        </div>
      )}
      {msg ? <p className="note">{msg}</p> : null}
    </section>
  );
}
