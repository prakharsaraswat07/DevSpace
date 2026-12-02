import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Github } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
export default function Auth({ mode }) {
 const register=mode==='register'; const [form,setForm]=useState({name:'',username:'',email:'',password:''}); const [error,setError]=useState(''); const [busy,setBusy]=useState(false); const {login}=useAuth(); const nav=useNavigate();
 const change=e=>setForm({...form,[e.target.name]:e.target.value});
 const submit=async e=>{e.preventDefault();setError('');setBusy(true);try{await login(form,mode);nav('/dashboard')}catch(err){setError(err.response?.data?.message||'Something went wrong')}finally{setBusy(false)}};
 return <main className="auth-wrap"><div className="auth-card"><Github size={38}/><h1>{register?'Create your account':'Sign in to DevHub'}</h1><p className="muted">{register?'Join the developer community.':'Welcome back. Continue building.'}</p>{error&&<div className="alert">{error}</div>}<form onSubmit={submit} className="form">{register&&<><label>Full name<input name="name" value={form.name} onChange={change} required placeholder="Your name"/></label><label>Username<input name="username" value={form.username} onChange={change} required minLength="3" placeholder="your-username"/></label></>}<label>Email address<input name="email" type="email" value={form.email} onChange={change} required placeholder="you@example.com"/></label><label>Password<input name="password" type="password" value={form.password} onChange={change} required minLength="8" placeholder="At least 8 characters"/></label><button className="btn full" disabled={busy}>{busy?'Please wait…':register?'Create account':'Sign in'}</button></form><p className="auth-switch">{register?'Already have an account?':'New to DevHub?'} <Link to={register?'/login':'/register'}>{register?'Sign in':'Create an account'}</Link></p></div></main>;
}
