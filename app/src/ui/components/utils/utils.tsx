import parse, {
  attributesToProps,
  HTMLReactParserOptions,
  domToReact,
} from "html-react-parser";
import { Iframe, Text, Ahref } from "@/ui/components/components";

interface TextReplacementOptions {
  h1?: React.ComponentType;
  h2?: React.ComponentType;
  h3?: React.ComponentType;
  p?: React.ComponentType;
  ul?: React.ComponentType;
  li?: React.ComponentType;
  ol?: React.ComponentType;
}

const createOptions = (
  textReplacementOption: TextReplacementOptions
): HTMLReactParserOptions => {
  const options: HTMLReactParserOptions = {
    replace(domNode: any) {
      if (
        domNode.data === "\n" &&
        !(domNode.prev !== undefined && domNode.prev?.name === undefined)
      ) {
        return <></>;
        // return <br />;
      } else {
        if (!domNode.attribs) return;
        let Component: undefined | React.ComponentType;
        switch (domNode.name) {
          case "iframe":
            Component = Iframe;
            break;
          case "a":
            Component = Ahref;
            break;
          case "h1":
            Component = textReplacementOption.h1;
            break;
          case "h2":
            Component = textReplacementOption.h2;
            break;
          case "h3":
            Component = textReplacementOption.h3;
            break;
          case "p":
            Component = textReplacementOption.p;
            break;
          case "ul":
            Component = textReplacementOption.ul;
            break;
          case "ol":
            Component = textReplacementOption.ol;
            break;
          case "li":
            Component = textReplacementOption.li;
            break;
        }
        if (!Component) return;

        let props: any = attributesToProps(domNode.attribs);
        delete props.style;
        delete props.width;
        delete props.height;
        return (
          <Component {...props}>
            {domToReact(domNode.children, options)}
          </Component>
        );
      }
    },
  };
  return options;
};

const parseAMW = (text: string, options?: TextReplacementOptions) =>
  parse(
    text,
    createOptions({
      h1: Text.H1,
      h2: Text.H2,
      h3: Text.H3,
      p: Text.P,
      ul: Text.UL,
      li: Text.LI,
      ol: Text.OL,
      ...options,
    })
  );
function convertToEmbedLink(url: string) {
  // Regular expressions to match YouTube URLs
  const youtubeRegex =
    /(?:https?:\/\/)?(?:www\.)?youtube\.com\/watch\?v=([a-zA-Z0-9_-]+)/;
  const youtuBeRegex = /(?:https?:\/\/)?(?:www\.)?youtu\.be\/([a-zA-Z0-9_-]+)/;

  let videoId;

  // Extract the video ID from the URL
  if (youtubeRegex.test(url)) {
    videoId = url.match(youtubeRegex)?.[1];
  } else if (youtuBeRegex.test(url)) {
    videoId = url.match(youtuBeRegex)?.[1];
  } else {
    throw new Error("Invalid YouTube URL");
  }

  // Construct the embed URL
  const embedUrl = `https://www.youtube.com/embed/${videoId}`;
  return embedUrl;
}

const delayedPromise = (delay: number) =>
  new Promise((res) => setTimeout(res, delay));

export { parseAMW, convertToEmbedLink, delayedPromise };
