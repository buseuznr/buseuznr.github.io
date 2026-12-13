/* =====================================================================
   ORBIT QUEST — QUESTIONS
   This is the only file you need to change for new questions.

   • Each orbit is one column on the board.
   • Each orbit has exactly 3 cards: the 1st is worth 100, the 2nd 200, the 3rd 300.
   • You can have 4, 5 or 6 orbits.
   • Change only the text inside the quotes "…".
     If you need quotation marks inside a sentence, use ‘ ’ or “ ”.
   • Keep the commas at the end of each line.

   question → what the class sees on the card
   answer   → shown when you press Reveal
   note     → the short explanation under the answer
   colour   → the orbit colour (any colour code, e.g. "#38bdf8")
   ===================================================================== */

window.ORBIT_QUESTIONS = [

  {
    orbit: "Adjective or adverb?",
    colour: "#38bdf8",
    cards: [
      {
        question: "The soup tastes ___ . (delicious / deliciously)",
        answer:   "delicious",
        note:     "taste = linking verb → adjective."
      },
      {
        question: "She looked ___ at the stranger. (suspicious / suspiciously)",
        answer:   "suspiciously",
        note:     "look AT = an action (watch) → adverb. ‘She looked suspicious’ = she seemed."
      },
      {
        question: "The plan sounds ___ , but it was ___ explained. (good / well · bad / badly)",
        answer:   "good · badly",
        note:     "sounds = linking verb → adjective · explained (V3) → adverb."
      }
    ]
  },

  {
    orbit: "Confused pairs",
    colour: "#a78bfa",
    cards: [
      {
        question: "I’ve been feeling really tired ___ . (late / lately)",
        answer:   "lately",
        note:     "lately = recently."
      },
      {
        question: "This hotel is ___ recommended by travellers. (high / highly)",
        answer:   "highly",
        note:     "highly = very / with praise."
      },
      {
        question: "There was ___ any traffic, so we arrived ___ an hour early. (hard / hardly · near / nearly)",
        answer:   "hardly · nearly",
        note:     "hardly any = almost no · nearly = almost."
      }
    ]
  },

  {
    orbit: "Intensifiers",
    colour: "#f472b6",
    cards: [
      {
        question: "This phone is ___ cheaper than that one. (very / much)",
        answer:   "much",
        note:     "much / far / a lot + comparative. Never ‘very cheaper’."
      },
      {
        question: "Which one is WRONG? far better · a lot better · very better · rather better",
        answer:   "very better",
        note:     "‘very’ can’t go before a comparative: (very) much better ✅"
      },
      {
        question: "This is ___ the most difficult question in the test. (by far / far / much more)",
        answer:   "by far",
        note:     "by far + superlative."
      }
    ]
  },

  {
    orbit: "As … as",
    colour: "#34d399",
    cards: [
      {
        question: "Ali is taller than Can. → Can isn’t ___ Ali.",
        answer:   "as / so tall as",
        note:     "more … than → not as … as (reverse the people!)."
      },
      {
        question: "Rome is much more crowded than Verona. → Verona isn’t ___ Rome.",
        answer:   "nearly as crowded as",
        note:     "much more → not nearly as."
      },
      {
        question: "Nobody in the team runs as fast as Zeynep. → Zeynep runs ___ .",
        answer:   "faster than anyone else in the team",
        note:     "no one … as … as = superlative = faster than anyone else."
      }
    ]
  },

  {
    orbit: "Too / enough",
    colour: "#fbbf24",
    cards: [
      {
        question: "The coffee is very hot. I can’t drink it. → The coffee is ___ to drink.",
        answer:   "too hot (for me)",
        note:     "too + adjective + to V. No ‘it’ at the end!"
      },
      {
        question: "He isn’t old enough to drive. → He is ___ to drive.",
        answer:   "too young",
        note:     "not old enough = too young."
      },
      {
        question: "The box was so heavy that we couldn’t lift it. → The box was too ___ .",
        answer:   "heavy for us to lift",
        note:     "too … for sb to V · NOT ‘to lift it’."
      }
    ]
  },

  {
    orbit: "Fix the mistake",
    colour: "#fb923c",
    cards: [
      {
        question: "She speaks English very good.",
        answer:   "She speaks English very well.",
        note:     "speaks = action → adverb: well."
      },
      {
        question: "I want to drink cold something.",
        answer:   "I want to drink something cold.",
        note:     "adjective AFTER something / anything / nothing."
      },
      {
        question: "This exam is very easier than the last one.",
        answer:   "much / far / a lot easier",
        note:     "never ‘very’ + comparative."
      }
    ]
  }

];
