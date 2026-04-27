import { fetchGraphQL } from "@/lib/wordpress";

const PAGE_QUERY = `
  query WebsiteWorkflowPage {
    page(id: "/services/website-and-workflow-support/", idType: URI) {
      title
      uri
      websiteAndWorkflowSupport {
        heroHeadline
      }
    }
  }
`;

export default async function WebsiteWorkflowSupportPage() {
  const data = await fetchGraphQL(PAGE_QUERY);
  const page = data?.data?.page;
  const headline = page?.websiteAndWorkflowSupport?.heroHeadline ?? page?.title;

  return (
    <main className="min-h-screen bg-[#f8f1e7] text-[#17120d]">
      <section className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-20">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-[#ff6c00]">
          Tech With Wayne
        </p>

        <h1 className="text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
          {headline}
        </h1>

        <p className="mt-8 max-w-2xl text-xl leading-8 text-[#4b4037]">
          This headline is coming from WordPress through GraphQL and rendering in Next.js.
        </p>
      </section>
    </main>
  );
}
