import DefensibleProcess from "@/components/DefensibleProcess";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import Lifecycle from "@/components/Lifecycle";

import Logos from "@/components/Logos";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <main className="relative w-full min-h-screen bg-canvas">
      {/* Hero contains its own 3D visual and Grid */}
      <Hero />

      {/* These sections will now have a clean bg-canvas background */}
      <Logos />
      <Lifecycle />
      <Features />
      <DefensibleProcess />
      <Testimonials />
      <Pricing />
    </main>
  );
}
