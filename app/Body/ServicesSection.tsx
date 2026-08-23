'use client';

import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import servicesData from "../data.json";
import { useLanguage } from "../context/LanguageContext";
import { createTheme, ThemeProvider } from '@mui/material/styles';
import photo1 from "../Photos/photo1.jpg";
import photo2 from "../Photos/photo2.jpg";
import photo3 from "../Photos/photo3.jpg";
import photo4 from "../Photos/photo4.jpg";
import photo5 from "../Photos/photo5.jpg";

const photoMap: Record<string, string> = {
  photo1: photo1.src,
  photo2: photo2.src,
  photo3: photo3.src,
  photo4: photo4.src,
  photo5: photo5.src,
};

const ka_theme = createTheme({
  typography: {
    fontFamily: '"bpg_banner_caps", "Roboto", "Helvetica", "Arial", sans-serif',
  },
});




interface ServiceText {
  title: string;
  description: string;
  buttonText: string;
}

interface Service {
  id: string;
  image: string;
  buttonLink: string;
  en: ServiceText;
  ka: ServiceText;
}

const ACCENT = "#4055a5";

function useScrollFade(enabled: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!enabled) return;

    const node = ref.current;
    if (!node) return;

    const handleScroll = () => {
      const rect = node.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const start = windowHeight * 0.95; // fade starts as the card enters the viewport
      const end = windowHeight * 0.55; // fully visible once it reaches ~55% up the screen
      const raw = (start - rect.top) / (start - end);
      setProgress(Math.min(Math.max(raw, 0), 1));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [enabled]);

  // When animation is disabled (desktop), always render fully visible
  // regardless of whatever scroll progress was last computed while enabled.
  return { ref, progress: enabled ? progress : 1 };
}

const ServiceCard = ({ service, animate }: { service: Service; animate: boolean }) => {
  const { ref, progress } = useScrollFade(animate);
  const { lang } = useLanguage();
  const text = service[lang];

  const fadeSx = {
    opacity: progress,
    transform: `translateY(${(1 - progress) * 32}px)`,
    transition: "opacity 0.1s linear, transform 0.1s linear",
  };

  return (
    <Box ref={ref}>
      <Card
        elevation={0}
        sx={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
          backgroundColor: "transparent",
        }}
      >
        <CardMedia
          component="img"
          image={photoMap[service.image]}
          alt={text.title}
          sx={{
            aspectRatio: "1 / 1",
            objectFit: "cover",
            borderRadius: 0,
            ...fadeSx,
          }}
        />

        <CardContent
          sx={{
            px: 0,
            pt: 3,
            pb: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            flexGrow: 1,
            ...fadeSx,
          }}
        >
          <Typography
            component="h3"
            sx={{
              fontWeight: 700,
              fontSize: "1.05rem",
              letterSpacing: "0.02em",
              color: ACCENT,
              textTransform: "uppercase",
              pb: 1,
              mb: 2,
              borderBottom: `2px solid ${ACCENT}`,
            }}
          >
            {text.title}
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "text.secondary",
              lineHeight: 1.7,
              mb: 3,
              maxWidth: 340,
            }}
          >
            {text.description}
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

const ServicesSection: React.FC = () => {
  const services: Service[] = servicesData.services;
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <ThemeProvider theme={ka_theme}>
      <Box component="section" sx={{ py: { xs: 6, md: 10 } }}>
        <Container maxWidth={false}
          sx={{
            maxWidth: "2100px",
            mx: "auto",
            px: { xs: 2, md: 4 },
          }}>
          <Grid container spacing={{ xs: 5, md: 6 }}>
            {services.map((service) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={service.id}>
                <ServiceCard service={service} animate={isMobile} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </ThemeProvider>
  );
};

export default ServicesSection;
