import Header_Client from "@/components/clients/organisms/Header";
import Hero from "@/components/clients/organisms/Hero";
import TimeLine from "@/components/clients/pages/TimeLine";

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
            </main>
        </div>
    );
}
