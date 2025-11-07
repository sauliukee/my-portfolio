// src/components/Projects.jsx
import { Container, Heading, SimpleGrid } from "@chakra-ui/react";
import { useState } from "react";
import { PROJECTS } from "../data/projects";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const [open, setOpen] = useState(null); // project or null

  return (
    <section id="projects">
      <Container maxW="container.lg" py={{ base: 16, md: 24 }}>
        <Heading mb={{ base: 6, md: 8 }}>Projects</Heading>
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={{ base: 4, md: 6 }}>
          {PROJECTS.map((p) => (
            <ProjectCard
              key={p.id}
              {...p}
              onView={() => setOpen(p)}
            />
          ))}
        </SimpleGrid>
      </Container>

      <ProjectModal
        project={open}
        isOpen={Boolean(open)}
        onClose={() => setOpen(null)}
      />
    </section>
  );
}
