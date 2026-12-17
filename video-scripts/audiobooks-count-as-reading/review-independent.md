# Independent review: "Do Audiobooks Count as Reading?"

Reviewed file: `video-scripts/audiobooks-count-as-reading/audiobooks-count-as-reading.md`
(The path given in the brief, `scratchpad/ab/draft.md`, does not exist. The project file matches the brief: 1,711 narration words, about 8:16 at 207 wpm.)

Reviewer did not edit the script.

## Summary

- One factual error that a viewer could catch: the 2022 review is described the wrong way round. It found **no reliable overall gap**, not "reading slightly ahead overall", and the "stories vs dense information" detail is not from that review. MUST FIX.
- The "So, does it count?" chapter half-delivers a verdict ("the research backs you up", "both definitions hold together") and favours the yes side, which weakens the open ending. MUST FIX.
- The chapter list and section timestamps were written for a 9:55 video. The narration runs about 8:16. MUST FIX before upload.
- The outro asks only for a subscribe. House rule is like + share + subscribe. The fix goes in the chapter before the final question.
- Balance overall is decent. Slight lean to the yes side in the edge cases (two of the three pressure the no side, and the dyslexia one is phrased as an emotional question) and in the closing chapter. The bike analogy leans a little toward the no side. Fixes below.
- Missing pieces a knowledgeable viewer would expect: the "is it cheating?" framing, audiobooks' origin as talking books for blind readers, and the mind-wandering/memory finding for listening.
- AI tells are light: no em dashes in the narration. There are a few "Case closed" / "None of that settles it. It just means..." patterns, one filler teaser, three sentences over 25 words, and some US-only wording ("first-grade", "report card").
- Consistency with past videos: grep for audiobook, reading comprehension, Simple View and listening comprehension across `video-scripts/*/*.md` found nothing. This is a new topic, so there is nothing to contradict.

All suggested changes together add about 40 to 60 words, which puts the script at roughly 8:28 to 8:33. That keeps it above 8:10. No change below leaves the script shorter than it is now.

---

## MUST FIX

### M1. The 2022 review is misreported (line 71, plus line 72 and the visual)

Clinton-Lisell's meta-analysis (Review of Educational Research, online Dec 2021, 46 studies, N = 4,687) found that **overall, reading and listening were not reliably different** (g = 0.07, p = .23). Reading came out ahead only (a) when reading was self-paced (g = 0.13, p = .049), and (b) on inferential/general comprehension questions (g = 0.36), with no difference on literal questions. I could not find a narrative-vs-expository result in that paper. That split appears to come from Clinton's 2019 *paper vs screen* meta-analysis, which is a different question.

Current:
> But not every result points the same way. A 2022 review that pooled dozens of studies found reading came out slightly ahead of listening overall. The gap was small. And it showed up mostly when readers could set their own pace, and it mostly disappeared for stories as opposed to dense information.

Replace with:
> But not every result points the same way. A 2022 review pooled forty-six of these studies. Overall, it didn't find a reliable gap between reading and listening. But reading did come out a little ahead in two situations. One was when readers could set their own pace. The other was on questions that asked people to work something out, rather than just recall a fact.

Current line 72:
> Put that together, and the picture is this. For a lot of material, especially narrative, adults understand about as much either way. For tricky, information-heavy text, print may give you a small edge, maybe because it's easier to slow down and go back.

Replace with:
> Put that together, and the picture is this. For a lot of material, adults understand about as much either way. When a text makes you work things out, print may give you a small edge, maybe because it's easier to slow down and go back.

Visual card: change to `2022 · REVIEW OF 46 STUDIES · NO RELIABLE GAP OVERALL · PRINT AHEAD WHEN SELF-PACED + ON "WORK IT OUT" QUESTIONS`.

### M2. "So, does it count?" undercuts the open ending (lines 99 to 101 and the visual)

Problems:
- "finishing an audiobook counts, and the research backs you up" gives the yes side a research endorsement. The previous chapter said the studies settle only the destination question.
- The no side gets "something else ... a real skill in its own right", which sounds like a consolation prize.
- "Both definitions hold together. They just answer different questions. Before you argue..., work out which question they're asking" is a verdict: it says the debate is only about words. That makes the final question ("what definition are you using?") feel already answered.
- The visual with two checkmarks ("AUDIO COUNTS" / "AUDIO IS LISTENING") reads as a ruling.

Replace lines 99 to 101 with (about the same length, and it includes the like + share + subscribe ask):
> So where does that leave us? If reading a book means taking in that book, following it and remembering it, the yes side has a strong case, and the comprehension studies give it real support. If reading means turning print into language yourself, the no side has a strong case too, and those same studies don't touch it. What the data can't settle is which of those meanings the word should carry when someone says "I read it." That's where you come in.
> And before you answer: if you enjoyed this, give it a like, share it with the friend you always argue with about books, and subscribe, because there are more arguments like this one coming.

Visual: two open scales, one per definition, each holding its own evidence card. No checkmarks and no "COUNTS" label. Put LIKE · SHARE · SUBSCRIBE chips under them.

Keep YOUR TURN as written, so the viewer question stays the last line.

### M3. Timestamps are for a 9:55 video; the narration runs about 8:16

The section headers (0:00 to 9:55) and the chapter list will be wrong in the YouTube description. These times are estimated from word counts at 207 wpm (the setup starts at about 0:18 and stays inside "Intro"). Re-time them against the real voiceover after edits. YouTube needs 0:00 first and chapters of at least 10 s:
```
0:00 Intro
0:44 Two meanings of one word
1:22 The case for yes
2:41 The case for no
3:56 The edge cases
4:49 What the comprehension studies found
5:52 The catch
6:34 What's different anyway
7:36 So, does it count?
8:05 Your turn
```
Note: "Your turn" at about 8:05 runs only about 11 s. That's fine for chapters, but recheck after the voiceover.

---

## SHOULD FIX

### S1. "Nothing is summarized or cut" is overstated (line 35)

Abridged audiobooks exist, so a viewer can fairly object.

Replace:
> Here's the strongest version of the yes side. An unabridged audiobook is the book. Same words, same order, same chapters. Nothing is summarized or cut. Abridged versions do exist, but they're labelled as abridged. If the author spent three pages building up to a twist, you sit through all three pages too.

### S2. Dyslexia edge case is loaded and gives the no side no reply (line 59)

"Does it seem right to say they didn't read it?" is an emotional appeal, not an argument. Two of the three edge cases already put pressure on the no side.

Replace:
> Now flip it. Someone with dyslexia finds decoding slow and tiring, so a long novel in print might take weeks of effort. With audio, they can take in the same book at the pace of the story. Many people would say they read it, and that supports the yes side. The no side would say they took in the whole book, and that's real, but the decoding was done by the narrator.

### S3. Missing: audiobooks began as an accessibility tool; the Augustine passage is long and only weakly supports the yes side (lines 38 to 39)

Talking books for blind readers were funded through the Library of Congress and made by the American Foundation for the Blind in 1934, on records (the first was reportedly *The Rime of the Ancient Mariner*). This is a strong yes-side point, and a knowledgeable viewer will expect it. The Augustine passage is about reading aloud *from print*, which is still decoding, so a no-sider could fairly say it doesn't help the yes case. Shorten it and keep it framed as "a reminder", as it is now.

Replace lines 38 to 39 with (about the same length):
> And there's an older point too. For most of history, lots of people met stories by hearing them, read aloud at home or told by a storyteller. Recorded books also started as an accessibility tool. In 1934, the first talking books for blind readers were made in the United States, on records. Even reading to yourself was often done out loud. Saint Augustine, writing about sixteen hundred years ago, thought it worth mentioning that the bishop Ambrose read silently, with his lips still. Historians argue about how unusual that really was. But it's a reminder that reading and listening haven't always been kept in separate boxes.

(This also replaces the 26-word sentence and the awkward spoken phrase "the late three hundreds".)

### S4. Missing: the mind-wandering and memory finding; the drift line puts the cause in the wrong place (line 89)

The script blames drifting mainly on multitasking. In Varao Sousa, Carriere and Smilek (Frontiers in Psychology, 2013), people sat in a lab with no multitasking. Listening still produced the most mind-wandering and the poorest memory, and reading aloud produced the least. A 2018 follow-up with audiobooks found inattention was similar in and out of the lab. This is also the retention difference a viewer would expect, and it gives the no side some evidence in the second half.

Replace:
> In print, you control the speed. You can stop on a hard sentence, look back a page, or skim a boring bit. With audio, it's easier to drift and miss a paragraph without noticing. In one 2013 lab study, people's minds wandered more while listening than while reading, and they remembered less afterwards. Doing something else at the same time, like driving or cooking, only adds to that.

Visual: change the caution tag to `MINDS WANDER MORE WHEN LISTENING (2013 LAB STUDY)`.

### S5. Missing: the "is it cheating?" framing (line 19)

This is how the question is usually asked in headlines and searches, and Willingham's best-known piece answers it directly.

Replace the second sentence of the setup:
> This argument turns up in book clubs, in comment sections, and on reading-challenge apps every January. Sometimes it's put as, is listening cheating? It usually goes nowhere, because people are using the same word for two different things.

Add `is listening to audiobooks cheating` to the tags.

### S6. The bike analogy leans toward the no side (line 80)

"That doesn't make cycling a kind of walking" is something everyone agrees with, so it lands as a point for the no side. Give the yes side its half of the analogy.

Replace:
> But that doesn't quite follow. Two people can end up in the same place by different routes. If you and a friend both arrive at the same restaurant, one walking and one on a bike, cycling still isn't a kind of walking. But nobody would say the cyclist didn't make it to dinner.

### S7. US-only wording (lines 26 to 27)

"first-grade teacher" and "school report card" are American. The narrator is British and the audience is mixed. "a biography of Lincoln" is fine, but a neutral name travels better.

Replace:
> When someone says "I'm reading a biography of Einstein," that's usually what they mean.

> That's the reading a teacher of six-year-olds means. It's the one that gets tested at school.

### S8. Title option 3 promises a verdict

"What the Research Actually Says" implies the research answers the question, which the video says it doesn't.

Replace option 3 with:
> Is Listening to an Audiobook Cheating? Both Sides, Fairly

### S9. Simple View definition puts "meaning" on the wrong side (line 47)

In the model, meaning belongs to language comprehension, not decoding. Researchers who know the model will notice.

Replace:
> One is decoding, which means recognizing printed words, turning the letters into the words they stand for.

---

## OPTIONAL

### O1. AI-pattern lines

- Line 79, a strawman set up and knocked down with "Case closed.":
  > And this is the complication. Some people take similar scores as the end of it: if listeners understand the book just as well, listening is reading.

  (Then S6 follows with "But that doesn't quite follow.")
- Line 92, the "None of that... It just means..." pattern:
  > So the two formats are good at slightly different things, and that still doesn't settle which one counts as reading.
- Line 50, a two-sentence dramatic closer:
  > On the no side, that gap is the decoding still being learned, and it's the part that listening doesn't practise.
- Line 61, a filler teaser. Make it concrete:
  > Next, what happens when researchers actually test listeners against readers.

### O2. Sentences over 25 words

- Line 91 (28 words):
  > The cognitive psychologist Daniel Willingham has written about this question. His view, roughly, is this. For a skilled adult reader, once the words are in your head, listening and reading use most of the same comprehension processes. He also says print helps more with hard texts. The differences he points to are the ones we just covered: who controls the pace, and how much the narrator's voice does for you.

  (This is also more faithful to Willingham, who says the two are roughly equal for easy texts and print has an advantage for hard ones.)
- Line 99: covered by M2.
- Line 39: covered by S3.

### O3. The 2016 study: who funded it

Rogowsky, Calhoun and Tallal (SAGE Open 2016, 91 adults, a chapter of *Unbroken*, tested right away and again two weeks later) was partly funded by Audible. Readers used e-text, not paper. A sceptical viewer may dig this up. A fair addition after line 69:
> The study was small, about ninety people, and partly funded by Audible, though the authors say the funder had no part in the design.

(Adds about 25 words. Only do this if the brief allows the extra length; it pushes the runtime up, not down.)

### O4. Smaller omissions you could mention in a pinned comment rather than the narration

- E-books and e-readers: everyone agrees they're reading, because you still decode. One line in Edge Cases would head off "what about Kindle?" comments.
- Listening at 1.5x or 2x speed: a common follow-up question.
- Read-along: a 2023 Clinton-Lisell follow-up found a small comprehension benefit from reading while listening, but only when the pace was set by the experimenter.

### O5. Hook tone

"Oh, you mean you *listened* to it" plus "Is that fair?" frames the no side as a bit of a pedant from the first ten seconds. Optional softer version:
> Then they say, "Oh, so you listened to it." Is that a fair distinction, or a snub?

---

## Framing check

- Title "The Case For, the Case Against, and the Catch" fits the content.
- The setup promises: yes case (kept), no case (kept), complication (kept, "The Catch"), question at the end (kept). The extra chapters (edge cases, what's different) fit the promise.
- The one break with the promise is the "So, does it count?" chapter, which drifts toward a verdict. Fixed by M2.

## Consistency with past videos

A grep of `H:/ClaudeStuff/3d-print-team/video-scripts/*/*.md` for audiobook, reading comprehension, Simple View and listening comprehension returned no matches outside this script. Nothing contradicts earlier videos.

## Sources checked

- Clinton-Lisell, "Listening Ears or Reading Eyes", Review of Educational Research (2021/2022): https://files.eric.ed.gov/fulltext/EJ1403866.pdf , https://commons.und.edu/ehb-fac/75
- Rogowsky, Calhoun & Tallal 2016, SAGE Open: https://journals.sagepub.com/doi/abs/10.1177/2158244016669550 ; Time coverage (funding, e-reader note): https://time.com/5388681/audiobooks-reading-books/
- Deniz et al. 2019 (Berkeley, semantic maps): https://www.bps.org.uk/research-digest/our-brains-represent-meaning-words-same-way-whether-we-read-them-or-hear-them
- Varao Sousa, Carriere & Smilek 2013: https://pmc.ncbi.nlm.nih.gov/articles/PMC3842750 ; 2018 follow-up: https://pmc.ncbi.nlm.nih.gov/articles/PMC6246756
- Willingham on audiobooks and "cheating": https://amp.cnn.com/cnn/2016/08/16/health/audiobooks-brain-cheating , https://www.psychologytoday.com/us/blog/friendly-interest/201812/why-listening-book-is-not-the-same-reading-it
- Talking books, 1934: https://www.loc.gov/nls/90th-anniversary/ , https://gizmodo.com/the-first-audiobooks-were-invented-for-blind-americans-1620940467
