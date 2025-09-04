// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import { CMS } from "@/lib/lib";
import type { NextApiRequest, NextApiResponse } from "next";

type Data = {
  name: string;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<any>
) {
  const { search_query } = req.query;
  const output = await CMS.searchProduct(search_query?.toString() ?? "", {
    tagSearch: true,
    titleSearch: true,
    descriptionSearch: true,
  }).then((e) => e.map((f) => [f.title, f.slug]));
  res.status(200).json({ name: output });
}
