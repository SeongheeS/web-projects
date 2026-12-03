import { Link } from 'react-router';

export default function NotFound() {
    return (
        <main className="page">
            <h1>Page Not Found</h1>
            <Link to="/">Go Home</Link>
        </main>
    );
}