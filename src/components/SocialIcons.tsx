import * as React from "react"

export type SocialPlatformKey =
  | "github"
  | "linkedin"
  | "leetcode"
  | "kaggle"
  | "twitter"
  | "instagram"
  | "youtube"
  | "huggingface"
  | "medium"
  | "discord"
  | "telegram"
  | "threads"
  | "reddit"
  | "codeforces"
  | "scholar"
  | "stackoverflow"
  | "dribbble"
  | "behance"
  | "substack"
  | "website"
  | "email"
  | "custom"

export function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

export function LinkedinIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

export function LeetCodeIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.5 3.5 9 11l7.5 7.5" />
      <path d="M13 11h8" />
      <path d="M19.5 16.5a6.5 6.5 0 1 1 0-9" />
    </svg>
  )
}

export function KaggleIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.825 23.859c-.022.092-.117.141-.281.141h-3.139c-.187 0-.351-.082-.492-.248l-5.178-6.589-1.448 1.374v5.111c0 .235-.117.352-.351.352H5.505c-.236 0-.354-.117-.354-.352V.353c0-.233.118-.353.354-.353h2.431c.234 0 .351.12.351.353v14.343l6.203-6.272c.165-.165.33-.246.495-.246h3.239c.144 0 .236.06.285.176.046.12.035.222-.035.308l-6.555 6.342 6.836 8.508c.094.104.117.211.071.347z" />
    </svg>
  )
}

export function TwitterXIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

export function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

export function YoutubeIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M23.498 6.186a2.996 2.996 0 0 0-2.11-2.12C19.526 3.56 12 3.56 12 3.56s-7.526 0-9.388.506a2.996 2.996 0 0 0-2.11 2.12A31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .502 5.814 2.996 2.996 0 0 0 2.11 2.12c1.862.506 9.388.506 9.388.506s7.526 0 9.388-.506a2.996 2.996 0 0 0 2.11-2.12A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.502-5.814zM9.6 15.6V8.4l6.4 3.6-6.4 3.6z" />
    </svg>
  )
}

export function HuggingFaceIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="11.5" r="8.5" />
      <circle cx="9.2" cy="9.8" r="1" fill="currentColor" stroke="none" />
      <circle cx="14.8" cy="9.8" r="1" fill="currentColor" stroke="none" />
      <path d="M8.8 13.8a3.8 3.8 0 0 0 6.4 0" />
      <path d="M4.5 16.5c-.9 1.1-.7 2.8.5 3.4 1.1.5 2.4-.1 3-1.2" />
      <path d="M19.5 16.5c.9 1.1.7 2.8-.5 3.4-1.1.5-2.4-.1-3-1.2" />
    </svg>
  )
}

export function MediumIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
    </svg>
  )
}

export function DiscordIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.11 13.11 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.1.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  )
}

export function TelegramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0h-.056zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  )
}

export function ThreadsIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M19 10.5c-.5-4.4-3.2-7-7-7C7.5 3.5 4.5 7 4.5 12s3 8.5 7.5 8.5c2.7 0 5-.9 6.5-2.6" />
      <path d="M14.5 12a2.7 2.7 0 1 1-5.4 0 2.7 2.7 0 0 1 5.4 0Zm0 0v1.5c0 1.4.8 2.2 2 2.2 1.3 0 2.5-1.1 2.5-3.2" />
    </svg>
  )
}

export function RedditIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="14" r="7" />
      <circle cx="9.2" cy="13.2" r="1" fill="currentColor" stroke="none" />
      <circle cx="14.8" cy="13.2" r="1" fill="currentColor" stroke="none" />
      <path d="M9.5 16.5c1.5 1.1 3.5 1.1 5 0" />
      <path d="M12 7V4l3.5.8" />
      <circle cx="17" cy="5.2" r="1.3" />
      <path d="M5.2 12.2a1.8 1.8 0 1 1 1-2.8" />
      <path d="M18.8 12.2a1.8 1.8 0 1 0-1-2.8" />
    </svg>
  )
}

export function CodeforcesIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <rect x="2" y="10" width="5" height="10" rx="1.2" opacity="0.78" />
      <rect x="9.5" y="4" width="5" height="16" rx="1.2" />
      <rect x="17" y="8" width="5" height="12" rx="1.2" opacity="0.65" />
    </svg>
  )
}

export function ScholarIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  )
}

export function StackOverflowIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.36 20.2v-5.38h1.79V22H3v-7.18h1.79v5.38h12.57zM6.77 14.32l8.77 1.84.37-1.76-8.77-1.84-.37 1.76zm1.16-4.21 8.12 3.79.76-1.62-8.12-3.79-.76 1.62zm2.26-4 6.89 5.74 1.15-1.38-6.89-5.74-1.15 1.38zm4.45-4.25-1.44 1.07 5.34 7.19 1.44-1.07-5.34-7.19zM6.59 18.41h8.97v-1.79H6.59v1.79z" />
    </svg>
  )
}

export function DribbbleIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
      <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
      <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" />
    </svg>
  )
}

export function BehanceIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988H0V5.021h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zM3 11h3.584c2.508 0 2.906-3-.312-3H3v3zm3.391 3H3v3.016h3.341c3.055 0 2.868-3.016.05-3.016z" />
    </svg>
  )
}

export function SubstackIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
    </svg>
  )
}

export function GlobeLinkIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  )
}

export function MailIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

export function CustomSocialLinkIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  )
}

export interface SocialPlatformMeta {
  id: SocialPlatformKey
  label: string
  placeholder: string
  hoverClass: string
}

export const SOCIAL_PLATFORM_OPTIONS: SocialPlatformMeta[] = [
  { id: "github", label: "GitHub", placeholder: "https://github.com/username", hoverClass: "hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-black" },
  { id: "linkedin", label: "LinkedIn", placeholder: "https://linkedin.com/in/username", hoverClass: "hover:bg-[#0a66c2] hover:text-white" },
  { id: "leetcode", label: "LeetCode", placeholder: "https://leetcode.com/u/username", hoverClass: "hover:bg-amber-500 hover:text-black" },
  { id: "kaggle", label: "Kaggle", placeholder: "https://kaggle.com/username", hoverClass: "hover:bg-sky-500 hover:text-white" },
  { id: "twitter", label: "X (Twitter)", placeholder: "https://x.com/username", hoverClass: "hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black" },
  { id: "instagram", label: "Instagram", placeholder: "https://instagram.com/username", hoverClass: "hover:bg-pink-500 hover:text-white" },
  { id: "youtube", label: "YouTube", placeholder: "https://youtube.com/@username", hoverClass: "hover:bg-red-600 hover:text-white" },
  { id: "huggingface", label: "Hugging Face", placeholder: "https://huggingface.co/username", hoverClass: "hover:bg-amber-400 hover:text-black" },
  { id: "medium", label: "Medium", placeholder: "https://medium.com/@username", hoverClass: "hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-black" },
  { id: "substack", label: "Substack", placeholder: "https://username.substack.com", hoverClass: "hover:bg-orange-500 hover:text-white" },
  { id: "discord", label: "Discord", placeholder: "https://discord.gg/invite", hoverClass: "hover:bg-indigo-600 hover:text-white" },
  { id: "telegram", label: "Telegram", placeholder: "https://t.me/username", hoverClass: "hover:bg-sky-500 hover:text-white" },
  { id: "threads", label: "Threads", placeholder: "https://threads.net/@username", hoverClass: "hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-black" },
  { id: "reddit", label: "Reddit", placeholder: "https://reddit.com/u/username", hoverClass: "hover:bg-orange-600 hover:text-white" },
  { id: "codeforces", label: "Codeforces", placeholder: "https://codeforces.com/profile/username", hoverClass: "hover:bg-blue-600 hover:text-white" },
  { id: "scholar", label: "Google Scholar", placeholder: "https://scholar.google.com/citations?user=...", hoverClass: "hover:bg-blue-600 hover:text-white" },
  { id: "stackoverflow", label: "Stack Overflow", placeholder: "https://stackoverflow.com/users/...", hoverClass: "hover:bg-orange-500 hover:text-white" },
  { id: "dribbble", label: "Dribbble", placeholder: "https://dribbble.com/username", hoverClass: "hover:bg-pink-500 hover:text-white" },
  { id: "behance", label: "Behance", placeholder: "https://behance.net/username", hoverClass: "hover:bg-blue-600 hover:text-white" },
  { id: "website", label: "Website / Portfolio", placeholder: "https://your-site.com", hoverClass: "hover:bg-emerald-500 hover:text-white" },
  { id: "email", label: "Email", placeholder: "you@example.com", hoverClass: "hover:bg-rose-500 hover:text-white" },
  { id: "custom", label: "Custom Link", placeholder: "https://...", hoverClass: "hover:bg-violet-600 hover:text-white" },
]

export const BUILTIN_SOCIAL_KEYS: SocialPlatformKey[] = [
  "github",
  "linkedin",
  "leetcode",
  "kaggle",
  "twitter",
  "instagram",
  "website",
  "email",
]

export function getSocialPlatformMeta(platform: string): SocialPlatformMeta {
  return (
    SOCIAL_PLATFORM_OPTIONS.find((opt) => opt.id === platform) ||
    SOCIAL_PLATFORM_OPTIONS[SOCIAL_PLATFORM_OPTIONS.length - 1]
  )
}

export function detectSocialPlatform(urlOrName: string): SocialPlatformKey {
  const s = (urlOrName || "").trim().toLowerCase()
  if (!s) return "custom"
  if (s.startsWith("mailto:") || (s.includes("@") && !s.includes("/") && s.includes("."))) return "email"
  if (s.includes("github.com") || s === "github") return "github"
  if (s.includes("linkedin.com") || s === "linkedin") return "linkedin"
  if (s.includes("leetcode.com") || s === "leetcode") return "leetcode"
  if (s.includes("kaggle.com") || s === "kaggle") return "kaggle"
  if (s.includes("twitter.com") || s.includes("x.com") || s === "twitter" || s === "x") return "twitter"
  if (s.includes("instagram.com") || s === "instagram") return "instagram"
  if (s.includes("youtube.com") || s.includes("youtu.be") || s === "youtube") return "youtube"
  if (s.includes("huggingface.co") || s === "huggingface" || s === "hugging face") return "huggingface"
  if (s.includes("medium.com") || s === "medium") return "medium"
  if (s.includes("substack.com") || s === "substack") return "substack"
  if (s.includes("discord.gg") || s.includes("discord.com") || s === "discord") return "discord"
  if (s.includes("t.me") || s.includes("telegram.me") || s === "telegram") return "telegram"
  if (s.includes("threads.net") || s === "threads") return "threads"
  if (s.includes("reddit.com") || s === "reddit") return "reddit"
  if (s.includes("codeforces.com") || s === "codeforces") return "codeforces"
  if (s.includes("scholar.google.") || s === "scholar" || s === "google scholar") return "scholar"
  if (s.includes("stackoverflow.com") || s === "stackoverflow" || s === "stack overflow") return "stackoverflow"
  if (s.includes("dribbble.com") || s === "dribbble") return "dribbble"
  if (s.includes("behance.net") || s === "behance") return "behance"
  if (s.includes("website") || s === "portfolio") return "website"
  return "custom"
}

export function SocialPlatformIcon({
  platform,
  className = "w-4 h-4",
}: {
  platform: SocialPlatformKey | string
  className?: string
}) {
  switch (platform) {
    case "github":
      return <GithubIcon className={className} />
    case "linkedin":
      return <LinkedinIcon className={className} />
    case "leetcode":
      return <LeetCodeIcon className={className} />
    case "kaggle":
      return <KaggleIcon className={className} />
    case "twitter":
      return <TwitterXIcon className={className} />
    case "instagram":
      return <InstagramIcon className={className} />
    case "youtube":
      return <YoutubeIcon className={className} />
    case "huggingface":
      return <HuggingFaceIcon className={className} />
    case "medium":
      return <MediumIcon className={className} />
    case "substack":
      return <SubstackIcon className={className} />
    case "discord":
      return <DiscordIcon className={className} />
    case "telegram":
      return <TelegramIcon className={className} />
    case "threads":
      return <ThreadsIcon className={className} />
    case "reddit":
      return <RedditIcon className={className} />
    case "codeforces":
      return <CodeforcesIcon className={className} />
    case "scholar":
      return <ScholarIcon className={className} />
    case "stackoverflow":
      return <StackOverflowIcon className={className} />
    case "dribbble":
      return <DribbbleIcon className={className} />
    case "behance":
      return <BehanceIcon className={className} />
    case "website":
      return <GlobeLinkIcon className={className} />
    case "email":
      return <MailIcon className={className} />
    default:
      return <CustomSocialLinkIcon className={className} />
  }
}
