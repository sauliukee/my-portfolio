import { Box, Heading, Text, VStack, HStack, Tag, List, ListItem } from "@chakra-ui/react";
import { motion } from "framer-motion";

export default function CaseStudy({ project }) {
  if (!project?.caseStudy) return null;
  const { role, goal, tech, highlights, learning } = project.caseStudy;

  return (
    <Box py={10}>
      <Heading mb={4}>{project.title}</Heading>
      <Text mb={6} color="gray.600" fontSize="lg">{project.description}</Text>

      <VStack align="start" spacing={5}>
        <Box>
          <Heading size="md" mb={2}>🎯 Goal</Heading>
          <Text>{goal}</Text>
        </Box>

        <Box>
          <Heading size="md" mb={2}>🧰 Technologies Used</Heading>
          <HStack spacing={2} flexWrap="wrap">
            {tech.map((t) => <Tag key={t} colorScheme="pink">{t}</Tag>)}
          </HStack>
        </Box>

        <Box>
          <Heading size="md" mb={2}>🚀 Highlights</Heading>
          <List spacing={2} pl={4}>
            {highlights.map((h, i) => <ListItem key={i}>• {h}</ListItem>)}
          </List>
        </Box>

        <Box>
          <Heading size="md" mb={2}>💡 What I Learned</Heading>
          <Text>{learning}</Text>
        </Box>
      </VStack>
    </Box>
  );
}
