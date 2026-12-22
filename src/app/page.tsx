import React from "react";
import { getSite } from "@/lib/content";
import { BusinessHero } from "@/components/home/business/BusinessHero";
import {
  TrustedBy,
  WhatWeDo,
  HowWeWork,
  Stories,
  Testimonials,
  AboutUs,
  LatestArticles,
  HomeFaq,
  FinalCta,
} from "@/components/home/business/BusinessSections";
import { DataLawBanner } from "@/components/home/business/DataLawBanner";

export default async function HomePage() {
  const site = await getSite();

  return (
    <>
      {/* 1. Mensaje principal: resultados para el negocio */}
      <BusinessHero />

      {/* 2. Clientes que confían en nosotros */}
      <TrustedBy />

      {/* 3. Qué hacemos: tres áreas con sus servicios */}
      <WhatWeDo />

      {/* 4. Cómo trabajamos: pasos y lo que recibe el cliente */}
      <HowWeWork />

      {/* 4b. Banner Ley 21.719 de Protección de Datos */}
      <DataLawBanner site={site} />

      {/* 5. Casos reales contados como antes / ahora */}
      <Stories />

      {/* 5b. Testimonios de clientes */}
      <Testimonials />

      {/* 6. Quiénes somos */}
      <AboutUs />

      {/* 6b. Últimos artículos del blog */}
      <LatestArticles />

      {/* 7. Preguntas frecuentes en lenguaje simple */}
      <HomeFaq />

      {/* 8. Llamado final a conversar */}
      <FinalCta />
    </>
  );
}
