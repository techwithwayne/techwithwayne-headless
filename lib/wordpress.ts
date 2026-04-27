const WORDPRESS_API_URL = process.env.WORDPRESS_API_URL;

export async function fetchGraphQL(query: string, variables = {}) {
  if (!WORDPRESS_API_URL) {
    throw new Error("WORDPRESS_API_URL is not set");
  }

  const response = await fetch(WORDPRESS_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error(`GraphQL request failed: ${response.status}`);
  }

  const json = await response.json();

  if (json.errors) {
    throw new Error(JSON.stringify(json.errors));
  }

  return json.data;
}

export async function getPageByUri(uri: string) {
  const data = await fetchGraphQL(
    `
      query GetPageByUri($uri: ID!) {
        page(id: $uri, idType: URI) {
          title
          uri
          websiteAndWorkflowSupport {
            heroHeadline
          }
        }
      }
    `,
    { uri }
  );

  return data?.page;
}
