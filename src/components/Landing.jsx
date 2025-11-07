import {
  Box, Button, Container, Heading, HStack, Text, VStack, useBreakpointValue,
} from "@chakra-ui/react";
import { Link as ScrollLink } from "react-scroll";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import ResponsiveAvatar from "./ResponsiveAvatar";
import { Stack } from "@chakra-ui/react";
import { FiDownload } from "react-icons/fi";

const MotionVStack = motion(VStack);

export default function Landing() {
  const { t, i18n } = useTranslation();
  const titleSize = useBreakpointValue({ base: "3xl", md: "5xl" });

  return (
    <Box as="section" id="landing" py={{ base: 12, md: 20 }}>
      <Container maxW="container.lg">
        <HStack
  align={{ base: "center", md: "start" }}
  spacing={{ base: 6, md: 10 }}
  flexDir={{ base: "column", md: "row" }}
  w="full"
>
  <ResponsiveAvatar
    src="/avatar.JPG"
    alt="Saulė Einikytė"
    size={{ base: "112px", md: "152px" }}
    fit="cover"
    position="50% 18%"
    bg="white"
    borderColor="brand.300"
    flexShrink={0}
  />

  <MotionVStack
    align="start"
    spacing={{ base: 4, md: 5 }}
    initial={{ opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.5 }}
    transition={{ duration: 0.5 }}
    maxW="container.md"
    w="full"
  >
    <Heading fontSize={titleSize} lineHeight="1.05" letterSpacing="-0.02em">
      {t("landing.hello")}{" "}
      <Box as="span" bgGradient="linear(to-r, brand.500, brand.300)" bgClip="text">
        Saulė Einikytė
      </Box>
    </Heading>

    <Text fontSize={{ base: "md", md: "lg" }} color={{ base: "gray.700", _dark: "gray.300" }}>
      {t("landing.role")}
    </Text>

    <Text fontSize={{ base: "md", md: "lg" }}>{t("landing.oneLiner")}</Text>

    {/* CTA mygtukai */}
    <Stack
      direction={{ base: "column", md: "row" }}
      spacing={3}
      pt={2}
      w="full"
      align={{ base: "stretch", md: "center" }}
    >
      {/* Primary – Projects */}
      <ScrollLink to="projects" smooth duration={500} offset={-80}>
        <Button
          size="lg"
          w={{ base: "100%", md: "auto" }}
          rounded="full"
          px={6}
          fontWeight="700"
          bgGradient="linear(to-r, brand.500, brand.400)"
          color="white"
          _hover={{ transform: "translateY(-1px)", filter: "brightness(1.05)" }}
          _active={{ transform: "translateY(0)" }}
          boxShadow="0 10px 30px rgba(255,94,149,.25)"
        >
          {t("landing.viewProjects")}
        </Button>
      </ScrollLink>

      {/* Secondary – Contact */}
      <ScrollLink to="contact" smooth duration={500} offset={-80}>
        <Button
          size="lg"
          w={{ base: "100%", md: "auto" }}
          rounded="full"
          px={6}
          variant="outline"
          borderWidth="2px"
          borderColor="brand.300"
          color={{ base: "brand.700", _dark: "brand.100" }}
          _hover={{ bg: "whiteAlpha.700", _dark: { bg: "whiteAlpha.200" } }}
        >
          {t("landing.contactMe")}
        </Button>
      </ScrollLink>

      {/* Tertiary – CV */}
      <Button
        as="a"
        href="/cv.pdf"
        download
        size="lg"
        w={{ base: "100%", md: "auto" }}
        rounded="full"
        px={6}
        leftIcon={<FiDownload />}
        variant="ghost"
        borderWidth="2px"
        borderColor="brand.200"
        color={{ base: "brand.800", _dark: "brand.100" }}
        _hover={{ bg: "whiteAlpha.700", _dark: { bg: "whiteAlpha.200" } }}
        aria-label={t("landing.ctaCV")}
      >
        {t("landing.ctaCV")}
      </Button>
    </Stack>

    <Text fontSize="sm" color={{ base: "gray.600", _dark: "gray.400" }}>
      {i18n.language === "lt"
        ? "Vilnius, Lietuva • Atvira pasiūlymams"
        : "Vilnius, Lithuania • Open to offers"}
    </Text>
  </MotionVStack>
</HStack>
      </Container>
    </Box>
  );
}
