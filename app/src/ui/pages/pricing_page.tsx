import { parseAMW, Section } from "@/ui/components/components";
import { getAssetPathFromID } from "@/contants";
import { Layout } from "@/ui/layouts/layouts";
import { Text } from "@/ui/components/components";
import {
  Configuration,
  CMS,
  Category,
  Product,
  GeneralPageInfo,
  CategoryV2,
} from "@/lib/lib";

interface PageProps {
  config: Configuration;
  // pageInfo: GeneralPageInfo & { description?: string };
}

const pricingData = [
  {
    image: "/pricing_1.png",
    heading: "Update/List and Verify Your Tool",
    lines: [
      "✅ Build Credibility & Trust",
      "✅ Homepage Visibility for 48 Hours",
      "✅ Top Spot on Category Pages",
      "✅ Updates go live within 2 business days",
      "✅ Verified Badge/ Retention",
      "✅ SEO-Optimized Listing (Do-follow link)",
      "✅ Your Dedicated Tool Page",
      "✅ Increased User Engagement",
      "✅ Bug Fixes & Feature Additions",
    ],
    button: {
      title: "Get Started",
      link: "/new-tool-form",
      hint: undefined,
    },
  },
  {
    image: "/pricing_2.png",
    heading: "Sponsorship",
    lines: [
      "✅ Maximize Exposure and Engagement",
      "✅ 60 Days of Homepage Visibility",
      "✅ Customer Editorial Content",
      "✅ Social Media Promotion",
      "✅ Category Spotlight",
      "✅ Direct High-Quality Relevant Traffic",
      "✅ Custom Banners & CTA Integration",
    ],
    button: {
      title: "Get Started",
      link: "https://forms.gle/Y7reUuLifkKHYXNV9",
      hint: undefined,
    },
  },
  {
    image: "/pricing_3.png",
    heading: "Newsletter Mention",
    lines: [
      "✅ Tap into a Niche Audience",
      "✅ Tool Featured in the Newsletter",
      "✅ Short Description & Direct Link",
      "✅ Reach a Highly Targeted, Engaged Audience",
      "✅ Email Sent to 10K+ Relevant Subscribers",
      "✅ Enhanced Brand Recognition",
    ],

    button: {
      title: "Get Started",
      link: "https://forms.gle/yMZumUQyUwi2AFjr9",
      hint: undefined,
    },
  },
  {
    image: "/pricing_4.png",
    heading: "Custom Pricing",
    lines: [
      "✅ Tailored for Your Needs",
      "✅ Bulk Listing Discounts (Company with multiple AI tools)",
      "✅ Extended Sponsorship Options",
      "✅ Exclusive Newsletter Spot",
      "✅ Dedicated account manager",
      "And More….",
    ],

    button: {
      title: "Mail Us",
      link: "mailto:info@groupify.ai",
      hint: "email us at info@groupify.ai",
    },
  },
];

const Page = (props: PageProps) => {
  return (
    <Layout.General
      config={props.config}
      meta={{
        title: "Boost Your AI Tool Visibility with the Perfect Plan",
        description:
          "Boost your AI tool’s visibility with GroupifyAI’s flexible listing and sponsorship plans. Get verified, featured, and promoted to a highly engaged audience. Choose the right plan today!",
      }}
      className="items-center mb-5 w-full max-w-content-width"
      title={
        "<h1>List, Promote & Maximize Your AI Tool’s Reach with GroupifyAI</h1>"
      }
      bgURL={
        "https://admin.groupify.ai/assets/bd21e881-66c9-4e4d-9dc4-f1b3dde6b116"
      }
    >
      <div className="flex flex-col my-7 gap-default-vertical-gap w-full text-start">
        <Section
          title={"Limited Time Exclusive Offer On GroupifyAI"}
          id={"pricing"}
        >
          <div className="flex gap-10 flex-col">
            {parseAMW(
              "At GroupifyAI, we offer transparent pricing plans to help AI tool providers maximize their reach and credibility. Whether you want to list and verify your AI tool, gain exposure through sponsorship, or reach a niche audience through our newsletter, we have tailored solutions to fit your needs. Explore our pricing options and choose the best plan with your business goals."
            )}
            <p>
              <strong>Why List with GroupifyAI?</strong>
              <br />
              ✅ Join 16,000+ users exploring 5,000+ AI tools & courses to boost
              productivity & drive innovation.
              <br />✅ Get featured in our newsletter, reaching 17K+ highly
              relevant subscribers.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
              {pricingData.map((e, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 h-full flex flex-col justify-between"
                >
                  <div className="flex flex-col gap-7 mb-7">
                    {e.image && (
                      <img
                        className="mx-auto w-full md:w-[70%] lg:w-[80%] outline-none max-w-full"
                        src={e.image}
                      />
                    )}
                    <h3 className="text-2xl font-bold">{e.heading}</h3>
                    <ul className="space-y-3">
                      {e.lines.map((f, j) => (
                        <li key={j} className="flex items-center">
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href={e.button.link || "#"}
                    className="mt-auto w-full bg-primary text-white py-3 rounded-lg hover:bg-primary-dark transition text-center block"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {e.button.title}
                  </a>
                  {e.button.hint && (
                    <p className="text-center text-sm italic mt-2">
                      {e.button.hint}
                    </p>
                  )}
                </div>
              ))}
            </div>
            <div className="w-full">
              <Text.H3>
                Indian customers can contact us at{" "}
                <a href="mailto:info@groupify.ai">info@groupify.ai</a> for any
                payment assistance.
              </Text.H3>
              <br />
              <br />
              <strong>Terms & Conditions</strong>
              <ol className="list-decimal pl-5 space-y-3">
                <li>
                  <strong>General Terms</strong>
                  <ul className="list-disc pl-5 space-y-3">
                    <li>
                      By purchasing any listing, sponsorship, or newsletter
                      mention on GroupifyAI, you agree to comply with these
                      terms and conditions.
                    </li>
                    <li>
                      GroupifyAI reserves the right to modify or discontinue any
                      pricing plan at its discretion.
                    </li>
                    <li>
                      All purchases are final, and refunds will be considered
                      only under specific conditions.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>AI Tool Listing & Verification</strong>
                  <ul className="list-disc pl-5 space-y-3">
                    <li>
                      Listings will be reviewed before publication to ensure
                      they meet GroupifyAI’s content guidelines.
                    </li>
                    <li>
                      Updates to listed tools will be processed within 2
                      business days after submission.
                    </li>
                    <li>
                      Verified badges are granted at GroupifyAI’s discretion
                      based on credibility and authenticity.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Sponsorship & Promotional Services</strong>
                  <ul className="list-disc pl-5 space-y-3">
                    <li>
                      Sponsored placements on the homepage, category pages, and
                      newsletter will be active for the agreed-upon duration.
                    </li>
                    <li>
                      Social media promotions are subject to GroupifyAI’s
                      content guidelines and approval.
                    </li>
                    <li>
                      GroupifyAI reserves the right to adjust the placement of
                      sponsored content based on availability and engagement
                      factors.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Newsletter Mentions</strong>
                  <ul className="list-disc pl-5 space-y-3">
                    <li>
                      The tool featured in the newsletter must align with our
                      audience’s interests.
                    </li>
                    <li>
                      GroupifyAI does not guarantee a specific number of
                      engagements but ensures the email reaches our 10K+
                      relevant subscribers.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Refund & Cancellation Policy</strong>
                  <ul className="list-disc pl-5 space-y-3">
                    <li>
                      Refunds will be granted only in cases where the service
                      was not delivered as per the agreed-upon terms.
                    </li>
                    <li>
                      No refunds will be issued for completed services or
                      expired sponsorships.
                    </li>
                    <li>
                      Any cancellation requests must be submitted in writing to{" "}
                      <a href="mailto:info@groupify.ai">info@groupify.ai</a> at
                      least 2 days before the scheduled campaign or listing
                      update.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Content & Compliance</strong>
                  <ul className="list-disc pl-5 space-y-3">
                    <li>
                      The AI tools listed must comply with ethical AI practices
                      and should not promote harmful or misleading content.
                    </li>
                    <li>
                      GroupifyAI reserves the right to remove or suspend any
                      listing that violates our platform’s policies.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Contact & Support</strong>
                  <ul className="list-disc pl-5 space-y-3">
                    <li>
                      For any inquiries regarding pricing, listings, or
                      sponsorships, please contact us at{" "}
                      <a href="mailto:info@groupify.ai">info@groupify.ai</a>.
                    </li>
                  </ul>
                </li>
              </ol>
            </div>
          </div>
        </Section>
      </div>
    </Layout.General>
  );
};

export { Page };
export type { PageProps };
