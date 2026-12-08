import Footer from "../components/Footer";
import Header from "../components/Header/Header";
import SelectedFeature from "../components/SelectedFeature";
import Sidebar from "../components/Sidebar";

function HomePage() {
  return (
    <div className="authenticated-layout">
      <Header />
      <div className="authenticated-layout__body">
        <Sidebar />
        <main className="authenticated-layout__main">
          <SelectedFeature />
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default HomePage;
