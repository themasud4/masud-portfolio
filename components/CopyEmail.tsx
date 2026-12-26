"use client";
import { useEffect, useRef, useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied!");
    } catch {
      setStatus("Please copy the email manually.");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(""), 3500);
  }
  return <div className="copy-wrap">
    <button className="copy-button" type="button" onClick={copyEmail}>Copy email <span aria-hidden="true">↗</span></button>
    <span className="copy-status" role="status" aria-live="polite">{status}</span>
  </div>;
}
