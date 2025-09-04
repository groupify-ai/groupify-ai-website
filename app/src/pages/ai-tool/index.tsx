import { CMS, Product } from "@/lib/lib";
import { CategoryPage, CategoryPageProps } from "@/ui/pages";

export async function getStaticProps(): Promise<{
  props: CategoryPageProps;
  revalidate?: number;
}> {
  const config = await CMS.getConfigv2();
  const toolCategoryList = await CMS.getAllCategories({
    type: "tool_category",
  });

  return {
    props: {
      config: config.config,
      pageInfo: config.toolCategoryPage,
      allItemCount: await CMS.getProductCount("tool"),
      categoryList: toolCategoryList,
      type: "tool-category",
    },
    revalidate: 60,
  };
}

export default CategoryPage;
