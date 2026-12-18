import Link from "next/link";
import { ArrowLeft, Compass, FileQuestion } from "lucide-react";
import { Rise } from "@/components/Shell";

export default function NotFound() {
  return (
    <section style={{ minHeight: "68svh", display: "grid", placeItems: "center", textAlign: "center" }}>
      <Rise>
        <div style={{ maxWidth: "520px", margin: "0 auto" }}>
          <div className="icon-badge" style={{ width: "64px", height: "64px", margin: "0 auto 20px", borderRadius: "18px" }}>
            <FileQuestion size={28} />
          </div>
          <span className="eyebrow">404 · Page Not Found</span>
          <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)" }}>We couldn&apos;t find that page.</h1>
          <p className="lead" style={{ margin: "14px auto 28px" }}>
            The link may have moved or the page is still being prepared. You can return home or explore our programmes below.
          </p>
          <div className="actions" style={{ justifyContent: "center" }}>
            <Link className="btn" href="/">
              <ArrowLeft size={16} /> Back to Home
            </Link>
            <Link className="btn btn-outline" href="/programmes">
              <Compass size={16} /> Explore Programmes
            </Link>
          </div>
        </div>
      </Rise>
    </section>
  );
}
