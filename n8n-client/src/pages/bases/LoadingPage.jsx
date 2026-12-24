import { LoaderCircle } from "lucide-react";

export const LoadingPage = () => (
  <div className="loading-page" role="status" aria-label="Loading">
    <LoaderCircle className="auth-form__spinner" size={36} />
  </div>
);
