---
title: "Replacing a VPN with a Cloudflare Tunnel secured by 2FA on every service"
date: 2026-03-16
company: "Homelab"
summary: "Every internal service on my homelab sits behind a Cloudflare Tunnel with 2FA on each one, not a VPN. Reliability, not an exotic attack scenario, was the real design constraint."
---

# Replacing a VPN with a Cloudflare Tunnel secured by 2FA on every service

My router restarts once a day, and where I live loses power or
connectivity often enough that reliability was the real design
constraint on how the homelab gets accessed from outside. Every
internal service sits behind a Cloudflare Tunnel, with two-factor
authentication required on every one.

## Why not a VPN

A VPN was the obvious way to reach a homelab from another machine, and
I turned it down for one reason: I hated having to turn it on. A VPN
client is a switch you have to remember to flip before every session,
on every device, and forget it once and you're staring at a service
that just won't load with no clue why. A Cloudflare Tunnel makes every
internal service reachable through its own address with no client to
launch first. Access control moved from "are you on the VPN" to "can
you pass 2FA for this specific service", which means less friction
day to day and a tighter check on each service.

## What "identity-based" actually means here

Every service behind the tunnel has its own access policy, and every
one of those policies requires two-factor authentication. Getting into
one service proves nothing about any other one. That's a smaller blast
radius than a VPN gives you: a compromised VPN credential is a
compromised network; a compromised login for one service is a
compromised login for one service.

## The redundancy that doesn't cover the thing I built it for

I added a second tunnel replica specifically to chase 100% uptime,
because a single `cloudflared` process is a single point of failure if
it crashes. The failure I actually have every day is the router: it
restarts once every 24 hours, and both replicas run behind it. When
the router goes down, so does the one uplink both replicas depend on,
and no number of tunnel processes changes that. The second replica
only protects against `cloudflared` dying on its own.

And yet I haven't noticed downtime from it. My actual guess is that a
router restart is fast, seconds rather than minutes, and the odds of
someone hitting one of these services in that exact window are low
enough that it just hasn't registered as an outage yet. I've been
treating "no downtime noticed" as if it meant "no downtime happened."

## What I'd change

Measure it. A simple uptime check hitting one of these services every
minute would turn "I haven't noticed anything" into a real number, and
it would tell me whether the daily restart is invisible or just
unwitnessed. If those seconds turn out to cost real availability, the
fix is redundancy at the uplink itself: a second connection the router
can fail over to.
