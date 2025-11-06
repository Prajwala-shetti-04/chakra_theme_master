import React, { useState } from "react";
import { Box, Container } from "@chakra-ui/react";
import Header from "../components/Header";
import WebinarHero from "../components/samples/WebinarHero";
import WhyUsHero from "../components/samples/WhyusHero";

export default function Test1() {
  const [themeName, setThemeName] = useState("forest");
  console.log("Current theme:", themeName); // Add this line


  return (
    <Container maxW="6xl">
      <Header themeName={themeName} setThemeName={setThemeName} />
      <Box>
        <WebinarHero></WebinarHero>
        <WhyUsHero></WhyUsHero>
      </Box>
    </Container>
  );
}
