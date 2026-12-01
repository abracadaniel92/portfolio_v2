---
title: "Changing the rules of an AI skill is a code change. I test it like one now."
date: 2027-02-23
company: "Product management"
summary: "I gave a whole folder of AI skills a new writing guide. A spot check looked fine. The same inputs run before and after found five to ten contradictions per run."
---

# Changing the rules of an AI skill is a code change. I test it like one now.

I gave every AI skill in my folder the same new writing guide in one session: the ticket writer, release notes, status updates, meeting notes and the rest. I looked at one output. It looked fine. The same inputs, run through the old and the new version of each skill, found five to ten contradictions per run.

I had expected a light edit per skill. Each skill is a text file of rules plus a few reference files. How wrong can a rewrite of rules be?

## What a spot check misses

The method I settled on has four parts. A baseline run before each change. The same inputs after it. A fresh reader, which is another AI agent that sees only the output and has to say what is unclear or contradictory. And one commit per change, so any single step can be undone.

The contradictions were almost never in the file I had just rewritten. They were between the new text and an older reference file I had not touched. One example: a template said the opening should be "one to three sentences", while the rewritten rule said "at most two". The AI has to pick one, and a spot check of one output would not have shown which.

## The failure that mattered

In one run the AI read a ticket title and wrote the opposite of what the ticket did. The title was of the shape "Fix the mandatory field for Name on creation". The ticket actually made the field optional on creation. The AI wrote that the field was now mandatory. It had guessed the direction from a vague title. (The title here is invented. The shape is real.)

That would have gone into release notes. I added a rule: do not guess what a vague title changes. Read the description, or leave the ticket off and ask.

## The over-correction

The next run left off about a fifth of the list, including titles as clear as "Add a Type column to the list". The new rule had made the AI nervous of every title. Only a second run showed it, because the first run's output looked careful.

I tightened the rule. A title is clear when it names a visible screen, field or action. It is vague when it does not say what changed or in which direction. I also added a line telling it not to treat a clear title as vague just to be safe. I have not re-run it since, so that fix is untested. [QUESTION: re-run it and report the result before publishing.]

## What I would do differently

Every test ran without live data. A fixed input shows you the contradictions in your rules. It does not show you what real data does to them, so each skill still needs a first real run.

A prompt change is a behavior change. It deserves a baseline, a rerun and a commit of its own, like any other.
