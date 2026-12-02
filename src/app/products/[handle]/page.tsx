import type { Metadata } from "next";
import { readdirSync } from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/sites/narichy/JsonLd";
import { ProductDetail } from "@/components/sites/narichy/ProductDetail";
import {
  getProduct,
  getRelatedProducts,
  productDetails,
} from "@/components/sites/narichy/data";
import type { ProductDetail as ProductDetailType } from "@/components/sites/narichy/data";
import { siteUrl } from "@/lib/site";

type ProductPageProps = {
  params: Promise<{ handle: string }>;
};

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"]);

function getProductImages(product: ProductDetailType) {
  const folder = path.posix.dirname(product.image.replace(/\\/g, "/"));
  const directory = path.join(process.cwd(), "public", folder.replace(/^\/+/, ""));
  const altBySrc = new Map(product.images.map((image) => [image.src, image.alt]));

  let files: string[] = [];
  try {
    files = readdirSync(directory).filter((file) =>
      IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()),
    );
  } catch {
    return product.images;
  }

  files.sort((a, b) => a.localeCompare(b));
  const primaryFile = path.basename(product.image);
  const primaryIndex = files.indexOf(primaryFile);
  if (primaryIndex > 0) {
    files.splice(primaryIndex, 1);
    files.unshift(primaryFile);
  }

  return files.map((file) => {
    const src = `${folder}/${file}`;
    return {
      src,
      alt: altBySrc.get(src) ?? `${product.title} — ${path.parse(file).name}`,
    };
  });
}

export function generateStaticParams() {
  return productDetails.map((product) => ({ handle: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { handle } = await params;
  const product = getProduct(handle);

  if (!product) {
    return {
      title: "ไม่พบสินค้า",
    };
  }

  return {
    title: product.title,
    description: product.description,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      title: `${product.title} | Narichy Thailand`,
      description: product.description,
      url: `/products/${product.slug}`,
      type: "website",
      images: [
        {
          url: product.image,
          alt: product.images[0]?.alt ?? product.title,
        },
      ],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { handle } = await params;
  const product = getProduct(handle);

  if (!product) notFound();

  const related = getRelatedProducts(handle);
  const images = getProductImages(product);
  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${siteUrl}/products/${product.slug}#product`,
    name: product.title,
    alternateName: product.thaiTitle,
    description: product.description,
    image: images.map((image) => `${siteUrl}${encodeURI(image.src)}`),
    sku: `narichy-${product.slug}`,
    category: product.category,
    brand: {
      "@type": "Brand",
      name: "Narichy",
    },
    manufacturer: { "@id": `${siteUrl}/#organization` },
    ...(product.reviewCount > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: product.rating,
            reviewCount: product.reviewCount,
          },
        }
      : {}),
    offers: {
      "@type": "Offer",
      url: `${siteUrl}/products/${product.slug}`,
      price: product.price,
      priceCurrency: "THB",
      availability: "https://schema.org/InStock",
      seller: { "@id": `${siteUrl}/#organization` },
      itemCondition: "https://schema.org/NewCondition",
    },
    additionalProperty: product.specs.map((spec) => ({
      "@type": "PropertyValue",
      name: spec.label,
      value: spec.value,
    })),
  };

  return (
    <>
      <JsonLd data={productLd} />
      <ProductDetail product={product} related={related} images={images} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "หน้าแรก", item: siteUrl },
            {
              "@type": "ListItem",
              position: 2,
              name: "สินค้า",
              item: `${siteUrl}/collections/products`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: product.title,
              item: `${siteUrl}/products/${product.slug}`,
            },
          ],
        }}
      />
    </>
  );
}
