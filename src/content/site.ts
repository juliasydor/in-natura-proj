export const site = {
  name: "In Natura Soluções Ambientais",
  url: "https://innaturasa.com.br",
  foundingYear: 2009,
  description:
    "Desde 2009 atuando em todo o território nacional com consultoria ambiental, licenciamento, auditorias e projetos de engenharia em meio ambiente.",
  email: "contato@innaturasa.com.br",
  phone: { label: "(41) 3359-2432", href: "tel:+554133592432" },
  // PROVISÓRIO: confirmar número de WhatsApp com a In Natura (este é o telefone fixo oficial).
  whatsapp: "554133592432",
  address: {
    street: "Av. Mal. Floriano Peixoto, 720, 3º andar",
    district: "Centro",
    city: "Curitiba",
    state: "PR",
    zip: "80010-130",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Av.%20Mal.%20Floriano%20Peixoto%2C%20720%20-%20Centro%2C%20Curitiba%20-%20PR%2C%2080010-130",
  coordinates: "25°25'S 49°16'W",
  blogUrl: "https://innaturasa.com.br/blog-2/",
  social: [
    { id: "instagram", label: "Instagram", url: "https://www.instagram.com/innatura_sa/" },
    { id: "facebook", label: "Facebook", url: "https://www.facebook.com/innaturasa" },
    {
      id: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/company/in-natura-solu-es-ambientais/",
    },
  ],
} as const;
