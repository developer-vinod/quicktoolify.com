import { Metadata } from 'next';
import GraphQLTesterClient from './graphqltesterclient';
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'GraphQL Query Tester | Test GraphQL APIs Online Free',
  description: 'Test GraphQL queries and mutations online. Debug GraphQL APIs with instant results. Get AI-powered suggestions with Groq. No authentication needed.',
  keywords: 'graphql tester, graphql query tool, test graphql, graphql debugger free',
  openGraph: {
    title: 'GraphQL Query Tester | Test GraphQL APIs Online Free',
    description: 'Test and debug GraphQL queries online with AI-powered help.',
    type: 'website',
  },
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'GraphQL Query Tester',
  description: 'Free online GraphQL query tester and debugger tool with AI assistance',
  url: 'https://quicktoolify.com/tools/graphql-tester',
  applicationCategory: 'DeveloperApplication',
};

export default function GraphQLTesterPage() {
  return (
    <>
      <GlobalAds />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <GraphQLTesterClient />
    </>
  );
}
