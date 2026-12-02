import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import NewRepo from './pages/NewRepo';
import Repo from './pages/Repo';
import Profile from './pages/Profile';
export default function App(){
 return <Layout><Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/login" element={<Auth mode="login"/>}/>
  <Route path="/register" element={<Auth mode="register"/>}/>
  <Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>}/>
  <Route path="/new" element={<ProtectedRoute><NewRepo/></ProtectedRoute>}/>
  <Route path="/repo/:owner/:name" element={<Repo/>}/>
  <Route path="/u/:username" element={<Profile/>}/>
  <Route path="*" element={<main className="container page empty"><h1>404</h1><p>Page not found.</p></main>}/>
 </Routes></Layout>;
}
