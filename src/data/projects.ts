import { getCollection, getEntry } from 'astro:content';

export async function getProjects() {
  const entries = await getCollection('projects', ({ data }) => !data.draft);
  entries.sort((a, b) => a.data.order - b.data.order || a.slug.localeCompare(b.slug));

  return Promise.all(entries.map(async (entry) => {
    const { article, website, github } = entry.data;
    const post = article && await getEntry(article);
    if (article && !post) throw new Error(`Unknown blog article for ${entry.slug}`);
    const story = post && !post.data.draft ? `/blog/${post.slug}/` : undefined;
    return { entry, story, destination: story ?? website ?? github };
  }));
}

export type Project = Awaited<ReturnType<typeof getProjects>>[number];
