import {
  Hero2,
  SlideIn,
  Form,
  Text,
  SearchBox,
  ToolGrid,
  Section,
  Breadcrumb,
  parseAMW,
  CircularProgress,
  NextSeo,
} from "@/ui/components/components";
import { getAssetPathFromID, Paths } from "@/contants";
import { Layout } from "@/ui/layouts/layouts";
import { Configuration, CMS, Product } from "@/lib/lib";
import { useRouter } from "next/router";
import { MutableRefObject, useEffect, useRef, useState } from "react";
import { colors } from "@/../style_constants";
import React from "react";

interface NewToolPageProps {
  config: Configuration;
  toolCount: number;
}

export async function getStaticProps(): Promise<{
  props: NewToolPageProps;
  revalidate?: number;
}> {
  const config = await CMS.getConfig();
  const toolCount = await CMS.getProductCount("all");
  return {
    props: {
      config: config,
      toolCount,
    },
    revalidate: 60 * 60 * 5,
  };
}

const SearchPage = (props: NewToolPageProps) => {
  const [results, setResults] = useState<Product[]>([]);
  const [query, setQuery] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const logic = async () => {
      setIsLoading(true);
      if (query === "")
        setResults(await CMS.getAllProducts("all", { limit: 20 }));
      else
        setResults(
          await CMS.searchProduct(query, {
            tagSearch: true,
            titleSearch: true,
            descriptionSearch: true,
          })
        );
      setIsLoading(false);
    };
    logic().catch((e) => {
      setIsLoading(false);
      setResults([]);
      console.error(e);
    });
  }, [query]);

  return (
    <>
      <NextSeo
        title={props.config.search_meta_title}
        description={props.config.search_meta_description}
      />
      <Layout.Base
        config={props.config}
        className="items-center mb-5 max-w-content-width"
      >
        <Hero2
          bgUrl={getAssetPathFromID(props.config.search_hero_banner.id) ?? ""}
          className="flex flex-col gap-5 py-16"
        >
          {parseAMW(props.config.search_hero_title)}
          <SearchBox onSearch={(e) => setQuery(e)} />
        </Hero2>

        <div className="w-full">
          <Breadcrumb
            className="mb-6"
            path={[Paths.Frontend.HOME, Paths.Frontend.SEARCH]}
          />
          <Section
            id="search-results"
            title={
              query === ""
                ? "Explore the AI tools"
                : 'Results for "' + query + '"'
            }
            subtitle={
              query === ""
                ? "Use search to find the best match"
                : "Searched through " +
                  props.toolCount +
                  " AI tools throughout the world"
            }
            className="w-full"
          >
            <div className="flex flex-col justify-center items-center content-center min-h-56 w-full">
              {isLoading ? (
                <CircularProgress
                  color={colors.primary}
                  backgroundColor={colors.bgPrimary}
                  isIndeterminate
                />
              ) : (
                <ToolGrid
                  toolList={results}
                  disableCardAnimation={true}
                  activateLoadMore={true}
                />
              )}
            </div>
          </Section>
        </div>
      </Layout.Base>
    </>
  );
};

export default SearchPage;
