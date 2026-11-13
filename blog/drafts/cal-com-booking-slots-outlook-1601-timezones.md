---
title: "My Cal.com booking page replayed 425 years of daylight saving time on every load"
date: 2026-11-13
company: "Homelab"
summary: "A self-hosted Cal.com booking page took 10 to 106 seconds to show free slots. A slow Outlook feed explained most of it. A CPU profile explained the rest: Outlook timezone rules that start in 1601."
---

# My Cal.com booking page replayed 425 years of daylight saving time on every load

*Written with AI help, reviewed by the author.*

The booking page on my site is a self-hosted Cal.com, and while I was testing
it, the calendar of free slots took 10 seconds to appear. Sometimes it took
106. The page itself loaded in under half a second, then a visitor stared at
a spinner while Cal worked out when I was free.

There turned out to be two causes stacked on top of each other. The first was
obvious once I looked. The second only showed up in a CPU profile, and it goes
back to the year 1601.

## One slow request

My reverse proxy (Caddy) logs the duration of every request, so the first
step was sorting today's Cal requests by time. Everything was under 0.4
seconds except one endpoint, `slots/getSchedule`, at 10.4 and 106.7 seconds.
That's the call that returns the free slots.

Replaying it from the server gave 10.7 seconds, then 105.8. Same request, ten
times slower the second time, on a server with a load average of 0.4.

While it ran, Cal sat at 0% CPU and Postgres had no queries running. A process
that's using no CPU and isn't talking to its database is waiting on someone
else. The open sockets said who: Google, Apple and Microsoft. I have seven
calendars connected for availability: three Google, three iCloud, and one
Outlook calendar added as a published ICS feed.

Timing each one from inside the container settled it. Google answered in
0.27 seconds. The Outlook feed, a 480 KB file with 215 events, failed after
10.5 seconds on the first try and then took 102 seconds to download, twice.
Microsoft was having a slow day, and Cal downloads every ICS feed on every
request to the booking page. There's no cache in between.

## Caching a calendar I don't control

I had three options:

1. Switch to Cal's Office 365 integration. It asks Microsoft only for busy
   times instead of the whole calendar, which is much lighter. But it needs
   an Azure app registration, and on a day like this Cal would still wait on
   Microsoft.
2. Turn the Outlook calendar off. Fast, and it lets people book over my work
   meetings.
3. Cache the feed myself: download it on a schedule, and have Cal read a
   local copy.

I took the third. The obvious objection is staleness, but my Outlook
calendar is mostly meetings set weeks ahead, nothing gets added without my
approval, so once a day is enough. A cron job at 06:00 downloads the feed.

Three details matter more than the cron line:

- **Keep the last good copy.** The download goes to a temp file and only
  replaces the real one if it contains both `BEGIN:VCALENDAR` and
  `END:VCALENDAR`. On a day like this one, a failed or cut-off download
  leaves yesterday's busy times in place instead of an empty calendar.
- **Don't publish it by accident.** The feed has every meeting title in it. A
  tiny busybox `httpd` container serves the file on Cal's private Docker
  network with no published port, so only Cal can reach it, not the LAN and
  not the internet.
- **Alert when it goes stale.** A cache that quietly stops refreshing is
  worse than a slow page, because Cal would keep offering slots that clash
  with new meetings and nothing would look wrong. The hourly health check
  pushes a phone notification if the file is more than 48 hours old.

One surprise: Cal uses the feed URL as the calendar's ID, so pointing the
feed at the local copy meant changing the encrypted credential and the
selected-calendar row together.

Result: 3.9 to 4.8 seconds. A lot better, but still a long spinner for a
page that should feel instant.

## The four seconds that didn't depend on the dates

Next I asked for different date ranges: one day, one week, four weeks, two
months. The time barely moved: 3.4 to 4.7 seconds whatever the range. So it
wasn't the slot calculation, which grows with the number of days. And this
time Cal was busy, at 100 to 165% CPU for the whole request.

I took a CPU profile of the running Next.js server. Sending `SIGUSR1` to a
Node process opens its inspector, and the Chrome DevTools protocol can start
and stop a profiler around a single request. Of 4.3 seconds, **3.4 were
inside ical.js**, almost all of it in `icalrecur_iterator_next`, called from
Cal's ICS feed code. Even with Microsoft out of the network path, the Outlook
calendar was still the slow part, just in a different way.

My first guess was wrong. `icalrecur_iterator_next` expands recurring events,
and the feed has 17 of them, so I timed each one with Cal's own loop.
Parsing the whole file took 20 ms. Expanding all 17 recurring events took
about 15 ms in total. Neither came close to 3.4 seconds.

## 1601

The difference was in how Cal handles timezones. For every event, it creates
a new `ICAL.Timezone` from the feed's timezone definition and converts the
event into it. Here's the timezone definition Outlook puts in the file:

```
BEGIN:VTIMEZONE
TZID:Central European Standard Time
BEGIN:STANDARD
DTSTART:16010101T030000
...
RRULE:FREQ=YEARLY;INTERVAL=1;BYDAY=-1SU;BYMONTH=10
```

The daylight saving rules start on 1 January 1601. To place a 2026 date,
ical.js walks the yearly rule forward from that start date, and a fresh
timezone object has no memory of having done it before. So every event
replayed 425 years of daylight saving switches, on every visit to my
booking page.

The fix is one line in the 06:00 job, run on the downloaded file before it
replaces the cached one:

```
sed -i '/^BEGIN:VTIMEZONE/,/^END:VTIMEZONE/ s/^DTSTART:1601/DTSTART:2020/' "$tmp"
```

It only touches `DTSTART` lines inside timezone blocks, and moves the start
of the rules to 2020. No booking page needs to know what the clocks did
before that.

Changing timezone data on a calendar people use to book time with me is the
kind of thing I wanted proof for, not a feeling. So I compared the slots Cal
offered with the original file and with the fixed one: 385 out of 385
identical across two months, and 196 out of 196 across the 28 March 2027
switch to summer time.

## Before and after

| | Free-slots request |
|---|---|
| Outlook feed fetched live, Microsoft slow | 10 to 106 s |
| Daily cached copy | 3.9 to 4.8 s |
| Cached copy, timezone rules from 2020 | 1.15 s (0.83 s on the server) |

The remaining second is Google, iCloud and the trip through the Cloudflare
tunnel. I left it there.

The tradeoff I accepted: an Outlook meeting added during the day isn't
blocked on the booking page until 06:00 the next morning.

What I'd do differently: profile first. My first fix was right, but I only
found the second cause because the first one didn't get the time low
enough. If Microsoft had been fast that morning, a 4-second spinner would
have looked like normal Cal.com, and I'd have blamed the app instead of a
timezone definition from 1601.
