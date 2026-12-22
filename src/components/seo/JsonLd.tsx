import React from "react";

/** Datos estructurados para Google. Se escapa "<" porque los textos vienen del panel. */
export const JsonLd: React.FC<{ data: object }> = ({ data }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
  />
);
