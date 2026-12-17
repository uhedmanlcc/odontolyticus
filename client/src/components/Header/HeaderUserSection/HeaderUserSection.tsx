import { useAuth } from "@/features/auth";
import SignedInUserSection from "@/components/Header/HeaderUserSection/SignedInUserSection";
import SignedOutUserSection from "@/components/Header/HeaderUserSection/SignedOutUserSection";

function HeaderUserSection() {
	const { isDemoSession, session } = useAuth();

	return session || isDemoSession ? <SignedInUserSection /> : <SignedOutUserSection />;
}

export default HeaderUserSection;
