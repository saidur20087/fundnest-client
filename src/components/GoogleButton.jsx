"use client";
import { useEffect, useRef, useState } from "react";
import Script from "next/script";

const CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

/** Google Identity Services button. Calls onCredential(idToken) after the user picks an account. */
export default function GoogleButton({ onCredential, text = "continue_with" }) {
  const box = useRef(null);
  const [ready, setReady] = useState(false);
  // always call the newest onCredential, without re-initialising Google every render
  const latest = useRef(onCredential);
  useEffect(() => {
    latest.current = onCredential;
  });

  useEffect(() => {
    if (!ready || !box.current || !window.google?.accounts?.id) return;
    window.google.accounts.id.initialize({ client_id: CLIENT_ID, callback: (response) => latest.current(response.credential) });
    const width = Math.min(380, Math.max(220, box.current.offsetWidth || 320));
    window.google.accounts.id.renderButton(box.current, { theme: "outline", size: "large", text, shape: "pill", width });
  }, [ready, text]);

  if (!CLIENT_ID) {
    return <p className="rounded-xl border border-line bg-surface-2 p-3 text-center text-xs text-muted">Google sign-in is not configured yet.</p>;
  }
  return (
    <>
      <Script src="https://accounts.google.com/gsi/client" strategy="afterInteractive" onReady={() => setReady(true)} />
      <div ref={box} className="flex min-h-11 w-full justify-center" />
    </>
  );
}
