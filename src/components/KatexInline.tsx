import { memo, useLayoutEffect, useMemo, useRef } from 'react';
import katex from 'katex';

interface KatexInlineProps {
  tex: string;
  className?: string;
}

export const KatexInline = memo(function KatexInline({
  tex,
  className = '',
}: KatexInlineProps) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useLayoutEffect(() => {
    if (!ref.current) return;
    katex.render(tex, ref.current, {
      throwOnError: false,
      displayMode: false,
      strict: false,
      trust: false,
    });
  }, [tex]);

  return (
    <span
      ref={ref}
      translate="no"
      className={`katex-inline notranslate [&_.katex]:text-[1.03em] ${className}`}
    />
  );
});

interface KatexProseProps {
  text: string;
  className?: string;
}

export const KatexProse = memo(function KatexProse({
  text,
  className = '',
}: KatexProseProps) {
  const segments = useMemo(() => text.split(/(\$[^$]+\$)/g), [text]);

  return (
    <span className={className}>
      {segments.map((segment, idx) => {
        if (segment.startsWith('$') && segment.endsWith('$') && segment.length > 2) {
          const inner = segment.slice(1, -1);
          return (
            <KatexInline
              key={idx}
              tex={inner}
              className={inner.length > 18 ? 'katex-wrap' : ''}
            />
          );
        }
        return <span key={idx}>{segment}</span>;
      })}
    </span>
  );
});
