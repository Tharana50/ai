import React, { useState } from "react";

/**
 * The Ai Advantage — landing page
 * Stack: React + Tailwind (Vite)
 * How to run:
 *   1) npm install
 *   2) npm run dev
 *   3) open http://localhost:5173
 */

export default function App() {
  const [billing, setBilling] = useState("monthly");
  const price = (m, y) => (billing === "monthly" ? m : y);

  const faqs = [
    {
      q: "Who is The Ai Advantage for?",
      a: "Creators, founders, and marketing teams who want to ship high-performing content faster with AI—without sacrificing quality or brand voice.",
    },
    {
      q: "What do I actually get with a Custom Notion HQ?",
      a: "A fully-branded workspace tailored to your goals, industry, and workflow: idea capture, research vault, AI-assisted briefs, content pipelines, approvals, analytics dashboards, and automations.",
    },
    {
      q: "How long does a build take?",
      a: "Most Notion HQ builds are delivered in 10–14 days from kickoff. Done‑for‑you content systems can be delivered even faster depending on scope.",
    },
    {
      q: "Do you offer training?",
      a: "Yes. Every build includes a handover call and bite-sized Loom walkthroughs. Optional team workshops and coaching are available.",
    },
  ];

  const testimonials = [
    {
      name: "Jordan • SaaS founder",
      quote:
        "We went from random posting to a predictable weekly cadence that actually converts. The Notion HQ + AI briefs shaved hours off production.",
    },
    {
      name: "Maya • Content lead",
      quote:
        "Our team finally has one source of truth. Editors love the approval flow, and the AI templates keep brand voice consistent across channels.",
    },
    {
      name: "Ethan • Solo creator",
      quote:
        "The done‑for‑you system got me from 0→1 on TikTok in four weeks and doubled newsletter signups.",
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* Nav */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/70 bg-neutral-950/80 border-b border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <a href="#home" className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500" />
              <span className="font-semibold tracking-tight">The Ai Advantage</span>
            </a>
            <nav className="hidden md:flex items-center gap-8 text-sm text-neutral-300">
              <a className="hover:text-white" href="#how">How we help</a>
              <a className="hover:text-white" href="#notion">Custom Notion HQ</a>
              <a className="hover:text-white" href="#systems">DFY Systems</a>
              <a className="hover:text-white" href="#pricing">Pricing</a>
              <a className="hover:text-white" href="#faq">FAQ</a>
            </nav>
            <div className="flex items-center gap-3">
              <a
                href="#contact"
                className="hidden sm:inline-flex rounded-2xl border border-white/10 px-4 py-2 text-sm hover:border-white/30"
              >
                Contact
              </a>
              <a
                href="#book"
                className="inline-flex items-center gap-2 rounded-2xl bg-white text-neutral-950 px-4 py-2 text-sm font-semibold hover:bg-neutral-100"
              >
                <span>Book a strategy call</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M13 5.828V20a1 1 0 1 1-2 0V5.828L7.343 9.485a1 1 0 0 1-1.414-1.414l5.657-5.657a1 1 0 0 1 1.414 0l5.657 5.657a1 1 0 0 1-1.414 1.414L13 5.828z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative isolate overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Create faster, better, easier with AI
              </span>
              <h1 className="mt-6 text-4xl sm:text-5xl font-semibold tracking-tight leading-tight">
                AI‑powered content systems for creators & entrepreneurs
              </h1>
              <p className="mt-5 text-neutral-300 max-w-prose">
                We build customised Notion HQ workspaces and done‑for‑you branded content systems that speed up social growth and drive sales—without losing your unique voice.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a href="#book" className="inline-flex justify-center rounded-2xl bg-white text-neutral-950 px-5 py-3 font-medium hover:bg-neutral-100">
                  Book a strategy call
                </a>
                <a href="#tips" className="inline-flex justify-center rounded-2xl border border-white/10 px-5 py-3 font-medium hover:border-white/30">
                  Get daily AI content tips
                </a>
              </div>
              <p className="mt-4 text-xs text-neutral-400">No pressure. 20‑minute audit of your current content workflow.</p>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl border border-white/10 bg-gradient-to-br from-neutral-900 to-neutral-800 p-4 shadow-2xl">
                <div className="h-full w-full rounded-2xl bg-neutral-950 grid place-items-center text-center px-6">
                  <div>
                    <p className="text-sm text-neutral-400">Live preview</p>
                    <h3 className="mt-2 text-xl font-semibold">Your AI Content Command Center</h3>
                    <p className="mt-2 text-neutral-300 max-w-sm mx-auto">Ideas → AI‑assisted briefs → Production → Approval → Publish → Learn. All in one place.</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-8 -left-6 hidden lg:block rotate-2 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p className="text-xs text-neutral-300">Average build time</p>
                <p className="text-lg font-semibold">10–14 days</p>
              </div>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 opacity-80">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-9 rounded-md bg-white/5 border border-white/10" />
            ))}
          </div>
        </div>
      </section>

      {/* How we help */}
      <section id="how" className="py-20 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-semibold">How we help</h2>
            <p className="mt-3 text-neutral-300">Three ways we deliver results—free and paid.</p>
          </div>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Daily AI Content Tips",
                desc: "Actionable tactics and prompts you can use today to research, write, and repurpose faster.",
              },
              {
                title: "Custom Notion HQ",
                desc: "A branded content operating system tailored to your business goals, team size, and workflow.",
              },
              {
                title: "Done‑for‑you Systems",
                desc: "We build your end‑to‑end content machine—briefs, brand voice, templates, automations—then hand you the keys.",
              },
            ].map((c, idx) => (
              <div key={idx} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-lg font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm text-neutral-300">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notion HQ */}
      <section id="notion" className="py-20 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold">Custom Notion HQ</h2>
              <p className="mt-3 text-neutral-300">Organise, plan, and execute high‑performing content with a workspace that matches your brand and goals.</p>
              <ul className="mt-6 space-y-3 text-sm text-neutral-300 list-disc pl-5">
                <li>AI‑assisted research & briefs with reusable prompt packs</li>
                <li>Editorial pipeline with stages, assignees, and SLAs</li>
                <li>Brand voice, style guides, and reusable content blocks</li>
                <li>Repurposing workflows across short‑form, long‑form, and email</li>
                <li>Analytics dashboards and feedback loops to learn what works</li>
              </ul>
              <div className="mt-6 flex gap-3">
                <a href="#book" className="rounded-2xl bg-white text-neutral-950 px-5 py-3 font-medium hover:bg-neutral-100">See a live demo</a>
                <a href="#contact" className="rounded-2xl border border-white/10 px-5 py-3 font-medium hover:border-white/30">Ask about fit</a>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="aspect-video rounded-2xl border border-white/10 bg-neutral-900" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DFY Systems */}
      <section id="systems" className="py-20 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10 items-start">
            <div className="lg:col-span-2">
              <h2 className="text-2xl sm:text-3xl font-semibold">Done‑for‑you branded content systems</h2>
              <p className="mt-3 text-neutral-300">We build the machine for you—so you can focus on product and sales.</p>
              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                {[
                  "Channel playbooks: TikTok, Reels/Shorts, X/LinkedIn, Newsletter",
                  "Topic maps, content pillars, and series concepts",
                  "AI writing & editing flows that preserve brand voice",
                  "Repurposing automations (clips, carousels, threads)",
                  "Approval workflows and QA checklists",
                  "KPI dashboards hooked into your tools",
                ].map((t, i) => (
                  <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-neutral-300">{t}</div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/0 p-6">
              <h3 className="text-lg font-semibold">The result</h3>
              <ul className="mt-3 space-y-2 text-sm text-neutral-300 list-disc pl-5">
                <li>2–5× faster production cycles</li>
                <li>Consistent posting without burnout</li>
                <li>Higher conversion to leads & sales</li>
              </ul>
              <a href="#book" className="mt-6 inline-flex rounded-2xl bg-white text-neutral-950 px-4 py-2 font-medium hover:bg-neutral-100">Get a systems quote</a>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-20 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-semibold">Our process</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              { step: "01", title: "Audit", desc: "We map your current workflow, bottlenecks, and goals." },
              { step: "02", title: "Build", desc: "We design your Notion HQ or DFY system and implement automations." },
              { step: "03", title: "Launch", desc: "We train your team, go live, and iterate with data." },
            ].map((s) => (
              <div key={s.step} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-xs text-neutral-400">{s.step}</p>
                <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-neutral-300">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold">Pricing</h2>
              <p className="mt-2 text-neutral-300">Transparent packages. Custom scopes available on request.</p>
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-1 text-sm">
              <button onClick={() => setBilling("monthly")} className={`px-3 py-1.5 rounded-xl ${billing === "monthly" ? "bg-white text-neutral-950" : "text-neutral-300"}`}>Pay monthly</button>
              <button onClick={() => setBilling("yearly")} className={`px-3 py-1.5 rounded-xl ${billing === "yearly" ? "bg-white text-neutral-950" : "text-neutral-300"}`}>Pay yearly <span className="ml-1 opacity-70">(save 15%)</span></button>
            </div>
          </div>

          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {/* Notion HQ */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 flex flex-col">
              <h3 className="text-lg font-semibold">Custom Notion HQ</h3>
              <p className="mt-2 text-sm text-neutral-300">Your AI‑powered content command center.</p>
              <p className="mt-6 text-3xl font-semibold">{price("$1,800", "$1,530")}</p>
              <p className="text-xs text-neutral-400">one‑time or {billing}</p>
              <ul className="mt-6 space-y-2 text-sm text-neutral-300 list-disc pl-5">
                <li>Brand‑tailored workspace & templates</li>
                <li>AI prompt packs & writing flows</li>
                <li>1 live training + Loom library</li>
                <li>14‑day post‑launch support</li>
              </ul>
              <a href="#book" className="mt-6 inline-flex rounded-2xl bg-white text-neutral-950 px-4 py-2 font-medium hover:bg-neutral-100">Start your build</a>
            </div>

            {/* DFY Systems */}
            <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/0 p-6 flex flex-col">
              <div className="inline-flex self-start rounded-full border border-amber-300/30 bg-amber-300/10 px-2 py-0.5 text-xs text-amber-300">Best for growth</div>
              <h3 className="mt-2 text-lg font-semibold">Done‑for‑you Content System</h3>
              <p className="mt-2 text-sm text-neutral-300">End‑to‑end system designed and implemented for your team.</p>
              <p className="mt-6 text-3xl font-semibold">{price("$3,500", "$2,975")}</p>
              <p className="text-xs text-neutral-400">project fee or {billing}</p>
              <ul className="mt-6 space-y-2 text-sm text-neutral-300 list-disc pl-5">
                <li>Channel playbooks & topic map</li>
                <li>Automation & repurposing flows</li>
                <li>Approval, QA, and analytics</li>
                <li>Team onboarding & change management</li>
              </ul>
              <a href="#book" className="mt-6 inline-flex rounded-2xl bg-white text-neutral-950 px-4 py-2 font-medium hover:bg-neutral-100">Get a custom quote</a>
            </div>

            {/* Templates */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 flex flex-col">
              <h3 className="text-lg font-semibold">Starter Templates</h3>
              <p className="mt-2 text-sm text-neutral-300">DIY packs for creators getting started.</p>
              <p className="mt-6 text-3xl font-semibold">{price("$99", "$84")}</p>
              <p className="text-xs text-neutral-400">per pack</p>
              <ul className="mt-6 space-y-2 text-sm text-neutral-300 list-disc pl-5">
                <li>Content calendar & briefs</li>
                <li>Brand voice & swipe file</li>
                <li>Publication checklist</li>
              </ul>
              <a href="#waitlist" className="mt-6 inline-flex rounded-2xl border border-white/10 px-4 py-2 font-medium hover:border-white/30">Join waitlist</a>
            </div>
          </div>
        </div>
      </section>

      {/* Tips / Lead magnet */}
      <section id="tips" className="py-20 border-t border-white/5">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold">Free: 7‑Day AI Content Sprint</h2>
          <p className="mt-3 text-neutral-300">Daily tactics, prompts, and templates to jumpstart your system. Delivered by email.</p>
          <form onSubmit={(e) => e.preventDefault()} className="mt-6 flex flex-col sm:flex-row gap-3">
            <input className="flex-1 rounded-2xl bg-white/5 border border-white/10 px-4 py-3 text-sm placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-white/20" placeholder="Your email" type="email" required />
            <button className="rounded-2xl bg-white text-neutral-950 px-5 py-3 font-medium hover:bg-neutral-100" type="submit">Send me the sprint</button>
          </form>
          <p className="mt-2 text-xs text-neutral-500">By subscribing you agree to our friendly <a href="#" className="underline">privacy policy</a>.</p>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-semibold">What clients say</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <figure key={i} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <blockquote className="text-sm text-neutral-200">“{t.quote}”</blockquote>
                <figcaption className="mt-4 text-xs text-neutral-400">{t.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 border-t border-white/5">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-semibold text-center">FAQs</h2>
          <div className="mt-8 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/5">
            {faqs.map((f, i) => (
              <details key={i} className="group">
                <summary className="cursor-pointer list-none p-4 text-left font-medium hover:bg-white/5">
                  <div className="flex items-center justify-between">
                    <span>{f.q}</span>
                    <span className="transition-transform group-open:rotate-45">+</span>
                  </div>
                </summary>
                <div className="p-4 pt-0 text-sm text-neutral-300">{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 border-t border-white/5">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold">Ready to build your content system?</h2>
          <p className="mt-3 text-neutral-300">Tell us a bit about your brand and goals. We’ll send a quick loom with our recommended setup.</p>
          <form onSubmit={(e) => e.preventDefault()} className="mt-6 grid gap-3 text-left">
            <input type="text" placeholder="Your name" className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3 text-sm placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-white/20" required />
            <input type="email" placeholder="Your email" className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3 text-sm placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-white/20" required />
            <input type="text" placeholder="Company / brand" className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3 text-sm placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-white/20" />
            <textarea rows={4} placeholder="What are you trying to achieve in the next 90 days?" className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3 text-sm placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-white/20" />
            <button type="submit" className="mt-2 rounded-2xl bg-white text-neutral-950 px-5 py-3 font-medium hover:bg-neutral-100">Request a strategy call</button>
          </form>
          <p className="mt-3 text-xs text-neutral-500">Prefer email? <a href="mailto:hello@aiadvantage.co" className="underline">hello@aiadvantage.co</a></p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-neutral-400">
            <p>© {new Date().getFullYear()} The Ai Advantage. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-white">Privacy</a>
              <a href="#" className="hover:text-white">Terms</a>
              <a href="#" className="hover:text-white">Instagram</a>
              <a href="#" className="hover:text-white">YouTube</a>
              <a href="#" className="hover:text-white">X</a>
              <a href="#" className="hover:text-white">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
