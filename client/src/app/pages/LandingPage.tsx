import DevPlaceholder from "@/components/DevPlaceholder/DevPlaceholder";
import Footer from "@/components/Footer";
import Header from "@/components/Header/Header";
import "./LandingPage.css";

function LandingPage() {
	return (
		<div className="landing-layout">
			<Header />
			<main className="landing-layout__main">
				{/* TODO hero section */}
				{/* TODO features */}
				{/* TODO testimonials */}
				<DevPlaceholder text="LANDING PAGE" />
			</main>
			<Footer />
		</div>
	);
}

export default LandingPage;
