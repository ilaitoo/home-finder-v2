import AboutUs from "@/components/Home/AboutUs";
import CustomerTestimonials from "@/components/Home/CustomerTestimonials";
import FeaturedProperties from "@/components/Home/FeaturedProperties";
import Footer from "@/components/Home/Footer";
import Hero from "@/components/Home/Hero";
import WhyChooseHomeFinder from "@/components/Home/WhyChooseHomeFinder";

export default function Home() {
  return (
    <div>
      <section>
        <Hero />
      </section>
      <section className="mt-[120px]">
        <FeaturedProperties />
      </section>
      <section className="mt-[120px]">
        <WhyChooseHomeFinder />
      </section>
      <section className="mt-[120px]">
        <AboutUs />
      </section>
      <section className="mt-[120px]">
        <CustomerTestimonials />
      </section>
      <section className="mt-[120px]">
        <Footer />
      </section>
    </div>
  );
}
