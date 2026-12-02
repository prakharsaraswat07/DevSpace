import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Github, Search, Plus, LogOut, Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
export default function Layout({ children }) {
  const { user, logout } = useAuth(); const navigate = useNavigate(); const [q, setQ] = useState('');
  return <><header className="topbar"><div className="top-left"><Link to="/" className="brand"><Github size={30}/><b>DevHub</b></Link><form className="search" onSubmit={e => {e.preventDefault(); navigate(`/?q=${encodeURIComponent(q)}`)}}><Search size={16}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search repositories..." /></form></div><nav>{user ? <><NavLink to="/">Explore</NavLink><NavLink to="/dashboard">Dashboard</NavLink><Link to="/new" className="icon-btn" title="New repository"><Plus size={18}/></Link><Link to={`/u/${user.username}`} className="avatar">{user.username[0].toUpperCase()}</Link><button className="icon-btn" onClick={()=>{logout();navigate('/')}} title="Sign out"><LogOut size={18}/></button></> : <><Link to="/login">Sign in</Link><Link className="btn small" to="/register">Sign up</Link></>}</nav></header>{children}<footer>© {new Date().getFullYear()} DevHub · Built with the MERN stack</footer></>;
}
