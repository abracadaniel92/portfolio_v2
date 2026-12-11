---
title: "The UPS app on my homelab server wasn't allowed to shut it down"
date: 2026-12-10
company: "Homelab"
summary: "Green Cell's GC UPS app ran fine on my Linux server and showed the battery and load. One logind check showed it couldn't power the machine off without a password, so I replaced it with NUT."
---

# The UPS app on my homelab server wasn't allowed to shut it down

Green Cell's GC UPS app ran fine on my homelab server, showed the battery
and the load, and would have done nothing useful when the battery ran out.
One command showed why:

```bash
busctl call org.freedesktop.login1 /org/freedesktop/login1 \
  org.freedesktop.login1.Manager CanPowerOff
s "challenge"
```

`challenge` means Linux will power off only after someone types a password.
The app shuts down with a plain `shutdown -h` run as my user, and I reach
the server over RDP, which logind counts as a remote session. Nobody types
a password during a power cut, so the server would have kept running until
the UPS went flat and took the power with it, in the middle of whatever the
Postgres databases on it were writing.

Getting that far took two other fixes. The Linux build isn't on Green
Cell's download page; I found the tarball URL in a community Docker
project. Its install script writes a udev rule with `MODE="0666"` for every
input device, which lets any user on the machine read the keyboard, so I
wrote a rule for the UPS alone. Then the app wouldn't open. It tries to
create `/var/log/gcups/u/1000` as a normal user, crashes on the permission
error, and stays running with no window.

A polkit rule would have fixed the shutdown. I dropped the app instead. It
only runs while someone is logged in to the desktop, and its "run as a
service" mode is still in the code but has no button in version 1.1.10.
Only one program can hold the UPS's USB connection, so it was the app or
NUT.

NUT's `nutdrv_qx` driver reads the UPS (USB ID `0001:0000`, a common
Megatec chip) and starts at boot with nobody logged in. `upsmon` sends a
phone push through ntfy when the power drops or comes back. On low battery
it tells my Raspberry Pi to shut down first, then shuts down the server.

Moving the server onto the UPS took one reboot, and that reboot
[left 29 containers without DNS](/blog/docker-containers-no-dns-after-reboot).
I haven't pulled the plug to test the shutdown yet. So far, the only shutdown I've
checked is the one that wouldn't have worked.
