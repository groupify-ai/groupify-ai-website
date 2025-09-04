import {
  ToolCategoriesSection,
  AiCourseCategoriesSection,
  parseAMW,
  Section,
} from "@/ui/components/components";
import { getAssetPathFromID } from "@/contants";
import { Layout } from "@/ui/layouts/layouts";
import {
  Configuration,
  CMS,
  Category,
  Product,
  GeneralPageInfo,
  CategoryV2,
} from "@/lib/lib";

interface PageProps {
  config: Configuration;
  allItemCount: number;
  categoryList: CategoryV2[];
  pageInfo: GeneralPageInfo & { description?: string };
  type: "tool-category" | "ai-category";
}

const Page = (props: PageProps) => {
  return (
    <Layout.General
      config={props.config}
      meta={{
        title: props.pageInfo.meta_title,
        description: props.pageInfo.meta_description,
      }}
      className="items-center mb-5 w-full max-w-content-width"
      title={props.pageInfo.hero_title}
      bgURL={getAssetPathFromID(props.pageInfo.hero_banner?.id)}
    >
      <div className="flex flex-col my-7 gap-default-vertical-gap w-full text-start">
        {props.type === "tool-category" ? (
          <ToolCategoriesSection
            toolCategoryList={props.categoryList}
            allToolCount={props.allItemCount}
            type="v2"
          />
        ) : (
          <AiCourseCategoriesSection
            courseCategoryList={props.categoryList}
            allCourseCount={props.allItemCount}
            type="v2"
          />
        )}

        {props.pageInfo.description && (
          <Section title={""} id={"info"}>
            {parseAMW(props.pageInfo.description)}
          </Section>
        )}
      </div>
    </Layout.General>
  );
};

export { Page };
export type { PageProps };
