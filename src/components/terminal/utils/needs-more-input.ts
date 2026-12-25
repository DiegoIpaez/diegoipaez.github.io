type Scan = {
  /** Source without comments and with every string emptied. */
  code: string;
  depth: number;
  inTripleQuotes: boolean;
};

function scan(source: string): Scan {
  let code = '';
  let depth = 0;
  let quote = '';

  for (let index = 0; index < source.length; index++) {
    const char = source[index];
    if (quote) {
      if (char === '\\') {
        index++;
      } else if (source.startsWith(quote, index)) {
        index += quote.length - 1;
        quote = '';
      } else if (char === '\n' && quote.length === 1) {
        // Unclosed string: a syntax error, not a reason to keep waiting.
        quote = '';
        code += char;
      }
      continue;
    }
    if (char === '#') {
      while (index + 1 < source.length && source[index + 1] !== '\n') index++;
      continue;
    }
    if (char === '"' || char === "'") {
      const triple = char.repeat(3);
      quote = source.startsWith(triple, index) ? triple : char;
      index += quote.length - 1;
      code += char;
      continue;
    }
    if ('([{'.includes(char)) depth++;
    if (')]}'.includes(char)) depth--;
    code += char;
  }

  return { code, depth, inTripleQuotes: quote.length === 3 };
}

/** Whether Enter should add a line instead of running the code. */
export function needsMoreInput(source: string): boolean {
  const { code, depth, inTripleQuotes } = scan(source);
  if (inTripleQuotes || depth > 0) return true;

  const lastLine = code.split('\n').at(-1) ?? '';
  if (!lastLine.trim()) return false;
  return /^\s|^@|[:\\]\s*$/.test(lastLine);
}

/** Indentation for the line after `source`. */
export function nextIndent(source: string): string {
  const { code, depth, inTripleQuotes } = scan(source);
  const lastLine = source.split('\n').at(-1) ?? '';
  const indent = /^\s*/.exec(lastLine)?.[0] ?? '';
  const opensBlock = !inTripleQuotes && depth <= 0 && /:\s*$/.test(code);
  return opensBlock ? `${indent}    ` : indent;
}
