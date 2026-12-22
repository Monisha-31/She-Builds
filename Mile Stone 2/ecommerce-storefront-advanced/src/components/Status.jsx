export function Loader() {
  return <p className="status" role="status">Loading...</p>;
}

export function ErrorMessage({ message }) {
  return (
    <p className="status status-error" role="alert">
      Something went wrong: {message}. Please check your connection and try again.
    </p>
  );
}
