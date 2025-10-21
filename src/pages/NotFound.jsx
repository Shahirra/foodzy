import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="p-6 text-center">
      <h1 className="text-4xl font-bold text-red-600 dark:text-red-400">404 - Page Not Found</h1>
      <p className="mt-2 text-gray-700 dark:text-gray-300">Oops! The page you're looking for doesn't exist.</p>
      <Link to="/" className="mt-4 inline-block text-pink-600 dark:text-pink-400 underline">Go back to Home</Link>
    </div>
  );
}
export default NotFound;
