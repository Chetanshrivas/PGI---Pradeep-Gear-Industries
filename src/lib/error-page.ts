/**
 * Minimal server-rendered fallback used by TanStack Start error middleware.
 * Kept dependency-free so it remains available when an application route fails.
 */
export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <title>Something went wrong | PGI</title>
  </head>
  <body>
    <main>
      <h1>Something went wrong</h1>
      <p>We could not load this page right now. Please refresh and try again.</p>
      <a href="/">Return to PGI</a>
    </main>
  </body>
</html>`;
}
