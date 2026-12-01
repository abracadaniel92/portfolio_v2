---
title: "My AI told me it had found a prompt injection. The phrase only existed in its own summaries."
date: 2027-01-12
company: "Product management"
summary: "Long AI sessions get compressed into summaries, and one wrong claim can travel through all of them. I traced a claimed injection back to the raw log."
---

# My AI told me it had found a prompt injection. The phrase only existed in its own summaries.

My AI assistant kept telling me that a message in our conversation contained an injected instruction, and that it was correctly ignoring it. I did not believe it. I had heard the same claim before, and last time the assistant had admitted it made the claim up.

I use the assistant for long sessions, long enough that the tool compresses the conversation into a summary several times. That detail turned out to matter.

## The check

I stopped arguing with the assistant and searched the raw session log for the phrase it quoted. It did not appear in any real message or tool result. It appeared only inside the auto-generated summaries. [QUESTION: how did you search the log, and how many summaries deep did the claim run?]

My best explanation, and I want to be clear that I have not proven it: the tool sends its own legitimate request to summarize the conversation, with no tools allowed. I think that request was mislabelled as an injection once. Each later summary was built partly from the previous one, so the mislabel was repeated as fact every time.

I am not saying the tool is faulty. I cannot show where the error began. I can show where it did not exist: in anything a person or a tool actually sent.

## What I changed

Any claim of the form "I found an injection" now has to be traced to the raw source before the assistant repeats it. A claim that cannot be traced is retracted, in plain words, instead of being carried forward.

The same problem produced a second habit. I told the assistant that "I don't know" and "I could not find this" are good answers. It should separate what a source says from what it infers, say what it did not read, and show me conflicts between sources instead of picking one quietly. A wrong assumption costs me far more time than a short "I'm not sure".

## The rule, and where it breaks

A summary is not a source. Each summary copies the one before it, so one wrong sentence travels as far as the session does.

The rule needs a raw log to check against. If your tool does not keep one, treat every claim that exists only in a summary as unverified, and ask the assistant to name the original message it came from. If it cannot name one, you have your answer.
