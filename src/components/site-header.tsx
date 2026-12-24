"use client";

import { Flame, Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { COURSES, courseOfPath } from "@/lib/course";
import { streak, useHydrated, useProgress } from "@/lib/progress";
import { SITE } from "@/lib/site";
import type { TargetLang } from "@/lib/types";

function ThemeToggle() {
  const toggle = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("bosanski:theme", next);
    } catch {}
  };
  return (
    <button type="button" onClick={toggle} className="btn btn-quiet btn-sm !px-2 text-ink" aria-label="Switch between light and dark theme">
      <Sun className="hidden size-5 dark:block" aria-hidden />
      <Moon className="size-5 dark:hidden" aria-hidden />
    </button>
  );
}

function StreakChip() {
  const progress = useProgress();
  const hydrated = useHydrated();
  if (!hydrated) return <span className="w-[4.5rem]" />;
  const days = streak(progress);
  return (
    <Link
      href="/progress"
      className="btn btn-quiet btn-sm gap-1.5 !px-2.5 text-ink"
      aria-label={`Your progress: ${days} day streak, ${progress.xp} points`}
    >
      <Flame className={`size-5 ${days ? "fill-lily text-lily-ink" : "text-muted"}`} aria-hidden />
      <span className="tabular-nums">{days}</span>
      <span className="hidden text-sm font-medium text-muted sm:inline">{days === 1 ? "day" : "days"}</span>
    </Link>
  );
}

/** Moves between the two courses. Each keeps its own pages; points and the streak are shared. */
function CourseSwitch({ current, onNavigate, className = "" }: { current: TargetLang; onNavigate?: () => void; className?: string }) {
  return (
    <div role="group" aria-label="Course" className={`rounded-xl bg-sunken p-1 ${className}`}>
      {Object.values(COURSES).map((course) => (
        <Link
          key={course.id}
          href={course.home}
          aria-current={course.id === current ? "true" : undefined}
          onClick={onNavigate}
          className={`flex-1 rounded-lg px-3 py-1 text-center text-[0.9375rem] font-semibold transition-colors ${
            course.id === current ? "bg-surface text-ink shadow-sm" : "text-muted hover:text-ink"
          }`}
        >
          {course.language}
        </Link>
      ))}
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const course = courseOfPath(pathname);
  const [open, setOpen] = useState(false);

  // Lock the page behind the menu while it is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header data-course={course.id} className="no-print sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 sm:px-6">
        <Link href={course.home} className="mr-2 flex items-baseline gap-0.5 text-[1.45rem] font-bold tracking-tight" aria-label={`${SITE.name} home`}>
          <span className="bs !text-[1.5rem] font-semibold">{SITE.name}</span>
          <span className="size-2 rounded-full bg-lily" aria-hidden />
        </Link>

        <CourseSwitch current={course.id} className="mr-1 hidden sm:flex" />

        <nav aria-label="Main" className="hidden flex-1 items-center xl:flex">
          {course.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`rounded-lg px-2.5 py-2 text-[0.9675rem] font-medium transition-colors hover:bg-river-tint hover:text-river-deep ${
                isActive(item.href) ? "text-river-deep underline decoration-lily decoration-[3px] underline-offset-[10px]" : "text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <StreakChip />
          <ThemeToggle />
          <button
            type="button"
            className="btn btn-quiet btn-sm !px-2 text-ink xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </div>

      {/* Sized from the header, not the viewport: the header's backdrop blur makes it the containing block for fixed children. */}
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-surface px-4 pb-10 pt-2 sm:px-6 xl:hidden">
          <CourseSwitch current={course.id} onNavigate={() => setOpen(false)} className="my-3 flex sm:hidden" />
          <ul>
            {course.nav.map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between py-4 text-xl font-semibold ${isActive(item.href) ? "text-river-deep" : ""}`}
                >
                  {item.label}
                  {isActive(item.href) && <span className="size-2.5 rounded-full bg-lily" aria-hidden />}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/progress" onClick={() => setOpen(false)} className="flex py-4 text-xl font-semibold">
                Your progress
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
