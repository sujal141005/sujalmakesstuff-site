import { Logo } from "@/components/logo";

export function Footer() {
  return (
    <footer className="border-t border-warm-200 bg-warm-50 py-6 sm:py-8 md:py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:gap-4 md:px-6">
        <a href="#top" className="flex items-center gap-2">
          <Logo className="h-5 w-auto" />
          <span className="text-sm font-semibold tracking-tight text-warm-900">
            SujalMakesStuff
          </span>
        </a>
        <p className="text-sm text-warm-500">
          &copy; {new Date().getFullYear()} SujalMakesStuff. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
