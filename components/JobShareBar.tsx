"use client";

import { useState } from "react";

function LinkedInIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.74l7.73-8.835L1.254 2.25H8.08l4.213 5.567 5.951-5.567zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

export default function JobShareBar({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  function currentUrl() {
    return window.location.href;
  }

  function openWindow(url: string) {
    window.open(url, "_blank", "width=620,height=440,noopener,noreferrer");
  }

  function shareLinkedIn() {
    openWindow(
      `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(currentUrl())}&title=${encodeURIComponent(title)}`
    );
  }

  function shareX() {
    openWindow(
      `https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl())}&text=${encodeURIComponent(title)}`
    );
  }

  function shareFacebook() {
    openWindow(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl())}`
    );
  }

  function copyLink() {
    navigator.clipboard.writeText(currentUrl()).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const btn =
    "w-8 h-8 rounded-full border border-stroke bg-white flex items-center justify-center text-sub " +
    "hover:text-sky hover:border-sky transition-colors duration-150";

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-medium text-sub">Share:</span>
      <button onClick={shareLinkedIn} className={btn} aria-label="Share on LinkedIn"><LinkedInIcon /></button>
      <button onClick={shareX}        className={btn} aria-label="Share on X"><XIcon /></button>
      <button onClick={shareFacebook} className={btn} aria-label="Share on Facebook"><FacebookIcon /></button>
      <button
        onClick={copyLink}
        className={btn + (copied ? " text-sky border-sky" : "")}
        aria-label={copied ? "Link copied" : "Copy link"}
      >
        {copied ? <CheckIcon /> : <LinkIcon />}
      </button>
    </div>
  );
}
