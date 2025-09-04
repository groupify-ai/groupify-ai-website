import { OrganizationJsonLd } from "next-seo";
import {
  Section,
  ToolListing,
  TabV2,
  Button,
  BlogListing,
  SlideIn,
  MediaDecoratorSrc,
  Banner,
  SearchBox,
  MediaDecorator,
  AiCourseCategoriesSection,
  ToolCategoriesSection,
  ToolGrid,
  parseAMW,
  NewsletterBanner,
  FAQs,
  SingupBanner,
  NextSeo,
  MenuButton,
  Menu,
  MenuList,
  Form,
  useDialogControls,
  Text as T,
  ToolFilterMenu,
} from "@/ui/components/components";
import { Constants, getAssetPathFromID, Paths } from "@/contants";
import { Layout } from "@/ui/layouts/layouts";
import {
  File,
  Blog,
  Category,
  CMS,
  Configuration,
  Product,
  HeropageInfo,
  PricingMode,
  CategoryV2,
} from "@/lib/lib";
import { twMerge } from "tailwind-merge";
import {
  forwardRef,
  PropsWithChildren,
  useEffect,
  useRef,
  useState,
} from "react";
import { FaTruckMedical } from "react-icons/fa6";
import { useIntersectionObserver } from "@/ui/logic/logic";
import ToolFilterList, {
  ToolFilterProvider,
} from "@/ui/components/tool_filter";
import HomepageHero from "@/../public/static/homepage-hero.svg";
import HomepageHeroMobile from "@/../public/static/homepage-hero-mobile.svg";

const MAX_CARDS_IN_GRID = 12;

type HomeProps = {
  allToolCount: number;
  allCourseCount: number;
  config: Configuration;
  toolCategoryList: CategoryV2[];
  courseCategoryList: CategoryV2[];
  blogList: Blog[];
  courseList: Product[];
  editorChoiceToolList: Product[];
  verifiedToolList: Product[];
  featruedToolList: Product[];
  popularToolList: Product[];
  heropageInfo: HeropageInfo;
};

export async function getStaticProps(): Promise<{
  props: HomeProps;
  revalidate: number;
}> {
  const config = await CMS.getConfigv2();
  const blogList: Blog[] = await CMS.getAllBlogs({
    sort: "-date_created",
    limit: 6,
  });
  const allTools: Product[] = await CMS.getAllProducts("tool", {
    sort: "-date_created",
  });
  const toolCategoryList: CategoryV2[] = await CMS.getAllCategories({
    type: "tool_category",
  });
  const courseCategoryList: CategoryV2[] = await CMS.getAllCategories({
    type: "course_category",
  });

  const featruedToolList = allTools
    .filter((e) => e.featured)
    .sort((a, b) => [-1, 1][Math.round(Math.random())])
    .slice(0, MAX_CARDS_IN_GRID);
  const verifiedToolList = allTools
    .filter((e) => e.verified)
    .sort((a, b) => [-1, 1][Math.round(Math.random())])
    .slice(0, MAX_CARDS_IN_GRID);
  const editorChoiceToolList = allTools
    .filter((e) => e.editor_choice)
    .slice(0, MAX_CARDS_IN_GRID);
  const popularToolList = allTools
    .filter((e) => e.popular)
    .slice(0, MAX_CARDS_IN_GRID);
  // console.log(
  //   "> Building homepage, toolCat & courseCat: ",
  //   JSON.stringify(toolCategoryList, null, 2),
  //   JSON.stringify(courseCategoryList, null, 2)
  // );

  const productCount = await CMS.getProductCount("course");
  return {
    props: {
      allCourseCount: productCount - allTools.length,
      allToolCount: allTools.length,
      toolCategoryList,
      courseCategoryList,
      blogList: blogList,
      popularToolList,
      courseList: await CMS.getAllProducts("course").then((e) =>
        e.slice(0, MAX_CARDS_IN_GRID)
      ),
      editorChoiceToolList,
      verifiedToolList,
      featruedToolList,
      ...config,
    },
    revalidate: 60,
  };
}

const Hero = (props: {
  config: Configuration;
  heropageInfo: HeropageInfo;
  className?: string;
}) => {
  return (
    <>
      <div
        className={twMerge(
          "flex-col justify-start items-center gap-1 flex overflow text-center",
          props.className
        )}
      >
        <span className="font-quicksand">
          {parseAMW(props.heropageInfo.hero_text, {
            h1: (props: PropsWithChildren) => (
              <T.H1 className="leading-[1.45]">{props.children}</T.H1>
            ),
            p: (props: PropsWithChildren) => (
              <T.P className="font-semibold text-xl">{props.children}</T.P>
            ),
          })}
        </span>
        <div className={twMerge("w-full", "md:max-w-[80%]", "relative")}>
          <div className="w-full sm:aspect-[7.4/3] aspect-[4.5/3] "></div>
          <HomepageHeroMobile
            className={twMerge(
              "absolute w-full z-[1] object-top top-[25px]",
              "sm:hidden block"
            )}
            fetchPriority="high"
            alt="hero-image"
          />
          <HomepageHero
            className={twMerge(
              "absolute w-full z-[1] object-top top-[65px]",
              "hidden sm:block"
            )}
            fetchPriority="high"
            alt="hero-image"
          />

          <SearchBox
            className={twMerge(
              "md:pt-[90px] sm:pt-[60px] pt-[80px] rounded-2xl shadow-focusCard backdrop-filter backdrop-blur-3xl",
              "bg-gradient-to-br from-primary-light to-primary"
            )}
            redirectTo={Paths.Frontend.SEARCH.href}
          />
        </div>
      </div>
    </>
  );
};

const ToolFeed = (props: {
  data: { name: string; toolList: Product[] }[];
  className?: string;
}) => {
  const { openDialog } = useDialogControls<void>({
    id: Paths.DIALOG_ID.NEWSLETTER_FORM,
  });
  const triggered = useRef<boolean>(false);
  const ref = useIntersectionObserver(() => {
    if (!triggered.current) {
      openDialog();
      triggered.current = true;
    }
  });
  return (
    <div
      id="a"
      className={twMerge(
        "flex flex-col justify-center items-center gap-6 min-w-full",
        props.className
      )}
    >
      <ToolFilterProvider enable={{ price: true, curation: false }}>
        <TabV2.Group className="w-full">
          <div className="flex flex-col gap-6 w-full">
            <div className="flex flex-row justify-between items-center w-full">
              <MediaDecorator.Decorator
                className="h-fit"
                mediaDecorator={MediaDecoratorCollection.TOOL_FEED}
              >
                <TabV2.TabList underline list={props.data.map((e) => e.name)} />
              </MediaDecorator.Decorator>
              <ToolFilterMenu />
            </div>
            <TabV2.Panels className="bg-gray-200 bg-opacity-40 min-w-full min-h-7 rounded-xl">
              {props.data.map((e) => (
                <TabV2.Panel key={e.name}>
                  <ToolFilterList toolList={e.toolList}>
                    {(filteredToolList) => (
                      <ToolGrid toolList={filteredToolList} />
                    )}
                  </ToolFilterList>
                </TabV2.Panel>
              ))}
            </TabV2.Panels>
          </div>
        </TabV2.Group>
      </ToolFilterProvider>
      <div ref={ref}>
        <Button.PrimaryBoundary
          text="Load More"
          action={{
            type: "url",
            url: Paths.Frontend.SEARCH.href,
            underline: false,
          }}
        />
      </div>
    </div>
  );
};

const MediaDecoratorCollection: { [key: string]: MediaDecoratorSrc } = {
  AI_COURSES: {
    src: "/static/svg/top_ai_courses.svg",
    className: "top-[-170px] -left-[20px] size-[220px]",
    showAt: "xl",
    alt: "Level up your Career with AI, in GroupifyAI",
  },
  EDITOR_CHOICE: {
    src: "/static/svg/editor_choice.svg",
    className: "right-[-280px] top-[-100px] h-[230px] w-[270px]",
    showAt: "lg",
    alt: "Dive into our AI Picks, in GroupifyAI",
  },
  TOOL_FEED: {
    src: "/static/svg/tool_feed.svg",
    className: "top-[-65px] -right-[350px] h-[174px] w-[240px] rotate-[0deg]",
    showAt: "lg",
    alt: "Tools that will make you AI savy, in GroupifyAI",
  },
};

export const Page = (props: HomeProps) => {
  return (
    <>
      <NextSeo
        title={props.config.website_title}
        description={props.config.website_description}
        openGraph={{
          type: "Website",
          title: props.config.website_title,
          description: props.config.website_description,
          images: [
            { url: getAssetPathFromID(props.config.desktop_logo.id) ?? "" },
          ],
          url: Paths.Frontend.HOME.href,
        }}
      />
      <OrganizationJsonLd
        type="Organization"
        id={`${Constants.PUBLIC_URL}/#organization`}
        name={props.config.website_title}
        url={Constants.PUBLIC_URL}
        logo={getAssetPathFromID(props.config.desktop_logo.id, { quality: 25 })}
        sameAs={[
          props.config.tiktok,
          props.config.linkedin,
          props.config.instagram,
          props.config.youtube,
          props.config.threads,
          props.config.pinterest,
        ]}
      />
      <Layout.Base
        config={props.config}
        className={twMerge(
          "justify-center my-10 md:my-6 md:mb-20",
          "max-w-content-width"
        )}
      >
        <Hero
          config={props.config}
          heropageInfo={props.heropageInfo}
          className="bg-blbl z-0"
        />
        <ToolFeed
          className="bg-blbl pt-5"
          data={[
            {
              name: "Featured",
              toolList: props.featruedToolList,
            },
            {
              name: "Editor's Choice",
              toolList: props.editorChoiceToolList,
            },
            {
              name: "Verified",
              toolList: props.verifiedToolList,
            },
            {
              name: "Popular",
              toolList: props.popularToolList,
            },
          ]}
        />

        <ToolCategoriesSection
          toolCategoryList={props.toolCategoryList}
          allToolCount={props.allToolCount}
          className="bg-blbl"
        />

        <MediaDecorator.Decorator
          mediaDecorator={{
            src: "/static/svg/sign_up_box.svg",
            showAt: "lg",
            className: twMerge(
              "size-[205px]",
              "lg:right-[-65px] lg:top-[-120px]",
              "xl:right-[45px] xl:top-[-90px]",
              "2xl:right-[75px] 2xl:top-[-100px]"
            ),
            alt: "Be an AI Insider, in Groupify AI",
          }}
        >
          <SingupBanner config={props.config} />
        </MediaDecorator.Decorator>
        <Section
          id="top-ai-courses"
          title="Search for Popular AI Courses"
          mediaDecorator={MediaDecoratorCollection.AI_COURSES}
          className="bg-blbl"
        >
          <ToolListing.Horizontal productList={props.courseList} />
        </Section>
        <AiCourseCategoriesSection
          courseCategoryList={props.courseCategoryList}
          allCourseCount={props.allCourseCount}
        />

        <MediaDecorator.Decorator
          mediaDecorator={{
            src: "/static/svg/subscribe_box.svg",
            showAt: "lg",
            className: twMerge(
              "size-[205px]",
              "lg:right-[-70px] lg:top-[-150px]",
              "xl:right-[-15px] xl:top-[-70px]",
              "2xl:right-[10px] 2xl:top-[-60px]"
            ),
            alt: "Stay lit with AI, in Groupify AI",
          }}
        >
          <NewsletterBanner config={props.config} className="bg-blbl" />
        </MediaDecorator.Decorator>

        <Section
          id="editors-choice"
          title="Personalized AI Picks Crafted by Our Experts"
          mediaDecorator={MediaDecoratorCollection.EDITOR_CHOICE}
          className="bg-blbl"
        >
          <TabV2.Group className="w-full h-full" defaultIndex={0}>
            <TabV2.TabList list={["Tools", "AI Courses"]} />
            <TabV2.Panel className="h-full w-full">
              <ToolListing.Horizontal
                productList={props.editorChoiceToolList}
              />
            </TabV2.Panel>
            <TabV2.Panel>
              <ToolListing.Horizontal productList={props.courseList} />
            </TabV2.Panel>
          </TabV2.Group>
        </Section>

        <Section
          title="Explore AI through Blogs"
          id="blogs"
          sideComponent={
            <Button.Text
              text="View More"
              action={{
                type: "url",
                url: Paths.Frontend.BLOG_PAGES.href + "/1",
              }}
            />
          }
          className="bg-blbl"
        >
          <BlogListing.Horizontal blogList={props.blogList} />
        </Section>
        <Section className="w-full" title={""} id={"info"}>
          {parseAMW(props.heropageInfo.about)}
        </Section>
        {props.heropageInfo.faq && props.heropageInfo.faq.length > 0 && (
          <Section title="FAQs" id="faq" className="bg-blbl">
            <FAQs itemList={props.heropageInfo.faq} />
          </Section>
        )}
      </Layout.Base>
    </>
  );
};

export default Page;
