import Footer from "../components/Footer";
import Header from "../components/Header/Header";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

function HomePage() {
  return (
    <div className="authenticated-layout">
      <Header />
      <div className="authenticated-layout__body">
        <Sidebar />
        <main className="authenticated-layout__main">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default HomePage;
