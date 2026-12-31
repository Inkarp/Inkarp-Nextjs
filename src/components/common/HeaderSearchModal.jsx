"use client";

import Link from "next/link";
import { useEffect } from "react";
import { createPortal } from "react-dom";
import { FiX } from "react-icons/fi";
import CompanyLogoMedia from "@/components/common/CompanyLogoMedia";
import ProductSearchBox from "@/components/products/ProductSearchBox";
import { siteConfig } from "@/data/siteConfig";

export default function HeaderSearchModal({ isOpen, onClose }) {
  const { company } = siteConfig;

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      aria-modal="true"
      className="fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-[#f7f7f7] text-ink animate-[header-search-backdrop_320ms_ease-out]"
      role="dialog"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#be0010,#161616,#be0010)]" />

      <div className="flex items-center justify-between px-4 py-3 sm:px-6 sm:py-5 lg:px-8">
        <Link
          aria-label={`${company.name} home`}
          className="relative block h-9 w-32 shrink-0 rounded-md bg-white p-1 shadow-sm sm:h-10 sm:w-40"
          href="/"
          onClick={onClose}
        >
          <CompanyLogoMedia
            alt={`${company.name} logo`}
            className="object-contain object-left"
            sizes="160px"
            src={company.logo}
          />
        </Link>

        <button
          aria-label="Close search"
          className="inline-flex h-11 items-center gap-2 border border-line-light bg-white px-4 text-sm font-semibold text-ink shadow-sm transition hover:border-red/40 hover:text-red focus:outline-none focus:ring-2 focus:ring-red/20"
          onClick={onClose}
          type="button"
        >
          <FiX aria-hidden="true" className="text-lg" />
          Close
        </button>
      </div>

      {/* Compact on phones, so the results show above the keyboard. */}
      <div className="mx-auto w-full max-w-5xl flex-1 px-4 pb-16 pt-2 sm:px-6 sm:pt-14 lg:px-8">
        <div className="mb-3 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="hidden text-xs font-bold uppercase tracking-[0.28em] text-red sm:block">
              Inkarp finder
            </p>
            <h2 className="text-xl font-bold text-ink sm:mt-2 sm:text-6xl">
              Search products and blogs
            </h2>
          </div>
          <p className="hidden max-w-sm text-sm font-medium leading-6 text-ink-soft sm:block">
            Products, principals, applications, industries and blog articles
          </p>
        </div>

        <div>
          <ProductSearchBox onClose={onClose} />
        </div>
      </div>
    </div>,
    document.body
  );
}
