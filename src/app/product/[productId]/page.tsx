import { ProductDetailScreen } from "@/features/commerce/task-7/product-detail-screen";

type ProductDetailPageProps = {
  params: Promise<{ productId: string }>;
};

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { productId } = await params;
  const parsedProductId = Number(productId);

  return <ProductDetailScreen productId={Number.isFinite(parsedProductId) ? parsedProductId : -1} />;
}
