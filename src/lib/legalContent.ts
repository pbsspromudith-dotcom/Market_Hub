export interface LegalItem {
  label: string;
  text: string;
}

export interface LegalSection {
  id: string;
  num: string;
  title: string;
  content?: string[];
  items?: LegalItem[];
  bullets?: string[];
  isWarning?: boolean;
  isContact?: boolean;
}

export const LEGAL_LAST_UPDATED = 'December 27, 2026';

export const TERMS_SECTIONS: LegalSection[] = [
  {
    id: 'terms-venue',
    num: '1',
    title: 'The Platform as a Venue',
    content: [
      'HitAds.ca acts solely as a platform for users to offer, sell, and buy business services and goods.',
      'We are not involved in the actual transaction between buyers and sellers.',
      'We do not guarantee the quality, safety, accuracy, or legality of items or services listed, or the truthfulness of user communications.',
      'You acknowledge that you use the Services at your own risk.',
    ],
  },
  {
    id: 'terms-account',
    num: '2',
    title: 'Your Account',
    content: [
      'To access certain Services, you may be required to register for an account using your email address or a supported third-party sign-in provider such as Google.',
      'You are solely responsible for maintaining the confidentiality of your login credentials and for all activities that occur under your account.',
      'You agree not to transfer your account to another party without our prior written consent.',
    ],
  },
  {
    id: 'terms-prohibited',
    num: '3',
    title: 'Using the Services & Prohibited Content',
    content: [
      'You agree to post in the appropriate category and adhere to all applicable laws.',
      'You will not:',
    ],
    bullets: [
      'Post false, misleading, or deceptive content.',
      'Infringe any third-party intellectual property rights.',
      'Distribute spam, viruses, or any technologies that may harm the Platform or our users.',
      'Use automated means (bots, scrapers, crawlers) to collect content or data from our site without express written permission.',
      'Impose an unreasonable load on our infrastructure.',
    ],
  },
  {
    id: 'terms-license',
    num: '4',
    title: 'Content & License',
    content: [
      'You are solely responsible for the content you post.',
      'When you provide us with content, you grant Global Canadian Media House Inc. a non-exclusive, worldwide, perpetual, irrevocable, royalty-free, sub-licensable right to host, display, and use that content for the purpose of operating the Platform.',
      'We reserve the right to remove any content that we believe violates these Terms or the rights of any third party.',
    ],
  },
  {
    id: 'terms-fees',
    num: '5',
    title: 'Fees and Services',
    content: [
      'While basic use of the Platform may be free, we may charge fees for premium features or ad promotions.',
      'All fees are quoted in Canadian Dollars (CAD).',
      'If a service carries a fee, you will be able to review and accept that charge before it is incurred.',
      'Fees are non-refundable.',
    ],
  },
  {
    id: 'terms-liability',
    num: '6',
    title: 'Disclaimer and Limitation of Liability',
    content: [
      'THE SERVICES ARE PROVIDED “AS IS” AND “AS AVAILABLE.” TO THE FULLEST EXTENT PERMITTED BY LAW, GLOBAL CANADIAN MEDIA HOUSE INC. EXPRESSLY DISCLAIMS ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY OR FITNESS FOR A PARTICULAR PURPOSE.',
      'WE ARE NOT LIABLE FOR ANY LOSS OF MONEY, GOODWILL, REPUTATION, OR ANY SPECIAL, INDIRECT, OR CONSEQUENTIAL DAMAGES ARISING OUT OF YOUR USE OF THE PLATFORM.',
      'IN ANY EVENT, OUR TOTAL LIABILITY TO YOU SHALL NOT EXCEED THE GREATER OF (A) THE TOTAL FEES YOU PAID US IN THE 12 MONTHS PRIOR TO THE ACTION GIVING RISE TO LIABILITY, OR (B) 100 CANADIAN DOLLARS.',
    ],
    isWarning: true,
  },
  {
    id: 'terms-indemnification',
    num: '7',
    title: 'Indemnification',
    content: [
      'You agree to indemnify and hold harmless Global Canadian Media House Inc., its officers, directors, and employees from any claim or demand, including reasonable legal fees, made by any third party arising out of your use of the Services, your breach of these Terms, or your violation of any law or the rights of a third party.',
    ],
  },
  {
    id: 'terms-governing-law',
    num: '8',
    title: 'Governing Law',
    content: [
      'These Terms are governed by the laws of the Province of Ontario and the federal laws of Canada applicable therein.',
      'You submit to the exclusive jurisdiction of the courts located in Toronto, Ontario.',
    ],
  },
  {
    id: 'terms-changes',
    num: '9',
    title: 'Changes to Terms',
    content: [
      'We may update these Terms at any time.',
      'Updates take effect when you next use the site or after 30 days, whichever is sooner.',
    ],
  },
];

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: 'privacy-collect',
    num: '1',
    title: 'What Personal Information We Collect',
    content: [
      'We collect only the personal information necessary to provide, secure, and improve the HitAds.ca classifieds marketplace.',
    ],
    items: [
      {
        label: 'Account & Registration Information',
        text: 'When you register for a HitAds.ca account, we collect your full name, email address, encrypted password (for email sign-up), optional phone number, and profile avatar.',
      },
      {
        label: 'Google Sign-In (Google User Data)',
        text: 'If you choose to sign in with your Google Account via Google OAuth 2.0, we request only basic sign-in scopes (openid, email, and profile). From Google, we receive your display name, verified email address, and Google profile picture URL. We never request or receive your Google password, Gmail messages, Google Drive files, Contacts, Calendar, or any other private Google account data.',
      },
      {
        label: 'Classified Listings & Messages',
        text: 'When you post an ad or contact a buyer/seller, we collect listing details (title, description, category, price, location/postal code, photos, optional contact email/phone, and external links) as well as messages exchanged through HitAds.ca.',
      },
      {
        label: 'Payment & Promotion Records',
        text: 'When you purchase optional listing promotions (such as Featured, Top Ad, Urgent, or Gallery placements), payments are processed securely by PayPal. We store only transaction metadata (receipt/order ID, amount, status, and promotion details) and never collect or store your credit card or bank account numbers.',
      },
      {
        label: 'Automatically Collected Technical Data',
        text: 'When you browse HitAds.ca, our servers and security tools automatically collect standard technical data such as IP address, browser type, device information, referring URLs, approximate city/region location, and page view metrics.',
      },
    ],
  },
  {
    id: 'privacy-use',
    num: '2',
    title: 'How We Use Your Information',
    content: [
      'We use your personal information—including data received via Google Sign-In—solely for the following purposes:',
    ],
    bullets: [
      'Authenticate your identity, create or link your HitAds.ca account, verify your email address, and maintain your active login session.',
      'Display your profile name, optional avatar, and published classified listings so buyers and sellers can connect.',
      'Deliver optional listing promotions, generate invoices/receipts, and provide customer support.',
      'Detect, prevent, and investigate fraud, spam, unauthorized access, and violations of our Terms of Service (including bot protection via Google reCAPTCHA).',
      'Send essential transactional notifications (such as email verification, password resets, listing approval status, or buyer inquiries) and optional updates where you have opted in.',
      'Maintain, troubleshoot, and improve the performance and reliability of HitAds.ca.',
    ],
  },
  {
    id: 'privacy-google-data',
    num: '3',
    title: 'Google User Data & Limited Use Compliance',
    content: [
      'HitAds.ca’s use and transfer of information received from Google APIs strictly adheres to the Google API Services User Data Policy, including the Limited Use requirements.',
      'Specifically, with respect to information obtained from Google Sign-In (your name, verified email address, and profile picture URL):',
    ],
    bullets: [
      'Purpose Limitation: We use Google user data exclusively to authenticate your HitAds.ca account, verify your email address, and populate your HitAds.ca profile.',
      'No Sale or Advertising Use: We never sell, rent, or transfer Google user data to data brokers, advertisers, or third parties for targeted advertising or marketing.',
      'No AI/ML Model Training: We do not use Google user data to train generalized artificial intelligence or machine learning models.',
      'Minimal Human Access: HitAds.ca personnel do not read or access your Google account data except when strictly necessary for user-requested support, security investigations, or compliance with applicable law.',
      'Revoking Access: You may disconnect HitAds.ca from your Google Account at any time through your Google Account Permissions settings (myaccount.google.com/permissions).',
    ],
  },
  {
    id: 'privacy-cookies',
    num: '4',
    title: 'Cookies & Similar Technologies',
    content: [
      'We use essential and functional cookies to operate HitAds.ca securely:',
    ],
    items: [
      {
        label: 'Authentication & Security Cookies',
        text: 'We use httpOnly, Secure, SameSite session cookies (such as our JWT session token and temporary OAuth PKCE/state verification cookie during Google Sign-In) to keep you logged in and protect against cross-site request forgery (CSRF).',
      },
      {
        label: 'Bot & Spam Protection',
        text: 'We use Google reCAPTCHA on login, registration, and contact forms to protect users from automated abuse.',
      },
      {
        label: 'Google Analytics, Tag Manager & Google AdSense',
        text: 'HitAds.ca uses Google Tag Manager, Google Ads conversion tracking, and Google AdSense to measure site performance and display relevant advertisements on marketplace pages. Third-party vendors, including Google, may use cookies to serve ads based on your prior visits to HitAds.ca or other websites. You can opt out of personalized advertising anytime through Google Ads Settings (https://adssettings.google.com). Note: Data received from Google Sign-In OAuth scopes (openid, email, profile) is strictly separated and is NEVER used for advertising, remarketing, or ad personalization.',
      },
      {
        label: 'Preferences & Cookie Controls',
        text: 'We may store your selected city/location preferences in browser storage to surface nearby Canadian listings. You can control or delete cookies through your browser settings, though disabling essential cookies may prevent you from signing in.',
      },
    ],
  },
  {
    id: 'privacy-sharing',
    num: '5',
    title: 'Sharing Information with Third Parties',
    content: [
      'We do not sell your personal information. We share personal data only in the limited circumstances necessary to operate the Platform or comply with law:',
    ],
    items: [
      {
        label: 'Essential Service Providers',
        text: 'We use trusted infrastructure and service providers strictly to operate HitAds.ca—such as cloud hosting and PostgreSQL database infrastructure (Supabase), payment processing (PayPal), anti-spam protection (Google reCAPTCHA), and transactional email delivery. These providers are only permitted to process data on our behalf to deliver our Services.',
      },
      {
        label: 'Public Classified Listings',
        text: 'Information you intentionally include in a public ad listing (such as title, description, photos, city/region, seller name, and any contact phone/email you choose to publish) is visible to other HitAds.ca visitors.',
      },
      {
        label: 'Legal Obligations & Safety',
        text: 'We may disclose information if required by Canadian or applicable law, court order, or valid legal process, or when necessary to protect the rights, property, or safety of HitAds.ca, our users, or the public.',
      },
      {
        label: 'Business Transfers',
        text: 'In the event of a merger, acquisition, or asset transfer, user information may be transferred under confidentiality and notice obligations consistent with this Privacy Policy.',
      },
    ],
  },
  {
    id: 'privacy-security',
    num: '6',
    title: 'Data Storage, Security & Retention',
    content: [
      'We implement industry-standard technical and administrative safeguards to protect your personal information, including HTTPS/TLS encryption for all data in transit, encrypted database storage, salted bcrypt password hashing, OAuth 2.0 with PKCE and state verification for Google Sign-In, and httpOnly authenticated session cookies.',
      'Retention Policy: We retain your account information (including name, email, and avatar received via Google Sign-In) only for as long as your HitAds.ca account remains active or as needed to provide the Services. When you request account deletion, we permanently delete or anonymize your personal data within 30 days, except where limited retention (such as payment invoice records) is required by Canadian tax or legal obligations.',
      'International Transfers: Because our cloud infrastructure providers operate data centers in Canada, the United States, and the European Union, your information may be processed securely outside your province or country of residence under appropriate contractual and security safeguards.',
    ],
  },
  {
    id: 'privacy-rights',
    num: '7',
    title: 'Your Privacy Rights & Data Deletion',
    content: [
      'In accordance with Canadian privacy law (PIPEDA) and applicable data protection regulations, you have full control over your personal information:',
    ],
    items: [
      {
        label: 'Access & Correction',
        text: 'You can view and update your name, contact details, avatar, and active listings anytime from your HitAds.ca Profile settings, or request a copy of the personal data we hold about you.',
      },
      {
        label: 'Account & Data Deletion',
        text: 'You may request complete deletion of your HitAds.ca account and associated personal information (including any data imported via Google Sign-In) by emailing customerservice@hitads.ca from your registered email address with the subject “Data Deletion Request”. We verify and process all deletion requests within 30 days.',
      },
      {
        label: 'Revoke Google Access',
        text: 'You can revoke HitAds.ca’s OAuth sign-in permission at any time from your Google Account settings at https://myaccount.google.com/permissions.',
      },
      {
        label: 'Withdraw Consent',
        text: 'You may opt out of non-essential communications at any time via the unsubscribe link in our emails or by contacting support.',
      },
    ],
  },
  {
    id: 'privacy-children',
    num: '8',
    title: 'Children’s Privacy & Anti-Spam Policy',
    content: [
      'Children’s Privacy: HitAds.ca is intended for general audiences and users aged 18 and older (or the age of majority in their jurisdiction). We do not knowingly collect personal information from children under 13. If you believe a child has provided personal data to HitAds.ca, please contact us immediately so we can delete it.',
      'Spam & Abuse Prevention: We do not tolerate spam, phishing, or unsolicited commercial messaging. We reserve the right to moderate listings and investigate abuse reports to keep our marketplace safe.',
    ],
  },
  {
    id: 'privacy-updates',
    num: '9',
    title: 'Changes to This Privacy Policy',
    content: [
      'We may update this Privacy Policy periodically to reflect changes in our Services, Google OAuth compliance requirements, or applicable laws. Whenever we make updates, we will revise the “Last Updated” date at the top of this page. Continued use of HitAds.ca after updates take effect constitutes acceptance of the revised Privacy Policy.',
    ],
  },
  {
    id: 'privacy-contact',
    num: '10',
    title: 'Contact Us & Privacy Officer',
    content: [
      'If you have questions about this Privacy Policy, how HitAds.ca handles Google user data, or wish to exercise your access or deletion rights, please contact our Privacy Officer:',
    ],
    isContact: true,
  },
];
