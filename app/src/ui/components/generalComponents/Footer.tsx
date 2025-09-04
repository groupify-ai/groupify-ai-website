import React from "react";
import {
  Link,
  Logo,
  parseAMW,
  SMIcons,
  Text,
} from "@/ui/components/components";
import { Configuration, Product } from "@/lib/lib";
import { FaHeart } from "react-icons/fa";
import { Paths } from "@/contants";

const Footer = (props: { config: Configuration }) => {
  return (
    <div className="flex w-full bg-primary-light/70 pt-20 pb-5 justify-center">
      <div className="flex flex-col w-full max-w-content-width items-center justify-center px-3">
        <div className="flex w-full md:flex-nowrap flex-wrap gap-x-40 gap-y-5 pb-10">
          <div className="flex flex-col w-full gap-4 align-top">
            <Logo
              responsive
              mobileLogo={props.config.mobile_logo}
              desktopLogo={props.config.desktop_logo}
            />
            {!!props.config.footer_content &&
              parseAMW(props.config.footer_content)}

            <SMIcons
              className="md:flex-nowrap flex-wrap"
              urlList={[
                props.config.youtube,
                props.config.instagram,
                props.config.facebook,
                props.config.pinterest,
                props.config.x,
                props.config.linkedin,
                props.config.tiktok,
                props.config.threads,
              ]}
            />
          </div>
          <div className="flex w-full justify-start flex-wrap gap-y-10 gap-x-28">
            {props.config.navigation?.slice(0, 2).map((e, i) => (
              <div className="flex flex-col gap-3" key={i}>
                <Text.H3>{e.group}</Text.H3>
                {e.link?.map((e, i) => (
                  <Link href={e.url} key={i}>
                    {e.title}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="flex w-full justify-start flex-wrap gap-y-10 gap-x-28">
          {props.config.navigation?.slice(2).map((e, i) => (
            <div className="flex flex-col gap-3" key={i}>
              <Text.H3>{e.group}</Text.H3>
              {e.link?.map((e, i) => (
                <Link href={e.url} key={i}>
                  {e.title}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <hr className="border border-black w-full my-4" />
        <div className="flex flex-row flex-wrap gap-1.5 w-full md:text-center items-center justify-between">
          <div className="flex flex-row flex-wrap gap-1.5 items-center">
            Copyright © {new Date().getFullYear()} GroupifyAI.
          </div>
          <span className="flex flex-row flex-wrap gap-1.5 items-center">
            Designed & Developed by{" "}
            <a
              href="https://aimedlabs.com"
              className="flex flex-row gap-1.5 justify-center items-center content-center"
            >
              <img
                alt="Aimed Labs"
                className="h-full aspect-square max-h-5 mb-1"
                src={Paths.ICONS.AIMED_LABS}
                fetchPriority="low"
              />
              Aimed Labs
            </a>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Footer;
