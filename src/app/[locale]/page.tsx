import { Suspense } from "react";
import { Container } from "@radix-ui/themes";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import LandingDataListSkeleton from "@/components/common/LandingDataListSkeleton";

export default function Home() {
  return (
    <Container asChild size={{ initial: "1", sm: "2" }} p={"3"}>
      <main>
        <Hero />
        <About />
        <Suspense fallback={<LandingDataListSkeleton />}>
          <Experience />
        </Suspense>
        <Suspense fallback={<LandingDataListSkeleton />}>
          <Projects />
        </Suspense>
        <Suspense fallback={<LandingDataListSkeleton />}>
          <Education />
        </Suspense>
        <Suspense fallback={<LandingDataListSkeleton />}>
          <Contact />
        </Suspense>
      </main>
    </Container>
  );
}
