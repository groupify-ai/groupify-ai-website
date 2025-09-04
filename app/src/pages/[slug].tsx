import { Constants, Paths } from "@/contants";
import { Blog, CategoryV2, CMS, FunctionV2 } from "@/lib/lib";
import {
  BlogProps,
  BlogPage,
  ToolCategoryPageProps,
  ToolCategoryPage,
} from "@/ui/pages";
import { propagateServerField } from "next/dist/server/lib/render-server";

export async function getStaticPaths() {
  let ret = { paths: [] as any[], fallback: "blocking" };
  if (Constants.DEPLOYMENT === "staging") return ret;

  const blogs = await CMS.getAllDirectBlogs();
  const categories = await CMS.getAllCategories();
  const functions = await CMS.getAllFunctions();

  const paths = [
    ...blogs.map((e) => e.slug),
    ...categories.map((e) => e.slug),
    ...functions.map((e) => e.slug),
  ].map((slug: string) => ({
    params: { slug: slug.toString() },
  }));

  return { ...ret, paths };
}

type PageProps =
  | {
      type: "blog";
      data: BlogProps;
    }
  | { type: "category"; data: ToolCategoryPageProps }
  | { type: "function"; data: ToolCategoryPageProps };

const getBlogData = async (slug: string) => {
  const blog: Blog = await CMS.getDirectBlogFromSlug(slug);
  if (!blog) return undefined;
  let latestBlogList: Blog[] = await CMS.getAllDirectBlogs({
    sort: "-date_created",
    limit: 6,
  });
  latestBlogList = latestBlogList.filter((e) => e.id !== slug);
  const featuredProductList = await CMS.getFeaturedProductList("tool");

  return {
    blog,
    latestBlogList,
    featuredProductList,
    pathList: [
      Paths.Frontend.HOME,
      {
        title: blog.title,
        href: `${Paths.Frontend.HOME.href}/${blog.slug}`,
      },
    ],
  };
};

export async function getStaticProps({
  params,
}: {
  params: { slug: string };
}): Promise<{ props: PageProps; revalidate?: number } | { notFound: boolean }> {
  const config = await CMS.getConfig();
  const blogData: Omit<BlogProps, "config"> | undefined = await getBlogData(
    params.slug
  );
  if (!!blogData)
    return {
      props: { type: "blog", data: { config, ...blogData } },
      revalidate: 60,
    };

  const categoryData: CategoryV2 | undefined = await CMS.getCategoryFromSlug(
    params.slug
  );
  if (!!categoryData)
    return {
      props: {
        type: "category",
        data: {
          config,
          data: { layout_type: "categories", element: categoryData },
        },
      },
      revalidate: 60,
    };

  const functionData = await CMS.getFunctionFromSlug(params.slug);
  if (!!functionData)
    return {
      props: {
        type: "function",
        data: {
          config,
          data: { layout_type: "functions", element: functionData },
        },
      },
      revalidate: 60,
    };

  return { notFound: true };
}

const Page = (props: PageProps) => {
  if (props.type === "blog")
    return <BlogPage {...props.data} disableMoreBlogsSection={true} />;

  const toolFilter =
    props.data.data.layout_type === "categories"
      ? props.data.data.element.category_type === "course_category"
        ? false
        : true
      : true;

  return <ToolCategoryPage {...props.data} toolFilter={toolFilter} />;
};
export default Page;
