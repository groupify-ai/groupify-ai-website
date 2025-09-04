import * as React from "react";
import { Layout } from "@/ui/layouts/layouts";
import { CMS, Configuration, NewToolFormPage } from "@/lib/lib";
import {
  Form,
  Hero2,
  parseAMW,
  SlideIn,
  Text,
} from "@/ui/components/components";
import { getAssetPathFromID } from "@/contants";

interface NewToolPageProps {
  config: Configuration;
  pageConfig: NewToolFormPage;
}

export async function getStaticProps(): Promise<{
  props: NewToolPageProps;
  revalidate?: number;
}> {
  const config = await CMS.getConfig();
  const newToolFormConfig = await CMS.getConfigv2().then(
    (e) => e.newToolFormPage
  );
  return {
    props: {
      config: config,
      pageConfig: newToolFormConfig,
    },
    revalidate: 60 * 1000,
  };
}

const NewToolPage = (props: NewToolPageProps) => {
  return (
    <>
      <Layout.General
        config={props.config}
        className="items-center mb-5 w-full max-w-content-width"
        title={props.pageConfig.hero_title}
        bgURL={getAssetPathFromID(props.pageConfig.hero_banner?.id)}
      >
        <div className="flex flex-col justify-start w-full max-w-screen-lg">
          {parseAMW(props.pageConfig.instructions ?? "")}
        </div>
        <Form.NewTool
          className="w-full max-w-screen-lg content-center items-center outline-1 outline-boundary-light p-4 bg-gray-200 bg-opacity-40 rounded-xl"
          legend="Subscribe To Our Newletter"
        />
      </Layout.General>
    </>
  );
};

export default NewToolPage;
