import DevPlaceholder from "@/components/DevPlaceholder";
import UserSection from "@/components/Header/HeaderUserSection/HeaderUserSection";

function Header() {
	return (
		<header>
			<DevPlaceholder text="HEADER">
				<UserSection />
			</DevPlaceholder>
		</header>
	);
}

export default Header;
