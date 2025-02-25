import Books from "@/components/Books";
import HeroSection from "@/components/Hero";


export default function Home() {
  return (
    <div className="mx-auto max-w-7xl">
      <HeroSection />
      <div className="max-h-full bg-gradient-to-tl from-blue-900">
        <div className="mx-auto max-w-7xl">
          {" "}
          <Books />
        </div>
      </div>
    </div>
  );
}
