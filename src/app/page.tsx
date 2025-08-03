import Header_Client from "@/components/clients/organisms/home/Header";
import Hero from "@/components/clients/organisms/home/Hero";
import TimeLine from "@/components/clients/pages/home/TimeLine";
import CtaDashboardSection from "@/components/clients/organisms/home/CtaDashboardSection";
import FaqSection from "@/components/clients/organisms/home/FaqSection";
import TestimonialsSection from "@/components/clients/organisms/home/TestimonialsSection";
import CommunitySection from "@/components/clients/organisms/home/CommunitySection";
import Footer from "@/components/clients/organisms/home/Footer";

export default function Home() {
  return (
    <div>
      <main className={"inset-0 box-border min-h-0 min-w-0"}>
        <Header_Client></Header_Client>
        <section>
          <Hero></Hero>
        </section>
        <section>
          <TimeLine></TimeLine>
        </section>
        <section>
          <CtaDashboardSection />
        </section>
        <section>
          <TestimonialsSection />
        </section>
        <section>
          <CommunitySection />
        </section>
        <section>
          <FaqSection />
        </section>
        <section>
          <Footer />
        </section>
      </main>
    </div>
  );
}
