/** Converts a text sprite into one SVG path per letter. `.` is empty. */
export function toPaths(frame: readonly string[]): Record<string, string> {
  const paths: Record<string, string> = {};
  frame.forEach((row, rowIndex) => {
    for (const { 0: run, index } of row.matchAll(/([^.])\1*/g)) {
      const letter = run[0];
      const width = run.length;
      paths[letter] =
        (paths[letter] ?? '') + `M${index} ${rowIndex}h${width}v1h-${width}z`;
    }
  });
  return paths;
}
