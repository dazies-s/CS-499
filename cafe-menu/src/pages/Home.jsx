import { Link } from 'react-router';

export default function Home() {
  return (
    <div>
      <h2>Welcome to Campus Cafe</h2>
      <p>Fresh coffee and snacks between classes.</p>
      <Link to="/menu">Go to Menu</Link>
    </div>
  );
}