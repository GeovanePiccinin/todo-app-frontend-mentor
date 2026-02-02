import type { FallbackProps } from "react-error-boundary";

export function ErrorFallback({ error, resetErrorBoundary }: FallbackProps) {
  const errorMessage = error instanceof Error ? error.message : String(error);

  console.log("Error no ErrorFallback: " + error);
  return (
    <div className="p-6 text-center space-y-4">
      <h2 className="text-lg font-semibold text-red-500">
        Something went wrong
      </h2>

      <p className="text-sm text-gray-500">{errorMessage}</p>

      <button
        onClick={resetErrorBoundary}
        className="px-4 py-2 rounded bg-blue-500 text-white"
      >
        Try again
      </button>
    </div>
  );
}
