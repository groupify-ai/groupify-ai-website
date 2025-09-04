import {
  convertToEmbedLink,
  parseAMW as defaultParse,
} from "@/ui/components/utils/utils";
import {
  TabGroup,
  Section,
  ToolListing,
  Button,
  Rating as RatingUI,
  Image,
  Breadcrumb,
  ProductPageText as Text,
  ClickToOpenDialog,
  HorizontalScroller,
  ReviewCard,
  FAQs,
  FAQItem,
  SMIcons,
  NextSeo,
} from "@/ui/components/components";
import { Constants, getAssetPathFromID, Paths } from "@/contants";
import { Layout } from "@/ui/layouts/layouts";
import { CMS, Configuration, Product, Review, Rating } from "@/lib/lib";
import { twMerge } from "tailwind-merge";
import { ComparisonControls, StatefulBuilder } from "@/ui/logic/logic";
import copy from "copy-to-clipboard";

const parseAMW = (text: string) =>
  defaultParse(text, {
    p: Text.P,
    li: Text.LI,
  });

type PageProps = {
  product: Product;
  config: Configuration;
  alternateProductList: Product[];
  featuredProductList: Product[];
  reviews: Review[];
  disableEmbedSection: boolean;
  disableClaimButton: boolean;
};

const ToolShowcase = (props: {
  data: Product;
  className: string;
  disableClaimButton: boolean;
}) => {
  const largeImageClasses = "rounded-2xl aspect-video w-full overflow-auto";
  const showVideo = !!props.data.youtube_url;
  return (
    <div className={twMerge("flex flex-col gap-1.5 w-full", props.className)}>
      {!props.disableClaimButton && (
        <Button.Text
          text="Is this tool maintained by you? Click to claim it"
          className="font-normal text-base text-left hover:underline"
          action={{
            type: "url",
            url: Paths.Frontend.NEW_TOOL_FORM.href,
            underline: true,
          }}
        />
      )}
      {!showVideo && (
        <Image
          className={twMerge(
            largeImageClasses,
            "object-contain outline outline-1 outline-boundary-light bg-bg-primary"
          )}
          src={getAssetPathFromID(props.data.large_image?.id) ?? ""}
          alt={props.data.large_image?.title ?? ""}
          fallbackSrc={Paths.IMAGE.FALLBACK}
        />
      )}
      {showVideo && (
        // TODO: There already exists an IFrame component. Maybe use that ? Or create a common component ?
        <iframe
          className={twMerge(
            "outline outline-1 outline-boundary-light bg-bg-primary",
            largeImageClasses
          )}
          src={convertToEmbedLink(props.data.youtube_url ?? "")}
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      )}
    </div>
  );
};

const Hero = ({
  data,
  ...props
}: {
  data: Product;
  disableClaimButton: boolean;
}) => {
  const logoSource = getAssetPathFromID(data.logo?.id) ?? data.logo_url ?? "";
  const logoAltText = data.logo?.title ?? data.title;
  return (
    <div className="justify-start items-start gap-8 flex w-full">
      <div className="flex flex-col justify-start items-start gap-4 max-w-full xl:max-w-[45%]">
        <div className="flex justify-between w-full items-center">
          <div className="justify-start items-center align-top gap-6 flex">
            <div className="relative w-fit h-fit">
              <Image
                className="w-28 aspect-square rounded-md object-contain outline outline-1 outline-boundary-light bg-bg-primary"
                src={logoSource}
                alt={logoAltText}
                fallbackSrc={Paths.IMAGE.FALLBACK}
              />
              {!!data.verified && (
                <img
                  src={Paths.ICONS.VERIFIED}
                  className="absolute -top-2 -right-2 size-6 justify-center items-center inline-flex"
                  alt="icon"
                />
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <Text.H1 className="font-bold">{data.title}</Text.H1>
              <div className="flex gap-2">
                <RatingUI rating={data.overall_satisfaction ?? 0} />
                <span className="text-app-primary">
                  ({data.review_count ?? 0} reviews)
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <Button.Share url={data.url} />
            <Button.Bookmark productId={data.id} />
          </div>
        </div>
        <ToolShowcase
          className="xl:hidden flex"
          data={data}
          disableClaimButton={props.disableClaimButton}
        />
        <Text.P>{data.short_description}</Text.P>
        <div className="justify-start items-center gap-4 inline-flex">
          <SMIcons
            urlList={[
              data.instagram ?? "",
              data.facebook ?? "",
              data.linkedin ?? "",
              data.tiktok ?? "",
            ]}
          />
        </div>
        <div>
          <div className="justify-start items-start gap-1 inline-flex flex-wrap">
            <span className="font-semibold">Key AI Functions:</span>
            {data.visible_tags?.map((e, i) => (
              <span
                key={e}
                className="text-tertiary text-base font-normal font-roboto leading-normal"
              >
                {`${e}${i + 1 !== data.visible_tags?.length ? "," : ""}`}
              </span>
            ))}
          </div>
        </div>
        <div className="justify-start items-start gap-6 flex flex-wrap">
          <ComparisonControls>
            {({ addProduct }) => (
              <Button.PrimaryBoundary
                text="Start Comparing"
                action={{
                  type: "callback",
                  onClick: async () => addProduct(data),
                }}
              />
            )}
          </ComparisonControls>
          <Button.Primary
            text="Visit"
            action={{ type: "url", url: data.tool_url ?? "" }}
          />
        </div>
        {!!data.coupon_code && (
          <div className="md:w-fit w-full rounded-md p-2.5 px-5 outline outline-1 outline-boundary-light text-center bg-slate-400/40">
            <Text.H3>Click for Exclusive Discounts</Text.H3>
          </div>
        )}
      </div>
      <ToolShowcase
        className="xl:flex hidden"
        data={data}
        disableClaimButton={props.disableClaimButton}
      />
    </div>
  );
};

const ReviewSectionBody = (props: {
  className?: string;
  reviewList: Review[];
  product: Product;
}) => {
  const sliceAt = props.reviewList.length > 10 ? 6 : 10;
  const topReviewList = props.reviewList.slice(0, sliceAt);
  const horizontalReviewList = props.reviewList.slice(sliceAt);
  return (
    <>
      <div
        className={twMerge(
          "flex flex-row flex-wrap gap-6 w-full justify-start",
          props.className
        )}
      >
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <Text.P className="font-semibold">
              <span className="text-4.5xl">
                {props.product.overall_satisfaction ?? 0}
              </span>{" "}
              / 5
            </Text.P>
            <Text.Indicative>
              from {props.product.review_count ?? 0} reviews
            </Text.Indicative>
            <div className="self-stretch h-px border border-white/70"></div>
          </div>
          <div className="grid grid-cols-1 w-fit gap-1">
            {[
              ["Ease of Use", props.product.ease_of_use ?? 0],
              [
                "Ease of Customization",
                props.product.ease_of_customization ?? 0,
              ],
              ["Intuitive Interface", props.product.intuitive_interface ?? 0],
              ["Value for Money ", props.product.value_for_money ?? 0],
              [
                "Support Team Responsiveness ",
                props.product.support_team_responsiveness ?? 0,
              ],
            ].map(([k, v], i) => (
              <div
                className="flex gap-3 items-center whitespace-nowrap"
                key={i}
              >
                <Text.P>{k}</Text.P>
                <RatingUI rating={v as number} />
              </div>
            ))}
          </div>
        </div>
        <div
          className={twMerge(
            "flex w-full flex-col gap-4",
            "md:flex-row md:items-start md:justify-center"
          )}
        >
          <div className="flex flex-col w-full md:max-w-5/10 justify-center gap-4 px-5">
            {topReviewList.map(
              (e, i) =>
                i % 2 === 0 && (
                  <ReviewCard key={i} data={e} className="h-fit text-primary" />
                )
            )}
          </div>
          <div className="flex flex-col w-full md:max-w-5/10 justify-center gap-4 px-5">
            {topReviewList.map(
              (e, i) =>
                i % 2 !== 0 && (
                  <ReviewCard key={i} data={e} className="h-fit text-primary" />
                )
            )}
          </div>
        </div>
        {horizontalReviewList.length > 0 && (
          <div className="px-5 w-full">
            <HorizontalScroller
              dataList={props.reviewList}
              builder={(e, _, className) => (
                <ReviewCard
                  key={e.id}
                  data={e}
                  className={twMerge("h-full", className)}
                />
              )}
            />
          </div>
        )}
      </div>
    </>
  );
};

const ProductBody = (props: {
  config: Configuration;
  product: Product;
  alternateProductList: Product[];
  featuredProductList: Product[];
  reviews: Review[];
  disableEmbedSection: boolean;
}) => {
  const embedCode = `
  <a target="_" href=${props.product.url}>
    <iframe
      style="pointer-events: none;"
      src="${Paths.Frontend.AI_TOOL.href}/embed/${props.product.id}"
      width="350"
      height="86"
      scrolling="no"
      frameborder="0"
      allowTransparency="true"
      allow="encrypted-media"
    ></iframe>
  </a>
  `;
  const faqList: FAQItem[] = [
    [props.product.faq_1_question ?? "", props.product.faq_1_answer ?? ""],
    [props.product.faq_2_question ?? "", props.product.faq_2_answer ?? ""],
    [props.product.faq_3_question ?? "", props.product.faq_3_answer ?? ""],
  ]
    .filter(([question, answer]) => question !== "" && answer !== "")
    .map(([question, answer]) => ({ question, answer }));
  return (
    <>
      <div className="flex flex-col gap-20 w-full h-full">
        <TabGroup.Vertical
          className="gap-7 my-6"
          additionalTabs={["Alternative Tools"]}
        >
          <Section
            id="Description"
            title={"Description for " + props.product.title}
            tabHide={!props.product.long_description}
          >
            {parseAMW(props.product.long_description)}
          </Section>
          <Section
            id="Pricing"
            title={"Pricing for " + props.product.title}
            tabHide={!props.product.pricing && !props.product.pricing_url}
            insideSection={{ className: "items-baseline" }}
          >
            {!!props.product.pricing && (
              <>{parseAMW(props.product.pricing ?? "")}</>
            )}
            {!!props.product.pricing_url && (
              <Button.Primary
                text="Pricing"
                action={{
                  type: "url",
                  url: props.product.pricing_url,
                }}
              />
            )}
          </Section>
          <Section
            id="Use Cases"
            title={"Use Cases for " + props.product.title}
            tabHide={!props.product.use_cases}
          >
            {parseAMW(props.product.use_cases ?? "")}
          </Section>
          {!!props.product.opinion && (
            <Section className="w-full" title={""} id={"opinion"}>
              {parseAMW(props.product.opinion)}
            </Section>
          )}
          <Section
            id="FAQs"
            title={"FAQs for " + props.product.title}
            tabHide={!props.product.faq_1_question}
          >
            {!!props.product.faq_1_question && <FAQs itemList={faqList} />}
          </Section>

          {!props.disableEmbedSection && (
            <Section title={"Embed for " + props.product.title}>
              <div className="flex flex-col flex-wrap gap-2 justify-start w-full">
                <Text.P>
                  Add a live badge on your website, showcasing your ever
                  increasing ratings & authority at Groupify AI
                </Text.P>
                <ClickToOpenDialog
                  dialogId={Paths.DIALOG_ID.EMBED_CODE}
                  args={{ config: props.config, product: props.product }}
                >
                  <div
                    dangerouslySetInnerHTML={{
                      __html: embedCode,
                    }}
                  ></div>
                </ClickToOpenDialog>
                <StatefulBuilder<boolean> initialValue={false}>
                  {({ state, setState }) => {
                    if (state) {
                      setTimeout(() => setState(false), 1.5 * 1000);
                      return (
                        <Text.P className="px-2 bg-gray-300 rounded-md w-fit">
                          Embed code copied
                        </Text.P>
                      );
                    }
                    return (
                      <Button.Text
                        text="Click to copy embed code"
                        action={{
                          type: "callback",
                          onClick: async () => {
                            copy(embedCode);
                            setState(true);
                          },
                        }}
                      />
                    );
                  }}
                </StatefulBuilder>
              </div>
            </Section>
          )}

          <Section
            id="Reviews"
            title={"Reviews for " + props.product.title}
            className={twMerge(
              "bg-primary outline outline-1 outline-boundary-light rounded-xl",
              "md:p-5 p-3",
              "bg-gradient-to-br from-primary-light to-primary",
              "backdrop-filter backdrop-blur-lg bg-opacity-70",
              "text-white",
              "overflow-clip",
              "w-full"
            )}
            sideComponent={
              <Button.WriteAReview
                reviewList={props.reviews}
                product={props.product}
              />
            }
          >
            <ReviewSectionBody
              reviewList={props.reviews}
              product={props.product}
            />
          </Section>
        </TabGroup.Vertical>
      </div>
    </>
  );
};

const Page = (props: PageProps) => {
  const logoSource =
    getAssetPathFromID(props.product.logo?.id) ?? props.product.logo_url;
  return (
    <>
      <NextSeo
        title={props.product.meta_title ?? props.product.title}
        description={
          props.product.short_description ?? props.product.long_description
        }
        additionalMetaTags={[
          {
            name: "keywords",
            content:
              props.product.visible_tags?.reduce((a, b) => a + "," + b) ?? "",
          },
        ]}
        openGraph={{
          type: "Product",
          title: props.product.title,
          description:
            props.product.short_description ?? props.product.long_description,
          images: [
            {
              url:
                props.product.logo_url ??
                getAssetPathFromID(props.product.logo?.id) ??
                Paths.IMAGE.FALLBACK,
            },
          ],
          url: props.product.url,
        }}
      />
      <Layout.Base
        config={props.config}
        className="w-full flex-col justify-center lg:gap-6 gap-6 inline-flex my-8 max-w-content-width overflow-clip"
      >
        <Breadcrumb
          path={[
            Paths.Frontend.HOME,
            props.product.course
              ? Paths.Frontend.AI_COURSES
              : Paths.Frontend.AI_TOOL,
            {
              title: props.product.title,
              href: props.product.url,
            },
          ]}
        />
        <div className="w-full flex-col justify-center md:gap-10 gap-default-vertical-gap inline-flex">
          <Hero
            data={props.product}
            disableClaimButton={props.disableClaimButton}
          />
          <div className="flex flex-col w-full gap-5 mb-5">
            <div className="flex flex-row justify-center items-start gap-4 w-full">
              <div className="lg:mr-6 w-full lg:max-w-7.5/10">
                <ProductBody
                  config={props.config}
                  product={props.product}
                  alternateProductList={props.alternateProductList}
                  featuredProductList={props.featuredProductList}
                  reviews={props.reviews}
                  disableEmbedSection={props.disableEmbedSection}
                />
              </div>
              <div className="lg:block hidden w-full max-w-2.5/10">
                <ToolListing.Vertical productList={props.featuredProductList} />
              </div>
            </div>
            <Section
              id="Alternative Tools"
              title={"Alternative Tools for " + props.product.title}
            >
              <ToolListing.Horizontal
                productList={props.alternateProductList}
              />
            </Section>
            <Section
              id="Featured Tools"
              title="Featured Tools"
              className="lg:hidden"
            >
              <ToolListing.Horizontal productList={props.featuredProductList} />
            </Section>
          </div>
        </div>
      </Layout.Base>
    </>
  );
};

export { Page };
export type { PageProps };
