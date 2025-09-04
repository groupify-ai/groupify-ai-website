import { parseAMW } from "@/ui/components/components";
import { Layout } from "@/ui/layouts/layouts";
import { Configuration } from "@/lib/lib";
import { twMerge } from "tailwind-merge";

interface PageProps {
  text: string;
  config: Configuration;
}

const Page = (props: PageProps & { type?: "text-center" }) => (
  <Layout.Base
    config={props.config}
    className={twMerge("max-w-content-width", "my-10")}
  >
    <div
      className={twMerge(
        "flex flex-col",
        props.type === "text-center"
          ? "text-center items-center justify-center"
          : ""
      )}
    >
      {parseAMW(props.text)}
    </div>
  </Layout.Base>
);

export { Page };
export type { PageProps };
