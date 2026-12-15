"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Sparkles } from "lucide-react";
import { restaurantInfo } from "@/data/restaurant";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "Our Story" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo & Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-lg"
          onClick={() => setOpen(false)}
        >
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-primary/25 bg-secondary/70 p-0.5 shadow-sm transition-transform duration-200 group-hover:scale-105">
            <Image
              src="/images/logo.webp"
              alt={`${restaurantInfo.englishName} Logo`}
              width={48}
              height={48}
              unoptimized
              priority
              className="h-full w-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <span className="block font-serif text-base sm:text-lg font-bold tracking-tight text-foreground">
              {restaurantInfo.name}
            </span>
            <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-primary-deep">
              <span
                className="inline-block h-2 w-2 rounded-full bg-emerald-600"
                aria-hidden="true"
              />
              Pure Veg • 35+ Years
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? "bg-secondary text-primary-deep font-semibold"
                    : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={`tel:${restaurantInfo.contact.phone}`}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-secondary/60"
          >
            <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Call Us</span>
          </a>
          <Link
            href="/contact#inquiry"
            className="inline-flex items-center gap-2 rounded-full bg-primary-dark px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-primary-deep hover:shadow-md"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Visit / Inquire</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-foreground md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-border bg-background px-4 pb-5 pt-3 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-11 items-center rounded-xl px-4 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-secondary text-primary-deep font-semibold"
                      : "text-foreground hover:bg-secondary/60"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-3 grid grid-cols-2 gap-2.5 pt-2 border-t border-border">
              <a
                href={`tel:${restaurantInfo.contact.phone}`}
                className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-border bg-surface px-4 text-sm font-semibold text-foreground"
              >
                <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                Call Now
              </a>
              <Link
                href="/contact#inquiry"
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center justify-center rounded-full bg-primary-dark px-4 text-sm font-semibold text-white hover:bg-primary-deep"
              >
                Visit / Inquire
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
