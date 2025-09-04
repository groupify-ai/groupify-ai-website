import { CMS } from "@/lib/lib";
import {
  Page as PricingPage,
  PageProps as PricingPageProps,
} from "@/ui/pages/pricing_page";

export async function getStaticProps() {
  const config = await CMS.getConfig();
  //   const pageInfo = await CMS.getPricingPageInfo();

  const props: PricingPageProps = {
    config,
    // pageInfo: {
    //   description: "",
    //   meta_description: "",
    //   hero_title: "Pricing @ Groupify.AI",
    //   meta_title: "",
    // },
  };

  return {
    props,
    revalidate: 60,
  };
}

const Page = (props: PricingPageProps) => <PricingPage {...props} />;
export default Page;
