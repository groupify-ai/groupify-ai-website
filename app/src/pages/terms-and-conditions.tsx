import { Layout } from "@/ui/layouts/layouts";
import { CMS } from "@/lib/lib";
import { TextualPage, TextualPageProps } from "@/ui/pages";

export async function getStaticProps(): Promise<{
  props: TextualPageProps;
  revalidate: number;
}> {
  const text = await CMS.getTnCText();
  const config = await CMS.getConfig();
  return {
    props: { text, config },
    revalidate: 60,
  };
}

const Page = (props: TextualPageProps) => (
  <TextualPage text={props.text} config={props.config} />
);

export default Page;
