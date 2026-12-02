import { useEffect,useState } from 'react';
import { Link } from 'react-router-dom';
import { BookMarked, Star, GitBranch, Plus, UserRound } from 'lucide-react';
import api from '../api'; import { useAuth } from '../context/AuthContext'; import RepoCard from '../components/RepoCard';
export default function Dashboard(){
 const {user}=useAuth(); const [repos,setRepos]=useState([]); const [err,setErr]=useState('');
 const load=()=>api.get('/repos').then(r=>setRepos(r.data.filter(x=>x.owner?._id===user.id||x.owner?.username===user.username))).catch(e=>setErr(e.message));
 useEffect(()=>{load()},[]);
 return <main className="container page"><div className="page-title"><div><div className="eyebrow">YOUR WORKSPACE</div><h1>Welcome back, {user?.name?.split(' ')[0]}</h1><p className="muted">Manage your projects and keep building.</p></div><Link className="btn" to="/new"><Plus size={17}/> New repository</Link></div><div className="stats-grid"><div className="stat"><BookMarked/><b>{repos.length}</b><span>Repositories</span></div><div className="stat"><Star/><b>{repos.reduce((n,r)=>n+(r.starCount||0),0)}</b><span>Total stars</span></div><div className="stat"><GitBranch/><b>{repos.filter(r=>r.visibility==='public').length}</b><span>Public projects</span></div><div className="stat"><UserRound/><b>@{user?.username}</b><span>Your profile</span></div></div><div className="section-heading"><div><h2>Your repositories</h2><p className="muted">Projects you've created.</p></div></div>{err&&<div className="alert">{err}</div>}{repos.length?<div className="repo-list">{repos.map(r=><RepoCard key={r._id} repo={r}/>)}</div>:<div className="empty"><BookMarked size={30}/><h3>Your workspace is ready</h3><p>Create a repository to start sharing your work.</p><Link className="btn small" to="/new">Create your first repository</Link></div>}</main>;
}
