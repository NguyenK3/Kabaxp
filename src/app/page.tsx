import Header_Client from "@/components/clients/organisms/Header";
import Hero from "@/components/clients/organisms/Hero";
import TimeLine from "@/components/clients/pages/TimeLine";
import CtaDashboardSection from "@/components/clients/organisms/CtaDashboardSection";
import FaqSection from "@/components/clients/organisms/FaqSection";
import TestimonialsSection from "@/components/clients/organisms/TestimonialsSection";
import CommunitySection from "@/components/clients/organisms/CommunitySection";
import Footer from "@/components/clients/organisms/Footer";

export default function Home() {
    return (
        <div>
            <main className={"box-border min-w-0 min-h-0 inset-0"}>
                <Header_Client></Header_Client>
                <section>
                    <Hero></Hero>
                </section>
                <section>
                    <TimeLine>
                    </TimeLine>
                </section>
                <section>
                    <CtaDashboardSection/>
                </section>
                <section>
                    <TestimonialsSection/>
                </section>
                <section>
                    <CommunitySection/>
                </section>
                <section>
                    <FaqSection/>
                </section>
                <section>
                    <Footer/>
                </section>
            </main>
        </div>
    );
}
