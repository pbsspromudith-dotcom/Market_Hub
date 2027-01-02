"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { formatPrice } from "@/constants";
import {
  clearPublishedAdSummary,
  getPublishedAdSummaryServerSnapshot,
  readPublishedAdSummary,
  subscribePublishedAdSummary,
} from "@/lib/publishedAdConfirmation";

export default function ThankYouView() {
  const summary = useSyncExternalStore(
    subscribePublishedAdSummary,
    readPublishedAdSummary,
    getPublishedAdSummaryServerSnapshot
  );

  const isPending = summary?.status === "pending_approval";

  return (
    <div className="bg-slate-50 min-h-[75vh] py-12 sm:py-16 lg:py-20 px-4 sm:px-6">
      <div
        className="w-full max-w-3xl mx-auto space-y-8"
        data-testid="thank-you-page"
        role="status"
      >
        {/* Main Confirmation Card */}
        <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/60 p-8 sm:p-12 text-center space-y-8">
          <div
            className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center ${
              isPending
                ? "bg-amber-50 text-amber-500"
                : "bg-emerald-50 text-emerald-500"
            }`}
          >
            <span className="material-icons" style={{ fontSize: "44px" }}>
              {isPending ? "schedule" : "check_circle"}
            </span>
          </div>

          <div className="space-y-3">
            <span
              className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-black uppercase tracking-widest ${
                isPending
                  ? "bg-amber-100 text-amber-700"
                  : "bg-emerald-100 text-emerald-700"
              }`}
            >
              <span className="material-icons text-sm">
                {isPending ? "hourglass_top" : "verified"}
              </span>
              {isPending ? "Submitted for Review" : "Free Ad Published"}
            </span>

            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              {isPending
                ? "Thank You! Your Ad Has Been Submitted"
                : "Thank You! Your Free Ad Is Published"}
            </h1>

            <p className="text-sm sm:text-base text-slate-500 font-medium max-w-xl mx-auto leading-relaxed">
              {isPending
                ? "Thank you for posting on HitAds.ca. Your free listing has been saved and sent to our moderation team. We will notify you as soon as it is approved and visible to buyers."
                : "Thank you for posting on HitAds.ca. Your free listing has been published and buyers across Canada can view it and contact you right away."}
            </p>
          </div>

          {/* Recently Published Ad Details (populated when redirected from Post Ad) */}
          {summary && (
            <div
              className="bg-slate-50 rounded-2xl border border-slate-200/80 p-6 text-left grid sm:grid-cols-2 gap-4 text-sm"
              data-testid="published-ad-summary"
            >
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  Ad Title
                </p>
                <p className="font-bold text-slate-900 mt-0.5 break-words">
                  {summary.title}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  Reference ID
                </p>
                <p className="font-bold text-slate-900 mt-0.5">#{summary.id}</p>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  Category
                </p>
                <p className="font-bold text-slate-700 mt-0.5">
                  {summary.category}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  Price
                </p>
                <p className="font-bold text-primary mt-0.5">
                  {formatPrice(summary.price, summary.priceType)}
                </p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  Location
                </p>
                <p className="font-bold text-slate-700 mt-0.5">
                  {summary.location}
                </p>
              </div>
            </div>
          )}

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {summary?.slugUrl && (
              <Link
                href={summary.slugUrl}
                className="bg-primary hover:bg-primary-hover text-white font-black px-7 py-4 rounded-2xl text-xs uppercase tracking-widest shadow-lg shadow-primary/25 transition-all inline-flex items-center gap-2"
              >
                <span className="material-icons text-base">visibility</span>
                View Your Ad
              </Link>
            )}
            <Link
              href="/profile"
              className={`${
                summary?.slugUrl
                  ? "bg-slate-900 hover:bg-slate-800 text-white"
                  : "bg-primary hover:bg-primary-hover text-white shadow-lg shadow-primary/25"
              } font-black px-7 py-4 rounded-2xl text-xs uppercase tracking-widest transition-all inline-flex items-center gap-2`}
            >
              <span className="material-icons text-base">inventory_2</span>
              Manage My Ads
            </Link>
            <Link
              href="/post-ad"
              onClick={() => clearPublishedAdSummary()}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-black px-7 py-4 rounded-2xl text-xs uppercase tracking-widest transition-all inline-flex items-center gap-2"
            >
              <span className="material-icons text-base">add_circle_outline</span>
              Post Another Ad
            </Link>
          </div>
        </div>

        {/* Helpful Next Steps */}
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-2.5 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-primary flex items-center justify-center">
              <span className="material-icons text-xl">forum</span>
            </div>
            <h2 className="font-black text-sm text-slate-900">
              Watch for Inquiries
            </h2>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              Interested buyers can message you directly on HitAds or reach out
              using the contact info on your listing.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-2.5 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <span className="material-icons text-xl">edit</span>
            </div>
            <h2 className="font-black text-sm text-slate-900">
              Edit or Boost Anytime
            </h2>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              Visit{" "}
              <Link href="/profile" className="text-primary font-bold hover:underline">
                My Ads
              </Link>{" "}
              anytime to update photos, adjust pricing, or promote your listing
              for extra visibility.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-2.5 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <span className="material-icons text-xl">verified_user</span>
            </div>
            <h2 className="font-black text-sm text-slate-900">
              Sell Safely Locally
            </h2>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              Meet in public places and review our{" "}
              <Link
                href="/safety-tips"
                className="text-primary font-bold hover:underline"
              >
                Safety Tips
              </Link>{" "}
              for smooth, secure local transactions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
