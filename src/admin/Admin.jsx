import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ElectricBorder from "../components/ElectricBorder.jsx";
import StaggeredMenu from "../components/StaggeredMenu/StaggeredMenu.jsx";
import { CyberSpinner, OperationOverlay, CyberToast } from "../components/CyberLoader/CyberLoader.jsx";
import {
  LayoutDashboard, MessageSquare, FolderGit2, Cpu, GraduationCap,
  BookOpen, FileText, LogOut, ArrowLeft, Plus, Search, Filter,
  Trash2, Edit3, Check, Clock, Mail, Send, Sparkles, UploadCloud,
  Download, ExternalLink, ShieldCheck, TrendingUp, Inbox,
  User, Lock, AlertCircle, Eye, EyeOff, Wand2, CheckCircle2, RefreshCw
} from "lucide-react";
import "./admin.css";

async function api(path, { method = "GET", body, token } = {}) {
  let res;
  try {
    res = await fetch(`/api/admin${path}`, {
      method,
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (err) {
    throw new Error("Cannot connect to backend server. Make sure 'npm run server' is running on port 8080.");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const errorMsg = data.error || (res.status === 404 ? `Endpoint not found on backend (404). Please restart the backend server.` : `Request failed (${res.status})`);
    throw Object.assign(new Error(errorMsg), { status: res.status });
  }
  return data;
}

const toBase64 = file => new Promise((resolve, reject) => {
  const r = new FileReader();
  r.onload = () => resolve(String(r.result).split(",")[1]);
  r.onerror = reject;
  r.readAsDataURL(file);
});

// React Bits: Animated Numerical Counter
function CountUp({ to = 0, duration = 1.1 }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const num = Number(to);
    if (isNaN(num)) {
      setVal(to);
      return;
    }
    const startTime = performance.now();
    let frameId;
    const animate = now => {
      const elapsed = (now - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setVal(Math.round(num * ease));
      if (progress < 1) frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [to, duration]);
  return <span>{val}</span>;
}

// React Bits: Cursor-following Spotlight Card
function SpotlightCard({ children, className = "", spotlightColor = "rgba(139, 92, 246, 0.16)", style = {}, ...rest }) {
  const divRef = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const onMouseMove = e => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={onMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden ${className}`}
      style={style}
      {...rest}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(350px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 70%)`,
        }}
      />
      {children}
    </div>
  );
}

export default function Admin() {
  const [token, setToken] = useState(() => sessionStorage.getItem("admin_token"));
  const login = t => { sessionStorage.setItem("admin_token", t); setToken(t); };
  const logout = () => { sessionStorage.removeItem("admin_token"); setToken(null); };
  return (
    <div className="adm">
      {token ? <Panel token={token} onLogout={logout} /> : <Login onLogin={login} />}
    </div>
  );
}

function Login({ onLogin }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async e => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await api("/login", { method: "POST", body: form });
      onLogin(res.token);
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  };

  return (
    <div className="adm-login">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="w-full max-w-[440px]"
      >
        <ElectricBorder
          color="#8b5cf6"
          glowColor="#06b6d4"
          chaos={0.4}
          glow={0.7}
          borderRadius={24}
          theme="dark"
        >
          <form className="adm-card adm-login-card" onSubmit={submit}>
            <div className="flex items-center justify-between mb-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-300 border border-violet-500/20">
                <ShieldCheck size={14} /> Control Deck
              </span>
              <span className="text-xs font-mono text-slate-500">v2.0</span>
            </div>

            <h1>Admin Login</h1>
            <p className="adm-muted">Sign in to manage projects, skills, education and messages.</p>

            <label>
              Username
              <div className="relative">
                <input
                  value={form.username}
                  onChange={e => setForm({ ...form, username: e.target.value })}
                  autoComplete="username"
                  placeholder="Enter admin username"
                  required
                />
              </div>
            </label>

            <label>
              Password
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  autoComplete="current-password"
                  placeholder="Enter password"
                  required
                  style={{ paddingRight: "40px" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </label>

            {error && (
              <div className="adm-error" role="alert">
                <AlertCircle size={16} /> {error}
              </div>
            )}

            <button className="adm-btn adm-primary mt-2" disabled={busy}>
              {busy ? (
                <>Signing in...</>
              ) : (
                <>
                  <Sparkles size={16} /> Sign in
                </>
              )}
            </button>

            <a className="adm-muted adm-back mt-2" href="/">
              <ArrowLeft size={15} /> Back to portfolio
            </a>
          </form>
        </ElectricBorder>
      </motion.div>
    </div>
  );
}

function Panel({ token, onLogout }) {
  const [view, setView] = useState("dashboard");
  const [unreadCount, setUnreadCount] = useState(0);

  const call = useCallback(async (path, opts) => {
    try {
      return await api(path, { ...opts, token });
    } catch (err) {
      if (err.status === 401) onLogout();
      throw err;
    }
  }, [token, onLogout]);

  // Poll or refresh unread count on view change
  useEffect(() => {
    call("/stats")
      .then(s => setUnreadCount(Number(s.unread || 0)))
      .catch(() => {});
  }, [call, view]);

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "messages", label: "Messages", icon: MessageSquare, badge: unreadCount },
    { id: "projects", label: "Projects", icon: FolderGit2 },
    { id: "skills", label: "Skills", icon: Cpu },
    { id: "education", label: "Education", icon: GraduationCap },
    { id: "notes", label: "Notes", icon: BookOpen },
    { id: "resume", label: "Resume", icon: FileText },
  ];

  const staggeredItems = useMemo(() => [
    { label: "Dashboard", link: "#dashboard", onClick: () => setView("dashboard") },
    { label: `Messages${unreadCount > 0 ? ` (${unreadCount})` : ""}`, link: "#messages", onClick: () => setView("messages") },
    { label: "Projects", link: "#projects", onClick: () => setView("projects") },
    { label: "Skills", link: "#skills", onClick: () => setView("skills") },
    { label: "Education", link: "#education", onClick: () => setView("education") },
    { label: "Notes", link: "#notes", onClick: () => setView("notes") },
    { label: "Resume", link: "#resume", onClick: () => setView("resume") },
    { label: "View Live Portfolio ↗", link: "/", onClick: () => window.open("/", "_blank") },
    { label: "Log out", link: "#logout", onClick: onLogout },
  ], [unreadCount, onLogout]);

  return (
    <div className="adm-panel-wrap">
      {/* Sole Left-Side Navigation via Staggered Menu */}
      <div className="adm-staggered-wrap">
        <StaggeredMenu
          position="left"
          colors={['#080c14', '#1e1b4b', '#4338ca', '#7c3aed']}
          accentColor="#a78bfa"
          menuButtonColor="#ffffff"
          openMenuButtonColor="#ffffff"
          items={staggeredItems}
          displaySocials={false}
          displayItemNumbering={true}
          isFixed={true}
          closeOnClickAway={true}
          logo={
            <div className="adm-staggered-logo">
              <a href="/admin" className="font-display text-lg font-bold tracking-tight text-white hover:text-violet-300 transition">
                marvin<span className="text-violet-400">.admin</span>
              </a>
              <span className="adm-console-pill">
                ADMIN CONSOLE
              </span>
            </div>
          }
          extraHeaderContent={
            <div className="adm-topbar-actions">
              <div className="adm-breadcrumbs">
                <span className="adm-breadcrumb-root">Admin</span>
                <span className="adm-breadcrumb-sep">/</span>
                <span className="adm-breadcrumb-current">
                  {navItems.find(i => i.id === view)?.label || "Dashboard"}
                </span>
              </div>
              <a
                href="/"
                target="_blank"
                rel="noreferrer"
                title="View live portfolio"
                className="adm-btn !py-1 !px-3 !text-xs !rounded-full text-slate-300 hover:text-white"
              >
                <ExternalLink size={13} /> Live Site
              </a>
              <span className="adm-user-pill">
                <span className="adm-user-dot" /> watchthehack
              </span>
              <button
                type="button"
                onClick={onLogout}
                title="Log out of admin"
                className="adm-btn adm-danger !py-1 !px-3 !text-xs !rounded-full"
              >
                <LogOut size={13} /> Log out
              </button>
            </div>
          }
        />
      </div>

      {/* Full-Width Workspace Canvas without redundant sidebar */}
      <div className="adm-shell adm-full-shell">
        <main className="adm-main">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {view === "dashboard" ? (
                <Dashboard call={call} goMessages={() => setView("messages")} />
              ) : view === "projects" ? (
                <Projects call={call} />
              ) : view === "skills" ? (
                <SkillsAdmin call={call} />
              ) : view === "education" ? (
                <EducationAdmin call={call} />
              ) : view === "notes" ? (
                <NotesAdmin call={call} />
              ) : view === "resume" ? (
                <Resume call={call} />
              ) : (
                <Messages call={call} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

function Dashboard({ call, goMessages }) {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    call("/stats")
      .then(setStats)
      .catch(e => setError(e.message));
  }, [call]);

  const cards = stats && [
    { label: "Total Messages", value: stats.total, icon: Inbox, railColor: "linear-gradient(90deg, #3b82f6, #06b6d4)", spotlight: "rgba(59, 130, 246, 0.15)" },
    { label: "Unread Messages", value: stats.unread, icon: MessageSquare, railColor: "linear-gradient(90deg, #f59e0b, #ef4444)", spotlight: "rgba(245, 158, 11, 0.15)" },
    { label: "Messages This Week", value: stats.week, icon: TrendingUp, railColor: "linear-gradient(90deg, #8b5cf6, #ec4899)", spotlight: "rgba(139, 92, 246, 0.15)" },
    { label: "Total Projects", value: stats.projects ?? 0, icon: FolderGit2, railColor: "linear-gradient(90deg, #10b981, #3b82f6)", spotlight: "rgba(16, 185, 129, 0.15)" },
  ];

  return (
    <>
      <h1>
        <LayoutDashboard className="text-violet-400" size={26} /> Dashboard
      </h1>
      {error && <div className="adm-error"><AlertCircle size={16} /> {error}</div>}

      <div className="adm-cards">
        {cards ? (
          cards.map(c => {
            const Icon = c.icon;
            return (
              <SpotlightCard
                key={c.label}
                spotlightColor={c.spotlight}
                className="adm-card adm-stat"
              >
                <div className="adm-stat-rail" style={{ background: c.railColor }} />
                <div className="adm-stat-header">
                  <span>{c.label}</span>
                  <div className="p-2 rounded-xl bg-white/[0.04] text-slate-300">
                    <Icon size={18} />
                  </div>
                </div>
                <strong>
                  <CountUp to={c.value} />
                </strong>
              </SpotlightCard>
            );
          })
        ) : !error ? (
          <p className="adm-muted">Loading metrics...</p>
        ) : null}
      </div>

      {stats && stats.unread > 0 && (
        <button className="adm-btn adm-primary" onClick={goMessages}>
          <MessageSquare size={16} /> Read {stats.unread} unread message{stats.unread > 1 ? "s" : ""}
        </button>
      )}
    </>
  );
}

function Messages({ call }) {
  const [q, setQ] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [order, setOrder] = useState("desc");
  const [page, setPage] = useState(1);
  const [data, setData] = useState({ items: [], total: 0, pages: 1 });
  const [open, setOpen] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const t = setTimeout(() => {
      setSearch(q);
      setPage(1);
    }, 350);
    return () => clearTimeout(t);
  }, [q]);

  const load = useCallback(() => {
    const qs = new URLSearchParams({ page, order, limit: 10, ...(search && { search }), ...(status && { status }) });
    call(`/messages?${qs}`)
      .then(d => {
        setData(d);
        setError("");
      })
      .catch(e => setError(e.message));
  }, [call, page, order, search, status]);

  useEffect(load, [load]);

  const setMsgStatus = async (id, s) => {
    await call(`/messages/${id}`, { method: "PATCH", body: { status: s } });
    load();
  };

  const remove = async id => {
    if (!window.confirm("Delete this message permanently?")) return;
    await call(`/messages/${id}`, { method: "DELETE" });
    setOpen(null);
    load();
  };

  const toggle = m => {
    setOpen(open === m.id ? null : m.id);
    if (open !== m.id && m.status === "unread") setMsgStatus(m.id, "read");
  };

  return (
    <>
      <h1>
        <MessageSquare className="text-violet-400" size={26} /> Messages
      </h1>

      <div className="adm-toolbar">
        <div className="relative">
          <input
            placeholder="Search name, email or message..."
            value={q}
            onChange={e => setQ(e.target.value)}
          />
        </div>
        <select value={status} onChange={e => { setStatus(e.target.value); setPage(1); }}>
          <option value="">All statuses</option>
          <option value="unread">Unread</option>
          <option value="read">Read</option>
          <option value="replied">Replied</option>
        </select>
        <button
          className="adm-btn"
          onClick={() => {
            setOrder(order === "desc" ? "asc" : "desc");
            setPage(1);
          }}
        >
          <Clock size={15} /> {order === "desc" ? "Newest first" : "Oldest first"}
        </button>
      </div>

      {error && <div className="adm-error"><AlertCircle size={16} /> {error}</div>}

      <div className="adm-card adm-table-wrap">
        <table className="adm-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {data.items.length === 0 && (
              <tr>
                <td colSpan="4" className="adm-muted text-center py-8">
                  No messages found.
                </td>
              </tr>
            )}
            {data.items.map(m => (
              <Fragment key={m.id}>
                <tr className={`adm-row ${m.status}`} onClick={() => toggle(m)}>
                  <td><strong>{m.name}</strong></td>
                  <td>{m.email}</td>
                  <td>{new Date(m.created_at).toLocaleString()}</td>
                  <td>
                    <span className={`adm-badge ${m.status}`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      {m.status}
                    </span>
                  </td>
                </tr>
                {open === m.id && (
                  <tr className="adm-detail">
                    <td colSpan="4">
                      <p>{m.message}</p>
                      <ReplyBox call={call} message={m} onSent={load} />
                      <div className="adm-actions mt-3">
                        {m.status !== "replied" && (
                          <button className="adm-btn" onClick={() => setMsgStatus(m.id, "replied")}>
                            <Check size={14} /> Mark replied
                          </button>
                        )}
                        {m.status !== "unread" && (
                          <button className="adm-btn" onClick={() => setMsgStatus(m.id, "unread")}>
                            Mark unread
                          </button>
                        )}
                        <button className="adm-btn adm-danger" onClick={() => remove(m.id)}>
                          <Trash2 size={14} /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>

      <div className="adm-pager">
        <button className="adm-btn" disabled={page <= 1} onClick={() => setPage(page - 1)}>
          Previous
        </button>
        <span className="adm-muted">
          Page {page} of {data.pages} ({data.total} total)
        </span>
        <button className="adm-btn" disabled={page >= data.pages} onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
    </>
  );
}

const emptyProject = {
  name: "",
  category: "Full Stack",
  type: "",
  description: "",
  details: "",
  stack: "",
  github: "",
  live: "",
  image: "",
  sort_order: 0,
};

function Projects({ call }) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(null);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [toast, setToast] = useState("");

  const load = useCallback(() => call("/projects").then(setItems).catch(e => setError(e.message)), [call]);
  useEffect(() => { load(); }, [load]);

  const topRef = useRef(null);
  const reveal = () => setTimeout(() => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);

  const startNew = () => {
    setEditId(null);
    setError("");
    setForm({ ...emptyProject, sort_order: items.length + 1 });
    reveal();
  };

  const startEdit = p => {
    setEditId(p.id);
    setError("");
    setForm({
      ...p,
      details: Array.isArray(p.details) ? p.details.join("\n") : String(p.details || ""),
      stack: Array.isArray(p.stack) ? p.stack.join(", ") : String(p.stack || ""),
    });
    reveal();
  };

  const field = k => ({ value: form[k], onChange: e => setForm({ ...form, [k]: e.target.value }) });

  const [uploading, setUploading] = useState(false);
  const uploadImage = async e => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) return setError("Image must be under 3 MB.");
    setUploading(true);
    setError("");
    try {
      const { url } = await call("/upload/image", { method: "POST", body: { filename: file.name, data: await toBase64(file) } });
      setForm(f => ({ ...f, image: url }));
      setToast("Image uploaded successfully!");
      setTimeout(() => setToast(""), 4000);
    } catch (err) {
      setError(err.message);
    }
    setUploading(false);
  };

  const save = async e => {
    e.preventDefault();
    setSaving(true);
    setError("");
    const body = {
      ...form,
      details: String(form.details || "").split("\n").map(t => t.trim()).filter(Boolean),
      stack: String(form.stack || "").split(",").map(t => t.trim()).filter(Boolean),
      sort_order: parseInt(form.sort_order) || 0,
    };
    try {
      await call(editId ? `/projects/${editId}` : "/projects", { method: editId ? "PUT" : "POST", body });
      setSavedSuccess(true);
      await new Promise(r => setTimeout(r, 650));
      setSavedSuccess(false);
      setForm(null);
      load();
      setToast(`${editId ? "Updated" : "Saved"} project successfully!`);
      setTimeout(() => setToast(""), 4000);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const remove = async p => {
    if (!window.confirm(`Delete "${p.name}" permanently?`)) return;
    setDeletingId(p.id);
    try {
      await call(`/projects/${p.id}`, { method: "DELETE" });
      load();
      setToast(`Project "${p.name}" deleted.`);
      setTimeout(() => setToast(""), 4000);
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <>
      <OperationOverlay
        show={saving}
        success={savedSuccess}
        noun="project"
        title={editId ? "Updating project in database..." : "Publishing project to database..."}
        successTitle={editId ? "Project updated successfully!" : "Project published successfully!"}
      />
      <CyberToast message={toast} onClose={() => setToast("")} />

      <div className="adm-head" ref={topRef}>
        <h1>
          <FolderGit2 className="text-violet-400" size={26} /> Projects
        </h1>
        {!form && (
          <button className="adm-btn adm-primary" onClick={startNew}>
            <Plus size={16} /> Add project
          </button>
        )}
      </div>

      {error && <div className="adm-error"><AlertCircle size={16} /> {error}</div>}

      {form && (
        <SpotlightCard className="adm-card adm-form">
          <form onSubmit={save}>
            <h2>{editId ? "Edit project" : "New project"}</h2>
            <label>
              Title
              <input {...field("name")} maxLength={150} placeholder="e.g. Job Portal Application" required />
            </label>
            <div className="adm-two">
              <label>
                Category
                <select {...field("category")}>
                  <option>Frontend</option>
                  <option>Backend</option>
                  <option>Full Stack</option>
                </select>
              </label>
              <label>
                Type (small label)
                <input {...field("type")} placeholder="Full-stack web application" maxLength={100} />
              </label>
            </div>
            <label>
              Description
              <textarea {...field("description")} rows={3} maxLength={2000} placeholder="Brief summary of the application..." required />
            </label>
            <label>
              Highlights (one per line)
              <textarea {...field("details")} rows={4} placeholder="Architected RESTful APIs with Spring Boot&#10;Integrated JWT security..." />
            </label>
            <label>
              Tech stack (comma separated)
              <input {...field("stack")} placeholder="Java, Spring Boot, MySQL, REST APIs" />
            </label>
            <div className="adm-two">
              <label>
                GitHub link
                <input {...field("github")} placeholder="https://github.com/..." />
              </label>
              <label>
                Live link
                <input {...field("live")} placeholder="https://..." />
              </label>
            </div>
            <div className="adm-two">
              <label>
                Image (paste link, or upload below)
                <input {...field("image")} placeholder="https://... or /uploads/images/..." />
              </label>
              <label>
                Display order
                <input type="number" {...field("sort_order")} />
              </label>
            </div>
            <div className="adm-upload">
              <label className="adm-btn adm-primary">
                {uploading ? (
                  <>
                    <CyberSpinner size={14} /> Uploading...
                  </>
                ) : (
                  <>
                    <UploadCloud size={16} /> Upload cover image
                  </>
                )}
                <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" hidden disabled={uploading} onChange={uploadImage} />
              </label>
              {form.image && <img src={form.image} alt="Project preview" />}
            </div>
            <div className="adm-actions mt-2">
              <button type="submit" className="adm-btn adm-primary" disabled={saving}>
                {saving ? (
                  <>
                    <CyberSpinner size={15} /> Saving project...
                  </>
                ) : editId ? "Update project" : "Save project"}
              </button>
              <button type="button" className="adm-btn" onClick={() => setForm(null)} disabled={saving}>
                Cancel
              </button>
            </div>
          </form>
        </SpotlightCard>
      )}

      <div className="adm-card adm-table-wrap">
        <table className="adm-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Category</th>
              <th>Tech stack</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 && (
              <tr>
                <td colSpan="5" className="adm-muted text-center py-8">
                  No projects yet.
                </td>
              </tr>
            )}
            {items.map(p => (
              <tr key={p.id}>
                <td>{p.sort_order}</td>
                <td><strong>{p.name}</strong></td>
                <td>
                  <span className="adm-badge read">{p.category}</span>
                </td>
                <td>{(Array.isArray(p.stack) ? p.stack : []).join(", ")}</td>
                <td>
                  <div className="adm-actions">
                    <button className="adm-btn" onClick={() => startEdit(p)}>
                      <Edit3 size={14} /> Edit
                    </button>
                    <button className="adm-btn adm-danger" disabled={deletingId === p.id} onClick={() => remove(p)}>
                      {deletingId === p.id ? (
                        <>
                          <CyberSpinner size={13} /> Deleting...
                        </>
                      ) : (
                        <>
                          <Trash2 size={14} /> Delete
                        </>
                      )}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function CrudPage({ call, title, noun, endpoint, fields, columns, blank, toForm = i => i, toBody = f => f, icon: HeaderIcon = Cpu }) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(null);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [toast, setToast] = useState("");

  const load = useCallback(() => call(`/${endpoint}`).then(setItems).catch(e => setError(e.message)), [call, endpoint]);
  useEffect(() => { load(); }, [load]);

  const topRef = useRef(null);
  const reveal = () => setTimeout(() => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);

  const startNew = () => {
    setEditId(null);
    setError("");
    setForm({ ...blank, sort_order: items.length + 1 });
    reveal();
  };

  const startEdit = item => {
    setEditId(item.id);
    setError("");
    setForm(toForm(item));
    reveal();
  };

  const save = async e => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await call(editId ? `/${endpoint}/${editId}` : `/${endpoint}`, { method: editId ? "PUT" : "POST", body: toBody(form) });
      setSavedSuccess(true);
      await new Promise(r => setTimeout(r, 650));
      setSavedSuccess(false);
      setForm(null);
      load();
      setToast(`${editId ? "Updated" : "Saved"} ${noun} successfully!`);
      setTimeout(() => setToast(""), 4000);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const remove = async item => {
    if (!window.confirm(`Delete this ${noun} permanently?`)) return;
    setDeletingId(item.id);
    try {
      await call(`/${endpoint}/${item.id}`, { method: "DELETE" });
      load();
      setToast(`Deleted ${noun} successfully.`);
      setTimeout(() => setToast(""), 4000);
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <>
      <OperationOverlay
        show={saving}
        success={savedSuccess}
        noun={noun}
        title={editId ? `Updating ${noun} in database...` : `Saving ${noun} to database...`}
        successTitle={editId ? `Updated ${noun} successfully!` : `${noun.charAt(0).toUpperCase() + noun.slice(1)} saved successfully!`}
      />
      <CyberToast message={toast} onClose={() => setToast("")} />

      <div className="adm-head" ref={topRef}>
        <h1>
          <HeaderIcon className="text-violet-400" size={26} /> {title}
        </h1>
        {!form && (
          <button className="adm-btn adm-primary" onClick={startNew}>
            <Plus size={16} /> Add {noun}
          </button>
        )}
      </div>

      {error && <div className="adm-error"><AlertCircle size={16} /> {error}</div>}

      {form && (
        <SpotlightCard className="adm-card adm-form">
          <form onSubmit={save}>
            <h2>{editId ? `Edit ${noun}` : `New ${noun}`}</h2>
            {fields.map(f => (
              <label key={f.key}>
                {f.label}
                {f.type === "textarea" ? (
                  <textarea
                    rows={f.rows || 3}
                    value={form[f.key] ?? ""}
                    placeholder={f.placeholder}
                    required={f.required}
                    onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  />
                ) : f.type === "select" ? (
                  <select value={form[f.key] ?? ""} onChange={e => setForm({ ...form, [f.key]: e.target.value })}>
                    {f.options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                ) : (
                  <input
                    type={f.type || "text"}
                    value={form[f.key] ?? ""}
                    placeholder={f.placeholder}
                    required={f.required}
                    onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  />
                )}
              </label>
            ))}
            <div className="adm-actions mt-2">
              <button type="submit" className="adm-btn adm-primary" disabled={saving}>
                {saving ? (
                  <>
                    <CyberSpinner size={15} /> Saving {noun}...
                  </>
                ) : editId ? `Update ${noun}` : `Save ${noun}`}
              </button>
              <button type="button" className="adm-btn" onClick={() => setForm(null)} disabled={saving}>
                Cancel
              </button>
            </div>
          </form>
        </SpotlightCard>
      )}

      <div className="adm-card adm-table-wrap">
        <table className="adm-table">
          <thead>
            <tr>
              {columns.map(c => <th key={c.label}>{c.label}</th>)}
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1} className="adm-muted text-center py-8">
                  Nothing here yet.
                </td>
              </tr>
            )}
            {items.map(item => (
              <tr key={item.id}>
                {columns.map(c => <td key={c.label}>{c.render(item)}</td>)}
                <td>
                  <div className="adm-actions">
                    <button className="adm-btn" onClick={() => startEdit(item)}>
                      <Edit3 size={14} /> Edit
                    </button>
                    <button className="adm-btn adm-danger" disabled={deletingId === item.id} onClick={() => remove(item)}>
                      {deletingId === item.id ? (
                        <>
                          <CyberSpinner size={13} /> Deleting...
                        </>
                      ) : (
                        <>
                          <Trash2 size={14} /> Delete
                        </>
                      )}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function SkillsAdmin({ call }) {
  return (
    <CrudPage
      call={call}
      title="Skills"
      noun="skill category"
      endpoint="skills"
      icon={Cpu}
      blank={{ title: "", items: "", sort_order: 0 }}
      fields={[
        { key: "title", label: "Category name", required: true },
        { key: "items", label: "Skills (comma separated)", type: "textarea" },
        { key: "sort_order", label: "Display order", type: "number" },
      ]}
      columns={[
        { label: "#", render: i => i.sort_order },
        { label: "Category", render: i => <strong>{i.title}</strong> },
        { label: "Skills", render: i => (Array.isArray(i.items) ? i.items : []).join(", ") },
      ]}
      toForm={i => ({ ...i, items: (Array.isArray(i.items) ? i.items : []).join(", ") })}
      toBody={f => ({ ...f, items: String(f.items || "").split(",").map(t => t.trim()).filter(Boolean), sort_order: parseInt(f.sort_order) || 0 })}
    />
  );
}

const kindLabel = { degree: "Degree", course: "Course / certificate", achievement: "Achievement" };

function EducationAdmin({ call }) {
  return (
    <CrudPage
      call={call}
      title="Education & Achievements"
      noun="milestone"
      endpoint="education"
      icon={GraduationCap}
      blank={{ kind: "course", title: "", organization: "", place: "", date_text: "", description: "", link: "", sort_order: 0 }}
      fields={[
        { key: "kind", label: "Type", type: "select", options: Object.entries(kindLabel) },
        { key: "title", label: "Title (degree, course or achievement name)", required: true },
        { key: "organization", label: "Institution / organizer" },
        { key: "place", label: "Place" },
        { key: "date_text", label: "Date or year (for example 2026)" },
        { key: "description", label: "Description (one highlight per line)", type: "textarea" },
        { key: "link", label: "Link (certificate or publication DOI)", placeholder: "https://..." },
        { key: "sort_order", label: "Display order", type: "number" },
      ]}
      columns={[
        { label: "#", render: i => i.sort_order },
        { label: "Type", render: i => <span className="adm-badge read">{kindLabel[i.kind] || i.kind}</span> },
        { label: "Title", render: i => <strong>{i.title}</strong> },
        { label: "Institution", render: i => i.organization },
      ]}
      toForm={i => ({ ...i })}
      toBody={f => ({ ...f, sort_order: parseInt(f.sort_order) || 0 })}
    />
  );
}

function Resume({ call }) {
  const [info, setInfo] = useState(null);
  const [msg, setMsg] = useState({ text: "", bad: false });
  const [busy, setBusy] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const load = useCallback(() => call("/resume-info").then(setInfo).catch(e => setMsg({ text: e.message, bad: true })), [call]);
  useEffect(() => { load(); }, [load]);

  const upload = async e => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) return setMsg({ text: "File must be under 3 MB.", bad: true });
    setBusy(true);
    setMsg({ text: "", bad: false });
    try {
      await call("/upload/resume", { method: "POST", body: { filename: file.name, data: await toBase64(file) } });
      setUploadSuccess(true);
      await new Promise(r => setTimeout(r, 650));
      setUploadSuccess(false);
      setMsg({ text: "Resume updated successfully. The public 'Download CV' button now serves this file.", bad: false });
      load();
    } catch (err) {
      setMsg({ text: err.message, bad: true });
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <OperationOverlay
        show={busy}
        success={uploadSuccess}
        noun="resume"
        title="Uploading & processing resume..."
        successTitle="Resume uploaded successfully!"
      />

      <h1>
        <FileText className="text-violet-400" size={26} /> Resume Studio
      </h1>

      <SpotlightCard className="adm-card adm-form">
        {info ? (
          <div>
            <p className="text-base text-slate-200">
              Current file: <strong>{info.custom ? `Custom uploaded resume (.${info.ext})` : "Built-in resume (.docx)"}</strong>
            </p>
            <p className="adm-muted text-sm mt-1">
              Size: {Math.max(1, Math.round(info.size / 1024))} KB · Last updated: {new Date(info.updated).toLocaleDateString()}
            </p>
          </div>
        ) : (
          <p className="adm-muted">Loading resume status...</p>
        )}

        <div className="adm-actions mt-3">
          <label className="adm-btn adm-primary cursor-pointer">
            {busy ? (
              <>
                <CyberSpinner size={15} /> Uploading CV...
              </>
            ) : (
              <>
                <UploadCloud size={16} /> Upload new resume
              </>
            )}
            <input type="file" accept=".pdf,.docx,.doc" hidden disabled={busy} onChange={upload} />
          </label>
          <a className="adm-btn" href="/api/resume">
            <Download size={15} /> Download current
          </a>
        </div>

        <p className="adm-muted text-xs mt-2">
          Accepted formats: PDF, DOCX or DOC (up to 3 MB). Replacing the file updates the website's download link immediately.
        </p>

        {msg.text && (
          <div className={msg.bad ? "adm-error" : "adm-ok"} role="status">
            {msg.text}
          </div>
        )}
      </SpotlightCard>
    </>
  );
}

function ReplyBox({ call, message, onSent }) {
  const [replies, setReplies] = useState([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [aiBusy, setAiBusy] = useState(false);
  const [tone, setTone] = useState("professional");
  const [aiMeta, setAiMeta] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadReplies = useCallback(() => call(`/messages/${message.id}/replies`).then(setReplies).catch(() => {}), [call, message.id]);
  useEffect(() => { loadReplies(); }, [loadReplies]);

  const generateAiDraft = async () => {
    setAiBusy(true);
    setError("");
    setSuccess("");
    try {
      const data = await call(`/messages/${message.id}/ai-draft`, {
        method: "POST",
        body: { tone }
      });
      if (data?.draft) {
        setText(data.draft);
        setAiMeta({
          isAi: data.ai !== false,
          tone,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        });
      }
    } catch (err) {
      setError("AI generation failed: " + (err.message || "Please try again."));
    } finally {
      setAiBusy(false);
    }
  };

  const send = async e => {
    e.preventDefault();
    if (!text.trim()) return;
    setBusy(true);
    setError("");
    setSuccess("");
    try {
      await call(`/messages/${message.id}/reply`, { method: "POST", body: { body: text } });
      setSuccess(`Reply sent successfully to ${message.email}!`);
      setText("");
      setAiMeta(null);
      loadReplies();
      onSent();
      setTimeout(() => setSuccess(""), 6000);
    } catch (err) {
      setError(err.message || "Failed to send reply.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="adm-thread">
      {replies.map(r => (
        <div key={r.id} className={`adm-reply ${r.kind}`}>
          <small>{r.kind === "auto" ? "⚡ Automatic reply" : "👤 Your direct reply"} · {new Date(r.sent_at).toLocaleString()}</small>
          <p>{r.body}</p>
        </div>
      ))}

      {/* AI Assistant Toolbar */}
      <div className="adm-ai-bar">
        <div className="adm-ai-tones">
          <span style={{ fontSize: "0.8rem", color: "#94a3b8", display: "inline-flex", alignItems: "center", gap: 4 }}>
            <Wand2 size={13} style={{ color: "#a78bfa" }} /> AI Tone:
          </span>
          <button
            type="button"
            className={`adm-tone-btn ${tone === "professional" ? "active" : ""}`}
            onClick={() => setTone("professional")}
          >
            💼 Professional
          </button>
          <button
            type="button"
            className={`adm-tone-btn ${tone === "job" ? "active" : ""}`}
            onClick={() => setTone("job")}
          >
            🚀 Job Inquiry
          </button>
          <button
            type="button"
            className={`adm-tone-btn ${tone === "friendly" ? "active" : ""}`}
            onClick={() => setTone("friendly")}
          >
            💬 Friendly
          </button>
        </div>

        <button
          type="button"
          className="adm-ai-btn"
          onClick={generateAiDraft}
          disabled={aiBusy}
          title="Auto-generate a personalized contextual reply using Gemini AI"
        >
          {aiBusy ? (
            <>
              <CyberSpinner size={14} /> Drafting with Gemini AI...
            </>
          ) : (
            <>
              <Sparkles size={14} /> Auto-Generate Reply (AI)
            </>
          )}
        </button>
      </div>

      {aiMeta && (
        <div className="adm-ai-badge">
          <Sparkles size={12} />
          {aiMeta.isAi ? "Generated with Google Gemini AI" : "Generated with Smart Template"} ({aiMeta.tone} tone · {aiMeta.time}) — Feel free to review or customize before sending.
        </div>
      )}

      <form onSubmit={send} className="adm-replyform">
        <textarea
          rows={5}
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder={`Write an email reply to ${message.name}... or click "Auto-Generate Reply (AI)" above to draft one automatically.`}
          maxLength={5000}
        />

        <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center", gap: 10 }}>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <button
              type="submit"
              className="adm-btn adm-primary"
              disabled={busy || !text.trim()}
            >
              {busy ? (
                <>
                  <CyberSpinner size={15} /> Sending email...
                </>
              ) : (
                <>
                  <Send size={15} /> Send reply to {message.email}
                </>
              )}
            </button>
            {text && (
              <button
                type="button"
                className="adm-btn"
                style={{ fontSize: "0.82rem", padding: "8px 12px", background: "rgba(255,255,255,0.05)" }}
                onClick={() => { setText(""); setAiMeta(null); }}
              >
                Clear
              </button>
            )}
          </div>
          <span style={{ fontSize: "0.78rem", color: "#64748b" }}>
            {text.length}/5000 chars
          </span>
        </div>

        {error && <div className="adm-error"><AlertCircle size={15} /> {error}</div>}
        {success && <div className="adm-success-msg"><CheckCircle2 size={15} /> {success}</div>}
      </form>
    </div>
  );
}

function NotesAdmin({ call }) {
  return (
    <CrudPage
      call={call}
      title="Learning Notes"
      noun="note"
      endpoint="posts"
      icon={BookOpen}
      blank={{ title: "", body: "", tags: "", status: "published", learning_now: "yes" }}
      fields={[
        { key: "title", label: "Title", required: true, placeholder: "e.g. Building Scalable Microservices with Spring Boot" },
        { key: "body", label: "Note content (Markdown or plain text)", type: "textarea", rows: 8, required: true, placeholder: "Write your technical insights, architectural diagrams, key learnings..." },
        { key: "tags", label: "Tags (comma separated)", placeholder: "Java, Spring Boot, Architecture, Microservices" },
        { key: "status", label: "Status", type: "select", options: [["published", "Published (visible on website)"], ["draft", "Draft (hidden from portfolio)"]] },
        { key: "learning_now", label: "Show in 'Currently learning' highlights?", type: "select", options: [["yes", "Yes (Featured in 3D CardSwap)"], ["no", "No"]] },
      ]}
      columns={[
        { label: "Title", render: i => <strong>{i.title}</strong> },
        { label: "Status", render: i => (
          <span className={`adm-badge ${i.status === "published" ? "replied" : "read"}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-current" />
            {i.status}
          </span>
        )},
        { label: "Learning now", render: i => (i.learning_now ? <span className="text-violet-300 font-semibold">Yes</span> : "-") },
        { label: "Date", render: i => new Date(i.created_at).toLocaleDateString() },
      ]}
      toForm={i => ({
        ...i,
        tags: (Array.isArray(i.tags) ? i.tags : []).join(", "),
        learning_now: i.learning_now ? "yes" : "no"
      })}
      toBody={f => ({
        title: String(f.title || "").trim(),
        body: String(f.body || "").trim(),
        status: f.status || "published",
        tags: String(f.tags || "").split(",").map(t => t.trim()).filter(Boolean),
        learning_now: f.learning_now === "yes" || f.learning_now === true
      })}
    />
  );
}
