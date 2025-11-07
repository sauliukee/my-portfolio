// src/components/ResponsiveAvatar.jsx
import { Box, Image } from "@chakra-ui/react";

export default function ResponsiveAvatar({
  src = "/avatar.png",
  alt = "Avatar",
  size = { base: "96px", md: "128px" },
  fit = "contain",      // "contain" nieko nekirpa; "cover" užpildo, gali kirpti
  position = "50% 50%", // naudingas kai fit="cover"
  bg = "brand.50",
  borderColor = "brand.200",
}) {
  return (
    <Box
      boxSize={size}
      borderRadius="full"
      overflow="hidden"
      border="4px solid"
      borderColor={borderColor}
      boxShadow="lg"
      bg={bg}
      flex="0 0 auto"
    >
      <Image
        src={src}
        alt={alt}
        w="100%"
        h="100%"
        objectFit={fit}
        objectPosition={position}
      />
    </Box>
  );
}
