---
title: "Every site was up, and 29 containers couldn't reach the internet"
date: 2026-12-10
company: "Homelab"
summary: "One reboot to move my server onto a new UPS left 29 of 33 Docker containers with no working DNS. Every public site still loaded and the health check stayed green. Only Uptime Kuma, all red, gave it away."
---

# Every site was up, and 29 containers couldn't reach the internet

Plugging in a new UPS meant one reboot of my homelab server. It came back at
17:46, every public site loaded from my phone, and the hourly health check was
green. Uptime Kuma, the monitor that checks my services, was red from top to
bottom, every monitor failing with `getaddrinfo ENOTFOUND`.

## Up from the outside, blind from the inside

Both things were true at once. My sites reach the internet through a
Cloudflare tunnel: visitors come in through it, and an incoming request needs
no DNS lookup on my side. So everything that asks "is it up?" from the outside
passed.

Kuma asks from the inside. It runs in a container and looks up
`gmojsoski.com` by name before it checks it, the same way a visitor's browser
would. That lookup was failing.

I narrowed it down in three steps:

- The host itself resolved names fine.
- A fresh `busybox` container started on the same Docker network also
  resolved fine.
- Kuma got `SERVFAIL` from `127.0.0.11`, Docker's built-in DNS server inside
  each container.

Same network, same host, different answer. The difference had to be in when
each container started.

## The tell

The answer was in Kuma's own `/etc/resolv.conf`. Docker writes that file when
a container starts, and it leaves a comment explaining where the nameservers
came from:

```
# Used default nameservers.
# ExtServers: [host(127.0.0.1) host(::1)]
```

At boot, Docker had started the containers a moment before the host got its
nameservers from DHCP. Docker copies the host's DNS settings when a container
starts, found nothing, and fell back to localhost. Nothing listens on
localhost inside those containers, so every lookup failed. Docker doesn't
refresh that file while a container runs, so it stays broken until the
container restarts. The busybox test worked because I started it long after
boot.

29 of 33 containers had that comment. The four that didn't were the tunnel
and a few that happened to start later.

Docker was already set to wait for `network-online.target` before starting.
That target means an interface is up with an address. It says nothing about
DNS being configured, and on this boot DNS arrived after Docker had already
started the containers.

## What was quietly broken

Nothing in the health check looked at outbound traffic, so I made a list by
hand of everything a container does by reaching out:

- Cal.com couldn't sync my calendars, so the booking page couldn't see when I
  was busy.
- FreshRSS couldn't fetch feeds.
- Linkwarden couldn't archive saved links.
- Nothing could send email.
- Every update check failed.

None of these throw an error anyone sees. Each one just stops, and stays
stopped, until someone notices that the feeds have been quiet for a week. Kuma
caught it straight away because it resolves names from inside a container,
the same place the failures were.

## The fix

Restarting every container would have worked until the next reboot. Fixing
the race itself meant making Docker stop copying
DNS from the host at all. One line in `/etc/docker/daemon.json` does that:

```json
"dns": ["<pi-hole address>", "1.1.1.1"]
```

My Pi-hole first, and Cloudflare as a fallback, which also keeps containers
resolving if the Pi is down.

A typo in `daemon.json` stops Docker from starting at all, so I checked it
with `dockerd --validate` and kept a backup before restarting the daemon. Live
restore was already on, which lets Docker restart without stopping the
containers, so nothing dropped.

The daemon setting only reaches a container when it starts, so the 29 still
needed a restart. I did the databases and caches first (Postgres, Redis,
Meilisearch), then the apps that depend on them, so no app came up and found
its database missing.

Afterwards 33 of 33 containers had no `Used default nameservers` comment,
lookups worked from inside Kuma, Nextcloud, Cal.com and FreshRSS, and Kuma
had zero `ENOTFOUND` errors. I also checked the pages people actually use,
the Cal.com booking page and the Nextcloud and Immich status endpoints,
because a green subdomain only proves the app is running.

## What I'd do differently

I'd treat the first reboot after any hardware change as a test, and look
inside a container before calling it done. This race had probably been there
for a long time. The server just doesn't reboot often, and when it does, the
order in which things come up is down to luck.

My health check asks the question visitors ask: does the site load? It never
asked the question the services ask: can I reach anything? That second
question needs a check that runs from inside a container. I already had one,
and it was the only thing that noticed.
