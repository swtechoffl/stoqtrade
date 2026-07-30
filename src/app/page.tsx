import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { FeaturedCourses } from "@/components/sections/featured-courses";
import { Mentors } from "@/components/sections/mentors";
import { Categories } from "@/components/sections/categories";
import { Features } from "@/components/sections/features";
import { Community } from "@/components/sections/community";
import { MobileApp } from "@/components/sections/mobile-app";
import { FAQ } from "@/components/sections/faq";
import { FinalCTA } from "@/components/sections/final-cta";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <FeaturedCourses />
        <Mentors />
        <Categories />
        <Features />
        <Community />
        <MobileApp />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
