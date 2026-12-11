---
title: "An old Galaxy A10 became my homelab's status screen, without root"
date: 2026-12-11
company: "Homelab"
summary: "A 2019 phone from a drawer now watches my server, my Pi, the internet and the UPS, and shows it all on a landscape dashboard. Root never worked, the boot loop wasn't what it looked like, and the kernel already had the charge limit I needed."
---

# An old Galaxy A10 became my homelab's status screen, without root

My homelab alerts come from the server they are meant to watch. If that
server (lemongrab) goes down, or the internet does, nothing tells me. A
Samsung Galaxy A10 from 2019 had been sitting in a drawer: 2 GB of RAM, a
battery that can't be removed, and its own Wi-Fi. That was enough for a third
pair of eyes that doesn't depend on the server.

The plan gave it four jobs: ping lemongrab, the Pi and the internet; read the
UPS from lemongrab's NUT server (Network UPS Tools); push an alert when
something changes; and show all of it on its own screen, in a phone holder
next to the server.

## Unlocking: a toggle that vanishes and a screen that hides

The first hurdle was the server getting the phone to trust it. adb listed it
as `unauthorized`, and the "Allow USB debugging?" prompt never appeared until
the screen was unlocked and awake.

Samsung's bootloader unlock wipes the phone and permanently trips Knox, the
warranty fuse. After it, the OEM unlocking toggle disappeared from Developer
options. That looks alarming and is normal. What matters is the Knox Guard
state on the download-mode screen: "Prenormal" means a seven-day wait before
anything custom will flash. Reading it took three tries. Entering download
mode with `adb reboot download` hides the status text entirely, so you have
to use the buttons. My first attempt with the buttons held Volume Down a beat
too long and booted Android into safe mode instead. When I finally read the
screen it said `KG STATE: Checking`, so there was no wait.

## The flash: a 32-bit surprise and 4 missing megabytes

There is no official LineageOS for the A10, but the phone supports Project
Treble, so a generic system image (GSI) can run on it. I picked AndyYan's
LineageOS 21 build. Its standard image is `arm64`, and it would never have
booted. The phone reported `ro.product.cpu.abi=armeabi-v7a`: a 64-bit chip
running 32-bit Android. The right image was the `a64` variant. Reading one
property before downloading 860 MB saved me a confusing evening.

Flashing TWRP (a custom recovery) and a blank vbmeta image (which switches
off boot verification) through Heimdall worked on the first try, even though
the TWRP thread was written for an older bootloader revision. Writing the
system image did not. I streamed
the 1,815,896,064-byte image into the system partition over `adb exec-in`. It
finished with no error, and the partition's checksum didn't match. Pulling
the tail back showed that exactly the last 3,956,736 bytes had never been
written: the final partial 4 MiB block. Pushing that piece as a file and
writing it with `dd` fixed it. I now compare the SHA-256 of the written
partition against the image before every reboot, because the exit code had
already lied once.

## The boot loop that wasn't Magisk

I wanted root for one reason: an 80% charge limit, because the battery is
sealed and would sit at 100% on a cable forever. Magisk on this phone lives in
the recovery partition. After I flashed it, the phone fell back into TWRP on
every boot.

My first suspect was the patch level. TWRP's image header claims security
patch 2099-12, while the boot image says 2023-02. My theory was that booting
Android once through the patched recovery had moved the encryption keys up to
"2099", so every normal boot looked like a downgrade. Rewriting two bytes in
the header to 2023-02 seemed to fix it. Then the loop came back.

The pattern I should have looked at first: the first boot after every data
format worked, and every boot after it failed about 75 seconds in. A plain
restart, with no Magisk anywhere, failed the same way. The vendor's mount
table (`fstab`) asks for Samsung's hardware file encryption
(`fileencryption=ice`). The GSI could set it up on the first boot and could
never unlock it again. Every fix I had tried came with a format, so every fix
looked good on boot one.

Removing that flag and formatting once more gave two boots in a row. The cost
is real: data on the phone is unencrypted. For a device that never leaves the
shelf next to the server, I accepted that.

## No root, so let the kernel do it

Root never worked. Booting through Magisk's patched recovery hung every time,
probably because that path starts Android on TWRP's kernel. `adb root` on this
build dropped the phone off USB entirely until a restart, twice.

The charge limit was in the kernel already. Samsung phones have a
shop-display mode, `store_mode`, that caps the charge well below full. Three
lines in `/system/etc/init/` turn it on at every boot:

```
on property:sys.boot_completed=1
    write /sys/class/power_supply/battery/store_mode 1
```

After a reboot the phone reported `Discharging` at 100% with the cable in.
Samsung's usual window is 60 to 70% [QUESTION: confirm where it settles once
it has drained, before publishing], lower than the 80% I asked for and better
for the battery. And no app has to stay alive for it.

## Watching both ways

Linux on the phone is Termux (a Linux environment that runs as an Android
app), with key-only SSH started at boot by Termux:Boot. The GitHub builds of
Termux are debuggable, so the server could install packages and write configs
through `adb shell run-as com.termux` without me touching the screen. Two
small snags on the way: Termux wouldn't open while the LineageOS setup wizard
was still on screen, and the package mirror it picked at random refused
connections, so `openssh` "didn't exist" until I pinned the official one.

A shell script on the phone runs every five minutes. It pings the internet,
lemongrab and the Pi, and asks the NUT server for the UPS status over a plain
TCP connection. It sends an ntfy push notification only when a check changes
state: one alert after two failed runs in a row, one when it comes back. If
the internet is down, the push fails and is retried every run, so the outage
still gets reported once the line is back.

The server watches the phone too. Its hourly health check looks for the
phone's SSH port and reads the battery over USB, because Android won't let
Termux read it. If the cable comes loose, the next hourly run flags it.

## The screen

The same script writes the dashboard as plain HTML on every run, and
`busybox httpd` serves it on localhost. Each tile has a three-hour line and a
strip with one tick per check. Tapping a tile opens its history, and for the
UPS, every value NUT reports. The only JavaScript runs the clock and turns the
footer amber if the data stops updating.

![The phone's landscape dashboard: four green tiles for Internet, lemongrab, Raspberry Pi and UPS, each with a ping or load line and a strip of check ticks, and a large clock at the top right.](/blog/galaxy-a10-dashboard.png)

The built-in browser can't hide its address bar, so the page runs in Webview
Kiosk, an open-source app that shows one URL full-screen and can be pinned.

My first version stretched each line to fill its tile, so ping times of 3 to
6 ms looked like a server in distress (the screenshot above is that
version). A fixed 0 to 100 scale made normal jitter look flat.

## What I'd do differently

I'd test the second boot before trusting any fix that came with a wipe. That
one habit would have saved most of an afternoon and two wrong diagnoses.

I'd also check what the vendor's kernel already offers before reaching for
root. The charge limit I spent hours chasing was one `write` line in an init
file.
