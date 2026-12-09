export type SegmentId = "infraestrutura" | "energia" | "industria" | "construcao";

export type NeedId =
  "licenciar" | "regularizar" | "condicionantes" | "gestao" | "residuos" | "campo" | "outra";

export type ServiceId =
  | "licenciamento"
  | "sistema-de-gestao"
  | "efluentes"
  | "emissoes"
  | "residuos-solidos"
  | "topografia"
  | "socioambiental"
  | "geologia";

export type ServiceItem = {
  id: string;
  /** Texto oficial do site. */
  label: string;
  /** Versão curta para chips e resumos. */
  short?: string;
  segments: SegmentId[];
};

export type ServiceGroup = { title: string; items: ServiceItem[] };

export type Service = {
  id: ServiceId;
  name: string;
  summary: string;
  paragraphs: string[];
  groups: ServiceGroup[];
};

export type Segment = {
  id: SegmentId;
  name: string;
  paragraphs: string[];
  /** Ids de subitens de `services.ts`. */
  highlights: string[];
  /** Etiquetas que aparecem sobre o terreno 3D. */
  sceneLabels: string[];
};

export type Need = { id: NeedId; label: string; itemIds: string[]; reason: string };

export type Deadline = { id: string; label: string };

export type CaseHighlight = { value: string; label: string };

export type Case = {
  id: string;
  client: string;
  /** Publicação no site, em data ISO (aaaa-mm-dd). */
  date: string;
  place: string;
  service: string;
  summary: string;
  paragraphs: string[];
  deliverablesTitle: string;
  deliverables: { title?: string; text: string }[];
  closing?: string;
  highlights: CaseHighlight[];
  image: string;
  imageAlt: string;
};

export type Client = { name: string; logo?: string };

export type PostCategory = "Institucional" | "Técnico" | "Legislação";

export type Post = {
  title: string;
  /** Data ISO (aaaa-mm-dd). */
  date: string;
  category: PostCategory;
  excerpt: string;
  image: string;
  url: string;
};

export type TeamMember = { name: string; role: string; photo: string };

export type Stat = { id: string; value: number; prefix: string; label: string };

export type ValueId =
  "satisfacao" | "dialogo" | "honestidade" | "atmosfera" | "pertencimento" | "reconhecimento";
