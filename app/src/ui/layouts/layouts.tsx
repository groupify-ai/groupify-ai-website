import { CMS, Configuration } from "@/lib/lib";
import { ClassNameValue, twMerge } from "tailwind-merge";
import {
  Dialog,
  DialogProvider,
  Form,
  NewsletterDialog,
  ShareDialog,
  UnderDev,
  Navbar,
  Footer,
  GoogleAnalytics,
  Hero2,
  Text,
  parseAMW,
  LoginDialog,
  Review,
  CompareBottomPanel,
  ErrorDialog,
  NextSeo,
  ThankYouDialog,
} from "@/ui/components/components";
import { getAssetPathFromID, Paths } from "@/contants";
import { PropsWithChildren } from "react";
import { useRouter } from "next/router";

const Base = ({
  config,
  children,
  className,
}: {
  config: Configuration;
  children: any;
  className?: string;
}) => {
  const contentAreaClass = "md:px-14 px-4";

  return (
    <DialogProvider>
      <GoogleAnalytics id={config.google_analytics_id ?? ""} />
      <div
        className={twMerge(
          "flex flex-col p-0 m-0 h-fit min-h-screen flex-grow w-full overflow-x-clip font-roboto text-primary",
          "bg-center bg-contain"
        )}
      >
        <div className="fixed -z-30 flex items-center w-[100vw] h-[100vh]">
          {[
            "top-10 left-[100px] w-72 h-7/10",
            "top-28 right-[300px] w-96 aspect-square rounded-full",
            "bottom-0 left-[250px] w-96 aspect-square rounded-full",
            "bottom-0 right-[300px] w-72 h-1/2",
          ].map((e, i) => (
            <>
              <div
                key={i}
                className={twMerge(
                  "animate-bg-translate",
                  "absolute filter",
                  "blur-[100px]",
                  "bg-primary-light-extra/40",
                  e
                )}
              />
            </>
          ))}
        </div>

        <NewsletterDialog text={config.subscription_box_text} />
        <ShareDialog />
        <LoginDialog />
        <UnderDev />
        <Review.Dialog />
        <ErrorDialog.Dialog />
        <CompareBottomPanel />
        <ThankYouDialog.Dialog />
        <Navbar config={config} className={twMerge(contentAreaClass)} />
        <div
          className={twMerge(
            "flex flex-col flex-grow w-full justify-center content-start mx-auto items-stretch",
            "lg:gap-10 gap-10",
            contentAreaClass,
            className
          )}
        >
          {children}
        </div>
        <Footer config={config} />
      </div>
    </DialogProvider>
  );
};

const General = (
  props: PropsWithChildren<{
    config: Configuration;
    meta?: { title?: string; description?: string };
    title: string;
    bgURL?: string;
    className?: string;
  }>
) => {
  return (
    <>
      <NextSeo
        title={props.meta?.title ?? ""}
        description={props.meta?.description ?? ""}
      />
      <Base config={props.config} className={props.className}>
        <Hero2 bgUrl={props.bgURL ?? ""}>{parseAMW(props.title)}</Hero2>
        {props.children}
      </Base>
    </>
  );
};

const Layout = {
  Base,
  General,
};

export { Layout };
