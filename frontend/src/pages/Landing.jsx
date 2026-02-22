import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Mentors from "../components/Mentors";
import Benefits from "../components/Benefits";
import Footer from "../components/Footer";

export default function Landing() {
  return (
    <div className="antialiased scroll-smooth">
      <Navbar />
      <Hero />
      <Stats />
      <Mentors />
      <Benefits />
      <div className="py-24 bg-white text-center">
        <h3 className="text-3xl font-black mb-6">Ready to build the future?</h3>
        <a href="/signup" className="px-10 py-5 bg-indigo-600 text-white rounded-2xl font-black shadow-2xl shadow-indigo-200 hover:scale-105 transition-all inline-block">
          Get Started for Free
        </a>
      </div>
      <Footer />
    </div>
  );
}

