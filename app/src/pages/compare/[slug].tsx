import {
  Text,
  Section,
  Image,
  Rating,
  Button,
  parseAMW,
  Link,
} from "@/ui/components/components";
import { getAssetPathFromID, Paths } from "@/contants";
import { Layout } from "@/ui/layouts/layouts";
import {
  Configuration,
  CMS,
  Product,
  ToolCategoryList,
  CategoryValue,
  Functions,
} from "@/lib/lib";
import { ComparisonControls, ComparisonProvider } from "@/ui/logic/comparison";
import { PropsWithChildren } from "react";

interface PageProps {
  product_1: Product;
  product_2: Product;
  product_3?: Product;
  config: Configuration;
}

export async function getServerSideProps(context: {
  params: { slug: string };
}): Promise<{ props: PageProps }> {
  const toolList = (
    await Promise.all(
      context.params.slug
        .split("-vs-")
        .map((e) => CMS.getProductsFromSlug("all", e))
    )
  ).filter((e) => !!e);
  const config = await CMS.getConfig();

  let data: PageProps = {
    config,
    product_1: toolList[0]!,
    product_2: toolList[1]!,
  };
  if (toolList.length > 2) data["product_3"] = toolList[2];
  return {
    props: data,
  };
}

const Td = (props: PropsWithChildren) => (
  <td className="p-3 border border-boundary justify-center align-top">
    {props.children}
  </td>
);

const Th = (props: PropsWithChildren) => (
  <th className="p-3 border border-boundary">{props.children}</th>
);

const Tr = (props: PropsWithChildren<{ className?: string }>) => (
  <tr className="h-full">{props.children}</tr>
);

const ComparisonTable = (props: {
  product_1: Product;
  product_2: Product;
  product_3?: Product;
}) => {
  let productList: Product[] = [props.product_1, props.product_2];
  if (!!props.product_3) productList = [...productList, props.product_3];

  return (
    <table className="table-auto">
      <tbody className="min-w-[2200px]">
        <Tr>
          <th></th>
          {productList.map((e, i) => (
            <Th key={i}>
              <div className="flex flex-row xl:flex-nowrap justify-center flex-wrap items-center gap-x-3">
                <Image
                  className="size-16 rounded-2xl object-contain"
                  src={getAssetPathFromID(e.logo?.id) ?? e.logo_url ?? ""}
                  alt={e.logo?.title ?? e.title}
                  fallbackSrc={Paths.IMAGE.FALLBACK}
                />
                <Link href={e.url}>
                  <Text.H2>{e.title}</Text.H2>
                </Link>
              </div>
            </Th>
          ))}
        </Tr>
        <Tr>
          <Td>
            <Text.H3>Short Description</Text.H3>
          </Td>
          {productList.map((e, i) => (
            <Td key={i}>
              <Text.P className="h-full">{e.short_description}</Text.P>
            </Td>
          ))}
        </Tr>
        <Tr>
          <Td>
            <Text.H3>Categories</Text.H3>
          </Td>
          {productList.map((e, i) => (
            <Td key={i}>
              <Text.P>
                {e.category_relations
                  ?.map((e) => e.title)
                  .reduce((p, n) => `${p}, ${n}`)}
              </Text.P>
            </Td>
          ))}
        </Tr>
        {/* <Tr>
          <Td>
            <Text.H3>Functions</Text.H3>
          </Td>
          {productList.map((e, i) => (
            <Td key={i}>
              <Text.P>
                {e.function?
                  .map((e) => e?.title)
                  .filter((e) => !!e)
                  .reduce((p, n) => `${p}, ${n}`)}
              </Text.P>
            </Td>
          ))}
        </Tr> */}
        <Tr>
          <Td>
            <Text.H3>Pricing</Text.H3>
          </Td>
          {productList.map((e, i) => (
            <Td key={i}>
              <Text.P>{e.pricing_mode?.title ?? "—"}</Text.P>
            </Td>
          ))}
        </Tr>
        <Tr>
          <Td>
            <Text.H3>Tags</Text.H3>
          </Td>
          {productList.map((e, i) => (
            <Td key={i}>
              <Text.P>
                {e.visible_tags?.reduce((p, n, i) => `${p}, ${n}`)}
              </Text.P>
            </Td>
          ))}
        </Tr>
        <Tr>
          <Td>
            <Text.H3>Use Cases</Text.H3>
          </Td>
          {productList.map((e, i) => (
            <Td key={i}>
              <div className="flex w-full h-full justify-start items-start">
                {parseAMW(e.use_cases ?? "")}
              </div>
            </Td>
          ))}
        </Tr>

        <Tr>
          <Td>
            <Text.H3>Overall Satisfaction</Text.H3>
          </Td>
          {productList.map((e, i) => (
            <Td key={i}>
              <Rating rating={e.overall_satisfaction ?? 0} size={30} />
              <Text.P>({e.overall_satisfaction})</Text.P>
            </Td>
          ))}
        </Tr>

        <Tr>
          <Td>
            <Text.H3>Value for Money</Text.H3>
          </Td>
          {productList.map((e, i) => (
            <Td key={i}>
              <Rating rating={e.value_for_money ?? 0} />
              <Text.P>({e.value_for_money})</Text.P>
            </Td>
          ))}
        </Tr>
        <Tr>
          <Td>
            <Text.H3>Intuitive Interface</Text.H3>
          </Td>
          {productList.map((e, i) => (
            <Td key={i}>
              <Rating rating={e.intuitive_interface ?? 0} />
              <Text.P>({e.intuitive_interface})</Text.P>
            </Td>
          ))}
        </Tr>
        <Tr>
          <Td>
            <Text.H3>Ease of Use</Text.H3>
          </Td>
          {productList.map((e, i) => (
            <Td key={i}>
              <Rating rating={e.ease_of_use ?? 0} />
              <Text.P>({e.ease_of_use})</Text.P>
            </Td>
          ))}
        </Tr>
        <Tr>
          <Td>
            <Text.H3>Ease of Customization</Text.H3>
          </Td>
          {productList.map((e, i) => (
            <Td key={i}>
              <Rating rating={e.ease_of_customization ?? 0} />
              <Text.P>({e.ease_of_customization})</Text.P>
            </Td>
          ))}
        </Tr>

        <Tr>
          <Td>
            <Text.H3>Link to Pricing Page</Text.H3>
          </Td>
          {productList.map((e, i) => (
            <Td key={i}>
              {!!e.pricing_url ? (
                <Button.Primary
                  text="Pricing"
                  action={{
                    type: "url",
                    url: e.pricing_url,
                  }}
                />
              ) : (
                "—"
              )}
            </Td>
          ))}
        </Tr>
      </tbody>
    </table>
  );
};

const Page = (props: PageProps) => {
  const title =
    `${props.product_1.title} vs ${props.product_2.title}` +
    (!!props.product_3 ? ` vs ${props.product_3.title}` : "");

  return (
    <Layout.General
      config={props.config}
      title={`<h1>${title}</h1>`}
      meta={{
        title: `Comparison between - ${title}`,
        description: `Comparison between - ${title}`,
      }}
      className="items-center mb-5 max-w-content-width"
    >
      {/* <Breadcrumb path={[Paths.Frontend.HOME, Paths.Frontend]}/> */}
      <Section id="comparison" title="" className="w-full">
        <div className="flex items-center content-center min-h-56 w-full overflow-x-auto">
          <ComparisonTable
            product_1={props.product_1}
            product_2={props.product_2}
            product_3={props.product_3}
          />
        </div>
      </Section>
    </Layout.General>
  );
};

export default Page;
