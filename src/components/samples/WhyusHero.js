import React from 'react';
import { Box, Container, Heading, Text, VStack, useTheme } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { useBrandTheme } from '../UIProvider';

const MotionBox = motion(Box);

const WhyUsHero = ({ data }) => {
  const { themeName } = useBrandTheme();
  const theme = useTheme();

  const defaultData = {
    title: "Why 150+ Students Trust Us",
    subtitle: "We're not just teachers—we're practitioners who've built real products and shaped careers."
  };

  const displayData = data || defaultData;

  // Theme-specific configurations
  const themeConfig = {
    forest: {
      bg: 'brand.700',
      gradient: 'linear(to-br, green.600, green.800)',
    },
    sunrise: {
      bg: 'brand.600', 
      gradient: 'linear(to-br, orange.500, orange.700)',
    },
    ojasamirai: {
      bg: 'brand.700',
      gradient: 'linear(to-br, blue.700, blue.900)',
    }
  };

  const currentThemeConfig = themeConfig[themeName] || themeConfig.ojasamirai;

  return (
    <Box
      position="relative"
      bg={currentThemeConfig.bg}
      bgGradient={currentThemeConfig.gradient}
      color="white"
    >
      <Container maxW="container.xl" py={{ base: 20, md: 28 }}>
        <MotionBox
          textAlign="center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <VStack spacing={8} align="center" textAlign="center">
            <Heading
              as="h1"
              fontSize={{ base: '4xl', md: '5xl', lg: '6xl' }}
              lineHeight="1.1"
              maxW="4xl"
              fontFamily={theme.fonts?.heading}
            >
              {displayData.title}
            </Heading>
            <Text
              fontSize={{ base: 'xl', md: '2xl' }}
              color="whiteAlpha.900"
              maxW="3xl"
              lineHeight="1.6"
              fontFamily={theme.fonts?.body}
            >
              {displayData.subtitle}
            </Text>
          </VStack>
        </MotionBox>
      </Container>
    </Box>
  );
};

export default WhyUsHero;