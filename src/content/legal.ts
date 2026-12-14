/**
 * Legal pages. Copied word for word from the overlays on the live site (https://aptli.ai, read 11 Dec 2026).
 * The client's lawyer should review these before launch. Note: the live Privacy Policy gives
 * sales@aptli.com as the contact, while every other page uses sales@aptli.ai (kept as on the live site, to confirm).
 */

export type LegalBlock = {
  heading: string;
  intro?: string;
  groups?: { label?: string; items: string[] }[];
  outro?: string;
  email?: string;
};
export type LegalDoc = { title: string; lead: string; sections: LegalBlock[] };

export const privacy: LegalDoc = {
  title: "Privacy Policy",
  lead: 'APTLI ("we", "our", "us") respects your privacy and is committed to protecting your personal data. This Privacy Policy explains how we collect, use, and safeguard your information when you use our website and services.',
  sections: [
    {
      heading: "1. Information We Collect",
      intro: "We may collect the following types of data:",
      groups: [
        {
          items: [
            "Personal Information: Name, email, phone number, company name, property details",
            "Usage Data: IP address, browser type, pages visited, time spent",
            "Business Data: Property management system (PMS) data, operational insights (only when connected with consent)",
          ],
        },
      ],
    },
    {
      heading: "2. How We Use Your Information",
      intro: "We use your data to:",
      groups: [
        {
          items: [
            "Provide and improve our services",
            "Analyze hotel revenue and operational performance",
            "Respond to inquiries and demo requests",
            "Send updates, offers, or service-related communication",
            "Ensure security and prevent fraud",
          ],
        },
      ],
    },
    {
      heading: "3. Data Sharing",
      intro: "We do not sell your data. We may share data with:",
      groups: [
        {
          items: [
            "Trusted service providers (hosting, analytics)",
            "Legal authorities when required",
            "Integration partners (only with your consent)",
          ],
        },
      ],
    },
    {
      heading: "4. Data Security",
      intro:
        "We implement industry-standard security measures to protect your data. However, no system is 100% secure.",
    },
    {
      heading: "5. Data Retention",
      intro: "We retain your data only as long as necessary for business or legal purposes.",
    },
    {
      heading: "6. Your Rights",
      intro: "You may:",
      groups: [
        {
          items: [
            "Request access or correction of your data",
            "Request deletion of your data",
            "Opt out of marketing communications",
          ],
        },
      ],
      outro: "To exercise rights, contact:",
      email: "sales@aptli.com",
    },
    { heading: "7. Cookies", intro: "We use cookies to enhance user experience. See our Cookie Policy for details." },
    { heading: "8. Changes to This Policy", intro: "We may update this policy. Changes will be posted on this page." },
  ],
};

export const terms: LegalDoc = {
  title: "Terms of Service",
  lead: "By using APTLI, you agree to these Terms of Service.",
  sections: [
    {
      heading: "1. Use of Service",
      intro: "APTLI provides analytics and automation tools for hotel operations. You agree to:",
      groups: [
        {
          items: [
            "Use the platform legally",
            "Provide accurate information",
            "Not misuse or attempt to disrupt the service",
          ],
        },
      ],
    },
    {
      heading: "2. Account & Access",
      groups: [
        {
          items: [
            "You are responsible for maintaining account confidentiality",
            "You are responsible for all activity under your account",
          ],
        },
      ],
    },
    { heading: "3. Service Availability", intro: "We aim for high uptime but do not guarantee uninterrupted service." },
    {
      heading: "4. Data & Integrations",
      groups: [
        {
          items: [
            "You retain ownership of your data",
            "You grant us permission to process data for providing insights",
            "Integrations (PMS, third-party tools) are used at your discretion",
          ],
        },
      ],
    },
    {
      heading: "5. Payments (if applicable)",
      groups: [
        { items: ["Fees must be paid as agreed", "Trials and promotional offers may have specific conditions"] },
      ],
    },
    {
      heading: "6. Limitation of Liability",
      intro: "APTLI is not liable for:",
      groups: [
        {
          items: [
            "Business losses",
            "Revenue loss due to decisions based on insights",
            "Service interruptions beyond reasonable control",
          ],
        },
      ],
    },
    {
      heading: "7. Termination",
      intro: "We may suspend or terminate access if:",
      groups: [{ items: ["Terms are violated", "Misuse or fraudulent activity is detected"] }],
    },
    { heading: "8. Changes to Terms", intro: "We may update these terms. Continued use means acceptance." },
  ],
};

export const cookies: LegalDoc = {
  title: "Cookies Settings",
  lead: "APTLI uses cookies to improve your browsing experience and analyze website performance.",
  sections: [
    {
      heading: "1. What Are Cookies?",
      intro: "Cookies are small text files stored on your device when you visit a website.",
    },
    {
      heading: "2. Types of Cookies We Use",
      groups: [
        { label: "Essential Cookies", items: ["Required for website functionality", "Cannot be disabled"] },
        { label: "Analytics Cookies", items: ["Help us understand user behavior", "Improve website performance"] },
        { label: "Marketing Cookies", items: ["Used for advertising and tracking (if applicable)"] },
      ],
    },
    {
      heading: "3. How You Can Control Cookies",
      intro: "You can:",
      groups: [
        {
          items: [
            "Accept or reject non-essential cookies via banner",
            "Change browser settings to block cookies",
            "Delete stored cookies anytime",
          ],
        },
      ],
    },
    {
      heading: "4. Third-Party Cookies",
      intro: "We may use tools like:",
      groups: [{ items: ["Google Analytics", "CRM or tracking tools"] }],
      outro: "These third parties may collect data per their own policies.",
    },
    { heading: "5. Updates", intro: "We may update this Cookie Policy as needed." },
  ],
};
