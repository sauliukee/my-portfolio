import { IconButton, useColorMode } from "@chakra-ui/react";
import { MdDarkMode, MdLightMode } from "react-icons/md";

export default function ThemeToggle() {
  const { colorMode, toggleColorMode } = useColorMode();
  const isDark = colorMode === "dark";
  return (
    <IconButton
      onClick={toggleColorMode}
      aria-label="Perjungti temą"
      variant="ghost"
      icon={isDark ? <MdLightMode /> : <MdDarkMode />}
    />
  );
}
