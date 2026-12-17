---
description: Art direction, color roles, and shadcn/ui layout rules for a website
---

# Art direction

References: arnavmehta.com (crimson wordmark, extended type, white field) and arnavmehta.org (black field, dotted grid, a short line beside a flipping list).

Smart mix for an engineering portfolio: black field and dotted grid from arnavmehta.org, crimson `#CE1241` from arnavmehta.com, Aceternity motion, and one 3D gear.

## Where each effect goes

- Home: dotted background, the line "I measure", flip words, one rotating gear. The portfolio is one person. Do not write "we".
- Projects: 3D tilt cards. The photo is the proof. The tilt is the motion.
- Case study: sticky reading column beside the gear photo and the measured numbers.
- Resume: a compact grid of skills, not a second hero.
- Goals: a spotlight on the one thing due by May.

Do not stack a lamp, a globe, a marquee, and a shader on the same screen.

Use one mood for the whole site. Do not mix moods.

## Moods

- `instrument` is for engineering, labs, and measured work. Paper, ink, and one copper accent. Hairline rules. No gradients.
- `studio` is for art and exhibitions. Off-white field, black type, one blue accent. Large type, wide margins.
- `field` is for outdoor and product work. Warm sand, dark olive, one ochre accent.

## Color roles

Every palette has ink, paper, card, line, accent, accentInk, and muted.
Ink is text. Paper is the page. Card is a raised surface. Line is a border.
Accent is the only strong color. Use it on one primary action and small labels.
Muted is secondary text. Do not use accent for long paragraphs.

## Components

Map each section to shadcn/ui pieces:

- A page title and navigation use a header, not a hero illustration.
- A list of projects uses Card and Badge.
- A primary action uses Button.
- Facts in rows use a table.
- Do not add a component the plan did not name.

## Words

Do not rewrite the person's sentences to sound more artistic.
Color and components carry the design. The copy stays theirs.
