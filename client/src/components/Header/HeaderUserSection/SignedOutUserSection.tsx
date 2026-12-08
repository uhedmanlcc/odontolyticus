import { useAuth } from "../../../auth/useAuth";
import { useNavigate } from "react-router-dom";

function SignedOutUserSection() {
  const navigate = useNavigate();
  const { startDemoSession } = useAuth();

  return (
    <button
      onClick={() => {
        startDemoSession();
        navigate("/home");
      }}
    >
      Login
    </button>
  );
}

export default SignedOutUserSection;
