import { Constants } from "@/contants";
import { CMS, Product, Review } from "@/lib/lib";
import { AiCoursePage, AiCoursePageProps } from "@/ui/pages";

export const getStaticPaths = async () => {
  let ret = { paths: [], fallback: "blocking" };
  if (Constants.DEPLOYMENT === "staging") return ret;

  const products = await CMS.getAllProducts("course");

  const paths = products.map((e: Product) => {
    return {
      params: { slug: e.slug.toString() },
    };
  });

  console.log("> Paths: ", JSON.stringify(paths, null, 2));

  return { ...ret, paths };
};

export async function getStaticProps({
  params,
}: {
  params: { slug: string };
}): Promise<
  { props: AiCoursePageProps; revalidate: number } | { notFound: boolean }
> {
  const config = await CMS.getConfig();
  const product: Product | undefined = await CMS.getProductsFromSlug(
    "course",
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
    "course"
  ).then((e) => e.filter((f) => f.id !== product.id));
  return {
    props: {
      product,
      config,
      alternateProductList,
      featuredProductList,
      reviews,
      disableEmbedSection: true,
      disableClaimButton: true,
    },
    revalidate: 60,
  };
}

const Page = (props: AiCoursePageProps) => <AiCoursePage {...props} />;

export default Page;
