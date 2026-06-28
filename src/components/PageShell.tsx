type PageShellProps = {
  title: string;
  description?: string;
  children?: React.ReactNode;
};

export function PageShell({ title, description, children }: PageShellProps) {
  return (
    <div className="flex flex-1 flex-col px-6 py-10 sm:px-10">
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          {title}
        </h1>
        {description ? (
          <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
            {description}
          </p>
        ) : null}
      </header>
      {children}
    </div>
  );
}
