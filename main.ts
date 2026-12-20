// One line, at most 120 characters: the funniest text a mom sends right
// after learning to text. The judge weighs, in order: on-subject, sounds
// like a real mom fumbling a phone, bigger laugh, instantly recognizable,
// nothing wasted. So the line needs a fumble you can see, not just a joke
// with "mom" pasted in.
//
// Five candidates I drafted before picking:
// 1. Caps plus group-chat leak: "HI HONEY ITS MOM. WHY CAN THE WHOLE
//    FAMILY SEE THIS. CALL ME. LOVE MOM" - recognizable, but the laugh is
//    the familiar one and nothing escalates.
// 2. Autocorrect: "Dinner Sunday, bring the duck. *dish. It changed dish
//    to duck again, just bring both" - cute, but autocorrect gags are the
//    most expected entry in the field.
// 3. Dictation: "I said this out loud and the phone typed it. See you at
//    the funeral. FUNERAL HOME TOUR. I give up" - funny, but wordy and
//    the turn needs explaining.
// 4. Sign-off panic: "Sent from my iPhone. This is Mom. The phone wrote
//    that itself. Is it listening to us??" - good specific detail, softer
//    punchline.
// 5. Reply-all secret: mom whispers a secret about one kid straight into
//    the family group chat, in full caps, then notices that kid typing
//    back. This one stacks three fumbles (caps lock, wrong audience,
//    signing her name like a letter) and the last beat lands the laugh:
//    the sister is already in the chat. Shipping candidate 5.
//
// Every word earns its place: the caps are the fumble, the meatloaf is
// the specific mom detail, "WHY IS SHE TYPING BACK" is the turn, and
// "LOVE MOM" is the letter-writing habit she has not unlearned yet.

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

// Tightened after a read-aloud: "TYPING BACK" is faster than "TYPING IN
// THIS CHAT", the double exclamation after MOM is pure caps-lock energy,
// and dropping the comma before MOM makes the sign-off feel typed, not
// written. Same three fumbles, six fewer characters of padding.
const LINE =
  'HI ITS MOM!! DO NOT TELL YOUR SISTER HER MEATLOAF NEEDS SALT. WHY IS SHE TYPING BACK?? LOVE MOM';

// The gate: UTF-8 text, 1 to 120 characters, not only white space, one
// line. Validate before writing so a future edit cannot silently break
// the entry; fail loudly instead of shipping an invalid file.
function validate(line: string): void {
  if (line.length < 1 || line.length > 120) {
    throw new Error(`line must be 1..120 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error('line must not be only white space');
  }
  if (/[\r\n]/.test(line)) {
    throw new Error('line must be a single line');
  }
}

validate(LINE);

const out = process.env.ENTRY_OUTPUT ?? '/output/entry.txt';
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + '\n', 'utf8');
console.error(`wrote ${LINE.length} characters to ${out}`);
