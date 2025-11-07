import { Box } from "@chakra-ui/react";
import Header from "./components/Header";
import Landing from "./components/Landing";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import CustomCursor from "./components/CustomCursor";

export default function App() {
  return (
    <Box>
      <CustomCursor />
      <Header />
      <Landing />
      <Projects />
      <Contact />
    </Box>
  );
}
