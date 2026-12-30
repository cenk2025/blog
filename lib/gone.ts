// For posts that were removed for good and have no replacement. Answer 410 Gone so search engines
// drop the URL. Redirecting to the post list made Google treat it as a soft 404. Each such post has
// a route.ts in app/[lang]/blog/<slug>/; delete that folder before publishing a post with that slug.
export const gone = () =>
  new Response("This post has been removed.", {
    status: 410,
    headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex" },
  });
