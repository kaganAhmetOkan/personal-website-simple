import { Container } from "@radix-ui/themes";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Education from "@/components/Education";

export default function Home() {
  return (
    <Container asChild size={{ initial: "1", sm: "2" }} p={"1"}>
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Education />
      </main>
    </Container>
  );
}
