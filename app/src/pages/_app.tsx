import "@/styles/globals.css";
import { AppStateProvider } from "@/ui/logic/logic";
import type { AppProps } from "next/app";
import Head from "next/head";
import { Inter, Roboto, Rokkitt, Poppins } from "next/font/google";
import { CMS } from "@/lib/lib";
import React from "react";

const inter = Inter({
  variable: "--font-inter",
  display: "swap",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});
const rokitt = Rokkitt({
  variable: "--font-rokitt",
  display: "swap",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});
const poppins = Poppins({
  variable: "--font-poppins",
  display: "swap",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});
const roboto = Roboto({
  variable: "--font-roboto",
  display: "swap",
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
});
const fonts = [inter, rokitt, poppins, roboto];

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <main
        className={fonts.map((e) => e.className).reduce((p, n) => `${p} ${n}`)}
      >
        <AppStateProvider>
          <Component {...pageProps} />
        </AppStateProvider>
      </main>
    </>
  );
}
