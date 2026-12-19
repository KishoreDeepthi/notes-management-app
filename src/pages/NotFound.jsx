import EmptyState from "../components/EmptyState.jsx";

export default function NotFound() {
  return (
    <EmptyState
      title="404 - Page not found"
      message="The page you are looking for does not exist."
      actionLabel="Go to notes"
      actionTo="/"
    />
  );
}
