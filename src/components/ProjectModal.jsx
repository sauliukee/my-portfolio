// src/components/ProjectModal.jsx
import {
  Badge, Box, Button, HStack, IconButton, Image, Modal, ModalBody,
  ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay,
  Stack, Text
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { FiGithub, FiExternalLink, FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function ProjectModal({ project, isOpen, onClose }) {
  if (!project) return null;

  const imgs = project.images || [];
  const [idx, setIdx] = useState(0);

  // kai keičiasi projektas, grįžtam į pirmą vaizdą
  useEffect(() => setIdx(0), [project]);

  const len = Math.max(imgs.length, 1);
  const next = () => setIdx((i) => (i + 1) % len);
  const prev = () => setIdx((i) => (i - 1 + len) % len);

  // karuselę slepiam tik Call Center Virtualization projekte
  const hideCarousel = project.title === "Call Center Virtualization";
  const showCarousel = !hideCarousel && imgs.length > 0;

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl" motionPreset="slideInBottom">
      <ModalOverlay />
      <ModalContent rounded="2xl" overflow="hidden">
        <ModalHeader fontWeight="bold">{project.title}</ModalHeader>
        <ModalCloseButton />

        <ModalBody>
          {/* Screenshot carousel (nerodyti, jei Call Center Virtualization) */}
          {showCarousel && (
            <Box position="relative" mb={4}>
              <Image
                src={imgs[idx] || "/projects/placeholder.webp"}
                alt={`${project.title} screenshot ${idx + 1}`}
                rounded="lg"
                w="100%"
                h="auto"
                loading="lazy"
                shadow="md"
              />

              {imgs.length > 1 && (
                <>
                  <IconButton
                    aria-label="Previous"
                    icon={<FiChevronLeft />}
                    position="absolute"
                    top="50%"
                    left="3"
                    transform="translateY(-50%)"
                    onClick={prev}
                    size="lg"
                    bg={{ base: "pink.50", _dark: "whiteAlpha.200" }}
                    color={{ base: "pink.600", _dark: "white" }}
                    borderWidth="2px"
                    borderColor={{ base: "pink.200", _dark: "whiteAlpha.300" }}
                    rounded="full"
                    shadow="md"
                    _hover={{ bg: "pink.100", color: "pink.700" }}
                    _active={{ bg: "pink.200" }}
                    _focusVisible={{ boxShadow: "0 0 0 3px rgba(236,72,153,0.35)" }}
                  />

                  <IconButton
                    aria-label="Next"
                    icon={<FiChevronRight />}
                    position="absolute"
                    top="50%"
                    right="3"
                    transform="translateY(-50%)"
                    onClick={next}
                    size="lg"
                    bg={{ base: "pink.50", _dark: "whiteAlpha.200" }}
                    color={{ base: "pink.600", _dark: "white" }}
                    borderWidth="2px"
                    borderColor={{ base: "pink.200", _dark: "whiteAlpha.300" }}
                    rounded="full"
                    shadow="md"
                    _hover={{ bg: "pink.100", color: "pink.700" }}
                    _active={{ bg: "pink.200" }}
                    _focusVisible={{ boxShadow: "0 0 0 3px rgba(236,72,153,0.35)" }}
                  />
                </>
              )}
            </Box>
          )}

          <Text mb={3}>{project.description}</Text>

          {/* Tech tags */}
          <HStack spacing={2} mb={4} flexWrap="wrap">
            {(project.caseStudy?.tech || project.tags || []).map((t) => (
              <Badge
                key={t}
                colorScheme="pink"
                variant="subtle"
                px={2}
                py={1}
                rounded="full"
              >
                {t}
              </Badge>
            ))}
          </HStack>

          {/* Role, Goal, Highlights */}
          {project.caseStudy && (
            <Stack spacing={2} fontSize="sm" color="gray.700" _dark={{ color: "gray.300" }}>
              <Text>
                <strong>Role:</strong> {project.caseStudy.role}
              </Text>
              <Text>
                <strong>Goal:</strong> {project.caseStudy.goal}
              </Text>

              {project.caseStudy.highlights && (
                <Box>
                  <Text fontWeight="semibold" mb={1}>Highlights:</Text>
                  {/* be bulletų – brūkšneliai */}
                  <Stack spacing={1} pl={2}>
                    {project.caseStudy.highlights.map((h, i) => (
                      <Text key={i}>– {h}</Text>
                    ))}
                  </Stack>
                </Box>
              )}

              {project.caseStudy.learning && (
                <Text>
                  <strong>What I learned:</strong> {project.caseStudy.learning}
                </Text>
              )}
            </Stack>
          )}
        </ModalBody>

        <ModalFooter>
          <HStack spacing={3}>
            {project.live && (
              <Button
                as="a"
                href={project.live}
                target="_blank"
                leftIcon={<FiExternalLink />}
                colorScheme="pink"
              >
                Live
              </Button>
            )}
            {project.code && (
              <Button
                as="a"
                href={project.code}
                target="_blank"
                variant="outline"
                colorScheme="pink"
                leftIcon={<FiGithub />}
              >
                Code
              </Button>
            )}
            <Button onClick={onClose} variant="ghost">
              Close
            </Button>
          </HStack>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
