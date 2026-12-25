const MAX_REPEATED = 3;

/** Removes the runner's own frames and collapses the ones recursion repeats. */
export function cleanTraceback(raw: string): string {
  const lines = raw
    .trimEnd()
    .split('\n')
    .filter((line) => !line.startsWith('  File "<stdin>"'));

  const result: string[] = [];
  for (let start = 0; start < lines.length;) {
    let end = start;
    while (lines[end] === lines[start] && end < lines.length) end++;
    const hidden = end - start - MAX_REPEATED;
    result.push(...lines.slice(start, Math.min(end, start + MAX_REPEATED)));
    if (hidden > 0) result.push(`  … ${hidden} líneas iguales`);
    start = end;
  }
  return result.join('\n');
}
