import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useNavigate } from "react-router-dom";

import Navbar from './components/Navbar'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import ElectionsPage from './pages/ElectionsPage'
import NotFound from './pages/NotFound'
import PrivateRoute from './components/PrivateRoute'

// Single-file React + Tailwind frontend prototype for College ERP
// - Default export: App
// - Tailwind utility classes used (no import needed here in canvas preview)
// - Mock state/localStorage used where backend would normally be required
// - Replace mock functions with real API calls when integrating

function useAuth() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("erp_user")) || null;
    } catch { return null; }
  });
  const login = (email) => {
    // Restrict to college email domain (example: college.edu)
    const allowedDomain = "college.edu"; // <-- change to your college domain
    if (!email.endsWith(`@${allowedDomain}`)) throw new Error(`Use your college email (@${allowedDomain})`);
    const u = { email, name: email.split('@')[0], role: email.includes('admin') ? 'admin' : 'student' };
    localStorage.setItem("erp_user", JSON.stringify(u));
    setUser(u);
  };
  const logout = () => { localStorage.removeItem("erp_user"); setUser(null); };
  return { user, login, logout };
}

function AppShell({ children, user, logout }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="font-bold text-xl">College ERP</div>
          <nav className="hidden md:flex gap-2 text-sm text-gray-600">
            <Link to="/" className="px-2 py-1 rounded hover:bg-gray-100">Dashboard</Link>
            <Link to="/elections" className="px-2 py-1 rounded hover:bg-gray-100">Elections</Link>
            <Link to="/booking" className="px-2 py-1 rounded hover:bg-gray-100">Facilities</Link>
            <Link to="/applications" className="px-2 py-1 rounded hover:bg-gray-100">Applications</Link>
            <Link to="/health" className="px-2 py-1 rounded hover:bg-gray-100">Health & Leave</Link>
            <Link to="/cheating" className="px-2 py-1 rounded hover:bg-gray-100">Academic Integrity</Link>
            <Link to="/complaints" className="px-2 py-1 rounded hover:bg-gray-100">Complaints</Link>
            <Link to="/budget" className="px-2 py-1 rounded hover:bg-gray-100">Budget</Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <div className="text-sm text-gray-700">{user.name} <span className="text-xs text-gray-400">({user.role})</span></div>
              <button className="btn border px-3 py-1 rounded text-sm" onClick={logout}>Logout</button>
            </>
          ) : (
            <Link to="/login" className="btn border px-3 py-1 rounded text-sm">Login</Link>
          )}
        </div>
      </header>
      <main className="p-6">{children}</main>
    </div>
  );
}

// ---------- Login ----------
function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();
  const submit = (e) => {
    e.preventDefault();
    try {
      onLogin(email.trim().toLowerCase());
      navigate('/');
    } catch (e) { setErr(e.message); }
  };
  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">College Login</h2>
      <form onSubmit={submit} className="space-y-3">
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@college.edu" className="w-full border rounded px-3 py-2"/>
        {err && <div className="text-red-500 text-sm">{err}</div>}
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Login</button>
          <button type="button" onClick={()=>{setEmail('student1@college.edu')}} className="px-4 py-2 border rounded">Demo student</button>
          <button type="button" onClick={()=>{setEmail('admin@college.edu')}} className="px-4 py-2 border rounded">Demo admin</button>
        </div>
      </form>
    </div>
  );
}

// ---------- Dashboard ----------
function Dashboard() {
  const stats = {
    elections: 2,
    bookings: 5,
    pendingApplications: 3,
    complaints: 4,
  };
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="col-span-2 bg-white p-6 rounded shadow">
        <h3 className="text-lg font-semibold">Welcome to the College ERP Dashboard</h3>
        <p className="text-sm text-gray-600 mt-2">Quick access to elections, bookings, applications, health & leave, complaints, and budgets.</p>
        <div className="grid grid-cols-2 gap-4 mt-6">
          <Card title="Active Elections" value={stats.elections} link="/elections" />
          <Card title="Facility Bookings" value={stats.bookings} link="/booking" />
          <Card title="Pending Applications" value={stats.pendingApplications} link="/applications" />
          <Card title="Open Complaints" value={stats.complaints} link="/complaints" />
        </div>
      </div>
      <div className="bg-white p-6 rounded shadow">
        <h4 className="font-semibold">Notifications</h4>
        <ul className="mt-4 text-sm text-gray-700 space-y-2">
          <li>New booking request awaiting approval</li>
          <li>2 students reported sick today</li>
          <li>Budget report uploaded by Finance department</li>
        </ul>
      </div>
    </div>
  );
}
function Card({title, value, link}){
  return (
    <Link to={link} className="p-4 border rounded hover:shadow flex items-center justify-between">
      <div>
        <div className="text-sm text-gray-500">{title}</div>
        <div className="text-2xl font-bold">{value}</div>
      </div>
      <div className="text-xs text-blue-600">Open</div>
    </Link>
  );
}

// ---------- Student Election System ----------
function Elections() {
  // mock data
  const [elections, setElections] = useState(()=> JSON.parse(localStorage.getItem('erp_elections')|| '[]'));
  const [selected, setSelected] = useState(null);
  useEffect(()=> localStorage.setItem('erp_elections', JSON.stringify(elections)), [elections]);

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2 bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">Elections</h3>
        {elections.length===0 && <div className="text-sm text-gray-500">No active elections — admin can create one.</div>}
        <ul className="space-y-3 mt-3">
          {elections.map((e, i)=> (
            <li key={i} className="p-3 border rounded flex justify-between items-center">
              <div>
                <div className="font-medium">{e.title}</div>
                <div className="text-xs text-gray-500">{e.description}</div>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1 border rounded" onClick={()=>setSelected(e)}>Open</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <ElectionCreate onCreate={(ev)=> setElections(prev=>[...prev, ev])} />
        {selected && <ElectionDetails election={selected} onClose={()=>setSelected(null)} onUpdate={(u)=>{
          setElections(prev=> prev.map(p=> p.id===u.id?u:p));
        }} />}
      </div>
    </div>
  );
}
function ElectionCreate({onCreate}){
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const submit = ()=>{
    if(!title) return;
    const id = Date.now().toString();
    onCreate({id, title, description: desc, candidates: [], votes: {}, started: false});
    setTitle(''); setDesc('');
  };
  return (
    <div>
      <h4 className="font-semibold mb-2">Create Election</h4>
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" className="w-full border rounded px-3 py-2 mb-2" />
      <textarea value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Description" className="w-full border rounded px-3 py-2 mb-2" />
      <div className="flex gap-2">
        <button onClick={submit} className="px-3 py-1 bg-green-600 text-white rounded">Create</button>
      </div>
    </div>
  );
}
function ElectionDetails({election, onClose, onUpdate}){
  const [candidateName, setCandidateName] = useState('');
  const addCandidate = ()=>{
    if(!candidateName) return;
    const c = { id: Date.now().toString(), name: candidateName, profile: '' };
    const updated = {...election, candidates: [...election.candidates, c]};
    onUpdate(updated);
    setCandidateName('');
  };
  const start = ()=> onUpdate({...election, started: true});
  return (
    <div className="mt-4">
      <div className="flex justify-between items-center">
        <div>
          <div className="font-semibold">{election.title}</div>
          <div className="text-xs text-gray-500">{election.description}</div>
        </div>
        <div>
          <button onClick={onClose} className="px-2 py-1 border rounded">Close</button>
        </div>
      </div>
      <div className="mt-3">
        <h5 className="font-medium">Candidates</h5>
        <ul className="space-y-2 mt-2">
          {election.candidates.map(c=> (
            <li key={c.id} className="p-2 border rounded flex justify-between items-center">
              <div>
                <div className="font-medium">{c.name}</div>
                <div className="text-xs text-gray-500">{c.profile}</div>
              </div>
            </li>
          ))}
        </ul>
        <div className="flex gap-2 mt-3">
          <input value={candidateName} onChange={e=>setCandidateName(e.target.value)} className="border px-2 py-1 rounded" placeholder="Candidate name" />
          <button onClick={addCandidate} className="px-3 py-1 border rounded">Add</button>
          <button onClick={start} className="px-3 py-1 bg-blue-600 text-white rounded">Start Election</button>
        </div>
      </div>
    </div>
  );
}

// ---------- Automated Health & Leave Notifications ----------
function HealthNotifications(){
  const [records, setRecords] = useState(()=> JSON.parse(localStorage.getItem('erp_health')||'[]'));
  useEffect(()=> localStorage.setItem('erp_health', JSON.stringify(records)), [records]);
  const reportSick = (name)=> setRecords(prev=> [{id:Date.now(), name, type:'sick', time: new Date().toISOString()}, ...prev]);
  const reportLeave = (name)=> setRecords(prev=> [{id:Date.now(), name, type:'left', time: new Date().toISOString()}, ...prev]);

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2 bg-white p-4 rounded shadow">
        <h3 className="font-semibold">Health & Leave Notifications</h3>
        <div className="mt-4 space-y-2">
          {records.map(r=> (
            <div key={r.id} className="p-3 border rounded flex justify-between">
              <div>
                <div className="font-medium">{r.name}</div>
                <div className="text-xs text-gray-500">{r.type} • {new Date(r.time).toLocaleString()}</div>
              </div>
              <div className="text-sm text-gray-600">Notified</div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <h4 className="font-semibold">Quick Report</h4>
        <div className="mt-3 flex flex-col gap-2">
          <button onClick={()=>reportSick('Student A')} className="px-3 py-2 bg-yellow-400 rounded">Report Sick (send email to coordinator)</button>
          <button onClick={()=>reportLeave('Student B')} className="px-3 py-2 bg-red-400 rounded">Report Left Campus (notify parent)</button>
        </div>
      </div>
    </div>
  );
}

// ---------- Campus Facility Booking System ----------
function Booking(){
  const [bookings, setBookings] = useState(()=> JSON.parse(localStorage.getItem('erp_booking')||'[]'));
  const [resources] = useState(["Auditorium","Conference Room","Basketball Court","Lab 101"]);
  useEffect(()=> localStorage.setItem('erp_booking', JSON.stringify(bookings)), [bookings]);
  const requestBooking = (resource, date)=>{
    const b = { id:Date.now(), resource, date, status:'pending', requestedBy: 'student1' };
    setBookings(prev=>[b,...prev]);
  };
  const approve = (id)=> setBookings(prev=> prev.map(b=> b.id===id?{...b,status:'approved'}:b));
  const deny = (id)=> setBookings(prev=> prev.map(b=> b.id===id?{...b,status:'denied'}:b));

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2 bg-white p-4 rounded shadow">
        <h3 className="font-semibold">Facility Bookings</h3>
        <table className="w-full mt-4 text-sm">
          <thead className="text-left text-xs text-gray-500">
            <tr><th>Resource</th><th>Date</th><th>Status</th><th>Action</th></tr>
          </thead>
          <tbody>
            {bookings.map(b=> (
              <tr key={b.id} className="border-t">
                <td className="py-2">{b.resource}</td>
                <td>{b.date}</td>
                <td>{b.status}</td>
                <td>
                  {b.status==='pending' && (
                    <div className="flex gap-2">
                      <button onClick={()=>approve(b.id)} className="px-2 py-1 border rounded">Approve</button>
                      <button onClick={()=>deny(b.id)} className="px-2 py-1 border rounded">Deny</button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <h4 className="font-semibold">Request Booking</h4>
        <BookingForm resources={resources} onRequest={requestBooking} />
      </div>
    </div>
  );
}
function BookingForm({resources, onRequest}){
  const [resource, setResource] = useState(resources[0]);
  const [date, setDate] = useState('');
  return (
    <div className="flex flex-col gap-2">
      <select value={resource} onChange={e=>setResource(e.target.value)} className="border rounded px-2 py-1">
        {resources.map(r=> <option key={r} value={r}>{r}</option>)}
      </select>
      <input type="date" value={date} onChange={e=>setDate(e.target.value)} className="border rounded px-2 py-1" />
      <button onClick={()=>onRequest(resource, date)} className="px-3 py-2 bg-blue-600 text-white rounded">Request</button>
    </div>
  );
}

// ---------- Transparent Application & Approval System ----------
function Applications(){
  const [apps, setApps] = useState(()=> JSON.parse(localStorage.getItem('erp_apps')||'[]'));
  useEffect(()=> localStorage.setItem('erp_apps', JSON.stringify(apps)), [apps]);
  const submitApp = (type, title)=>{
    const a = { id:Date.now(), type, title, status:'submitted', timeline:[{at:new Date().toISOString(), by:'student', note:'submitted'}] };
    setApps(prev=>[a,...prev]);
  };
  const advance = (id, newStatus)=> setApps(prev=> prev.map(a=> a.id===id?{...a, status:newStatus, timeline:[...a.timeline, {at:new Date().toISOString(), by:'admin', note:newStatus}]}:a));

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2 bg-white p-4 rounded shadow">
        <h3 className="font-semibold">Applications</h3>
        <ul className="space-y-3 mt-3">
          {apps.map(a=> (
            <li key={a.id} className="p-3 border rounded">
              <div className="flex justify-between"><div className="font-medium">{a.title}</div><div className="text-xs text-gray-500">{a.type}</div></div>
              <div className="text-sm text-gray-600">Status: {a.status}</div>
              <div className="mt-2 text-xs text-gray-400">Timeline:</div>
              <ul className="text-xs text-gray-500 mt-1">
                {a.timeline.map((t,i)=> <li key={i}>{new Date(t.at).toLocaleString()} — {t.by}: {t.note}</li>)}
              </ul>
              <div className="mt-2">
                {a.status==='submitted' && <button onClick={()=>advance(a.id,'approved')} className="px-2 py-1 border rounded mr-2">Approve</button>}
                {a.status!=='denied' && <button onClick={()=>advance(a.id,'denied')} className="px-2 py-1 border rounded">Deny</button>}
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <h4 className="font-semibold">Submit Application</h4>
        <AppForm onSubmit={submitApp} />
      </div>
    </div>
  );
}
function AppForm({onSubmit}){
  const [type, setType] = useState('event');
  const [title, setTitle] = useState('');
  return (
    <div className="flex flex-col gap-2">
      <select value={type} onChange={e=>setType(e.target.value)} className="border rounded px-2 py-1">
        <option value="event">Event</option>
        <option value="budget">Budget</option>
        <option value="sponsorship">Sponsorship</option>
      </select>
      <input value={title} onChange={e=>setTitle(e.target.value)} className="border rounded px-2 py-1" placeholder="Title" />
      <button onClick={()=>{onSubmit(type,title); setTitle('');}} className="px-3 py-2 bg-green-600 text-white rounded">Submit</button>
    </div>
  );
}

// ---------- Academic Integrity & Cheating Record System ----------
function CheatingRecords(){
  // NOTE: This feature exposes personally-identifying disciplinary details.
  // In real deployments consider legal/privacy review and access controls.
  const [records, setRecords] = useState(()=> JSON.parse(localStorage.getItem('erp_cheating')||'[]'));
  useEffect(()=> localStorage.setItem('erp_cheating', JSON.stringify(records)), [records]);
  const add = (name, reason, proof)=> setRecords(prev=> [{id:Date.now(), name, reason, proof, date: new Date().toISOString()}, ...prev]);
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold">Academic Integrity Records</h3>
      <CheatForm onAdd={add} />
      <ul className="mt-4 space-y-3">
        {records.map(r=> (
          <li key={r.id} className="p-3 border rounded">
            <div className="font-medium">{r.name}</div>
            <div className="text-xs text-gray-500">{new Date(r.date).toLocaleString()}</div>
            <div className="mt-2 text-sm">Reason: {r.reason}</div>
            <div className="text-sm text-gray-600">Proof: {r.proof}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
function CheatForm({onAdd}){
  const [name,setName]=useState('');
  const [reason,setReason]=useState('');
  const [proof,setProof]=useState('');
  return (
    <div className="mt-3 grid grid-cols-1 md:grid-cols-4 gap-2">
      <input className="border px-2 py-1" value={name} onChange={e=>setName(e.target.value)} placeholder="Student name" />
      <input className="border px-2 py-1" value={reason} onChange={e=>setReason(e.target.value)} placeholder="Reason" />
      <input className="border px-2 py-1" value={proof} onChange={e=>setProof(e.target.value)} placeholder="Proof (link/notes)" />
      <div className="flex gap-2">
        <button onClick={()=>{onAdd(name,reason,proof); setName(''); setReason(''); setProof('');}} className="px-3 py-1 bg-red-600 text-white rounded">Add Record</button>
      </div>
    </div>
  );
}

// ---------- Anonymous Complaint System ----------
function Complaints(){
  // Anonymous complaints stored and visible to all; identity reveal only by majority board vote simulated here.
  const [complaints, setComplaints] = useState(()=> JSON.parse(localStorage.getItem('erp_complaints')||'[]'));
  useEffect(()=> localStorage.setItem('erp_complaints', JSON.stringify(complaints)), [complaints]);
  const submit = (text)=> setComplaints(prev=> [{id:Date.now(), text, revealed:false, votesToReveal:0}, ...prev]);
  const voteReveal = (id)=> setComplaints(prev=> prev.map(c=> c.id===id?{...c, votesToReveal: c.votesToReveal+1, revealed: c.votesToReveal+1>=3?true:c.revealed}:c));

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2 bg-white p-4 rounded shadow">
        <h3 className="font-semibold">Anonymous Complaints (moderated)</h3>
        <ul className="mt-3 space-y-3">
          {complaints.map(c=> (
            <li key={c.id} className="p-3 border rounded">
              <div className="text-sm">{c.text}</div>
              <div className="text-xs text-gray-500 mt-2">Reveal votes: {c.votesToReveal} {c.revealed && <span className="text-red-500 ml-2">Identity revealed</span>}</div>
              <div className="mt-2"><button onClick={()=>voteReveal(c.id)} className="px-2 py-1 border rounded">Board Vote to Reveal</button></div>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <h4 className="font-semibold">Submit Anonymous</h4>
        <ComplaintForm onSubmit={submit} />
      </div>
    </div>
  );
}
function ComplaintForm({onSubmit}){
  const [text, setText] = useState('');
  return (
    <div>
      <textarea value={text} onChange={e=>setText(e.target.value)} className="w-full border px-2 py-1" placeholder="Write complaint (anonymous)"></textarea>
      <div className="flex gap-2 mt-2">
        <button onClick={()=>{onSubmit(text); setText('');}} className="px-3 py-2 bg-yellow-500 rounded">Submit</button>
      </div>
    </div>
  );
}

// ---------- Transparent College Budget & Sponsorship Tracking ----------
function Budget(){
  const [items, setItems] = useState(()=> JSON.parse(localStorage.getItem('erp_budget')||'[]'));
  useEffect(()=> localStorage.setItem('erp_budget', JSON.stringify(items)), [items]);
  const add = (title, amount, proof)=> setItems(prev=> [{id:Date.now(), title, amount, proof, date: new Date().toISOString()}, ...prev]);
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold">Budget & Sponsorships</h3>
      <BudgetForm onAdd={add} />
      <ul className="mt-4 space-y-3">
        {items.map(i=> (
          <li key={i.id} className="p-3 border rounded">
            <div className="flex justify-between items-center">
              <div>
                <div className="font-medium">{i.title}</div>
                <div className="text-xs text-gray-500">{new Date(i.date).toLocaleString()}</div>
              </div>
              <div className="text-sm">₹{i.amount}</div>
            </div>
            <div className="text-sm text-gray-600 mt-2">Proof: {i.proof}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
function BudgetForm({onAdd}){
  const [title,setTitle]=useState('');
  const [amount,setAmount]=useState('');
  const [proof,setProof]=useState('');
  return (
    <div className="mt-3 grid grid-cols-1 md:grid-cols-4 gap-2">
      <input value={title} onChange={e=>setTitle(e.target.value)} className="border px-2 py-1" placeholder="Title" />
      <input value={amount} onChange={e=>setAmount(e.target.value)} className="border px-2 py-1" placeholder="Amount" />
      <input value={proof} onChange={e=>setProof(e.target.value)} className="border px-2 py-1" placeholder="Proof link or notes" />
      <div className="flex gap-2"><button onClick={()=>{onAdd(title,amount,proof); setTitle(''); setAmount(''); setProof('');}} className="px-3 py-1 bg-green-600 text-white rounded">Add</button></div>
    </div>
  );
}

// ---------- App Router & Export ----------
export default function App(){
  const auth = useAuth();
  return (
    <Router>
      <AppShell user={auth.user} logout={auth.logout}>
        <Routes>
          <Route path="/login" element={ auth.user ? <Navigate to="/"/> : <Login onLogin={auth.login} /> } />
          <Route path="/" element={ auth.user ? <Dashboard/> : <Navigate to="/login"/> } />
          <Route path="/elections" element={ auth.user ? <Elections/> : <Navigate to="/login"/> } />
          <Route path="/health" element={ auth.user ? <HealthNotifications/> : <Navigate to="/login"/> } />
          <Route path="/booking" element={ auth.user ? <Booking/> : <Navigate to="/login"/> } />
          <Route path="/applications" element={ auth.user ? <Applications/> : <Navigate to="/login"/> } />
          <Route path="/cheating" element={ auth.user ? <CheatingRecords/> : <Navigate to="/login"/> } />
          <Route path="/complaints" element={ auth.user ? <Complaints/> : <Navigate to="/login"/> } />
          <Route path="/budget" element={ auth.user ? <Budget/> : <Navigate to="/login"/> } />
          <Route path="*" element={<div>Page not found</div>} />
        </Routes>
      </AppShell>
    </Router>
  );
}

/*
Integration notes (copy into your project README):
- This is a single-file prototype. For production:
  - split components into separate files
  - replace localStorage with secure backend APIs and authentication (SAML/OAuth with college email provider)
  - enforce access control (admins vs students) server-side
  - for Academic Integrity records and Anonymous complaints review legal/privacy/compliance before publishing identifying information
  - hook automated emails to an email service (SendGrid, SMTP) from backend – never send critical emails from client-side JS
  - add server-side audit logs and rate limiting
*/
