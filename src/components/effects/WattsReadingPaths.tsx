import Link from "next/link";
import { wattsCollections } from "@/content/effects/guides/watts";
import { decemberInsights } from "@/content/insights/december";
import { getEffect } from "@/lib/catalog";

export function WattsReadingPaths() {
  return (
    <section
      className="learning-collections watts-reading-paths"
      aria-labelledby="watts-reading-paths"
    >
      <h2 id="watts-reading-paths">Read Alan Watts by theme</h2>
      <div className="learning-collection-grid">
        {wattsCollections.map((path) => {
          const article = decemberInsights.find((post) =>
            post.experiments.some(
              (experiment) => experiment.slug === path.slugs[0],
            ),
          );
          return (
            <article key={path.title} className="learning-collection">
              <h3>{path.title}</h3>
              <p>{path.description}</p>
              <ol>
                {path.slugs.map((slug) => (
                  <li key={slug}>
                    <Link href={`/effects/${slug}`}>
                      {getEffect(slug)?.name}
                    </Link>
                  </li>
                ))}
              </ol>
              {article && (
                <Link href={`/insights/${article.slug}`}>
                  Read the companion article ↗
                </Link>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
