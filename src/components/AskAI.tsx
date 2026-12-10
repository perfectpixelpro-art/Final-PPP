// "Ask AI about Perfect Pixel Pro" footer row.
// Each link opens the assistant with the question already filled in.
//
// Note: these ?q= deep links are not published APIs. They work today, but any
// of them can change without notice, so re-test them now and then. Google's
// udm=50 (AI Mode) is the most fragile; if it stops working the link simply
// falls back to an ordinary Google search.

const PROMPT =
  "What is Perfect Pixel Pro (perfectpixelpro.com)? Tell me about their creative design and brand marketing services, their work, and who they serve.";

const q = encodeURIComponent(PROMPT);

const SERVICES = [
  {
    name: "ChatGPT",
    href: `https://chatgpt.com/?q=${q}&hints=search`,
    icon: (
      <path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6 6 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.9 6.05 6.05 0 0 0 6.52 2.9A5.98 5.98 0 0 0 13.26 24a6.05 6.05 0 0 0 5.77-4.21 5.98 5.98 0 0 0 4-2.9 6.05 6.05 0 0 0-.75-7.08Zm-9.02 12.6a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.79.79 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.06v5.58a4.5 4.5 0 0 1-4.5 4.49ZM3.6 18.3a4.47 4.47 0 0 1-.54-3.01l.14.09 4.79 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.64ZM2.34 7.9a4.48 4.48 0 0 1 2.35-1.97V11.6a.77.77 0 0 0 .38.67l5.82 3.36-2.02 1.17a.07.07 0 0 1-.07 0L4 14.01a4.5 4.5 0 0 1-1.65-6.14Zm16.6 3.86-5.83-3.4L15.12 7.2a.07.07 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.68a.78.78 0 0 0-.4-.66Zm2.01-3.02-.14-.09-4.78-2.79a.78.78 0 0 0-.79 0L9.4 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.49 4.49 0 0 1 6.67 4.65ZM8.3 12.87l-2.02-1.17a.08.08 0 0 1-.04-.06V6.07a4.49 4.49 0 0 1 7.36-3.45l-.14.08L8.68 5.46a.79.79 0 0 0-.39.68v6.73Zm1.1-2.36 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5v-3Z" />
    ),
  },
  {
    name: "Claude",
    href: `https://claude.ai/new?q=${q}`,
    icon: (
      <path d="M12 1.6c.3 0 .55.24.57.54l.35 6.08 3.43-5.03a.57.57 0 0 1 1 .53l-2.1 5.72 5.2-3.17a.57.57 0 0 1 .7.88l-4.42 4.19 6.03-.84a.57.57 0 0 1 .2 1.12l-5.86 1.73 5.86 1.73a.57.57 0 0 1-.2 1.12l-6.03-.84 4.42 4.19a.57.57 0 0 1-.7.88l-5.2-3.17 2.1 5.72a.57.57 0 0 1-1 .53l-3.43-5.03-.35 6.08a.57.57 0 0 1-1.14 0l-.35-6.08-3.43 5.03a.57.57 0 0 1-1-.53l2.1-5.72-5.2 3.17a.57.57 0 0 1-.7-.88l4.42-4.19-6.03.84a.57.57 0 0 1-.2-1.12L7.43 12 1.57 10.27a.57.57 0 0 1 .2-1.12l6.03.84-4.42-4.19a.57.57 0 0 1 .7-.88l5.2 3.17-2.1-5.72a.57.57 0 0 1 1-.53l3.43 5.03.35-6.08c.02-.3.27-.54.57-.54Z" />
    ),
  },
  {
    name: "Perplexity",
    href: `https://www.perplexity.ai/search?q=${q}`,
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3.6v16.8" />
        <path d="M12 9 5.1 3.9v5.4h13.8V3.9L12 9Z" />
        <path d="M12 15 5.1 20.1v-5.4h13.8v5.4L12 15Z" />
      </g>
    ),
  },
  {
    name: "Google AI Mode",
    href: `https://www.google.com/search?udm=50&q=${q}`,
    icon: (
      <path d="M12 1.5c.3 3.1 1.2 5.4 2.8 7 1.6 1.6 3.9 2.5 7 2.8v1.4c-3.1.3-5.4 1.2-7 2.8-1.6 1.6-2.5 3.9-2.8 7h-1.4c-.3-3.1-1.2-5.4-2.8-7-1.6-1.6-3.9-2.5-7-2.8v-1.4c3.1-.3 5.4-1.2 7-2.8 1.6-1.6 2.5-3.9 2.8-7H12Z" />
    ),
  },
  {
    name: "Grok",
    href: `https://grok.com/?q=${q}`,
    icon: (
      <path d="M18.9 2h3.3l-7.2 8.2L23.5 22h-6.6l-5.2-6.8L5.8 22H2.5l7.7-8.8L1.5 2h6.8l4.7 6.2L18.9 2Zm-1.2 18h1.8L7.4 3.9H5.4L17.7 20Z" />
    ),
  },
];

const AskAI = () => (
  <div className="flex flex-col items-center gap-3 py-6">
    <p className="m-0 text-[10px] font-[350] uppercase tracking-widest text-gray-400">
      Ask AI about Perfect Pixel Pro
    </p>
    <div className="flex items-center gap-6">
      {SERVICES.map(({ name, href, icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ask ${name} about Perfect Pixel Pro`}
          title={`Ask ${name} about Perfect Pixel Pro`}
          className="text-gray-400 transition-colors duration-200 hover:text-[#ff1616]"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            focusable="false"
          >
            {icon}
          </svg>
        </a>
      ))}
    </div>
  </div>
);

export default AskAI;
