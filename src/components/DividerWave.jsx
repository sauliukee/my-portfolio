import { Box } from "@chakra-ui/react";
export default function DividerWave() {
  return (
    <Box
      h="1px"
      my={{ base: 8, md: 12 }}
      bgGradient={{
        base: "linear(to-r, transparent, blackAlpha.200, transparent)",
        _dark: "linear(to-r, transparent, whiteAlpha.300, transparent)"
      }}
    />
  );
}
