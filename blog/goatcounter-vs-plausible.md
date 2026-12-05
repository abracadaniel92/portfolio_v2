---
title: "GoatCounter vs Plausible: why this site counts visits with one Go binary"
date: 2026-02-23
company: "Homelab"
summary: "The real choice was GoatCounter or Plausible, and it came down to what self-hosting each one costs to operate: Postgres plus ClickHouse, or one Go binary."
---

# GoatCounter vs Plausible: why this site counts visits with one Go binary

GoatCounter runs the analytics on gmojsoski.com. Google Analytics was
never in the running; the real alternative I turned down was
Plausible. Both are
privacy-respecting, cookie-banner-free tools built for exactly this
kind of small site. The difference that decided it was what
self-hosting each one costs. Plausible's self-hosted stack
needs Postgres and ClickHouse running somewhere. GoatCounter is a
single Go binary with SQLite. For a personal site on a homelab box,
that's the entire decision: one more thing to operate versus one
binary I don't have to think about again.

Ad blockers still drop the tracking script silently. That's expected
and not worth working around: if privacy tools block a
privacy-respecting analytics tool, that's a fair trade.
