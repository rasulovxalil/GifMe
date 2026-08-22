import React from "react";
import {
  Box,
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
} from "@mui/material";
import servicesData from "../data.json";

interface Service {
  id: string;
  title: string;
  image: string;
  description: string;
  buttonText: string;
  buttonLink: string;
}

const ACCENT = "#C8102E";

const ServiceCard = ({ service }: { service: Service }) => (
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
      image={service.image}
      alt={service.title}
      sx={{
        aspectRatio: "1 / 1",
        objectFit: "cover",
        borderRadius: 0,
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
        {service.title}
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
        {service.description}
      </Typography>

      <Button
        variant="outlined"
        href={service.buttonLink}
        sx={{
          mt: "auto",
          mb: 4,
          borderColor: "grey.400",
          color: "text.primary",
          borderRadius: 0,
          px: 3,
          py: 1,
          fontSize: "0.75rem",
          letterSpacing: "0.08em",
          "&:hover": {
            borderColor: ACCENT,
            color: ACCENT,
            backgroundColor: "transparent",
          },
        }}
      >
        {service.buttonText}
      </Button>
    </CardContent>
  </Card>
);

const ServicesSection: React.FC = () => {
  const services: Service[] = servicesData.services;

  return (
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
              <ServiceCard service={service} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default ServicesSection;