export const CATEGORIES = ["Technology", "Art", "Community", "Health", "Education", "Environment"];
export const PAYMENT_SYSTEMS = ["Stripe", "Bkash", "Rocket", "Nagad", "PayPal"];
export const CREDITS_PER_DOLLAR = 20; // 20 credits = $1 (creator withdrawals)
export const MIN_WITHDRAW_CREDITS = 200;
export const REPORT_REASONS = [
  "Suspicious or fraudulent campaign",
  "Misleading information",
  "Stolen or copied content",
  "Inappropriate content",
  "Other",
];
export const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "funded", label: "Most funded" },
  { value: "ending", label: "Ending soon" },
];

// Change these to your own profiles (footer icons)
export const SOCIALS = {
  github: "https://github.com/saidur20087",
  linkedin: "https://www.linkedin.com/",
  facebook: "https://www.facebook.com/",
  x: "https://x.com/",
};
export const DEVELOPER_URL = process.env.NEXT_PUBLIC_GITHUB_REPO || SOCIALS.github;
