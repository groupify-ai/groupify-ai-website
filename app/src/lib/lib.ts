import { Constants, Paths } from "@/contants";
import {
  createDirectus,
  readItems,
  rest,
  readSingleton,
  aggregate,
  createItem,
  authentication,
  readMe,
  graphql,
  updateItem,
  deleteItems,
} from "@directus/sdk";
import { nullable, z } from "zod";
import { isEmpty, isEmail } from "validator";
import { ValidationError } from "./exceptions";
import { Rating } from "./rating";
import { filter } from "@chakra-ui/react";

// TODO: This entire file is in need of a huge refactoring

const User = z.object({
  id: z.string(),
  firstname: z.string(),
  lastname: z.string(),
});
type User = z.infer<typeof User>;

const ConfigurationDataExample = {
  id: 1,
  website_title: "Groupify AI",
  website_description: "Groupify AI" as string,
  desktop_logo: {
    id: "d99421c2-df27-436f-b891-1d8ec65eeb34",
    title: "large-image" as null | string,
  } as File,
  mobile_logo: {
    id: "d99421c2-df27-436f-b891-1d8ec65eeb34",
    title: "large-image" as null | string,
  } as File,
  favicon: { id: "6a9e03d2-c769-471e-a5b1-2a1219d87ef8", title: "" } as File,
  Menu: [1, 2, 3],
  Footer_Links: [],
  footer_content: "" as string | null,
  linkedin: "https://linkedin.com",
  facebook: "https://linkedin.com",
  instagram: "https://linkedin.com",
  x: "https://linkedin.com",
  tiktok: "https://linkedin.com",
  pinterest: "https://linkedin.com",
  youtube: "https://linkedin.com",
  threads: "https://linkedin.com",

  google_analytics_id: "" as string | null,

  background_colors: [
    {
      color: "",
      blurriness: 1,
      top: 1 as undefined | number,
      bottom: 1 as undefined | number,
      right: 1 as undefined | number,
      left: 1 as undefined | number,
    },
  ],

  signup_box: {
    id: "d99421c2-df27-436f-b891-1d8ec65eeb34",
    title: "large-image" as null | string,
  } as File,
  subscribe_box: {
    id: "d99421c2-df27-436f-b891-1d8ec65eeb34",
    title: "large-image" as null | string,
  } as File,

  news_hero_banner: {
    id: "d99421c2-df27-436f-b891-1d8ec65eeb34",
    title: "large-image" as null | string,
  } as File,
  news_hero_title: "" as string,
  news_section_title: "" as string,
  news_meta_title: "" as string,
  news_meta_description: "" as string,

  blogs_hero_banner: {
    id: "d99421c2-df27-436f-b891-1d8ec65eeb34",
    title: "large-image" as null | string,
  } as File,
  blogs_hero_title: "" as string,
  blogs_section_title: "" as string,
  blogs_meta_title: "" as string,
  blogs_meta_description: "" as string,

  search_hero_banner: {
    id: "d99421c2-df27-436f-b891-1d8ec65eeb34",
    title: "large-image" as null | string,
  } as File,
  search_hero_title: "" as string,
  search_meta_title: "" as string,
  search_meta_description: "" as string,

  favorites_hero_banner: {
    id: "d99421c2-df27-436f-b891-1d8ec65eeb34",
    title: "large-image" as null | string,
  } as File | undefined,
  favorites_hero_title: "" as string,
  favorites_meta_title: "" as string,
  favorites_meta_description: "" as string,

  website_background: {
    id: "d99421c2-df27-436f-b891-1d8ec65eeb34",
    title: "large-image" as null | string,
  } as File | null,

  navigation: [] as
    | {
        group: string;
        link?: { title: string; url: string }[];
      }[]
    | undefined,

  subscription_box_text: "" as string,
};

interface File {
  id: string;
  title: string | null;
}

interface Blog {
  id: string;
  slug: string;
  title: string;
  content: string;
  sub_title?: string;
  description: string;
  image?: File;
  tags: string;
  date_created: Date;
  read_minutes?: number;
}

interface News {
  id: number;
  URL: string;
  date_created: Date;
  publish_date: Date;
}

const CategoryValue = z.enum([
  "productivity_tools",
  "video_generators",
  "text_generators",
  "image_generators",
  "art_generators",
  "audio_generators",
  "misc_ai_tools",
  "code_generators",
  "free_ai_tools",
  "ai_machine_learning",
  "generative_ai",
  "data_science",
  "computer_science",
  "ai_for_beginners",
]);
type CategoryValue = z.infer<typeof CategoryValue>;

interface Category {
  title: string;
  value: CategoryValue;
  icon: string;
  count?: number;
}

const CourseCategoryList: { [key in CategoryValue]?: Category } = {
  ai_machine_learning: {
    value: "ai_machine_learning",
    icon: Paths.ICONS.AI_MACHINE_LEARNING,
    title: "AI & Machine Learning",
  },
  generative_ai: {
    value: "generative_ai",
    icon: Paths.ICONS.GENERATIVE_AI,
    title: "Generative AI",
  },
  data_science: {
    value: "data_science",
    icon: Paths.ICONS.DATA_SCIENCE,
    title: "Data Science",
  },
  computer_science: {
    value: "computer_science",
    icon: Paths.ICONS.COMPUTER_SCIENCE,
    title: "Computer Science",
  },
  ai_for_beginners: {
    value: "ai_for_beginners",
    icon: Paths.ICONS.AI_FOR_BEGINNERS,
    title: "AI for Beginners",
  },
};

var Functions = {
  research: { title: "Research" },
  finance: { title: "Finance" },
  project_management: { title: "Project Management" },
  legal: { title: "Legal" },
  e_commerce: { title: "E-Commerce" },
  ai_agents: { title: "AI Agents" },
  business: { title: "Business" },
  real_estate: { title: "Real-Estate" },
  hr: { title: "HR" },
  gaming: { title: "Gaming" },
  data_analytics: { title: "Data-Analytics" },
  fitness_and_health: { title: "Fitness and Health" },
  information_technology: { title: "Information Technology" },
  sales: { title: "Sales" },
  social_media: { title: "Social Media" },
  search_engine: { title: "Search Engine" },
  logistics: { title: "Logistics" },
  operations: { title: "Operations" },
  augmented_reality: { title: "Augmented-Reality" },
  training_and_development: { title: "Training And Development" },
  design: { title: "Design" },
  marketing: { title: "Marketing" },
  education: { title: "Education" },
};

// TODO: Remove this. To remove this, you'll also have to update the new-tool-form
const ToolCategoryList: { [key in CategoryValue]?: Category } = {
  productivity_tools: {
    title: "AI Productivity Tools",
    icon: Paths.ICONS.AI_PRODUCTIVITY_TOOLS,
    value: "productivity_tools",
  },
  video_generators: {
    title: "AI Video Generators",
    icon: Paths.ICONS.AI_VIDEO_GENERATOR,
    value: "video_generators",
  },
  text_generators: {
    title: "AI Text Generators",
    icon: Paths.ICONS.AI_TEXT_GENERATOR,
    value: "text_generators",
  },
  image_generators: {
    title: "AI Image Generators",
    icon: Paths.ICONS.AI_IMAGE_GENERATOR,
    value: "image_generators",
  },
  art_generators: {
    title: "AI Art Generators",
    icon: Paths.ICONS.AI_ART_GENERATOR,
    value: "art_generators",
  },
  audio_generators: {
    title: "AI Audio Generators",
    icon: Paths.ICONS.AI_AUDIO_GENERATOR,
    value: "audio_generators",
  },
  misc_ai_tools: {
    title: "Misc AI Tools",
    icon: Paths.ICONS.MISC_AI_TOOLS,
    value: "misc_ai_tools",
  },
  code_generators: {
    title: "AI Code Generators",
    icon: Paths.ICONS.AI_CODE_GENERATOR,
    value: "code_generators",
  },
  free_ai_tools: {
    title: "Free AI Tools",
    icon: Paths.ICONS.FREE_AI_TOOLS,
    value: "free_ai_tools",
  },
};

const FileType = z.object({
  id: z.string(),
  title: z.string().optional(),
});
type FileType = z.infer<typeof FileType>;

const FAQ = z.object({
  question: z.string(),
  answer: z.string(),
});
type FAQ = z.infer<typeof FAQ>;

const FunctionV2Schema_part1 = z.object({
  slug: z.string(),
  title: z.string(),
  meta_title: z.string().nullable(),
  meta_description: z.string().nullable(),
  image: FileType.nullable(),
  short_description: z.string(),
  description: z.string().nullable(),
  related_topics: z
    .array(z.object({ title: z.string(), url: z.string() }))
    .nullable(),
  additional_topics: z.string().nullable(),
  keywords: z.array(z.string()).nullable(),
  faq: z.array(FAQ).nullable(),
  products_count: z.number(),
});

const CategoryV2Schema_part1 = FunctionV2Schema_part1.extend({
  logo: FileType.nullable(),
  functions: z
    .array(
      z
        .object({
          functions_id: FunctionV2Schema_part1.pick({
            title: true,
            slug: true,
          }),
        })
        .transform((e) => e.functions_id)
    )
    .optional()
    .nullable(),
  category_type: z.enum(["course_category", "tool_category"]),
});

const PricingMode = z.enum(["free", "paid", "freemium", "active_deals"]);
type PricingMode = z.infer<typeof PricingMode>;

const ProductBase = Rating.extend({
  id: z.number(),
  title: z.string(),
  meta_title: z.string().nullable(),
  slug: z.string(),
  tool_url: z.string().url().nullable(),
  youtube_url: z
    .string()
    .startsWith("https")
    .includes("youtu")
    .url()
    .nullable()
    .refine(
      (e: string | null) => !(e?.includes("@") || e?.includes("channel")),
      { message: "Error in the youtube url" }
    ),
  logo: FileType.nullable(),
  logo_url: z.string().url().nullable(),
  visible_tags: z.array(z.string()).nullable(),
  long_description: z.string(),
  use_cases: z.string().nullable(),
  pricing: z.string().nullable(),
  pricing_url: z.string().url().nullable(),
  embed_description: z.string().nullable(),
  short_description: z.string().nullable(),
  large_image: FileType.nullable(),
  editor_choice: z.boolean(),
  featured: z.boolean(),
  verified: z.boolean(),
  popular: z.boolean(),
  publish: z.boolean(),
  coupon_code: z.string().nullable(),
  x: z.string().url().nullable(),
  facebook: z.string().url().nullable(),
  instagram: z.string().url().nullable(),
  linkedin: z.string().url().nullable(),
  tiktok: z.string().url().nullable(),
  date_updated: z.string().datetime().nullable(),
  date_created: z.string().datetime(),
  review_count: z.number().optional(),

  save_count: z.number().optional().nullable().default(20),

  // function: z.array(z.string()).nullable(),
  // categories: z.array(z.string()).nullable(),
  // course_categories: z.array(z.string()).nullable(),

  faq_1_question: z.string().nullable(),
  faq_1_answer: z.string().nullable(),

  faq_2_question: z.string().nullable(),
  faq_2_answer: z.string().nullable(),

  faq_3_question: z.string().nullable(),
  faq_3_answer: z.string().nullable(),

  course: z.boolean().nullable().default(false),

  category_relations: z.array(
    z
      .object({
        categories_id: CategoryV2Schema_part1.omit({ functions: true }),
      })
      .transform((e) => e.categories_id)
  ),

  function_relations: z.array(
    z
      .object({
        functions_id: FunctionV2Schema_part1.pick({ title: true, slug: true }),
      })
      .transform((e) => e.functions_id)
  ),

  pricing_mode: PricingMode.nullable().transform((e) => {
    if (!e) return null;
    return {
      free: {
        title: "Free",
        value: "free",
      },
      active_deals: {
        title: "Active Deals",
        value: "active_deals",
      },
      paid: {
        title: "Paid",
        value: "paid",
      },
      freemium: {
        title: "Freemium",
        value: "freemium",
      },
    }[e];
  }),

  opinion: z.string().nullable(),
});
const addURLToProduct = function <
  T extends { slug: string; course: boolean | null }
>(e: T) {
  const url =
    (e.course ? Paths.Frontend.AI_COURSES.href : Paths.Frontend.AI_TOOL.href) +
    "/" +
    e.slug;
  return {
    ...e,
    url,
  };
};
const Product = ProductBase.transform(addURLToProduct);

const CategoryV2Schema = CategoryV2Schema_part1.extend({
  products: z.array(
    z
      .object({
        Products_id: ProductBase.omit({ category_relations: true }).transform(
          addURLToProduct
        ),
      })
      .transform((e) => e.Products_id)
  ),
});
export type CategoryV2 = z.infer<typeof CategoryV2Schema>;

const FunctionV2Schema = FunctionV2Schema_part1.extend({
  related_courses: z
    .array(
      z
        .object({
          Products_id: ProductBase.pick({
            title: true,
            slug: true,
            course: true,
          }).transform(addURLToProduct),
        })
        .transform((e) => e.Products_id)
    )
    .nullable()
    .optional(),
  products: z.array(
    z
      .object({
        Products_id: ProductBase.omit({
          category_relations: true,
          function_relations: true,
        }).transform(addURLToProduct),
      })
      .transform((e) => e.Products_id)
  ),
});
export type FunctionV2 = z.infer<typeof FunctionV2Schema>;

type GeneralPageInfo = {
  meta_title: string;
  meta_description: string;
  hero_banner?: File;
  hero_title: string;
};

type HeropageInfo = {
  // hero_image: File;
  // hero_image_mobile: File;
  hero_text: string;
  about: string;
  faq?: FAQ[];
};

type Product = z.infer<typeof Product>;
type Configuration = typeof ConfigurationDataExample & {
  nav_bar_menu:
    | {
        title: string;
        link_list: { title: string; url: string }[];
      }[]
    | null
    | undefined;
};

type NewsLetterSubscriber = { name?: string; email: string };
type ToolCategoryPage = GeneralPageInfo & { description?: string };
type CourseCategoryPage = GeneralPageInfo & { description?: string };
export type NewToolFormPage = GeneralPageInfo & { instructions?: string };

const NewReview = Rating.extend({
  comment: z.string().optional(),
  product: Product.optional(),
});
type NewReview = z.infer<typeof NewReview>;

const Review = NewReview.extend({
  id: z.number(),
  date_created: z.string().datetime(),
  published: z.boolean(),
  created_by_name: z.string(),
  user_created: z.string(),
});
type Review = z.infer<typeof Review>;

interface Schema {
  Blogs: Blog[];
  direct_blogs: Blog[];
  News: News[];
  Products: Product[];
  Configuration: Configuration;
  tool_category_page: ToolCategoryPage;
  course_category_page: CourseCategoryPage;
  home_page: HeropageInfo;
  Categories: Category[];
  NewsLetterSubscriber: NewsLetterSubscriber[];
  reviews: Review[];
  _404_page: { text: string };
  terms_and_conditions_page: { text: string };
  new_tool_page: NewToolFormPage;
  tool_request: NewToolData;
  bookmark: { product: string | number }[];
  categories: CategoryV2[];
  functions: FunctionV2[];
}

const NewToolDataSchema = z
  .object({
    intention: z.enum(["submit_new_tool", "update_tool"]),

    user_name: z.string().min(1, { message: "User name cannot be empty" }),
    user_designation: z
      .string()
      .min(1, { message: "User designation cannot be empty" }),
    user_email: z.string().email({ message: "Please use a valid user email" }),

    title: z.string({ message: "Tool title is required" }),
    slug: z.string().optional(),
    category: z.string(),
    function: z
      .array(z.string())
      .min(1, "Select at least 3 relevant functions")
      .max(3, "A maximum of 3 functions can be selected"),
    short_description: z.string().optional(),
    long_description: z
      .string()
      .min(1, { message: "Long description cannot be empty" }),
    usecases: z.string().min(1, { message: "Usecases cannot be empty" }),

    faq_ques_1: z.string().optional(),
    faq_ans_1: z.string().optional(),
    faq_ques_2: z.string().optional(),
    faq_ans_2: z.string().optional(),
    faq_ques_3: z.string().optional(),
    faq_ans_3: z.string().optional(),

    pricing: z
      .enum(["freemium", "free", "paid"])
      .refine((e) => (!e || e.trim() === "" ? false : true), {
        message: "Select one of the pricing options",
      }),
    pricing_url: z.string().optional(),

    facebook_url: z.string().optional(),
    x_url: z.string().optional(),
    instagram_url: z.string().optional(),
    linkedin_url: z.string().optional(),
    youtube_url: z.string().optional(),
    tiktok_url: z.string().optional(),

    tags: z
      .string()
      .optional()
      .refine(
        (e) => {
          const len = e?.split(",").map((e) => e.trim()).length;
          if (!len || !(3 <= len && len <= 10)) return false;
          return true;
        },
        { message: "Add at least 3 & a maximum of 10 tags" }
      ),
    feedback: z.string().optional(),
  })
  .refine(
    (data) => {
      const socialLinks = [
        data.facebook_url,
        data.x_url,
        data.instagram_url,
        data.linkedin_url,
        data.youtube_url,
        data.tiktok_url,
      ].filter((e) => e !== undefined && e.trim() !== "").length;
      if (socialLinks === 0) return false;
      return true;
    },
    { message: "At least 1 social media links should be provided" }
  );

type NewToolData = z.infer<typeof NewToolDataSchema>;

const directusClient = createDirectus<Schema>(Constants.BASE_URL)
  .with(
    authentication("session", { credentials: "include", autoRefresh: true })
  )
  .with(rest({ credentials: "include" }));

type ProductType = "all" | "course" | "tool";

const COURSE_FILTER = {
  course: { _eq: "true" },
};

const TOOL_FILTER = {
  _or: [{ course: { _eq: "false" } }, { course: { _null: true } }],
};

namespace Fields {
  // The Reaseon we need base fields in category & product is, because they contain each other. If the base fields will include each other, they will start looping around
  const baseFieldsInCategory = ["*", "logo.*", "image.*", "count(products)"];

  const baseFieldsInFunction = ["*", "image.*", "count(products)"];

  // Read above, why we need baseFields in product.
  const baseFieldsInProduct = ["*", "large_image.*", "logo.*"];

  export const product = [
    ...baseFieldsInProduct,
    "function_relations.*",
    "function_relations.functions_id.title",
    "function_relations.functions_id.slug",
    ...baseFieldsInCategory.map((e) => "category_relations.categories_id." + e),
  ];

  export const category = [
    ...baseFieldsInCategory,
    "functions.*",
    "functions.functions_id.title",
    "functions.functions_id.slug",
    ...[
      "products.*.*",
      ...baseFieldsInProduct.map((e) => "products.Products_id." + e),
    ],
  ];

  export const functions = [
    ...baseFieldsInFunction,
    ...[
      "related_courses.*.*",
      ...baseFieldsInProduct.map((e) => "related_courses.Products_id." + e),
    ],
    ...[
      "products.*.*",
      ...baseFieldsInProduct.map((e) => "products.Products_id." + e),
    ],
  ];
}

const CMS = {
  getAllFunctions: async (props?: { options?: any }) => {
    return directusClient
      .request(
        readItems("functions", {
          ...props?.options,
          fields: Fields.functions,

          limit: 100000000,
        })
      )
      .then((e: any[]) => e.map((f: any) => FunctionV2Schema.parse(f)));
  },
  getFunctionFromSlug: async (slug: string, limit?: number) =>
    CMS.getAllFunctions({
      options: {
        filter: {
          slug: { _eq: slug },
        },
      },
    }).then((e) => e[0]),
  getAllCategories: async (props?: {
    options?: any;
    type?: "tool_category" | "course_category";
  }) => {
    return directusClient
      .request(
        readItems("categories", {
          ...props?.options,
          filter: {
            ...props?.options?.filter,
            category_type: !!props?.type ? { _eq: props.type } : undefined,
          },
          fields: [
            "*",
            "logo.*",
            "image.*",
            "products.*.*",
            ...Fields.product.map((e) => "products.Products_id." + e),
            "functions.*",
            "functions.functions_id.*",
            "count(products)",
          ] as any,
          limit: 100000000,
        })
      )
      .then((e: any[]) =>
        e
          .map((f: any) => {
            try {
              return CategoryV2Schema.parse(f);
            } catch (err) {
              console.error(
                "Error parsing category:",
                JSON.stringify(f, null, 2),
                err
              );
              return null; // or handle the error in a way that makes sense for your application
            }
          })
          .filter((f) => f != null)
      )
      .then((e) => e as CategoryV2[]);
  },
  getCategoryFromSlug: async (slug: string, limit?: number) =>
    CMS.getAllCategories({
      options: {
        filter: {
          slug: { _eq: slug },
        },
      },
    }).then((e) => e[0]),

  getAllBookmarkObjects: async () => {
    return directusClient.request(
      readItems("bookmark", {
        fields: ["*", ...Fields.product.map((e) => "product." + e)],
      })
    ) as any as Promise<{ product: Product }[]>;
  },
  createBookmarkObjectForProduct: async (props: { productId: number }) => {
    return directusClient.request(
      createItem("bookmark", { product: props.productId })
    );
  },

  getBookmarkObjectForProduct: async (props: { productId: number }) => {
    return directusClient.request(
      readItems("bookmark", {
        filter: {
          product: { _eq: props.productId },
        },
      })
    );
  },

  deleteBookmarkObjectForProduct: async (props: { productId: number }) => {
    return directusClient.request(
      deleteItems("bookmark", {
        filter: {
          product: { _eq: props.productId },
        },
      })
    );
  },

  _getAllBlogs: async (collection: "Blogs" | "direct_blogs", options?: {}) =>
    directusClient.request(
      readItems(collection, {
        ...options,
        fields: ["*", "image.*"],
        sort: "-date_created",
      })
    ),

  _getBlogsCount: async (collection: "Blogs" | "direct_blogs") =>
    directusClient
      .request(
        aggregate(collection, {
          aggregate: { count: "*" },
        })
      )
      .then((e) => e[0].count)
      .then((e) => parseInt(e ?? "0")),

  _getBlogFromKey: async (collection: "Blogs" | "direct_blogs", key: number) =>
    CMS._getAllBlogs(collection, {
      filter: {
        id: {
          _eq: key,
        },
      },
    }).then((e) => e[0]),

  _getBlogFromSlug: async (
    collection: "Blogs" | "direct_blogs",
    slug: string
  ) =>
    CMS._getAllBlogs(collection, {
      filter: {
        slug: {
          _eq: slug,
        },
      },
    }).then((e) => e[0]),

  getAllBlogs: async (options?: {}) => CMS._getAllBlogs("Blogs", options),
  getBlogsCount: async () => CMS._getBlogsCount("Blogs"),
  getBlogFromKey: async (key: number) => CMS._getBlogFromKey("Blogs", key),
  getBlogFromSlug: async (slug: string) => CMS._getBlogFromSlug("Blogs", slug),

  getAllDirectBlogs: async (options?: {}) =>
    CMS._getAllBlogs("direct_blogs", options),
  getDirectBlogFromSlug: async (slug: string) =>
    CMS._getBlogFromSlug("direct_blogs", slug),
  getDirectBlogFromKey: async (key: number) =>
    CMS._getBlogFromKey("direct_blogs", key),
  getDirectBlogsCount: async () => CMS._getBlogsCount("direct_blogs"),

  _tmp_getProductsWithError: async (options?: {}): Promise<Product[]> =>
    directusClient
      .request(
        readItems("Products", {
          limit: 10000,
          ...options,
          fields: Fields.product,
        })
      )
      .then((e) => {
        let ret: Product[] = [];
        for (let product of e) {
          try {
            let parsed = Product.parse(product);
          } catch (err) {
            ret.push({
              ...product,
              error: err,
            } as any);
          }
        }
        return ret;
      }),

  getAllProducts: async (
    type: ProductType,
    options?: {}
  ): Promise<Product[]> => {
    const filter = {
      course: COURSE_FILTER,
      tool: TOOL_FILTER,
      all: undefined,
    }[type];
    return directusClient
      .request(
        readItems("Products", {
          limit: 10000,
          ...options,
          filter: {
            ...(options as any)?.filter,
            publish: { _eq: "true" },
            ...filter,
          },
          fields: Fields.product,
        })
      )
      .then((e) => {
        let ret: Product[] = [];
        for (let product of e) {
          try {
            let parsed = Product.parse(product);
            ret.push(parsed);
          } catch (err) {}
        }
        return ret;
      });
  },

  searchProduct: async (
    query: string,
    options: {
      tagSearch?: boolean;
      titleSearch?: boolean;
      descriptionSearch?: boolean;
    }
  ): Promise<Product[]> => {
    let words: string[] = [];
    query = query.trim();
    if (query.includes("+")) {
      words = query.split("+");
    } else {
      words = query.split(" ");
    }
    words = words.filter((e) => e !== " ");
    if (words.length > 1) words.push(query);

    // console.log("> Searching for words", JSON.stringify(words, null, 2));
    const exactTitleQuery = {
      _or: [query].map((e) => ({ title: { _istarts_with: e } })),
    };
    const tagIgnoreList = ["ai"];
    const tagQuery = {
      _or: [
        ...words
          .filter((e) => !tagIgnoreList.includes(e))
          .map((e) => "," + e + ","),
        ...words
          .filter((e) => !tagIgnoreList.includes(e))
          .map((e) => " " + e + " "),
        ...words
          .filter((e) => !tagIgnoreList.includes(e))
          .map((e) => " " + e + ","),
        ...words
          .filter((e) => !tagIgnoreList.includes(e))
          .map((e) => "," + e + " "),
        ...words.filter((e) => !tagIgnoreList.includes(e)).map((e) => e + ","),
        ...words.filter((e) => !tagIgnoreList.includes(e)).map((e) => "," + e),
        ...words.filter((e) => !tagIgnoreList.includes(e)).map((e) => ", " + e),
      ].map((e) => ({
        visible_tags: { _icontains: e },
      })),
    };
    const titleQuery = {
      _or: [
        ...words.map((e) => " " + e),
        // ...words.map((e) => e + " "),
        ...(words.length === 1 ? words : []),
      ].map((e) => ({ title: { _icontains: e } })),
    };
    const descriptionQuery = {
      _or: [...words.map((e) => " " + e), ...words.map((e) => e + " ")].map(
        (e) => ({ long_description: { _icontains: e } })
      ),
    };

    var process: Promise<Product[]>[] = [];
    if (options.titleSearch)
      process = [
        ...process,
        CMS.getAllProducts("all", { limit: 20, filter: exactTitleQuery }).then(
          (e) =>
            e.sort((e) =>
              e.title.toLowerCase() === query.toLowerCase() ? -1 : 1
            )
        ),
      ];
    if (options.tagSearch)
      process = [
        ...process,
        CMS.getAllProducts("all", { limit: 1000, filter: tagQuery }).then((e) =>
          e.sort((e) =>
            e.visible_tags
              ?.map((e) => e.toLowerCase())
              .includes(query.toLowerCase())
              ? -1
              : 1
          )
        ),
      ];
    if (options.titleSearch)
      process = [
        ...process,
        CMS.getAllProducts("all", { limit: 20, filter: titleQuery }).then((e) =>
          e.sort((e) =>
            e.title.toLowerCase() === query.toLowerCase() ? -1 : 1
          )
        ),
      ];
    if (options.descriptionSearch)
      process = [
        ...process,
        CMS.getAllProducts("all", { limit: 20, filter: descriptionQuery }),
      ];

    var result = await Promise.all(process).catch((e) => {
      console.error(e);
      return [];
    });

    const uniqueId = new Set();
    if (result.length === 0) return [];
    return result
      .reduce((p, n) => [...p, ...n])
      .filter(function ({ id }) {
        return !uniqueId.has(id) && uniqueId.add(id);
      });
  },

  // TODO: Bug: The method here does not support counting the `type` and therefore is causing problems
  // at the places where it has been used.
  getProductCount: async (type: ProductType, options?: {}) =>
    directusClient
      .request(
        aggregate("Products", {
          aggregate: { count: "*" },
        })
      )
      .then((e) => e[0].count)
      .then((e) => parseInt(e ?? "0")),

  getAlternateProductList: async (product: Product) => {
    return CMS.searchProduct(
      product.visible_tags?.reduce((n, p) => `${p}+${n}`) ?? "",
      { tagSearch: true }
    ).then((e) => e.slice(0, 10));
  },

  getFeaturedProductList: async (type: ProductType) =>
    CMS.getAllProducts(type).then((e) =>
      e
        // .sort((a, b) => (!!a?.featured ? 1 : -1))
        // sort the list randomly, below
        .sort((a, b) => [-1, 1][Math.round(Math.random())])
        .slice(0, 5)
    ),

  getProductsFromSlug: async (type: ProductType, slug: string) => {
    let product = await CMS.getAllProducts(type, {
      filter: { slug: { _eq: slug } },
    }).then((e) => (e.length > 0 ? e[0] : undefined));
    return product;
  },

  getProductsFromKey: async (type: ProductType, key: number) => {
    let product = await CMS.getAllProducts(type, {
      filter: { id: { _eq: key } },
    }).then((e) => (e.length > 0 ? e[0] : undefined));
    return product;
  },

  getAllNews: async (options?: {}) =>
    directusClient.request(
      readItems("News", {
        limit: 10000,
        ...options,
        sort: "-date_created",
      })
    ),

  getNewsCount: async () =>
    directusClient
      .request(
        aggregate("News", {
          aggregate: { count: "*" },
        })
      )
      .then((e) => e[0].count)
      .then((e) => parseInt(e ?? "0")),

  getConfig: async () =>
    // TODO: A lot of `any` being used here.
    directusClient.request(
      readSingleton("Configuration", {
        // TODO: A lof of hero-banner images might not be getting fetched here
        fields: [
          "*.*",
          "favicon.*",
          "mobile_logo.*",
          "desktop_logo.*",
          "hero_image.*",
          "hero_image_mobile.*",
          "favorites_hero_banner.*",
          "website_background.*",
        ] as any,
      })
    ) as any as Promise<Configuration>,

  getConfigv2: async () => {
    const config = (await directusClient.request(
      readSingleton("Configuration", {
        fields: [
          "*.*",
          "favicon.*",
          "mobile_logo.*",
          "desktop_logo.*",
          "hero_image.*",
          "hero_image_mobile.*",
          "website_background.*",
        ] as any,
      })
    )) as any as Configuration;

    const courseCategoryPage = (await directusClient.request(
      readSingleton("course_category_page", {
        fields: ["*.*", "hero_banner.*"] as any,
      })
    )) as any as CourseCategoryPage;
    const toolCategoryPage = (await directusClient.request(
      readSingleton("tool_category_page", {
        fields: ["*.*", "hero_banner.*"] as any,
      })
    )) as any as ToolCategoryPage;
    const newToolFormPage = (await directusClient.request(
      readSingleton("new_tool_page", {
        fields: ["*.*", "hero_banner.*"] as any,
      })
    )) as any as ToolCategoryPage;
    const heropageInfo = await (
      directusClient.request(
        readSingleton("home_page", {
          fields: ["*.*", "hero_image.*", "hero_image_mobile.*"] as any,
        })
      ) as any as Promise<HeropageInfo>
    ).then((e) => {
      if (!e.faq) return e;
      let ret: FAQ[] = [];
      for (let item of e.faq) {
        try {
          let parsed = FAQ.parse(item);
          ret.push(parsed);
        } catch (err) {}
      }
      return { ...e, faq: ret };
    });
    return {
      config,
      toolCategoryPage,
      heropageInfo,
      courseCategoryPage,
      newToolFormPage,
    };
  },

  addNewToolEntry: async (props: NewToolData) => {
    // console.log("> New Tool Entry: ", JSON.stringify(props, null, 2));
    return directusClient.request(
      createItem("tool_request", {
        ...props,
      })
    );
  },

  addNewsletterSubscriber: async (props: { email: string }) => {
    if (!isEmail(props.email))
      throw new ValidationError("A valid email id should be provided");
    return directusClient.request(createItem("NewsLetterSubscriber", props));
  },

  addReview: async (props: NewReview) => {
    if (!props.product)
      throw new ValidationError("Select a product to create review");
    return directusClient.request(
      createItem("reviews", {
        ...props,
        product: props.product!.id as any,
      })
    );
  },

  getUser: async () =>
    directusClient.request(readMe()).then((e) => {
      if (!e) return undefined;
      return {
        id: e.id,
        firstname: e.first_name,
        lastname: e.last_name,
      } as User;
    }),

  logout: async () => directusClient.logout(),

  getReviewsForProduct: async (productId: number): Promise<Review[]> =>
    directusClient.request(
      readItems("reviews", {
        limit: 10000,
        filter: {
          product: { id: { _eq: productId } },
          published: { _eq: true },
        },
      })
    ),

  getAllReviews: async (options?: {}): Promise<Review[]> =>
    directusClient
      .request(
        readItems("reviews", {
          limit: 10000,
          ...options,
          fields: ["product.*"] as any,
        })
      )
      .then((e) => e as any as Review[]),

  get404Text: async (): Promise<string> =>
    directusClient.request(readSingleton("_404_page")).then((e) => e.text),

  getTnCText: async (): Promise<string> =>
    directusClient
      .request(readSingleton("terms_and_conditions_page"))
      .then((e) => e.text),
};

interface PartialProduct {
  id: number;
  title: string;
  logo: FileType | null;
  logo_url: string | null;
  url: string;
  slug: string;
}

export {
  CMS,
  Review as ReviewZod,
  ToolCategoryList,
  Functions,
  NewToolDataSchema,
};
export type {
  Blog,
  News,
  Product as Product,
  Configuration,
  File,
  Category,
  CategoryValue,
  GeneralPageInfo,
  FAQ,
  HeropageInfo,
  User,
  Review,
  Schema,
  NewReview,
  PartialProduct,
  PricingMode,
  NewToolData,
};
export * from "./exceptions";
export * from "./rating";
