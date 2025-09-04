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
  useDialogContext,
  useDialogControls,
} from "@/ui/components/components";
import { getAssetPathFromID, Paths } from "@/contants";
import { Layout } from "@/ui/layouts/layouts";
import { Configuration, CMS, Product } from "@/lib/lib";
import { useRouter } from "next/router";
import { MutableRefObject, useEffect, useRef, useState } from "react";
import { colors } from "@/../style_constants";
import React from "react";
import { useAPI } from "@/ui/logic/api";
import { AuthControls, useAuthState } from "@/ui/logic/auth";

interface NewToolPageProps {
  config: Configuration;
}

export async function getStaticProps(): Promise<{
  props: NewToolPageProps;
  revalidate?: number;
}> {
  const config = await CMS.getConfig();
  return {
    props: {
      config: config,
    },
  };
}

const Page = (props: NewToolPageProps) => {
  const [results, setResults] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const { getAllBookmarkedTools } = useAPI();
  const { user } = useAuthState();
  const { openDialog } = useDialogControls<void>({ id: Paths.DIALOG_ID.LOGIN });

  useEffect(() => {
    getAllBookmarkedTools()
      .then((e) => setResults(e))
      .then((_) => setIsLoading(false))
      .catch((_) => setIsLoading(false));
    if (!user) openDialog();
  }, []);

  return (
    <AuthControls>
      {({ user }) => (
        <>
          <NextSeo
            title={props.config.favorites_meta_title}
            description={props.config.favorites_meta_description}
          />
          <Layout.Base
            config={props.config}
            className="items-center mb-5 max-w-content-width"
          >
            <Hero2
              bgUrl={
                getAssetPathFromID(props.config.favorites_hero_banner?.id) ?? ""
              }
              className="flex flex-col gap-5 py-16"
            >
              {parseAMW(props.config.favorites_hero_title)}
            </Hero2>

            <div className="w-full">
              <Breadcrumb
                className="mb-6"
                path={[Paths.Frontend.HOME, Paths.Frontend.FAVORITES]}
              />
              <Section id="favorites" title="" className="w-full">
                <div className="flex flex-col justify-center items-center content-center min-h-56 w-full">
                  {isLoading ? (
                    <CircularProgress
                      color={colors.primary}
                      backgroundColor={colors.bgPrimary}
                      isIndeterminate
                    />
                  ) : (
                    <ToolGrid toolList={results} disableCardAnimation={true} />
                  )}
                </div>
              </Section>
            </div>
          </Layout.Base>
        </>
      )}
    </AuthControls>
  );
};

export default Page;
