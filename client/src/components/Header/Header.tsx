import DevPlaceholder from "../DevPlaceholder";
import UserSection from "./HeaderUserSection/HeaderUserSection";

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
