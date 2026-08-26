import { useEffect, useState } from "react";
import { Clock3, Eye } from "lucide-react";
import { profile } from "../data/content";

function LiveClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--soft)] whitespace-nowrap">
      <Clock3 size={12} />
      {now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
        timeZone: "Asia/Kolkata",
      })}{" "}
      IST
    </span>
  );
}

function VisitorCounter() {
  const [count, setCount] = useState(null);
  useEffect(() => {
    const hasCounted = localStorage.getItem("unique_visited");
    let current = parseInt(localStorage.getItem("unique_visitors") || "0", 10);
    if (!hasCounted) {
      current += 1;
      localStorage.setItem("unique_visitors", String(current));
      localStorage.setItem("unique_visited", "1");
    }
    setCount(current);
  }, []);
  if (count === null) return <span className="font-serif text-xl font-bold">--</span>;
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <Eye size={14} className="text-[var(--soft)]" />
      <span className="font-serif text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-3xl">
        {count.toLocaleString("en-IN")}
      </span>
    </span>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)]">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <span className="font-mono text-[11px] text-[var(--soft)] whitespace-nowrap">
          © {new Date().getFullYear()} {profile.name}
        </span>
        <VisitorCounter />
        <LiveClock />
      </div>
    </footer>
  );
}
