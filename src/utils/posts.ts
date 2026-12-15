import { getCollection } from 'astro:content';

/** All published (non-draft) posts, newest first. */
export async function getPublishedPosts() {
  const posts = await getCollection('posts', (p) => !p.data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
