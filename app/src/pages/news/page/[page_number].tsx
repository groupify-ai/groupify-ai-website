import {
  Hero2,
  parseAMW,
  SlideIn,
  NewsCard,
  ContentGrid,
  Pagination,
  NewsletterBanner,
  NextSeo,
} from "@/ui/components/components";
import { Constants, getAssetPathFromID, Paths } from "@/contants";
import { Layout } from "@/ui/layouts/layouts";
import { CMS, Configuration, News } from "@/lib/lib";
import { intlFormatDistance } from "date-fns";
import { PropsWithChildren } from "react";
import urlMetadata from "url-metadata";

const PER_PAGE_LIMIT = 12;

interface NewsItem {
  // Define the properties of a news item here
  // For example:
  id: number;
  title: string;
  imageSrc: string;
  description: string;
  publisherLogo: string;
  publisherName: string;
  timeAgo: string | null;
  url: string;
}

const fetchList = async (newsList: News[]) => {
  const requiredListPromises = newsList.map(async (eachItem, index) => {
    try {
      const { URL } = eachItem;
      const metadata = await urlMetadata(URL);
      const emergencyBannerImage = `${Constants.BASE_URL}/assets/ecd27d1f-30b9-41f1-924f-6e4df0f3a672.png`;
      const emergencyPublisherImage = `${Constants.BASE_URL}/assets/1a132da7-5db7-4e33-8f08-901db03994a4.png`;
      metadata.favicons = metadata.favicons.map(
        (favicon: {
          rel: string;
          type: string;
          href: string;
          sizes: string;
        }) => {
          const temp = {
            rel: favicon.rel,
            type: favicon.type || null, // Set to null if undefined
            href: favicon.href || emergencyPublisherImage,
            sizes: favicon.sizes || null,
          };
          if (temp.href != null) {
            const mainString = temp.href;
            const startUrl = metadata["msapplication-starturl"];
            if (!mainString.includes(startUrl) && startUrl != undefined) {
              temp.href = startUrl + temp.href;
            }
          }
          return temp;
        }
      );

      const newsDetails: NewsItem = {
        id: eachItem.id,
        title: metadata["og:title"] || null,
        description: metadata["og:description"] || null,
        imageSrc: metadata["og:image"].split(",")[0] || emergencyBannerImage,
        // imageSrc: metadata["og:image"],
        timeAgo: eachItem.publish_date
          ? intlFormatDistance(eachItem.publish_date, new Date())
          : null,
        publisherName: metadata["og:site_name"] || null,
        publisherLogo:
          (metadata.favicons[0] && metadata.favicons[0].href) || null,
        url: URL,
      };

      return newsDetails;
    } catch (error) {
      console.error(error);
      return null;
    }
  });

  // Use Promise.all to wait for all promises to resolve
  const requiredList = await Promise.all(requiredListPromises);
  return requiredList;
};

export async function getStaticPaths() {
  let ret = { paths: [] as any[], fallback: "blocking" };
  if (Constants.DEPLOYMENT === "staging") return ret;

  const newsCount = (await CMS.getNewsCount()) ?? 0;
  const totalPages = Math.ceil(newsCount / PER_PAGE_LIMIT);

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
  const newsCount = (await CMS.getNewsCount()) ?? 0;
  const totalPage = Math.ceil(newsCount / PER_PAGE_LIMIT);
  const currentPage = parseInt(params.page_number);
  const newsDataList: News[] = await CMS.getAllNews({
    offset: PER_PAGE_LIMIT * (currentPage - 1),
    limit: PER_PAGE_LIMIT,
  });
  const newsList = await fetchList(newsDataList);
  const config = await CMS.getConfig();

  return {
    props: {
      currentPage,
      totalPage,
      config,
      newsList: newsList,
    },
    revalidate: 60,
  };
}

const NewsListPage = ({
  currentPage,
  totalPage,
  newsList,
  config,
}: {
  currentPage: number;
  totalPage: number;
  newsList: NewsItem[];
  config: Configuration;
}) => {
  return (
    <Layout.General
      config={config}
      meta={{
        title: config.news_meta_title,
        description: config.news_meta_description,
      }}
      title={config.news_hero_title}
      bgURL={getAssetPathFromID(config.news_hero_banner?.id)}
      className="items-center mb-5 max-w-content-width"
    >
      <ContentGrid
        breadcrumb={[Paths.Frontend.HOME, Paths.Frontend.NEWS]}
        title={config.news_section_title}
        dataList={newsList.filter((e) => !!e)}
        builder={(eachItem, i, className) => (
          <NewsCard
            className={className}
            key={eachItem.id}
            title={eachItem.title}
            imageSrc={eachItem.imageSrc}
            description={eachItem.description}
            publisherLogo={eachItem.publisherLogo}
            publisherName={eachItem.publisherName}
            timeAgo={eachItem.timeAgo ?? ""}
            url={eachItem.url}
          />
        )}
      />
      <Pagination
        current={currentPage}
        total={totalPage}
        pageUrlPrefix={Paths.Frontend.NEWS_PAGES.href}
      />
      <NewsletterBanner config={config} />
    </Layout.General>
  );
};

export default NewsListPage;
