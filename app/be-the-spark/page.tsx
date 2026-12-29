import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { BeTheSpark } from "@/components/be-the-spark/be-the-spark";

export default function BeTheSparkPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main id="main-content" className="flex-1 pt-16">
        <BeTheSpark />
      </main>
      <Footer />
    </div>
  );
}
