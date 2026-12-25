import { X } from 'lucide-react';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useTerminalStore } from '@/stores/terminal.store';
import { TEXTS } from './constants/terminal.constant';
import { usePython } from './hooks/use-python';
import { useVisibleArea } from './hooks/use-visible-area';
import type { EntryKind } from './utils/entries';
import { addToHistory, moveInHistory } from './utils/history';
import { needsMoreInput, nextIndent } from './utils/needs-more-input';

const ENTRY_STYLES: Record<EntryKind, string> = {
  input: "flex gap-2 before:text-primary-text before:content-['>>>']",
  output: '',
  error: 'text-error',
  notice: 'text-foreground-secondary',
};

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
      className="fixed inset-x-3 top-[calc(var(--visible-top,0px)_+_max(12px,env(safe-area-inset-top,0px)))] z-(--z-modal) flex h-[calc(var(--visible-height,100dvh)_-_max(12px,env(safe-area-inset-top,0px))_-_max(12px,env(safe-area-inset-bottom,0px)))] animate-entrance flex-col overflow-hidden rounded-xl border bg-surface-elevated font-heading text-base shadow-xl outline-offset-2 outline-ring [animation-duration:var(--duration-modal)] has-[textarea:focus-visible]:outline-2 md:top-auto md:right-4 md:bottom-24 md:left-auto md:h-[min(360px,calc(100dvh_-_110px))] md:w-[480px] md:text-sm min-[1440px]:bottom-4"
      onKeyDown={handleKeyDown}
    >
      <div className="flex shrink-0 items-center border-b pl-4 text-foreground-secondary">
        <span className="mr-auto text-sm">python</span>
        {status === 'running' ? (
          <Button
            variant="ghost"
            className="text-sm focus-visible:-outline-offset-2"
            onClick={() => {
              stop();
              inputRef.current?.focus();
            }}
          >
            Detener
          </Button>
        ) : null}
        <Button
          variant="ghost"
          size="icon"
          className="focus-visible:-outline-offset-2"
          aria-label="Cerrar terminal"
          onClick={close}
        >
          <X aria-hidden="true" size={18} />
        </Button>
      </div>
      <div
        ref={bodyRef}
        className="flex-1 overflow-y-auto overscroll-contain px-4 py-3"
      >
        <p className="text-foreground-secondary">{TEXTS.welcome}</p>
        <div role="log">
          {entries.map(({ id, kind, text }) => (
            <pre
              key={id}
              className={cn(
                'font-heading wrap-anywhere whitespace-pre-wrap',
                ENTRY_STYLES[kind]
              )}
            >
              {text}
            </pre>
          ))}
        </div>
        <div role="status">
          {status === 'loading' ? (
            <p className="text-foreground-secondary">{TEXTS.loading}</p>
          ) : null}
          {status === 'failed' ? (
            <p className="text-error">
              {TEXTS.failed}{' '}
              <Button
                variant="secondary"
                className="text-sm"
                onClick={() => {
                  retry();
                  inputRef.current?.focus();
                }}
              >
                Reintentar
              </Button>
            </p>
          ) : null}
        </div>
        <div
          className="flex gap-2 data-[status=running]:text-foreground-muted"
          data-status={status}
        >
          <span aria-hidden="true" className="text-primary-text">
            &gt;&gt;&gt;
          </span>
          <textarea
            ref={inputRef}
            className="field-sizing-content min-w-0 flex-1 resize-none caret-primary outline-none"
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
