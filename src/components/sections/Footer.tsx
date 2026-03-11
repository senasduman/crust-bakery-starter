export function Footer() {
  return (
    <footer className="border-t border-[color:var(--ring-soft)] px-4 py-8">
      <div className="mx-auto flex max-w-[var(--max-content)] flex-col gap-4 text-sm text-[color:var(--text-secondary)] sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p>© 2026 [Your Restaurant]. All rights reserved.</p>
          <p>Org no: 999 888 777 MVA</p>
        </div>

        <div className="flex flex-wrap items-center gap-4 sm:justify-end">
          <a href="#" className="transition-opacity hover:opacity-70">
            Privacy Policy
          </a>
          <a href="#" className="transition-opacity hover:opacity-70">
            Cookie Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
