const WORDPRESS_GRAPHQL_URL = "https://techwithwayne.com/graphql";

export async function fetchGraphQL(query: string) {
  const response = await fetch(WORDPRESS_GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query }),
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch WordPress data");
  }

  return response.json();
}
