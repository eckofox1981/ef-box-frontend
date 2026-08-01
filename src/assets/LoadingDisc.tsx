import "../styles/loading-disc.css";

interface LoadingDiscProps {
  loading: boolean;
}

export function LoadingDisc({ loading }: LoadingDiscProps) {
  if (!loading) return null;

  return (
    <div className="loading-disc-container">
      <svg
        className="loading-disc"
        viewBox="0 0 50 50"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          className="loading-disc-ring"
          cx="25"
          cy="25"
          r="20"
          fill="none"
          strokeWidth="4"
        />
      </svg>
    </div>
  );
}
