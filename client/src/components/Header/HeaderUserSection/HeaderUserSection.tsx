import { useAuth } from "../../../auth/useAuth";
import SignedInUserSection from "./SignedInUserSection";
import SignedOutUserSection from "./SignedOutUserSection";

function HeaderUserSection() {
  const { isDemoSession, session } = useAuth();

  return session || isDemoSession ? (
    <SignedInUserSection />
  ) : (
    <SignedOutUserSection />
  );
}

export default HeaderUserSection;
