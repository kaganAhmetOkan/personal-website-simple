import { Container } from "@radix-ui/themes";
import Hero from "@/components/Hero";
import About from "@/components/About";

export default function Home() {
  return (
    <Container asChild size={"4"}>
      <main>
        <Hero />
        <About />
      </main>
    </Container>
  );
}
