---
title: "Two of us shared an AI skills folder. The files traveled, the setup didn't."
date: 2027-04-27
company: "Product management"
summary: "Four problems that no diff could show, and the one-page note that let a second session finish my work on another machine."
---

# Two of us shared an AI skills folder. The files traveled, the setup didn't.

A colleague and I share one git repo of AI skills, and both of us push to the main branch. I pulled six of their commits and reviewed them. The new skill worked, but it pointed at `C:\Users\<their name>\...` for its script and its glossary. On my laptop those paths do not exist, so it would have failed at the first step.

The obvious assumption is that shared files mean shared setup. Git moves the files. I did not think about what it leaves behind.

## Four problems, none in the diff

The first was the one above: a path to the other person's folder. The second was mine. One of my own scripts had my user name typed into a path, so it would have failed on their machine in the same way.

The other two git could not show at all. A skill I believed was linked to the repo was an old copy, with none of the new rules. And the new skill had no link at all, so it never appeared in my skill list. [QUESTION: is "four problems" the right count?]

The fixes were small. Paths are relative to the repo. A script asks for the home folder instead of a typed user name. The repo's instructions tell the AI to check which machine it is on, and there is a rule never to write a user name into a path. Some things have to be set up once per machine and are never shared: the Python environment, the links into the skills folder and the credentials.

## The second half

Later I did a large change on one laptop and needed it finished and tested on another, where I had live access to the ticket system. I expected a long briefing. One file in the repo was enough.

The note held five things. What was already done. The working rules: show every change as a draft first, keep edits small, leave a colleague's skills alone. The tests to run, each with a "good looks like" so the second session could tell pass from fail without asking me. The order of the rollout. And the decisions that were mine to make. The last line said to delete the file when the work was done. When it was, I deleted it.

## What I would do differently

I would write the per-machine setup list on day one, not after the first break. And I would put the "which machine am I on" check in the repo's instructions from the start.

Shared files travel. Setup does not.
