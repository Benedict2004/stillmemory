import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { CreatorCard } from "@/components/sections/CreatorCard";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-charcoal">
      <Header />
      <Hero />
      <main className="flex-1 px-4 pb-16 pt-2">
        <div className="max-w-6xl mx-auto">
          <CreatorCard />
        </div>
      </main>
    </div>
  );
}