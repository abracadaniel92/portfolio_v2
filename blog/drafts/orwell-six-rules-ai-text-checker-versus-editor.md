---
title: "I gave my AI text checker Orwell's six rules. A stronger editor cut a third of the essay and changed a fact."
date: 2027-04-06
company: "Product management"
summary: "A checker that keeps your claims and an editor that cuts hard are different jobs. I tested both on a 312-word essay and kept the guard rails."
---

# I gave my AI text checker Orwell's six rules. A stronger editor cut a third of the essay and changed a fact.

I gave my AI text checker George Orwell's six writing rules and ran it on a 312-word essay about product management. It cut about five percent. A stronger setup, given the same rules, cut about a third, and its version read better. It also changed "an afternoon" to "a day".

I had expected the rules to make the checker sharper. Most of my colleagues read English as a second language, so short and plain is what I want, and Orwell's rules read like a spec for it.

## Only two were new

Four of the six were already in the checker: use a short word, cut a word if you can, use the active voice, use an everyday word. The two new ones were: do not use a metaphor you are used to seeing in print, and break any rule sooner than write something barbarous. The checker was timid. It kept the author's claims, fixed some idioms, and moved a few sentences.

## What the strong edit got wrong

The stronger setup cut hard, and I liked most of it. But look at what it did to the facts. The original said:

> When a team can prototype in an afternoon, the bottleneck shifts from building to choosing.

The edit said:

> Teams can now build a prototype in a day, so choosing well matters more than building fast.

"An afternoon" became "a day". In another place the original said "Those questions increasingly land on the PM." The edit said "These questions often have no other owner, so the PM answers them." That is a new claim. Nobody wrote it, and "increasingly" became "often". It also dropped a whole idea about taste and the nerve to say no, and it ended on a summary sentence that repeated the essay.

I am fine with a heavy cut. I prefer less to more, and plain to clever. I am not fine with a changed fact.

## What I changed

I decided the checker's default is tight and plain. It cuts every sentence that adds nothing, and it lists each cut in its report, so I can restore any of them. It may not change a number, a name or a stated limit, and it may not make a claim stronger or weaker. The same essay came out at 206 words, with no changed fact.

It still ended on a restated point in one run, and it left in "the nerve to say no", a phrase a non-native reader has to decode. I added a rule for each, and the next run caught both.

"Make it shorter" is two requests. One keeps your claims. The other decides what matters. Say which one you want, and make the cost visible.

The mode breaks for text where every claim matters, such as a spec or a contract. There I want the timid checker back.
