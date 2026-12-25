import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useTerminalStore } from '@/stores/terminal.store';
import { TEXTS } from './constants/terminal.constant';
import { usePython } from './hooks/use-python';
import { useVisibleArea } from './hooks/use-visible-area';
import { addToHistory, moveInHistory } from './utils/history';
import { needsMoreInput, nextIndent } from './utils/needs-more-input';

export default function TerminalWindow() {
  const rootRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const { status, entries, run, stop, retry } = usePython();
  const [source, setSource] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [position, setPosition] = useState(0);
  const setOpen = useTerminalStore((store) => store.setOpen);
  const close = () => setOpen(false);

  useVisibleArea(rootRef);

  useEffect(() => inputRef.current?.focus({ preventScroll: true }), []);

  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [entries, source, status]);

  const submit = () => {
    if (status !== 'ready') return;
    setSource('');
    if (!source.trim()) return;
    const nextHistory = addToHistory(history, source.trimEnd());
    setHistory(nextHistory);
    setPosition(nextHistory.length);
    run(source.trimEnd());
  };

  const insertLine = (input: HTMLTextAreaElement) => {
    const before = input.value.slice(0, input.selectionStart);
    input.setRangeText(
      `\n${nextIndent(before)}`,
      input.selectionStart,
      input.selectionEnd,
      'end'
    );
    setSource(input.value);
  };

  const showHistory = (step: -1 | 1) => {
    const next = moveInHistory(position, step, history.length);
    if (next === position) return;
    setPosition(next);
    setSource(history[next] ?? '');
  };

  const handleInputKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.nativeEvent.isComposing) return;
    const input = event.currentTarget;
    const { value, selectionStart, selectionEnd } = input;

    if (event.key === 'Enter') {
      event.preventDefault();
      if (status === 'running') return;
      if (event.shiftKey || needsMoreInput(value)) insertLine(input);
      else submit();
    }
    if (event.key === 'ArrowUp') {
      if (value.slice(0, selectionStart).includes('\n')) return;
      event.preventDefault();
      showHistory(-1);
    }
    if (event.key === 'ArrowDown') {
      if (value.slice(selectionEnd).includes('\n')) return;
      event.preventDefault();
      showHistory(1);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' && !event.nativeEvent.isComposing) close();
    if (!event.ctrlKey || event.key.toLowerCase() !== 'c') return;

    const input = inputRef.current;
    const hasSelection =
      Boolean(window.getSelection()?.toString()) ||
      input?.selectionStart !== input?.selectionEnd;
    if (hasSelection) return;
    event.preventDefault();
    if (status === 'running') stop();
    else setSource('');
  };

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-label="Terminal de Python"
      className="terminal-root"
      onKeyDown={handleKeyDown}
    >
      <div className="terminal-bar">
        <span>python</span>
        {status === 'running' ? (
          <button
            type="button"
            className="terminal-action"
            onClick={() => {
              stop();
              inputRef.current?.focus();
            }}
          >
            Detener
          </button>
        ) : null}
        <button
          type="button"
          className="terminal-close"
          aria-label="Cerrar terminal"
          onClick={close}
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <div ref={bodyRef} className="terminal-body">
        <p className="terminal-notice">{TEXTS.welcome}</p>
        <div role="log">
          {entries.map(({ id, kind, text }) => (
            <pre key={id} className={`terminal-${kind}`}>
              {text}
            </pre>
          ))}
        </div>
        <div role="status">
          {status === 'loading' ? (
            <p className="terminal-notice">{TEXTS.loading}</p>
          ) : null}
          {status === 'failed' ? (
            <p className="terminal-error">
              {TEXTS.failed}{' '}
              <button
                type="button"
                className="terminal-action"
                onClick={() => {
                  retry();
                  inputRef.current?.focus();
                }}
              >
                Reintentar
              </button>
            </p>
          ) : null}
        </div>
        <div className="terminal-prompt" data-status={status}>
          <span aria-hidden="true">&gt;&gt;&gt;</span>
          <textarea
            ref={inputRef}
            aria-label="Código Python"
            rows={source.split('\n').length}
            value={source}
            readOnly={status === 'running'}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            onChange={(event) => setSource(event.target.value)}
            onKeyDown={handleInputKeyDown}
          />
        </div>
      </div>
    </div>
  );
}
