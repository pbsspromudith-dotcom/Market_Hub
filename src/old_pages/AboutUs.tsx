"use client";

import React from "react";
import Link from "next/link";

const AboutUs: React.FC = () => {
  const trustPillars = [
    {
      icon: "verified_user",
      color: "bg-blue-50 text-blue-600",
      title: "Verified Accounts & Moderation",
      description:
        "Every user verifies their email before posting, and our review team actively monitors listings to keep spam and fraudulent ads off the platform.",
    },
    {
      icon: "public",
      color: "bg-emerald-50 text-emerald-600",
      title: "Built for Every Canadian Community",
      description:
        "Whether you are in Toronto, Mississauga, Brampton, Vancouver, Calgary, Edmonton, Ottawa, or Montreal, HitAds connects you with real neighbours nearby.",
    },
    {
      icon: "forum",
      color: "bg-purple-50 text-purple-600",
      title: "Direct, Private Messaging",
      description:
        "Communicate directly with buyers and sellers inside HitAds without exposing unnecessary personal information until you are ready to meet.",
    },
    {
      icon: "sell",
      color: "bg-orange-50 text-orange-600",
      title: "Free to Post, Built to Grow",
      description:
        "Post classified ads for free in minutes, with optional boost and multi-city visibility tools when you want to reach even more local buyers faster.",
    },
  ];

  const categories = [
    { name: "Vehicles", icon: "directions_car", desc: "Cars, trucks, SUVs, tires & auto parts" },
    { name: "Real Estate", icon: "home", desc: "Apartments, houses, basements & room rentals" },
    { name: "Jobs", icon: "work", desc: "Full-time, part-time & local career openings" },
    { name: "Local Services", icon: "handyman", desc: "Trades, moving, accounting & tech services" },
    { name: "Buy & Sell", icon: "shopping_bag", desc: "Furniture, tools, household goods & deals" },
    { name: "Electronics & Computers", icon: "devices", desc: "Phones, laptops, audio & tech gear" },
  ];

  const stats = [
    { value: "10 Provinces", label: "Canada-Wide Coverage" },
    { value: "12+ Categories", label: "Everyday Classifieds" },
    { value: "100% Free", label: "Standard Ad Posting" },
    { value: "24/7", label: "Support & Moderation" },
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-[#0F2747] to-primary text-white py-20 md:py-28 px-4 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-secondary/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center space-y-6 relative z-10">
          <span className="inline-flex items-center gap-2 py-1.5 px-5 rounded-full bg-white/10 backdrop-blur-md text-xs font-black uppercase tracking-[0.25em] border border-white/20">
            <span className="material-icons text-sm text-secondary">verified</span>
            About HitAds.ca
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight leading-[1.1]">
            Canada&apos;s Trusted Local{" "}
            <span className="text-primary-soft">Classifieds Marketplace</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-slate-200 font-medium max-w-3xl mx-auto leading-relaxed">
            HitAds.ca is your community-first destination for{" "}
            <strong className="text-white">free classified ads in Canada</strong>
            —making it simple and safe to{" "}
            <strong className="text-white">buy and sell across Canada</strong>,
            promote local businesses, and{" "}
            <strong className="text-white">post free ads in Canada</strong>{" "}
            from coast to coast.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/post-ad"
              className="bg-secondary hover:bg-secondary-hover text-white font-black px-8 py-4 rounded-2xl text-xs uppercase tracking-widest shadow-xl shadow-secondary/30 transition-all inline-flex items-center gap-2"
            >
              <span className="material-icons text-lg">add_circle_outline</span>
              Post a Free Ad
            </Link>
            <Link
              href="/search"
              className="bg-white/10 hover:bg-white/20 text-white border border-white/25 font-black px-8 py-4 rounded-2xl text-xs uppercase tracking-widest backdrop-blur-sm transition-all inline-flex items-center gap-2"
            >
              <span className="material-icons text-lg">search</span>
              Browse Listings
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Trust Stats Strip */}
      <section className="max-w-6xl mx-auto px-4 -mt-10 relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-3xl p-6 border border-slate-100 shadow-lg shadow-slate-200/50 text-center"
            >
              <div className="text-2xl sm:text-3xl font-black text-primary">
                {stat.value}
              </div>
              <div className="text-[11px] font-black uppercase tracking-widest text-slate-500 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 space-y-20">
        {/* Our Story & Mission */}
        <section className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-primary">
              Who We Are
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              Connecting Neighbours, Sellers, and Local Businesses Coast to Coast
            </h2>
            <p className="text-slate-600 text-base leading-relaxed font-medium">
              Finding a reliable car, a clean rental apartment, a skilled local
              contractor, or a great deal on everyday items should not feel
              overwhelming or unsafe. Owned and operated by{" "}
              <strong className="text-slate-900">
                Global Canadian Media House Incorporated
              </strong>{" "}
              in Toronto, Ontario, we built HitAds.ca to stand out among{" "}
              <strong className="text-slate-900">
                free advertising sites in Canada
              </strong>{" "}
              with a clear goal: give individuals and local businesses a fast,
              modern <strong className="text-slate-900">Canada classifieds</strong>{" "}
              platform where genuine listings get noticed.
            </p>
            <p className="text-slate-600 text-base leading-relaxed font-medium">
              From Greater Toronto Area neighbourhoods to growing communities in
              British Columbia, Alberta, Quebec, Manitoba, and the Atlantic
              provinces, HitAds brings{" "}
              <strong className="text-slate-900">buy and sell Canada</strong>{" "}
              trading back to basics—clear categories, honest{" "}
              <strong className="text-slate-900">free classified ads in Canada</strong>,
              responsive support, and zero unnecessary clutter.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {[
                "Canadian Owned & Operated",
                "Zero Listing Fees for Standard Ads",
                "Mobile & Desktop Friendly",
              ].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 shadow-2xs"
                >
                  <span className="material-icons text-primary text-sm">
                    check_circle
                  </span>
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white rounded-[2.5rem] p-8 md:p-10 border border-slate-100 shadow-xl shadow-slate-200/50 space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                <span className="material-icons text-3xl">flag</span>
              </div>
              <h3 className="text-2xl font-black text-slate-900">
                Our Mission & Commitment
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                To empower Canadians to buy locally, declutter responsibly, and
                grow neighbourhood businesses through a secure, accessible, and
                community-first marketplace.
              </p>
              <div className="pt-4 border-t border-slate-100 space-y-3 text-xs font-bold text-slate-600">
                <div className="flex items-center gap-3">
                  <span className="material-icons text-emerald-500 text-base">
                    shield
                  </span>
                  Active review & safety guidelines for every category
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-icons text-emerald-500 text-base">
                    support_agent
                  </span>
                  Direct support via customerservice@hitads.ca
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-icons text-emerald-500 text-base">
                    bolt
                  </span>
                  Fast ad publishing in 4 guided steps
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Pillars */}
        <section className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-primary">
              Why Trust HitAds.ca
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
              Designed Around Safety and Clarity
            </h2>
            <p className="text-slate-500 font-medium">
              Every feature is built to help new buyers and sellers trade with
              confidence from their very first visit.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {trustPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 space-y-4"
              >
                <div
                  className={`w-14 h-14 rounded-2xl ${pillar.color} flex items-center justify-center`}
                >
                  <span className="material-icons text-3xl">{pillar.icon}</span>
                </div>
                <h3 className="text-xl font-black text-slate-900">
                  {pillar.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Categories Overview */}
        <section className="space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-primary">
                What You&apos;ll Find
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
                Popular Marketplace Categories
              </h2>
            </div>
            <Link
              href="/search"
              className="text-xs font-black uppercase tracking-widest text-primary hover:underline inline-flex items-center gap-1"
            >
              Explore All Ads
              <span className="material-icons text-sm">arrow_forward</span>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={`/search?cat=${encodeURIComponent(cat.name)}`}
                className="group bg-white rounded-3xl p-6 border border-slate-100 hover:border-primary/40 shadow-sm hover:shadow-lg transition-all flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-slate-50 group-hover:bg-primary group-hover:text-white text-primary flex items-center justify-center shrink-0 transition-colors">
                  <span className="material-icons text-2xl">{cat.icon}</span>
                </div>
                <div>
                  <h3 className="font-black text-slate-900 group-hover:text-primary transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-1 leading-relaxed">
                    {cat.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Company Details & Transparency */}
        <section className="bg-white rounded-[2.5rem] p-8 md:p-12 border border-slate-100 shadow-lg shadow-slate-200/40">
          <div className="grid md:grid-cols-3 gap-8 items-start">
            <div className="space-y-2">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                Company
              </span>
              <h3 className="text-lg font-black text-slate-900">
                Global Canadian Media House Incorporated
              </h3>
              <p className="text-xs text-slate-500 font-medium leading-relaxed">
                Canadian-owned digital media and classifieds company operating HitAds.ca coast to coast.
              </p>
            </div>
            <div className="space-y-2">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                Head Office
              </span>
              <p className="text-sm font-bold text-slate-800">
                Ravine Park Plaza, 15584 - 275 Port Union Rd
              </p>
              <p className="text-xs text-slate-500 font-medium">
                Toronto, ON M1C 4Z7, Canada
              </p>
            </div>
            <div className="space-y-2">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                Support &amp; Trust
              </span>
              <a
                href="mailto:customerservice@hitads.ca"
                className="block text-sm font-bold text-primary hover:underline"
              >
                customerservice@hitads.ca
              </a>
              <div className="flex flex-wrap gap-3 pt-1 text-xs font-bold text-slate-500">
                <Link href="/privacy" className="hover:text-primary underline">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="hover:text-primary underline">
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="bg-slate-900 rounded-[3rem] p-10 md:p-16 text-white text-center relative overflow-hidden">
          <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight">
              Ready to Join the HitAds Community?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base font-medium leading-relaxed">
              Post your first ad in minutes, explore listings across Canada, or
              reach out to our support team anytime—we&apos;re here to help.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                href="/post-ad"
                className="bg-secondary hover:bg-secondary-hover text-white font-black px-8 py-4 rounded-2xl text-xs uppercase tracking-widest shadow-xl shadow-secondary/25 transition-all inline-flex items-center gap-2"
              >
                Post an Ad Free
                <span className="material-icons text-base">arrow_forward</span>
              </Link>
              <Link
                href="/safety-tips"
                className="bg-white/10 hover:bg-white/20 text-white border border-white/15 font-black px-7 py-4 rounded-2xl text-xs uppercase tracking-widest transition-all"
              >
                Read Safety Tips
              </Link>
              <Link
                href="/contact"
                className="bg-white text-slate-900 hover:bg-slate-100 font-black px-7 py-4 rounded-2xl text-xs uppercase tracking-widest transition-all"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutUs;
