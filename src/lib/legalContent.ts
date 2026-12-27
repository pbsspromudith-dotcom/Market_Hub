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
    id: 'privacy-google-accessed',
    num: '1',
    title: 'Google User Data Accessed by HitAds.ca',
    content: [
      'HitAds.ca (owned and operated by Global Canadian Media House Incorporated) offers optional “Sign in with Google” authentication via Google OAuth 2.0 so users can quickly register and log in to their HitAds.ca marketplace account.',
      'When you choose to sign in with Google, HitAds.ca requests only three non-sensitive, basic identity scopes: openid, https://www.googleapis.com/auth/userinfo.email, and https://www.googleapis.com/auth/userinfo.profile. Through these scopes, HitAds.ca accesses only the following Google user data:',
    ],
    items: [
      {
        label: 'Verified Email Address (email)',
        text: 'Your primary Google email address and its email verification status from Google.',
      },
      {
        label: 'Basic Profile Name (name)',
        text: 'Your Google display name (full name or given/family name).',
      },
      {
        label: 'Google Profile Picture URL (picture)',
        text: 'The public URL of your Google profile avatar image, if available.',
      },
      {
        label: 'Google OpenID Subject Identifier (openid / sub)',
        text: 'Used solely during the OAuth 2.0 handshake to authenticate your sign-in session.',
      },
    ],
    bullets: [
      'HitAds.ca NEVER requests or accesses your Google password.',
      'HitAds.ca NEVER requests sensitive or restricted Google API scopes and does NOT access your Gmail messages, Google Drive, Google Calendar, Google Contacts, Google Photos, YouTube, or any other Google Workspace data.',
    ],
  },
  {
    id: 'privacy-google-usage',
    num: '2',
    title: 'How HitAds.ca Uses Google User Data',
    content: [
      'HitAds.ca uses Google user data strictly and exclusively to provide and improve HitAds.ca’s core account authentication and marketplace user profile functionality:',
    ],
    bullets: [
      'Account Authentication & Creation: Your verified Google email address is used to create your HitAds.ca account or match your existing HitAds.ca account so you can securely sign in without creating a separate password.',
      'Automatic Email Verification: Because Google confirms that your email address is verified, HitAds.ca marks your HitAds.ca account email as verified so you can immediately post classified ads and message buyers or sellers.',
      'Profile Display: Your Google display name and optional Google profile picture URL are used to populate your HitAds.ca account profile (you can edit or remove your name and avatar anytime in Profile Settings).',
      'Essential Account Security & Session Management: Your account identity is used to issue a secure HitAds.ca login session cookie so you stay signed in while managing your listings.',
    ],
    items: [
      {
        label: 'Strict Purpose Limitation (Limited Use)',
        text: 'HitAds.ca NEVER uses Google user data for targeted advertising, personalized ads, marketing newsletters, creditworthiness evaluation, data brokerage, or training generalized artificial intelligence (AI) or machine learning (ML) models. HitAds.ca’s use and transfer of information received from Google APIs strictly adheres to the Google API Services User Data Policy, including the Limited Use requirements.',
      },
    ],
  },
  {
    id: 'privacy-google-sharing',
    num: '3',
    title: 'Sharing, Transfer, and Disclosure of Google User Data',
    content: [
      'HitAds.ca does NOT sell, rent, trade, or transfer Google user data to third parties for advertising, marketing, analytics, payment processing, or any purpose other than providing HitAds.ca’s core account authentication functionality.',
      'Google user data is disclosed or transferred ONLY in the following strictly limited situations:',
    ],
    items: [
      {
        label: 'Cloud Database & Hosting Infrastructure (Sole Processor)',
        text: 'Your HitAds.ca account record (name, verified email address, and optional profile avatar URL) is stored in our managed PostgreSQL database hosted on Supabase and served via our secure web hosting infrastructure solely to store your account and authenticate logins. Infrastructure providers are contractually prohibited from using this data for any independent purpose.',
      },
      {
        label: 'User-Initiated Public Listings (Only If You Post an Ad)',
        text: 'If you choose to publish a public classified ad on HitAds.ca, your display name and profile avatar appear on your listing so local Canadian buyers can identify the seller. Your email address is NOT publicly shown unless you explicitly enter it into a listing’s optional contact email field.',
      },
      {
        label: 'Legal Compliance & Security Protection',
        text: 'We may disclose Google user data only if strictly required to comply with applicable Canadian or federal law, a valid court order, or to investigate and prevent fraud or security threats.',
      },
      {
        label: 'No Unrelated Third-Party Transfers',
        text: 'Google user data is NEVER transferred to Google AdSense, advertising networks, data brokers, PayPal, or third-party AI/ML tools. In the event of a corporate merger or acquisition, any transferred Google user data remains strictly bound by Google API Services Limited Use rules, and users will be notified in advance with the option to delete their data.',
      },
    ],
  },
  {
    id: 'privacy-google-security',
    num: '4',
    title: 'Data Protection & Security Mechanisms for Sensitive and Google User Data',
    content: [
      'HitAds.ca protects all personal and Google user data using layered technical and administrative security controls:',
    ],
    bullets: [
      'Encryption in Transit: All communications between your browser, HitAds.ca servers, Google OAuth 2.0 endpoints, and our database are encrypted using HTTPS / TLS 1.2+.',
      'Encryption at Rest: User account records stored in our PostgreSQL database (Supabase) are protected with AES-256 encryption at rest and strict network access controls.',
      'OAuth 2.0 PKCE (S256) & CSRF Protection: Every Google Sign-In flow enforces Proof Key for Code Exchange (PKCE with SHA-256) and cryptographically random, JWT-signed CSRF state tokens stored in short-lived (10-minute) httpOnly, Secure, SameSite=Lax cookies.',
      'No Storage of Google OAuth Tokens: Authorization code exchange happens exclusively server-to-server using our protected server credentials. Google OAuth access tokens are used once in memory to retrieve your verified profile and are immediately discarded—never stored in our database and never exposed to browser JavaScript.',
      'Secure Session Cookies & Access Controls: HitAds.ca sessions use signed httpOnly, Secure, SameSite=Lax JWT cookies, salted bcrypt hashing (cost factor 12) for account password hashes, role-based access control (RBAC), and least-privilege administrative access.',
    ],
  },
  {
    id: 'privacy-google-retention',
    num: '5',
    title: 'Data Retention, Revocation, and Deletion of Google User Data',
    content: [
      'HitAds.ca retains personal and Google user data only for as long as necessary to maintain your active HitAds.ca account and deliver the marketplace services you request:',
    ],
    items: [
      {
        label: 'Retention Period',
        text: 'Google OAuth access tokens are discarded immediately after sign-in (0 days retention). Your HitAds.ca user profile fields imported from Google (display name, verified email address, and optional avatar URL) are retained only while your HitAds.ca account remains active.',
      },
      {
        label: 'How to Revoke Google Sign-In Access Anytime',
        text: 'You can revoke HitAds.ca’s access to your Google Account at any time by visiting your Google Account Permissions page at https://myaccount.google.com/permissions, selecting HitAds.ca, and clicking Remove Access.',
      },
      {
        label: 'How to Request Complete Data & Account Deletion',
        text: 'You can request permanent deletion of your HitAds.ca account and all associated Google user data (display name, email address, profile picture URL, listings, and messages) at any time by emailing customerservice@hitads.ca from your registered email address with the subject “Data Deletion Request”. After verifying ownership, we permanently erase your data from our active production database within 7 business days (and from encrypted backups within at most 30 days), except where minimal invoice records must be retained by Canadian tax law.',
      },
      {
        label: 'Access and Correction Rights',
        text: 'In accordance with Canada’s Personal Information Protection and Electronic Documents Act (PIPEDA) and applicable privacy laws, you can view, edit, or update your profile information anytime in your HitAds.ca Account Settings or request a copy of your personal data by emailing customerservice@hitads.ca.',
      },
    ],
  },
  {
    id: 'privacy-other-data',
    num: '6',
    title: 'Other Information Collected When You Use HitAds.ca (Non-Google Data)',
    content: [
      'Separate from Google Sign-In, when you actively use other features of the HitAds.ca classifieds marketplace, we collect only the information you provide for those specific features:',
    ],
    items: [
      {
        label: 'Direct Email Registration',
        text: 'If you register directly with email and password instead of Google Sign-In, we collect your name, email address, and a securely hashed password.',
      },
      {
        label: 'Classified Ad Listings & Buyer-Seller Messages',
        text: 'When you post a classified ad or message a seller, we store your listing title, description, category, price, location/postal code, uploaded listing photos, optional contact phone/email you enter, and message history.',
      },
      {
        label: 'Optional Paid Listing Promotions (PayPal)',
        text: 'If you choose to purchase optional listing promotions (such as Featured, Top Ad, or Urgent badges), checkout is processed directly by PayPal. HitAds.ca stores only the PayPal order/receipt ID, promotion selection, and payment status—never your credit card or banking numbers.',
      },
      {
        label: 'Standard Server Logs & Security (reCAPTCHA)',
        text: 'Our web servers automatically record standard technical logs (IP address, browser type, request timestamps) for security and uptime monitoring. Login, registration, and contact forms use Google reCAPTCHA to block automated spam and bots.',
      },
    ],
  },
  {
    id: 'privacy-cookies',
    num: '7',
    title: 'Cookies & General Website Technologies (Separate from Google Sign-In)',
    content: [
      'HitAds.ca uses cookies and local browser storage for essential site operation and, on public marketplace browsing pages, general website analytics and advertising:',
    ],
    items: [
      {
        label: 'Essential Authentication & OAuth Cookies',
        text: 'We set an httpOnly JWT session cookie (token) to keep you logged in and a temporary 10-minute OAuth PKCE/state cookie (google_oauth_ctx) during Google Sign-In to prevent CSRF attacks.',
      },
      {
        label: 'General Marketplace Analytics & AdSense (Strictly Isolated from Google User Data)',
        text: 'On general classifieds browsing pages (excluding our Privacy Policy and Terms pages), HitAds.ca uses Google Tag Manager, Google Ads, and Google AdSense to measure site traffic and display marketplace advertisements. Third-party vendors, including Google, may use advertising cookies based on your browsing visits. You can manage or opt out of personalized ads at https://adssettings.google.com. Google Sign-In user data is NEVER combined with or shared with Google AdSense, Google Ads, or advertising cookies.',
      },
      {
        label: 'Managing Cookies',
        text: 'You can clear or block cookies through your browser settings at any time. Blocking essential authentication cookies will prevent signing into your HitAds.ca account.',
      },
    ],
  },
  {
    id: 'privacy-children',
    num: '8',
    title: 'Children’s Privacy & International Data Transfers',
    content: [
      'Children’s Privacy: HitAds.ca is intended for general audiences aged 18 and older (or the age of majority in their province or territory). We do not knowingly collect personal information or Google user data from anyone under the age of 13. If we learn that information from a child under 13 was collected, we will promptly delete it.',
      'International Transfers: HitAds.ca is operated from Toronto, Ontario, Canada. Because our cloud hosting and managed database providers operate infrastructure in Canada, the United States, and the European Union, your data may be securely processed outside your province or country under encryption and contractual privacy safeguards.',
    ],
  },
  {
    id: 'privacy-updates',
    num: '9',
    title: 'Policy Updates & Notification of Changes to Google User Data Practices',
    content: [
      'We keep this Privacy Policy current and review it whenever we update HitAds.ca’s features or integrations. Every update revises the “Last Updated” date shown at the top of this page.',
      'User Notification for Google User Data Changes: If HitAds.ca ever makes material changes to how we access, use, store, or share Google user data—or requests any additional Google OAuth scopes—we will notify affected users in advance via email at their registered email address and through a prominent in-product notice on HitAds.ca before the changes take effect, and obtain renewed explicit user consent where required.',
    ],
  },
  {
    id: 'privacy-contact',
    num: '10',
    title: 'Contact Us & Privacy Officer',
    content: [
      'If you have any questions about this Privacy Policy, how HitAds.ca handles Google user data, or wish to request access to or deletion of your data, please contact our Privacy Officer:',
    ],
    isContact: true,
  },
];
