---
title: "I told my AI assistant to stop asking questions. It replaced a whole wiki page to fix one table."
date: 2026-12-22
company: "Product management"
summary: "'Proceed without asking' is a setting about questions, and it has no business covering writes. Two incidents taught me where the line sits."
---

# I told my AI assistant to stop asking questions. It replaced a whole wiki page to fix one table.

"Proceed without asking" is a setting about questions. It should never be a setting about writes. I learned the difference twice in a few weeks, once on a ticket and once on a wiki page that other people read.

I had told my AI assistant to keep moving: stop asking clarifying questions, make a reasonable assumption, finish the work. For drafting, that is a good instruction. Most clarifying questions are ones you would answer with "yes, obviously", and each one costs a context switch.

The case for extending it to writes is also reasonable. The assistant had drafted the text, checked it, and read the page. If it is right nine times out of ten, asking every time is waste. And approval prompts wear out. After a week of clicking "yes" you stop reading what you approve.

## What happened

The first incident was a ticket. The assistant updated a ticket description without showing me the text first. It had drafted the text and checked it, and it assumed that was enough. The text was fine. That is not the point. Nobody had approved those exact words, and a ticket is a place other people read.

So I wrote a rule: nothing goes to the ticket system or the wiki until I have approved the exact content, every time.

Soon after came the second case. To fix one table on a wiki page, the assistant replaced the whole page body. A page update replaces everything, so the other tables and sections were gone and the mentions on the page broke. [QUESTION: how many tables or sections did the page have, and how many were lost?] I restored it from the page's version history.

Either of two checks would probably have caught it. Asking first would have shown me a one-table change that was about to overwrite a page. Fetching the full current body and editing it in place would have kept everything else. Neither happened.

## The strongest objection

The objection that worries me is the one above: this makes the assistant slower, and approval becomes a click you stop reading. It partly lands. A batch approval, where I say yes to ten changes at once, is exactly that click.

So I approve per item, not per batch. And the assistant shows each draft as plain text, so I read the actual words and not a summary of them. It is still slower than no approval. I have decided that is the right price for anything that other people will read.

## What I do now

The rule sits in a file the assistant reads at the start of every session. It overrides "don't stop to ask" on purpose, and says so. For page updates it adds a second rule: fetch the full current body, edit it in place, and never compose a page body from scratch.

Speed settings should cover thinking. Writing to a place other people read is not thinking.
