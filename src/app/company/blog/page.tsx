import Link from "next/link";
import { ArrowLeft, Calendar, ArrowRight } from "lucide-react";

const posts = [
  {
    title: "Windows 11 vs Windows 10: Is It Time to Upgrade?",
    date: "June 15, 2026",
    excerpt: "Microsoft keeps pushing Windows 11. Here's what you actually gain (and lose) by making the switch.",
    slug: "windows-11-vs-10",
  },
  {
    title: "Retail vs OEM Keys: What's the Difference?",
    date: "May 28, 2026",
    excerpt: "Not all Windows licenses are created equal. Why retail keys are the smarter choice for most people.",
    slug: "retail-vs-oem-keys",
  },
  {
    title: "5 Tips to Keep Your Windows 11 PC Secure",
    date: "May 10, 2026",
    excerpt: "Simple steps to lock down your system without turning your PC into Fort Knox.",
    slug: "windows-11-security-tips",
  },
];

export default function BlogPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-ink transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>

      <div className="text-center mb-10 sm:mb-14">
        <span className="sticker bg-sunshine text-ink mb-4 inline-block">Blog</span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mt-4 tracking-tight">
          Yurwin <span className="text-coral">Blog</span>
        </h1>
        <p className="text-muted-foreground mt-3">
          Tips, guides, and honest takes on Windows licenses.
        </p>
      </div>

      <div className="space-y-6">
        {posts.map((post) => (
          <article key={post.slug} className="wire-card bg-white p-6 sm:p-8 hover:shadow-[4px_4px_0px_#1a1a2e] transition-shadow">
            <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground mb-3">
              <Calendar className="w-3.5 h-3.5" />
              {post.date}
            </div>
            <h2 className="text-xl sm:text-2xl font-black mb-2">{post.title}</h2>
            <p className="text-sm text-muted-foreground mb-4">{post.excerpt}</p>
            <Link
              href={`/company/blog/${post.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-coral hover:underline"
            >
              Read More <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
