import * as React from "react";
import { Layout } from "@/ui/layouts/layouts";
import { Constants, getAssetPathFromID, Paths } from "@/contants";
import { Blog, CMS, Configuration } from "@/lib/lib";
import {
  ArticleCard,
  Banner,
  ContentGrid,
  Hero2,
  NewsletterBanner,
  Pagination,
  parseAMW,
  SlideIn,
  NextSeo,
} from "@/ui/components/components";

const PER_PAGE_LIMIT = 12;
export async function getStaticPaths() {
  let ret = { paths: [] as any[], fallback: "blocking" };
  if (Constants.DEPLOYMENT === "staging") return ret;

  const blogCount = (await CMS.getBlogsCount()) ?? 0;
  const totalPages = Math.ceil(blogCount / PER_PAGE_LIMIT);

  ret = {
    ...ret,
    paths: [...Array(totalPages)]
      .map((_, i) => (i + 1).toString())
      .map((e) => ({ params: { page_number: e } })),
  };
  return ret;
}

export async function getStaticProps({
  params,
}: {
  params: { page_number: string };
}) {
  const blogCount = (await CMS.getBlogsCount()) ?? 0;
  const totalPage = Math.ceil(blogCount / PER_PAGE_LIMIT);
  const currentPage = parseInt(params.page_number);
  const blogList: Blog[] = await CMS.getAllBlogs({
    offset: PER_PAGE_LIMIT * (currentPage - 1),
    limit: PER_PAGE_LIMIT,
  });
  const config = await CMS.getConfig();

  return {
    props: {
      currentPage,
      totalPage,
      config,
      blogList,
    },
    revalidate: 60,
  };
}

const BlogsListPage = ({
  currentPage,
  totalPage,
  config,
  blogList,
}: {
  currentPage: number;
  totalPage: number;
  config: Configuration;
  blogList: Blog[];
}) => {
  return (
    <Layout.General
      config={config}
      meta={{
        title: config.blogs_meta_title,
        description: config.blogs_meta_description,
      }}
      title={config.blogs_hero_title}
      bgURL={getAssetPathFromID(config.blogs_hero_banner?.id)}
      className="items-center mb-5 max-w-content-width"
    >
      <ContentGrid
        breadcrumb={[Paths.Frontend.HOME, Paths.Frontend.BLOG]}
        title={config.blogs_section_title}
        dataList={blogList}
        builder={(e, i, className) => (
          <ArticleCard className={className} blog={e} disableMargins={true} />
        )}
      />
      <Pagination
        className="text-primary"
        current={currentPage}
        total={totalPage}
        pageUrlPrefix={Paths.Frontend.BLOG_PAGES.href}
      />
      <NewsletterBanner config={config} />
    </Layout.General>
  );
};

export default BlogsListPage;
