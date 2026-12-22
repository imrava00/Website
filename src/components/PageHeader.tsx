import type { ReactNode } from 'react';

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: ReactNode;
  aside?: ReactNode;
  printHidden?: boolean;
}

export function PageHeader({
  kicker,
  title,
  description,
  aside,
  printHidden = false,
}: PageHeaderProps) {
  return (
    <section
      className={`border-b border-slate-200/90 bg-paper dark:border-slate-800 dark:bg-slate-900${
        printHidden ? ' print:hidden' : ''
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:min-h-[168px] lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl lg:max-w-[34rem] xl:max-w-2xl">
            <p className="font-sans text-xs font-semibold tracking-wide text-blue-700 dark:text-blue-400">
              {kicker}
            </p>
            <h1 className="mt-1.5 font-latex text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
              {title}
            </h1>
            <p className="mt-3 font-latex text-[16px] leading-[1.72] text-slate-600 sm:min-h-[5.25rem] sm:text-[17.5px] dark:text-slate-300">
              {description}
            </p>
          </div>
          {aside && (
            <div className="flex shrink-0 flex-col items-start gap-2 lg:items-end">
              {aside}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
