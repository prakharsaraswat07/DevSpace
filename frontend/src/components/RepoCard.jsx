import { Link } from 'react-router-dom';
import { Star, GitFork, CircleDot } from 'lucide-react';
export default function RepoCard({ repo }) {
  const owner = repo.owner?.username || 'you';
  return <article className="repo-card"><div className="repo-title"><Link to={`/repo/${owner}/${repo.name}`}>{owner} / <b>{repo.name}</b></Link><span className="pill">{repo.visibility}</span></div><p>{repo.description || 'No description provided.'}</p><div className="repo-meta"><span><i className="language-dot"/>{repo.language || 'Other'}</span><span><Star size={14}/>{repo.starCount ?? repo.stars?.length ?? 0}</span><span><CircleDot size={14}/> Updated {new Date(repo.updatedAt).toLocaleDateString()}</span></div></article>;
}
