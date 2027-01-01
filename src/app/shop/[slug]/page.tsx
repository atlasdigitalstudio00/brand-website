import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductDetail } from "@/components/layout/ProductDetail";
import { TeamAvatarMakerLanding } from "@/components/products/team-avatar-maker/TeamAvatarMakerLanding";
import { getProduct, products } from "@/content/products";
import { siteConfig } from "@/config/site";

type ProductPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const title = product.seo?.title ?? product.name;
  const description = product.seo?.description ?? product.shortDescription;
  const image = product.seo?.image ?? product.image;
  return {
    // The root layout's title template already appends the site name.
    title: product.seo ? title : `${product.name} | ${siteConfig.name}`,
    description,
    alternates: { canonical: `/shop/${product.slug}` },
    openGraph: {
      title,
      description,
      type: "website",
      url: `/shop/${product.slug}`,
      siteName: siteConfig.name,
      images: image ? [{ url: image.src, alt: image.alt }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image.src] : undefined,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  if (product.slug === "team-avatar-maker") return <TeamAvatarMakerLanding product={product} />;
  return <ProductDetail product={product} />;
}
