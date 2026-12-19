import { Container } from "@radix-ui/themes";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";

export default function Home() {
  return (
    <Container asChild size={{ initial: "1", sm: "2", lg: "3" }} p={"1"}>
      <main>
        <Hero />
        <About />
        <Experience />
      </main>
    </Container>
  );
}
