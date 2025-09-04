import { Constants } from "@/contants";
import { CMS, Product, Review } from "@/lib/lib";
import { AiToolPage, AiToolPageProps } from "@/ui/pages";

export const getStaticPaths = async () => {
  let ret = { paths: [], fallback: "blocking" };
  if (Constants.DEPLOYMENT === "staging") return ret;

  const products = await CMS.getAllProducts("tool");

  const paths = products.map((e: Product) => {
    return {
      params: { slug: e.slug.toString() },
    };
  });

  return { ...ret, paths: paths };
};

export async function getStaticProps({
  params,
}: {
  params: { slug: string };
}): Promise<
  { props: AiToolPageProps; revalidate: number } | { notFound: boolean }
> {
  const config = await CMS.getConfig();
  const product: Product | undefined = await CMS.getProductsFromSlug(
    "tool",
    params.slug
  );
  if (!product) return { notFound: true };
  const reviews: Review[] | undefined = await CMS.getReviewsForProduct(
    product.id
  );
  const alternateProductList: Product[] = await CMS.getAlternateProductList(
    product
  ).then((e) => e.filter((f) => f.id !== product.id));
  const featuredProductList: Product[] = await CMS.getFeaturedProductList(
    "tool"
  ).then((e) => e.filter((f) => f.id !== product.id));
  return {
    props: {
      product,
      config,
      alternateProductList,
      featuredProductList,
      reviews,
      disableEmbedSection: false,
      disableClaimButton: false,
    },
    revalidate: 60,
  };
}

const Page = (props: AiToolPageProps) => <AiToolPage {...props} />;

export default Page;
