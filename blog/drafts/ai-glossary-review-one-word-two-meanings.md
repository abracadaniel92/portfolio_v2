---
title: "My AI merged two different logs into one glossary entry. The owner fixed it, then my cross-check fixed the owner."
date: 2027-05-18
company: "Product management"
summary: "A glossary review across a dozen pages found the dangerous entries are words with two meanings. The AI merged two of them, and the owner slipped once too."
---

# My AI merged two different logs into one glossary entry. The owner fixed it, then my cross-check fixed the owner.

I asked an AI assistant to improve a team glossary from a dozen internal pages and an export of a legacy system, written years apart. Most of the new entries needed no thought. The ones that mattered were words that two sources used for different things.

I had expected a long list of new terms with clean definitions. I got that. [QUESTION: how many entries were added, and how many clashes did the review find? A count that does not identify anything is fine.] But the useful part was the short list of clashes.

## Two meanings, one confident merge

Here is the shape of a clash, with stand-in words. In one source, a "list" meant the record of who opened which door. In another source, and in our own glossary, the same word meant who is allowed to open which door. The two are close enough that a reader merges them without noticing.

The AI concluded that our glossary entry was wrong. It cited the legacy pages, proposed to replace the permission meaning with the log meaning, and sounded right. The owner of the product read it and corrected it in one sentence: in the web client, this is a page that shows the records read from the devices. Neither meaning was complete.

Then it did the same thing with two different logs. One is the history stored on a device. The other is a new feature that records who did what in the software. The sources were not even close in wording, but both said "log", and the AI put them in one entry. The owner again fixed it in one sentence, and I split the entry in two.

## The owner's slip

The third correction was the one I liked best. The owner told me the new log feature came in one season. I checked that against the release notes, which said the feature's first building blocks arrived in the next season and called the rest "upcoming". I asked which was right. The owner had the season wrong, and said so in one line. The entry was updated.

Each side caught the other. The AI is bad at noticing that two similar words mean different things. The owner is good at that, and slightly worse at remembering which release a feature shipped in. A cross-check with a dated source is cheap.

## The rule

If a source only disagrees with an existing entry, the AI shows both and keeps the entry. A correction from the owner updates the entry the same day, with the owner and the date as its source. Words with two meanings get one entry that lists every meaning.

The useful output of a glossary review is often not the list of new terms. It is the list of words that were about to be merged.
