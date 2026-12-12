import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ModelDetail from "@/components/model-detail";
import { generations, getModelBySlug, getModelSlug } from "@/lib/catalog";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return generations.flatMap((generation) =>
    generation.variants.map((variant) => ({
      slug: getModelSlug(generation.id, variant)
    }))
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const model = getModelBySlug(slug);
  if (!model) {
    return { title: "Modelo no encontrado | iPhone Santa Marta" };
  }

  return {
    title: model.variant + " | iPhone Santa Marta",
    description: "Explora " + model.variant + ", consulta sus acabados de referencia y pregunta por unidades disponibles en Santa Marta.",
    alternates: { canonical: "/iphone/" + slug },
    openGraph: {
      title: model.variant + " | iPhone Santa Marta",
      description: "Descubre el modelo y consulta unidades reales disponibles.",
      images: [{ url: model.generation.image, alt: model.generation.imageAlt }]
    }
  };
}

export default async function IPhoneModelPage({ params }: PageProps) {
  const { slug } = await params;
  const model = getModelBySlug(slug);
  if (!model) notFound();

  return <ModelDetail generation={model.generation} variant={model.variant} />;
}
