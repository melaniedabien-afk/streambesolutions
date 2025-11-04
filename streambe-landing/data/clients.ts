export type PhaseStatus = "Finalizada" | "No aplicable";
export type Phase = {
  name: string;
  includes: string[];
  excludes?: string[];
  status: PhaseStatus;
};

export type Client = {
  slug: string;
  name: string;
  project: string;
  notes?: string;
  phases: Phase[];
};

export const clients: Client[] = [
  {
    slug: "benny-miller",
    name: "Benny Miller",
    project: "Branding y Posicionamiento Digital",
    notes: "Alcance de la agencia finalizado. Monetización/preorders fuera de alcance.",
    phases: [
      { name: "Desarrollo de Marca", includes: ["Estrategia", "Identidad visual", "Narrativa"], status: "Finalizada" },
      { name: "Creación de Activos Digitales", includes: ["Renders", "Fotografías", "Piezas visuales"], status: "Finalizada" },
      { name: "Presencia Digital y Marketing", includes: ["Estrategia", "Coherencia de marca"], excludes: ["Desarrollo web o e-commerce"], status: "Finalizada" },
      { name: "Redes Sociales y RRPP", includes: ["Campañas", "Colaboraciones", "Prensa"], status: "Finalizada" },
      { name: "Preventas e Inversionistas", includes: [], excludes: ["Fuera de alcance de la agencia"], status: "No aplicable" }
    ]
  },
  {
    slug: "douglas-durham",
    name: "Douglas Durham",
    project: "Branding y Posicionamiento Digital",
    notes: "Alcance finalizado por la agencia.",
    phases: [
      { name: "Desarrollo de Marca", includes: ["Estrategia y narrativa"], status: "Finalizada" },
      { name: "Creación de Activos Digitales", includes: ["Renders", "Fotografías", "Piezas gráficas"], status: "Finalizada" },
      { name: "Presencia Digital y Marketing", includes: ["Estrategia digital y contenidos"], excludes: ["Sitio web o e-commerce"], status: "Finalizada" },
      { name: "Redes Sociales y RRPP", includes: ["Campañas", "Colaboraciones", "Prensa"], status: "Finalizada" },
      { name: "Preventas e Inversionistas", includes: [], excludes: ["No incluido"], status: "No aplicable" }
    ]
  },
  {
    slug: "erica-brown",
    name: "Erica Brown",
    project: "Desarrollo de Identidad y Estrategia Digital",
    notes: "Se completaron las entregas de marca, contenido visual y social.",
    phases: [
      { name: "Desarrollo de Marca", includes: ["Estrategia", "Narrativa visual"], status: "Finalizada" },
      { name: "Creación de Activos Digitales", includes: ["Material gráfico", "Fotografía", "Diseño visual"], excludes: ["Videos o landing"], status: "Finalizada" },
      { name: "Presencia Digital y Marketing", includes: [], excludes: ["SEO, web, campañas"], status: "No aplicable" },
      { name: "Redes Sociales y RRPP", includes: ["Gestión social", "Comunicación"], status: "Finalizada" },
      { name: "Preventas e Inversionistas", includes: [], excludes: ["No incluido"], status: "No aplicable" }
    ]
  },
  {
    slug: "michael-kinzel-daniel-oleary",
    name: "Michael Kinzel & Daniel O’Leary",
    project: "Branding y Posicionamiento Digital",
    notes: "Identidad, activos visuales y estrategia digital completados.",
    phases: [
      { name: "Desarrollo de Marca", includes: ["Identidad visual", "Narrativa"], status: "Finalizada" },
      { name: "Creación de Activos Digitales", includes: ["Fotografías", "Mockups", "Diseño gráfico"], excludes: ["Animaciones externas"], status: "Finalizada" },
      { name: "Presencia Digital y Marketing", includes: ["Estrategia de comunicación digital"], excludes: ["Web institucional"], status: "Finalizada" },
      { name: "Redes Sociales y RRPP", includes: ["Estrategia y gestión de contenido"], status: "Finalizada" },
      { name: "Preventas e Inversionistas", includes: [], excludes: ["No incluido"], status: "No aplicable" }
    ]
  },
  {
    slug: "leo-franks",
    name: "Leo Franks",
    project: "Branding y Comunicación Visual",
    notes: "Fases de agencia completadas.",
    phases: [
      { name: "Desarrollo de Marca", includes: ["Estrategia", "Narrativa visual"], status: "Finalizada" },
      { name: "Creación de Activos Digitales", includes: ["Fotografías", "Mockups", "Piezas gráficas"], excludes: ["Videos o animaciones externas"], status: "Finalizada" },
      { name: "Presencia Digital y Marketing", includes: ["Estrategia de comunicación y visibilidad"], excludes: ["Desarrollo web"], status: "Finalizada" },
      { name: "Redes Sociales y RRPP", includes: ["Comunicación digital", "Gestión de redes"], status: "Finalizada" },
      { name: "Preventas e Inversionistas", includes: [], excludes: ["No incluido"], status: "No aplicable" }
    ]
  },
  {
    slug: "kevin-milcheck",
    name: "Kevin Milcheck",
    project: "Branding e Identidad Visual",
    notes: "Fase de marca finalizada y presentada al cliente.",
    phases: [
      { name: "Desarrollo de Marca", includes: ["Estrategia", "Diseño", "Presentación visual"], status: "Finalizada" }
    ]
  }
];
