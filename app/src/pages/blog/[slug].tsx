import { Constants, Paths } from "@/contants";
import { Blog, CMS } from "@/lib/lib";
import { BlogProps, BlogPage } from "@/ui/pages";

export async function getStaticPaths() {
  let ret = { paths: [] as any[], fallback: "blocking" };
  if (Constants.DEPLOYMENT === "staging") return ret;

  const blogs = await CMS.getAllBlogs();

  const paths = blogs.map((blog: Blog) => ({
    params: { slug: blog.slug.toString() },
  }));

  return { ...ret, paths };
}

export async function getStaticProps({
  params,
}: {
  params: { slug: string };
}): Promise<{ props: BlogProps; revalidate?: number }> {
  const config = await CMS.getConfig();
  const blog: Blog = await CMS.getBlogFromSlug(params.slug);
  let latestBlogList: Blog[] = await CMS.getAllBlogs({
    sort: "-date_created",
    limit: 6,
  });
  latestBlogList = latestBlogList.filter((e) => e.id !== params.slug);
  const featuredProductList = await CMS.getFeaturedProductList("tool");

  return {
    props: {
      config,
      blog,
      latestBlogList,
      featuredProductList,
      pathList: [
        Paths.Frontend.HOME,
        Paths.Frontend.BLOG,
        {
          title: blog.title,
          href: `${Paths.Frontend.BLOG.href}/${blog.slug}`,
        },
      ],
    },
    revalidate: 60,
  };
}

const Page = (props: BlogProps) => <BlogPage {...props} />;
export default Page;
