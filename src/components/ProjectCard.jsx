// src/components/ProjectCard.jsx
import { Box, Heading, Text, Button } from "@chakra-ui/react";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

export default function ProjectCard({ title, description, tags, onView }) {
  return (
    <MotionBox
      bg="white"
      _dark={{ bg: "gray.800" }}
      rounded="2xl"
      p={6}
      shadow="md"
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <Heading as="h3" size="lg" mb={2}>{title}</Heading>
      <Text color={{ base: "gray.700", _dark: "gray.300" }} mb={6}>{description}</Text>

      <Button onClick={onView} colorScheme="pink" variant="link">
        View →
      </Button>
    </MotionBox>
  );
}
