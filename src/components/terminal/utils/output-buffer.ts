const CHUNK_CHARS = 2048;
/** Lines sent one by one before grouping, so slow scripts show progress. */
const EAGER_LINES = 50;

export type OutputBuffer = {
  write: (data: Uint8Array) => void;
  end: () => { truncated: boolean };
};

/** Turns raw bytes into few text chunks, up to `limit` characters in total. */
export function createOutputBuffer(
  limit: number,
  onChunk: (text: string) => void
): OutputBuffer {
  const decoder = new TextDecoder();
  let pending = '';
  let remaining = limit;
  let eagerLines = EAGER_LINES;
  let truncated = false;

  const flush = () => {
    if (pending) onChunk(pending);
    pending = '';
  };
  const append = (text: string) => {
    if (text.length > remaining) truncated = true;
    const accepted = text.slice(0, remaining);
    remaining -= accepted.length;
    pending += accepted;
  };

  return {
    write: (data) => {
      if (truncated) return;
      append(decoder.decode(data, { stream: true }));
      const eager = eagerLines > 0 && pending.endsWith('\n');
      if (eager) eagerLines--;
      if (eager || truncated || pending.length >= CHUNK_CHARS) flush();
    },
    end: () => {
      if (!truncated) append(decoder.decode());
      flush();
      return { truncated };
    },
  };
}
