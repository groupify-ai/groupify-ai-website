import { Paths } from "@/contants";
import { CMS } from "@/lib/lib";
import { MY_CMS_SECRET, RequestBody } from "./common";

type Collection = "Products" | "Blogs";

async function handleDeleteEvent(data: any, res: any) {
  // console.log("> insidie handleDeleteEvent", JSON.stringify(data, null, 4));
  // console.log("> ignoring handleDeleteEvent");
}

async function handleCreateEvent(
  data: Extract<RequestBody, { event: "items.create" }>,
  res: any
) {
  // console.log("> insidie handleCreateEvent", JSON.stringify(data, null, 4));
  switch (data.collection) {
    case "Products":
      {
        await CMS.getAllProducts("all", { filter: { id: { _eq: data.key } } })
          .then((f) => f[0])
          .then((f) => {
            var path = f.course
              ? Paths.Frontend.AI_COURSES.path
              : Paths.Frontend.AI_TOOL.path;
            path = path + "/" + f.slug;
            res.revalidate(path);
          });
      }
      break;
    case "direct_blogs":
      {
        await CMS.getDirectBlogFromKey(parseInt(data.key)).then((f) =>
          res.revalidate(`${Paths.Frontend.HOME.path}/${f?.slug}`)
        );
      }
      break;
    case "Blogs":
      {
        await CMS.getBlogFromKey(parseInt(data.key)).then((f) =>
          res.revalidate(`${Paths.Frontend.BLOG.path}/${f?.slug}`)
        );
      }
      break;
    default:
      throw {
        status: 500,
        message: `Collection ${data.collection} not supported`,
      };
  }
  await res.revalidate(`/`);
}

async function handleUpdateEvent(
  data: Extract<RequestBody, { event: "items.update" }>,
  res: any
) {
  // console.log("> insidie handleUpdateEvent", JSON.stringify(data, null, 4));
  switch (data.collection) {
    case "Products":
      {
        const promistList = data.keys.map((e) =>
          CMS.getAllProducts("all", { filter: { id: { _eq: e } } })
            .then((f) => f[0])
            .then((f) => {
              var path = f.course
                ? Paths.Frontend.AI_COURSES.path
                : Paths.Frontend.AI_TOOL.path;
              path = path + "/" + f.slug;
              // console.log(
              //   `> Gonna revalidate Product: ${f.title} | ${f.slug} | ${path}`
              // );
              res.revalidate(path);
            })
        );
        await Promise.all(promistList);
      }
      break;
    case "Blogs":
      {
        const promistList = data.keys.map((e) =>
          CMS.getBlogFromKey(parseInt(e)).then((f) =>
            res.revalidate(`${Paths.Frontend.BLOG.path}/${f?.slug}`)
          )
        );
        await Promise.all(promistList);
      }
      break;
    default:
      throw {
        status: 500,
        message: `Collection ${data.collection} not supported`,
      };
  }
  await res.revalidate(`/`);
}

export default async function handler(req: any, res: any) {
  // console.log("> inside revalidate handler");
  try {
    if (req.method !== "POST")
      throw { status: 405, message: "Method not allowed" };
    if (req.headers["x-directus-secret"] !== MY_CMS_SECRET)
      throw { status: 401, message: "Invalid token" };

    const data: RequestBody = req.body;

    try {
      switch (data.event) {
        case "items.create":
          await handleCreateEvent(req.body, res);
          break;
        case "items.update":
          await handleUpdateEvent(req.body, res);
          break;
        case "items.delete":
          await handleDeleteEvent(req.body, res);
          break;
        default:
          throw "Event not supported";
      }
      return res.json({ revalidated: true });
    } catch (err: any) {
      throw {
        status: 500,
        message: `Error revalidating - ${JSON.stringify(err, null, 4)}`,
      };
    }
  } catch (err: any) {
    console.error("E> inside revalidate: ", JSON.stringify(err, null, 4));
    return res.status(err.status).json({ message: err.message });
  }
}
