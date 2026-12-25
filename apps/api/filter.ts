const stopWords = new Set([
  "a", "an", "and", "for", "how", "in", "is", "of",
  "on", "or", "the", "to", "use", "what", "when", "with",
]);

function terms(text: string) {
  const words = text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
  return new Set(
    words.filter((word) => word.length > 1 && !stopWords.has(word)),
  );
}

export function relevance(query: string, hit: { title: string; content: string }) {
  const words = [...terms(query)];
  if (words.length === 0) return 0;

  const title = terms(hit.title);
  const snippet = terms(hit.content);

  const matches = words.filter((word) => title.has(word) || snippet.has(word))

  const coverage = matches.length / words.length;

  if (coverage < 0.5) return 0

  const titleMatches = words.filter((word) => title.has(word)).length
  return coverage + 0.25*(titleMatches/words.length)
}
