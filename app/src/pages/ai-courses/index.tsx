import { CMS, Product } from "@/lib/lib";
import { CategoryPage, CategoryPageProps } from "@/ui/pages";

export async function getStaticProps(): Promise<{
  props: CategoryPageProps;
  revalidate?: number;
}> {
  const config = await CMS.getConfigv2();

  const allTools: Product[] = await CMS.getAllProducts("tool", {
    sort: "-date_created",
  });
  const productCount = await CMS.getProductCount("course");

  return {
    props: {
      config: config.config,
      pageInfo: config.courseCategoryPage,
      allItemCount: productCount - allTools.length,
      categoryList: await CMS.getAllCategories({ type: "course_category" }),
      type: "ai-category",
    },
    revalidate: 60,
  };
}

export default CategoryPage;
