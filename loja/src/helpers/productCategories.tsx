import type { ProductCategory } from "./schema";

export const productCategories: {
  id: ProductCategory;
  /** URL part: /categoria/<slug> */
  slug: string;
  title: string;
  text: string;
}[] = [
  {
    id: "geis_lubrificantes",
    slug: "geis-e-lubrificantes",
    title: "Géis e Lubrificantes",
    text: "Lubrificantes, géis comestíveis e cápsulas aromáticas para deixar o momento mais confortável e divertido.",
  },
  {
    id: "excitantes_retardantes",
    slug: "excitantes-e-retardantes",
    title: "Excitantes e Retardantes",
    text: "Géis e produtos de uso externo para quem quer variar as sensações, sempre seguindo as orientações do rótulo.",
  },
  {
    id: "vibradores",
    slug: "vibradores",
    title: "Vibradores e Próteses",
    text: "Vibradores em formato de golfinho e próteses para uso solo ou a dois. Confira medidas, material e cuidados em cada produto.",
  },
  {
    id: "masturbadores",
    slug: "masturbadores-masculinos",
    title: "Masturbadores Masculinos",
    text: "Masturbadores em formato de ovo e anel com vibração para variar a experiência a sós ou a dois.",
  },
  {
    id: "fantasias_lingerie",
    slug: "fantasias-e-lingerie",
    title: "Fantasias e Lingerie",
    text: "Fantasias para entrar no personagem e surpreender. Confira peças incluídas e medidas antes de comprar.",
  },
  {
    id: "acessorios_bdsm",
    slug: "acessorios-e-bdsm",
    title: "Acessórios e BDSM",
    text: "Plugs em formato de coração, em tamanhos e cores diferentes. Use com lubrificante e siga as orientações de higiene.",
  },
  {
    id: "kits_casais",
    slug: "kits-para-casais",
    title: "Kits para Casais",
    text: "Combinações prontas para presentear ou surpreender a dois, com composição detalhada em cada kit e entrega discreta.",
  },
];