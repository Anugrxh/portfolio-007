import { personal } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative px-6 pb-10 pt-12 md:px-10">
      <div className="glass mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 rounded-3xl px-6 py-4 text-sm text-text-secondary md:flex-row">
        <span>
          © {year} {personal.name}. All rights reserved.
        </span>
        <span className="text-xs text-text-muted">
          Designed  &amp; developed by Anugrah M V
        </span>
      </div>
    </footer>
  );
}
