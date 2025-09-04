import { ProductEmbedCard, Link } from "@/ui/components/components";
import { Constants } from "@/contants";
import { CMS, Configuration, Product } from "@/lib/lib";

export const getStaticPaths = async () => {
  let ret = { paths: [], fallback: "blocking" };
  if (Constants.DEPLOYMENT === "staging") return ret;

  const products = await CMS.getAllProducts("tool");

  const paths = products.map((e: Product) => {
    return {
      params: { id: e.id.toString() },
    };
  });

  return { ...ret, paths: paths };
};

export async function getStaticProps({ params }: { params: { id: string } }) {
  const config = await CMS.getConfig();
  const product: Product | undefined = await CMS.getProductsFromKey(
    "tool",
    parseInt(params.id)
  );
  if (!product) return { notFound: true };
  return {
    props: { product, config },
    revalidate: 60,
  };
}

const ProductPage = (props: { product: Product; config: Configuration }) => {
  return <ProductEmbedCard config={props.config} product={props.product} />;
};

export default ProductPage;
