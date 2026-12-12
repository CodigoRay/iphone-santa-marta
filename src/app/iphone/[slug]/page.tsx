import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ModelDetail from "@/components/model-detail";
import { getGeneration, getPhoneModelBySlug, iphoneModels } from "@/lib/catalog";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return iphoneModels.map((model) => ({ slug: model.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const model = getPhoneModelBySlug(slug);
  if (!model) {
    return { title: "Modelo no encontrado | iPhone Santa Marta" };
  }

  const generation = getGeneration(model.generation);
  return {
    title: model.name + " | iPhone Santa Marta",
    description: model.shortDescription + " Consulta unidades disponibles en Santa Marta.",
    alternates: { canonical: "/iphone/" + slug },
    openGraph: {
      title: model.name + " | iPhone Santa Marta",
      description: model.shortDescription,
      ...(generation ? { images: [{ url: generation.image, alt: generation.imageAlt }] } : {})
    }
  };
}

export default async function IPhoneModelPage({ params }: PageProps) {
  const { slug } = await params;
  const model = getPhoneModelBySlug(slug);
  if (!model) notFound();

  const generation = getGeneration(model.generation);
  if (!generation) notFound();

  return <ModelDetail generation={generation} variant={model.name} model={model} />;
}
