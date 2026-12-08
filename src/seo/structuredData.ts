import { faqs } from "../components/FaqAndWaitlistSection";

const SITE_URL = "https://santoahorro.ar/";

export function buildStructuredDataGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}#organization`,
        name: "santoahorro.ar",
        alternateName: "Santo Ahorro",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}icon-512.png`,
          width: 512,
          height: 512,
        },
        areaServed: [
          {
            "@type": "City",
            name: "Ciudad Autónoma de Buenos Aires",
          },
          {
            "@type": "AdministrativeArea",
            name: "Gran Buenos Aires (Zona Norte, Oeste y Sur)",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}#website`,
        url: SITE_URL,
        name: "santoahorro.ar",
        inLanguage: "es-AR",
        publisher: {
          "@id": `${SITE_URL}#organization`,
        },
      },
      {
        "@type": "WebApplication",
        "@id": `${SITE_URL}#app`,
        name: "santoahorro.ar",
        url: SITE_URL,
        applicationCategory: "ShoppingApplication",
        operatingSystem: "Web",
        inLanguage: "es-AR",
        description:
          "App de descuentos vigentes hoy en supermercados, verdulerías, carnicerías, panaderías, farmacias y almacenes de AMBA (CABA y Gran Buenos Aires), ordenada por porcentaje según MODO, Cuenta DNI, Mercado Pago, bancos y efectivo, con recomendaciones por rubro, mapa interactivo y lista de compras inteligente.",
        areaServed: [
          "Ciudad Autónoma de Buenos Aires",
          "Gran Buenos Aires (Zona Norte, Oeste y Sur)",
        ],
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "ARS",
        },
        publisher: {
          "@id": `${SITE_URL}#organization`,
        },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}#webpage`,
        url: SITE_URL,
        name: "santoahorro.ar — Todos los descuentos de tu barrio, listos para hoy",
        inLanguage: "es-AR",
        isPartOf: {
          "@id": `${SITE_URL}#website`,
        },
        about: {
          "@id": `${SITE_URL}#app`,
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}og-image.png`,
          width: 1200,
          height: 630,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}#faq`,
        inLanguage: "es-AR",
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export function buildStructuredDataJson(): string {
  return JSON.stringify(buildStructuredDataGraph()).replace(/</g, "\\u003c");
}
