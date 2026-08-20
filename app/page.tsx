import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechStack from "@/components/TechStack";
import Workflow from "@/components/Workflow";
import StudentInfo from "@/components/StudentInfo";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-bg text-ink">
      <Navbar />
      <Hero />
      <TechStack />
      <Workflow />
      <StudentInfo />
      <Footer />
    </main>
  );
}
