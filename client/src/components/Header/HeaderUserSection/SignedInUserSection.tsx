import { useState } from "react";
import { useAuth } from "../../../auth/useAuth";
import { useNavigate } from "react-router-dom";

function SignedInUserSection() {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          void signOut()
            .then(() => navigate("/", { replace: true }))
            .catch((signOutError: unknown) => {
              setError(
                signOutError instanceof Error
                  ? signOutError.message
                  : "No se pudo cerrar la sesión.",
              );
            });
        }}
      >
        Logout
      </button>
      {error && <p role="alert">{error}</p>}
    </>
  );
}

export default SignedInUserSection;
