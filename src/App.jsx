import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import AdditionalWork from "./sections/AdditionalWork";
import Contact from "./sections/Contact";

function App() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden">
      <Navbar />
      <Hero />

      <div className="relative">
        <section id="about" className="section">
          <About />
        </section>

        <section id="skills" className="section">
          <Skills />
        </section>

        <section id="projects" className="section">
          <Projects />
        </section>

        <section id="additional-work" className="section">
          <AdditionalWork />
        </section>

        <section id="contact" className="section">
          <Contact />
        </section>
      </div>

      <footer className="border-t border-white/10 py-7 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Nitesh. Built with React.
      </footer>
    </main>
  );
}

export default App;
