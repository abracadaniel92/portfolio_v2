---
title: "My AI drafted a complete PRD. The first half is the part my team used."
date: 2027-02-02
company: "Product management"
summary: "An AI-drafted requirements document with every section filled in pushed the team toward decisions nobody had made. The fix was a lean default."
---

# My AI drafted a complete PRD. The first half is the part my team used.

An AI skill of mine drafted a product requirements document with every section filled in. The version the team published kept the summary, goals, scope, users and outcomes almost word for word, and cut the rest. The list of open questions was cut roughly in half.

I had expected the opposite. A complete document felt like a better document. I assumed the team would trim a little and be glad of the extra sections.

## What the feedback said

The feedback was four words: "too long and misleading." Long was easy to see. Misleading took me longer.

The sections the team cut were the ones the assistant had invented. It had added a recommendation, sizes and owners that nobody on the team had discussed, because a PRD template has a slot for each, and a slot looked like a gap to fill. Here is an invented example of the shape: a line reading "Recommendation: deliver in two phases, sized medium", written in the same flat tone as the facts around it. [QUESTION: replace the invented line with a made-up example of your own if you prefer.] Nobody had talked about phases or a size. But it sat in the document looking agreed, and a reader who trusts the document starts to treat it as agreed.

That is what worried me. An AI draft that looks finished pushes people to accept decisions nobody made.

## What the skill does now

It defaults to the core sections only: summary, context, goals, scope, target users, outcomes, open questions and sources. It never adds a recommendation, an owner, a size or a metric that the team has not discussed. When one is needed, it goes in as an open question instead, written without an owner. I tag owners myself, in the wiki, where the team can see me do it.

## Where the rule breaks

A lean default is wrong when the document has to settle a direction between real options. Then the options and a recommendation are the whole point, and leaving them out would make the PRD useless. The skill has an optional section for exactly that, and it stays off until I ask for it.

A test worth trying on any AI draft: for every line, can you name the meeting where someone said it? If you cannot, the line is a question.
