# Home hero polish

Approved 2026-12-17.

## Why
The hero should feel modern, in the spirit of Apple's iPhone product page, without losing the split layout the owner prefers. A full redesign (centred model picker on a counter) was tried and rejected: smaller images, a fixed "Seven" count and ordinary buttons.

## Keep
- Text left, three purifiers right (Aquatica, Brio, Atlas), at the current size
- Headline "Pure water, built like a premium purifier"
- Light and dark themes, everything below the hero

## Change
1. **No fixed count.** The subhead becomes "RO purifiers with up to 9 stages and Copper, Alkaline and Zinc, without the big-brand price. Buy, or rent from ₹499 a month, and we fit and service it." The secondary button reads "See the range". The business is not limited to seven models or one RO brand.
2. **Teal pill.** "Ask price on WhatsApp" is a fully rounded solid teal button that presses down slightly.
3. **Glassmorphism.** The secondary button is a frosted glass pill: translucent fill, backdrop blur, a bright hairline edge and a top highlight. A soft light pool sits behind the purifiers so the glass has something to blur.
4. **Shadow.** The soft contact shadow under the purifiers stays.
5. **Bring to front.** Tapping a back purifier, or swiping the cluster on a touch screen, brings it to the front. The three slide and resize into place in about 0.3s, the front at full brightness and the back pair dimmed. Back purifiers are buttons for keyboard users ("Bring Atlas to the front"). With reduced motion they swap without sliding.
6. **Phones.** The floating Enquire button becomes a teal glass pill and clears the iPhone home indicator (`env(safe-area-inset-bottom)`, `viewport-fit=cover`).

## Not doing
No model-name label on the image, no background scene, no other page or section changes.

## Approaches considered
- **A. Polish the split layout (chosen).** Smallest change, keeps what the owner liked.
- B. A full-width scene behind the hero so both buttons are glass over it. More Apple-like, riskier for text contrast.
- C. A plus a glass model label on the image. One more element in the hero.

## Calls left to the builder
- The swipe cycles the same three models, not the whole range
- The rotation order is a pure helper with a unit test
