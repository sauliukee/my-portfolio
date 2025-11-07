import {
  Box, Container, Flex, HStack, IconButton, Text, Button, useColorModeValue,
} from "@chakra-ui/react";
import { Link as ScrollLink } from "react-scroll";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { useTranslation } from "react-i18next";
import useScroll from "../hooks/useScrollDirection";
import { SOCIALS } from "../data/social";
import ThemeToggle from "./ThemeToggle";

const MotionHeader = motion(Box);

const NavItem = ({ to, label }) => (
  <ScrollLink to={to} smooth duration={500} offset={-80} spy>
    {/* „pill“ su subtiliu hover fonu ir animuota apat. underline */}
    <Box
      as="button"
      position="relative"
      px={4}
      py={2}
      rounded="full"
      fontWeight="600"
      color={useColorModeValue("gray.700", "gray.100")}
      _hover={{ bg: useColorModeValue("blackAlpha.50", "whiteAlpha.100") }}
      transition="all .18s ease"
      _after={{
        content: '""',
        position: "absolute",
        left: 16,
        right: 16,
        bottom: 6,
        height: "2px",
        bg: "transparent",
        transition: "background-color .18s ease",
      }}
      _active={{ transform: "translateY(1px)" }}
      className="nav-item"
    >
      {label}
    </Box>
  </ScrollLink>
);

export default function Header() {
  const { direction, atTop } = useScroll({ threshold: 14 });
  const { i18n, t } = useTranslation();
  const hidden = !atTop && direction === "down";

  const glassBg = useColorModeValue("surfaceGlass", "surfaceGlass");
  const ring = useColorModeValue("hairline", "hairline");

  const switchLang = () => i18n.changeLanguage(i18n.language === "lt" ? "en" : "lt");

  return (
    <MotionHeader
      as="header"
      position="sticky"
      top="0"
      zIndex="1000"
      bg={glassBg}
      backdropFilter="saturate(180%) blur(10px)"
      style={{ willChange: "transform, opacity" }}
      initial={{ y: 0, opacity: 1 }}
      animate={{ y: hidden ? -80 : 0, opacity: hidden ? 0.98 : 1 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
    >
      {/* plona gradientinė „hairline“ apačioje vietoj ryškaus border */}
      <Box
        position="absolute"
        bottom="0"
        left="0"
        right="0"
        h="1px"
        bgGradient={useColorModeValue(
          "linear(to-r, transparent, blackAlpha.200, transparent)",
          "linear(to-r, transparent, whiteAlpha.300, transparent)"
        )}
      />

      <Container maxW="container.lg" py={3}>
        <Flex align="center" justify="space-between" gap={4}>
          <Text fontWeight="800" letterSpacing="-0.02em">Saulė Einikytė</Text>

          <HStack as="nav" gap={2} display={{ base: "none", md: "flex" }}>
            <NavItem to="landing" label={t("nav.home")} />
            <NavItem to="projects" label={t("nav.projects")} />
            <NavItem to="contact" label={t("nav.contact")} />
          </HStack>

          {/* dešinė – „pill“ grupė */}
          <HStack
            gap={1}
            p="4px"
            rounded="full"
            border="1px solid"
            borderColor={ring}
            bg={useColorModeValue("whiteAlpha.600", "blackAlpha.400")}
            backdropFilter="blur(8px)"
          >
            <IconButton aria-label="GitHub" icon={<FaGithub />} variant="ghost" as="a" href={SOCIALS.github} target="_blank" />
            <IconButton aria-label="LinkedIn" icon={<FaLinkedin />} variant="ghost" as="a" href={SOCIALS.linkedin} target="_blank" />
            <IconButton aria-label="Email" icon={<MdEmail />} variant="ghost" as="a" href={SOCIALS.email} />
            <ThemeToggle />
            <Button onClick={switchLang} size="sm" variant="outline" rounded="full" px={4}>
              {i18n.language === "lt" ? "EN" : "LT"}
            </Button>
          </HStack>
        </Flex>
      </Container>
    </MotionHeader>
  );
}
