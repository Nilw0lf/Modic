import { experimentPreviews } from "@/lib/seo/experiment-previews";
import { challenges } from "@/content/effects/guides/challenges";
import { notFound } from "next/navigation";
import { effects, getEffect } from "@/lib/catalog";
import { getArticle } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { EffectLayout } from "@/components/effects/EffectLayout";
export function generateStaticParams() {
  return effects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const effect = getEffect((await params).slug);
  const preview = effect && experimentPreviews[effect.slug];
  const challenge = effect && challenges.find((r) => r.id === effect.slug);
  return effect
    ? pageMetadata(
        preview?.title ?? effect.name,
        preview?.description ??
          (challenge
            ? challenge.prompt +
              " Play 10 rounds with hints and explained answers."
            : getArticle(effect.slug).readerGuide.definition),
        `/effects/${effect.slug}`,
      )
    : {};
}
export default async function EffectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const effect = getEffect((await params).slug);
  if (!effect) notFound();
  return <EffectLayout effect={effect} article={getArticle(effect.slug)} />;
}
