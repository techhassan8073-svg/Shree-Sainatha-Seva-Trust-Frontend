import { Link } from 'react-router-dom';
import { DiyaLogo } from '../components/Ornaments.jsx';

export default function NotFound() {
  return (
    <div className="notfound">
      <DiyaLogo size={72} />
      <h1>404</h1>
      <p>This page could not be found.</p>
      <Link className="btn btn--gold" to="/">Om Sai Ram — go home</Link>
    </div>
  );
}
