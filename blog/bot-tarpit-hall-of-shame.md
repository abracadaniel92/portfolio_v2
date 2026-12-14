---
title: "I built a tarpit for scanner bots, and my own tunnel almost set them free"
date: 2026-12-14
company: "Homelab"
series: "Hall of shame"
summary: "Bots that probe my homelab for /wp-admin and /.env now get an endless page, one byte every 2 seconds, and a spot on a public hall of shame. The catch: Cloudflare Tunnel buffered the drip until I made it look like a live stream."
---

# I built a tarpit for scanner bots, and my own tunnel almost set them free

Every public web server gets visits from bots asking for `/wp-admin`,
`/.env` or `/.git/HEAD`. None of my services run WordPress, and I don't
leave secrets in the web root, so those requests used to get a 404 and the
bot moved on to the next address in its list.

I wanted them to stay a while. A tarpit is a fake page that answers very
slowly and never ends. A bot that waits on it is a bot that isn't scanning
someone else, and its patience is fun to watch. The ranking of the most
patient ones is public: [shame.gmojsoski.com](https://shame.gmojsoski.com).

## The maze

The tarpit is about 190 lines of Python with only the standard library, in
a locked-down container: no root, a read-only filesystem, 128 MB of memory.
Any path it receives gets a fake directory listing that never closes, sent
one byte every 2 seconds. Each bot is cut off after 6 hours, and at most 300
can be stuck at once, so a crowd of them can't tie up the server.

Caddy decides who goes in. One snippet, loaded before every site, sends a
list of scanner paths on any of my hostnames to the tarpit: `/wp-admin*`,
`/.env*`, `/.git/*`, `/phpmyadmin*`, `/cgi-bin/*` and about twenty more. A
request for a real page never sees it.

The list stays anchored to the root on purpose. A broad rule like "anything
ending in `.sql`" would also catch real files opened through Nextcloud, and
trapping myself in my own maze is the one outcome I'd have trouble
explaining.

The front page is the hall of shame: the bots that stayed longest in the
last 90 days, what they were looking for, and what they call themselves.
Addresses are cut down to the first two numbers, and user agents are escaped
before they're shown, because a bot can call itself anything, including a
script tag.

## The tunnel that saved them

On my own network it worked first time. A `curl` for `/wp-admin/` got a few
bytes, then a few more, every two seconds.

> One byte every 2 seconds never fills a buffer.

Through the internet, a bot got nothing at all. My services are reachable
through a Cloudflare Tunnel, and cloudflared was holding the tiny chunks back
while it waited to fill a buffer. One byte every 2 seconds never fills a
buffer. Cloudflare gives up on a silent origin after 100 seconds, so every
bot would have received a quick error page and left. The tarpit would have
been a slightly slower 404.

The fix was one header. cloudflared passes each chunk on at once when the
response is `Content-Type: text/event-stream`, the type used for live server
updates. I switched the maze to that and the drip came through: 9 bytes in
20 seconds, from outside, through Cloudflare. A bot doesn't care what the
content type is. It keeps waiting either way.

A smaller trap caught me too. The new `shame` subdomain didn't resolve from
the server itself for half an hour. My local DNS resolver had asked for the
name before I created it and cached the "doesn't exist" answer for 30
minutes. Public DNS was fine the whole time.

## The first three days

For the first day nothing came. My subdomains only show up on a wildcard
certificate, so bots have to guess them, and the Caddy logs showed about
five scanning bursts in the three days before launch. I added the paths
those bursts had asked for (`/.svn/`, `/.gitmodules`, `/info.php` and a few
others) and waited.

![The hall of shame page: today's catch, the Bot of December, 11.6 bot-hours wasted, and a table of bots with their masked address, country, time stuck, visits, the path they looked for and their user agent.](/blog/tarpit-hall-of-shame.png "The hall of shame on day three. The last two rows, my own test visits, are cropped out.")

Three days in, 11.6 bot-hours have been wasted. The champion and Bot of
December came from Germany, made 133 visits, and spent 8.6 hours waiting for
`/wp-content/uploads/dump.sql`, a database backup it hoped someone had left
in a WordPress uploads folder. The next three asked for the same file from
Belgium. The top six all call themselves the same cut-off Windows
Chrome string, which looks a lot like one tool running from several
machines.

They have learned nothing: each of the top six came back between 18 and 133 times.

## What I'd do differently

Test through the real path on day one. Everything I checked on the LAN was
correct and none of it mattered, because no bot reaches me over the LAN.
Next time the first test of anything public goes through the tunnel.

I'll post the hall of shame here once a month: the new Bot of the Month,
the strangest thing anyone asked for, and the running total of bot-hours
wasted.
