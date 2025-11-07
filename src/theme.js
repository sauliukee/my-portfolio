import { extendTheme } from "@chakra-ui/react";

const brand = {
  50:"#FFF5F9",100:"#FFE3EE",200:"#FFC5DD",300:"#FFA3C8",
  400:"#FF7AAD",500:"#FF5E95",600:"#E04682",700:"#BF366B",
  800:"#9F2D5A",900:"#7A2446",
};

const theme = extendTheme({
  config: { initialColorMode: "system", useSystemColorMode: true },
  colors: { brand },
  fonts: { heading: "Inter, system-ui", body: "Inter, system-ui" },

  // 👇 semantiniai tonai, kad būtų vienoda išvaizda light/dark
  semanticTokens: {
    colors: {
      surfaceGlass: { default: "whiteAlpha.70", _dark: "blackAlpha.50" },
      hairline:     { default: "blackAlpha.100", _dark: "whiteAlpha.200" },
      textMuted:    { default: "gray.600", _dark: "gray.300" },
      cardBg:       { default: "white", _dark: "gray.900" },
    }
  },

  styles: {
  global: (props) => ({
    "html, body, #root": {
      height: "100%",
      bg: props.colorMode === "dark" ? "#121212" : "brand.100",
      color: props.colorMode === "dark" ? "gray.100" : "gray.800",
      transition: "background-color 0.3s ease, color 0.3s ease",
    },
    "::selection": {
      background: props.colorMode === "dark" ? "brand.500" : "brand.200",
      color: props.colorMode === "dark" ? "#fff" : "inherit",
    },
    a: {
      color: props.colorMode === "dark" ? "brand.400" : "brand.600",
      _hover: { color: props.colorMode === "dark" ? "brand.300" : "brand.400" },
    },
    button: {
      transition: "all 0.2s ease",
    },
  }),
},


  components: {
  Container: { baseStyle: { px: { base: 4, md: 6 } } },
  Button: {
    baseStyle: {
      borderRadius: "full",
      fontWeight: 700,
      transition: "all 0.2s ease",
    },
    variants: {
      solid: (props) => ({
        bg: props.colorMode === "dark" ? "brand.400" : "brand.500",
        color: "white",
        _hover: {
          bg: props.colorMode === "dark" ? "brand.300" : "brand.400",
          transform: "translateY(-1px)",
        },
      }),
      outline: (props) => ({
        borderColor: props.colorMode === "dark" ? "brand.400" : "brand.500",
        color: props.colorMode === "dark" ? "brand.300" : "brand.600",
        _hover: {
          bg: props.colorMode === "dark" ? "whiteAlpha.200" : "whiteAlpha.800",
        },
      }),
    },
  },
  Box: {
    variants: {
      card: (props) => ({
        bg: props.colorMode === "dark" ? "gray.800" : "white",
        borderColor: props.colorMode === "dark" ? "gray.700" : "whiteAlpha.900",
      }),
    },
  },
},

});

export default theme;
