import { useRouteError, isRouteErrorResponse } from "react-router-dom";

export function RouteErrorFallback() {
  const error = useRouteError();

  let message = "Something went wrong";

  if (isRouteErrorResponse(error)) {
    message = error.statusText || message;
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <div className="p-6 text-center space-y-4">
      <h2 className="text-lg font-semibold text-red-500">
        Unexpected Application Error
      </h2>

      <p className="text-sm text-gray-500">{message}</p>
    </div>
  );
}
