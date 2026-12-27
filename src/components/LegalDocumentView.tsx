import React from 'react';
import Link from 'next/link';
import { LEGAL_LAST_UPDATED, LegalSection } from '@/lib/legalContent';

interface LegalDocumentViewProps {
  mode: 'privacy' | 'terms';
  sections: LegalSection[];
}

export default function LegalDocumentView({ mode, sections }: LegalDocumentViewProps) {
  const isPrivacy = mode === 'privacy';

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header Section */}
      <div className="bg-white border-b border-slate-200 py-14 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="flex justify-center flex-wrap gap-2">
            <span className="bg-primary/10 text-primary px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
              HitAds.ca Official Legal Document
            </span>
            <span className="bg-slate-100 text-slate-600 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-slate-200">
              Global Canadian Media House Incorporated
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
            {isPrivacy ? 'HitAds.ca Privacy Policy' : 'HitAds.ca Terms of Service'}
          </h1>

          <p className="text-slate-500 font-medium text-sm">
            Effective &amp; Last Updated: {LEGAL_LAST_UPDATED} • Applies to https://hitads.ca and HitAds Google Sign-In
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Main Legal Content First in DOM for Crawlers & Screen Readers */}
          <article className="flex-1 order-1 lg:order-2 bg-white rounded-[2.5rem] p-8 sm:p-12 md:p-14 shadow-xl shadow-slate-200/40 border border-slate-100">
            {/* Preamble / Introduction */}
            <div className="p-6 md:p-8 rounded-3xl bg-slate-50 border border-slate-200/80 mb-10">
              <h2 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-3">
                Overview &amp; Application Identity
              </h2>
              {isPrivacy ? (
                <p className="text-slate-700 text-sm md:text-base leading-relaxed font-medium">
                  <strong>HitAds.ca</strong> (<strong>HitAds</strong>) is a Canadian online classifieds marketplace
                  owned and operated by <strong>Global Canadian Media House Incorporated</strong> (Toronto, Ontario,
                  Canada). This Privacy Policy comprehensively explains how HitAds.ca accesses, collects, uses,
                  stores, protects, retains, deletes, and discloses personal information—including{' '}
                  <strong>Google user data</strong> received when you sign in using your Google Account. By using{' '}
                  <Link href="/" className="text-primary underline font-semibold">
                    https://hitads.ca
                  </Link>
                  , you acknowledge the practices described in this Privacy Policy.
                </p>
              ) : (
                <p className="text-slate-700 text-sm md:text-base leading-relaxed font-medium">
                  Welcome to <strong>HitAds.ca</strong> (the &ldquo;Platform&rdquo;), owned and operated by{' '}
                  <strong>Global Canadian Media House Incorporated</strong>, Ravine Park Plaza, 15584 - 275 Port Union
                  Rd, Toronto, ON M1C 4Z7, Canada. By accessing or using our website, services, or tools (collectively,
                  “Services”), you agree to be bound by these Terms of Service. If you do not agree to these Terms, you
                  must not access or use the Platform.
                </p>
              )}
            </div>

            {/* Content Sections */}
            <div className="space-y-12">
              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-36 border-b border-slate-100 pb-10 last:border-0 last:pb-0"
                >
                  <h2 className="text-xl md:text-2xl font-black text-slate-900 mb-5 flex items-center gap-3">
                    <span className="w-8 h-8 shrink-0 bg-primary/10 text-primary rounded-xl flex items-center justify-center text-xs font-black">
                      {section.num}
                    </span>
                    {section.title}
                  </h2>

                  {section.isWarning ? (
                    <div className="p-6 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-slate-800 text-xs md:text-sm leading-relaxed space-y-3 font-semibold">
                      {section.content?.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  ) : (
                    <div className="text-slate-600 text-sm md:text-base leading-relaxed space-y-4 font-medium">
                      {section.content?.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}

                      {section.items && (
                        <div className="space-y-3 pt-2">
                          {section.items.map((item, idx) => (
                            <div
                              key={idx}
                              className="p-4 rounded-2xl bg-slate-50 border border-slate-100"
                            >
                              <h3 className="text-xs font-black uppercase tracking-wider text-slate-900 mb-1">
                                {item.label}
                              </h3>
                              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                                {item.text}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {section.bullets && (
                        <ul className="list-disc list-inside space-y-2 pl-2 text-slate-700 font-semibold pt-1">
                          {section.bullets.map((b, bi) => (
                            <li key={bi} className="leading-relaxed">
                              {b}
                            </li>
                          ))}
                        </ul>
                      )}

                      {section.id === 'privacy-google-usage' && (
                        <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 text-xs sm:text-sm text-slate-700 space-y-2">
                          <p className="font-semibold">
                            Google API Services Compliance:{' '}
                            <a
                              href="https://developers.google.com/terms/api-services-user-data-policy"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary underline font-bold"
                            >
                              Google API Services User Data Policy (Limited Use Requirements)
                            </a>
                          </p>
                        </div>
                      )}

                      {section.id === 'privacy-google-retention' && (
                        <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 text-xs sm:text-sm text-slate-700 space-y-2">
                          <p className="font-semibold">
                            Revoke Google Access Anytime:{' '}
                            <a
                              href="https://myaccount.google.com/permissions"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary underline font-bold"
                            >
                              https://myaccount.google.com/permissions
                            </a>
                          </p>
                          <p className="font-semibold">
                            Request Account &amp; Google User Data Deletion:{' '}
                            <a
                              href="mailto:customerservice@hitads.ca?subject=Data%20Deletion%20Request"
                              className="text-primary underline font-bold"
                            >
                              customerservice@hitads.ca
                            </a>
                          </p>
                        </div>
                      )}

                      {section.isContact && (
                        <div className="mt-4 p-6 rounded-3xl bg-slate-900 text-white space-y-3">
                          <h3 className="text-sm font-black uppercase tracking-widest text-primary">
                            Privacy Officer Contact
                          </h3>
                          <div className="text-sm text-slate-300 space-y-1 font-medium">
                            <p className="font-bold text-white">Global Canadian Media House Incorporated</p>
                            <p>Attn: Privacy Officer — HitAds.ca</p>
                            <p>Ravine Park Plaza, 15584 - 275 Port Union Rd</p>
                            <p>Toronto, ON M1C 4Z7, Canada</p>
                            <p>Website: https://hitads.ca</p>
                          </div>
                          <div className="pt-2">
                            <a
                              href="mailto:customerservice@hitads.ca"
                              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-xs font-black uppercase tracking-wider hover:bg-primary-hover transition-all"
                            >
                              <span className="material-icons text-sm">mail</span>
                              customerservice@hitads.ca
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </section>
              ))}
            </div>

            <div className="mt-16 pt-12 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
              <p className="text-xs text-slate-400 font-semibold">
                © 2026 HitAds.ca — Global Canadian Media House Incorporated. All rights reserved.
              </p>
              <div className="flex gap-4 text-xs font-bold text-slate-500">
                <Link href="/privacy" className="hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
                <span>•</span>
                <Link href="/terms" className="hover:text-primary transition-colors">
                  Terms of Service
                </Link>
                <span>•</span>
                <Link href="/contact" className="hover:text-primary transition-colors">
                  Contact Support
                </Link>
              </div>
            </div>
          </article>

          {/* Sticky Sidebar Navigation */}
          <aside className="lg:w-80 shrink-0 hidden lg:block order-2 lg:order-1">
            <div className="sticky top-28 bg-white rounded-3xl p-6 shadow-sm border border-slate-200/80">
              <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 px-3">
                {isPrivacy ? 'Privacy Policy Contents' : 'Terms of Service Contents'}
              </h2>
              <nav className="space-y-1 max-h-[60vh] overflow-y-auto pr-1">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 text-slate-600 hover:bg-slate-50 hover:text-primary"
                  >
                    <span className="w-5 h-5 shrink-0 rounded-md flex items-center justify-center text-[10px] font-black bg-slate-100 text-slate-500">
                      {section.num}
                    </span>
                    <span className="truncate">{section.title}</span>
                  </a>
                ))}
              </nav>

              <div className="mt-6 pt-6 border-t border-slate-100 space-y-3">
                <Link
                  href={isPrivacy ? '/terms' : '/privacy'}
                  className="block w-full text-center px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-black transition-colors"
                >
                  {isPrivacy ? 'Read Terms of Service →' : 'Read Privacy Policy →'}
                </Link>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-slate-500 text-[11px] leading-relaxed">
                  <p className="font-bold text-slate-700 mb-1">Privacy &amp; Data Deletion Inquiries</p>
                  <a
                    href="mailto:customerservice@hitads.ca"
                    className="text-primary font-bold hover:underline block mt-1"
                  >
                    customerservice@hitads.ca
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
