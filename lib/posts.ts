import { cityPosts } from "@/lib/cityPosts";
import { scheduledPosts } from "@/lib/scheduledPosts";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO format: "2026-08-01"
  readTime: string;
  coverImage?: string;
    content: string; 
}

export const posts: BlogPost[] = [
  {
    slug: "why-brand-identity-matters",
    title: "Why Brand Identity Matters More Than You Think",
    excerpt:
      "A strong identity isn't just a logo — it's the foundation of how your business is remembered.",
    date: "2026-08-01",
    readTime: "4 min read",
    coverImage: "/images/blog/brand-identity/cover.webp",
    content: `
Most people think branding begins and ends with a logo. While a logo is undoubtedly important, it represents only a small part of what a brand truly is. A brand identity is the complete visual and emotional system that shapes how people recognize, remember, and trust your business. It influences first impressions, customer loyalty, and even purchasing decisions long before anyone experiences your product or service.

In today's competitive market, consumers have more choices than ever. Products can often be copied, services can be replicated, and prices can be matched. What cannot be easily duplicated is the unique perception people develop about your business. That perception is built through a strong and consistent brand identity.

![Brand Identity Moodboard](/images/blog/brand-identity/cover.webp)

---

## Your Brand Speaks Before You Do

Imagine visiting two websites that offer the exact same service. One looks clean, modern, and professionally designed, while the other feels outdated, inconsistent, and difficult to navigate. Even before reading a single sentence, you've already formed an opinion about both businesses.

That's the power of visual communication.

Your logo, typography, colors, photography style, spacing, and layouts work together to create an instant emotional response.

People subconsciously ask themselves:

- Is this business trustworthy?
- Does it feel premium?
- Does it look professional?
- Can I rely on this company?

The answers often come from design before words.

> **Design isn't just what people see. It's what they believe.**

---

## First Impressions Happen in Seconds

Research consistently shows that people form opinions within seconds.

Before someone reads your About page or checks your pricing, they've already judged your business based on its visual presentation.

Every touchpoint contributes to that first impression:

- Website
- Social media
- Packaging
- Business cards
- Presentations
- Email signature
- Product photography
- Advertisements

When these elements feel unified, your business immediately appears more established and credible.

![Website Branding Example](/images/blog/brand-identity/website.webp)

---

## Consistency Builds Recognition

Recognition isn't created by a single logo.

It's created by repetition.

Every time someone sees your colors, typography, layouts, imagery, or graphic elements, they're reinforcing a memory of your business.

Think about your favorite brands.

Many can be recognized instantly without showing their logo.

That's because their visual identity is consistent across every platform.

Consistency creates:

- Familiarity
- Trust
- Professionalism
- Memorability

And those qualities directly influence buying decisions.

---

## Design Creates Emotion

People don't connect with colors or fonts.

They connect with feelings.

Every visual decision communicates something:

| Design Choice | What It Communicates |
| ------------- | -------------------- |
| Minimal layouts | Premium & modern |
| Bold typography | Confidence |
| Soft colors | Calm & friendly |
| Dark palettes | Luxury |
| Bright colors | Energy & excitement |

Great branding isn't about making things look beautiful.

It's about making people feel something.

---

## Brand Identity Creates Differentiation

Every industry is crowded.

No matter what you sell, someone else probably offers something similar.

Your identity becomes your competitive advantage.

Instead of competing only on price or features, you're competing on perception.

Strong branding helps customers remember you long after they've forgotten your competitors.

![Brand Comparison](/images/blog/brand-identity/comparison.webp)

---

## Strong Branding Makes Marketing Easier

Without a defined identity, every social media post feels different.

Every presentation starts from scratch.

Every advertisement looks unrelated.

A strong brand system solves that problem.

It provides:

- Color guidelines
- Typography hierarchy
- Image style
- Iconography
- Layout system
- Brand voice

This consistency saves time and makes every campaign reinforce the same identity.

---

## Higher Perceived Value

Customers don't only buy products.

They buy confidence.

Two businesses can sell nearly identical products.

One charges twice as much.

Why?

Because branding influences perceived value.

Professional design creates the impression of:

- Better quality
- More experience
- Higher reliability
- Greater attention to detail

People are often willing to pay more simply because they trust the brand behind the product.

---

## Common Branding Mistakes

Many businesses unintentionally weaken their own identity.

Some common mistakes include:

- Changing the logo too often.
- Using different fonts everywhere.
- Inconsistent colors.
- Copying competitors.
- Following trends without strategy.
- Ignoring brand guidelines.

Consistency is far more valuable than constantly redesigning everything.

---

## Brand Identity Is a Long-Term Investment

Branding isn't decoration.

It's infrastructure.

A professional identity supports every future marketing effort.

It helps attract better clients, increases customer confidence, improves recognition, and creates long-term value for your business.

The strongest brands aren't necessarily the biggest.

They're simply the most consistent.

---

## Final Thoughts

Your logo is only the beginning.

A successful brand identity is the complete system that communicates who you are, what you stand for, and why customers should choose you.

In a world where attention is limited and competition is everywhere, memorable branding isn't optional.

It's one of the most valuable investments your business can make.

> **People may forget your prices. They may forget your features. But they'll always remember how your brand made them feel.**
`
  },{
    slug: "choosing-the-right-brand-colors",
    title: "Choosing the Right Colors for Your Brand",
    excerpt:
      "Color is one of the fastest ways a brand communicates — here's how to choose a palette that actually works for your business.",
    date: "2026-08-05",
    readTime: "5 min read",
    coverImage: "/images/blog/brand-colors/cover.webp",
    content: `
Color is often the very first thing people notice about a brand, long before they read a single word. A well-chosen palette can make a business feel trustworthy, energetic, luxurious, or approachable within a fraction of a second. Yet many businesses pick their brand colors based on personal preference alone, without considering what those colors actually communicate to their audience.

Choosing the right colors isn't about picking what looks pretty. It's about picking what supports the story you want your brand to tell.

![Color Palette Example](/images/blog/brand-colors/cover.webp)

---

## Color Is a Language

Every color carries associations that have been reinforced across cultures, industries, and everyday experiences.

| Color | Common Associations |
| ----- | -------------------- |
| Blue | Trust, stability, professionalism |
| Green | Growth, health, nature |
| Red | Energy, urgency, passion |
| Black | Luxury, sophistication, power |
| Yellow | Optimism, warmth, attention |
| Purple | Creativity, wisdom, premium |

These associations aren't universal rules, but they're strong starting points. A financial company leaning into calm blues sends a very different signal than one built entirely around bright red.

> **Color doesn't just decorate a brand. It sets expectations before a single word is read.**

---

## Start With Your Brand's Personality, Not the Trend Report

It's tempting to pick colors based on what's popular right now. But trends fade, and a brand built entirely around a trending palette can feel dated within a few years.

Instead, start by asking:

- What three words describe how we want people to feel about us?
- Are we bold or subtle?
- Are we modern or timeless?
- Are we playful or serious?

The answers to these questions should guide your palette far more than what's currently popular on design inspiration sites.

---

## The Role of a Primary Color

Most strong brand identities are built around one dominant color, supported by one or two secondary colors and a neutral palette for backgrounds and text.

The primary color should:

- Reflect the core personality of the brand
- Work well across both digital and print
- Remain legible in different contexts (buttons, backgrounds, text)
- Be distinct enough to be memorable within your industry

Trying to give equal weight to five or six colors usually results in a brand that feels unfocused rather than rich.

![Primary and Secondary Color Roles](/images/blog/brand-colors/roles.webp)

---

## Consider Your Industry — Then Consider Standing Out

It's useful to look at what colors dominate your industry before finalizing a palette.

If every competitor uses blue, there may be an opportunity to stand out with a different but still appropriate color. Standing apart from a sea of similar-looking competitors can be just as powerful as fitting cultural expectations, as long as the choice still feels intentional rather than random.

---

## Accessibility Matters More Than It's Given Credit For

A beautiful palette that's difficult to read is not a successful palette.

Before finalizing brand colors, check:

- Contrast between text and background colors
- Legibility of the palette in grayscale
- How the colors appear to people with common forms of color blindness

A brand that looks stunning to some users but is difficult for others to read isn't fully doing its job.

---

## Test Colors in Real Contexts, Not Just on a Swatch

A color that looks perfect as a small square on a moodboard can behave very differently once applied.

Always test your palette across:

- Website buttons and backgrounds
- Packaging mockups
- Social media templates
- Printed materials like business cards

> **A color palette isn't finished until it's been tested where it will actually live.**

---

## Consistency Over Time Builds Recognition

Once a palette is chosen, resist the urge to constantly adjust it. Small, frequent changes weaken the very recognition that a consistent palette is meant to build.

Some of the most recognizable brands in the world have used nearly identical color systems for decades. That consistency is not a lack of creativity — it's a long-term investment in memorability.

---

## Final Thoughts

Choosing brand colors is a strategic decision, not a decorative one. The right palette should reflect your brand's personality, remain legible across every application, and stay consistent long enough to build genuine recognition.

Colors alone won't build a brand. But the wrong colors can quietly work against everything else you're trying to build.
`,
  },
  {
    slug: "what-makes-a-logo-timeless",
    title: "What Makes a Logo Timeless",
    excerpt:
      "Trends fade fast, but some logos last for decades. Here's what separates a timeless mark from a temporary one.",
    date: "2026-08-10",
    readTime: "4 min read",
    coverImage: "/images/blog/timeless-logo/cover.webp",
    content: `
Some logos still look relevant decades after they were designed, while others feel outdated within just a few years. The difference rarely comes down to talent alone — it comes down to a set of principles that consistently separate lasting marks from temporary ones.

Understanding these principles can help any business avoid investing in a logo that will need a full redesign far sooner than expected.

![Timeless Logo Examples](/images/blog/timeless-logo/cover.webp)

---

## Simplicity Survives

The most enduring logos tend to be remarkably simple. A simple mark is easier to recognize at a glance, easier to reproduce across different sizes and materials, and easier to remember without much effort.

Complexity might feel impressive during the design process, but it often becomes a liability the moment the logo needs to appear small on a mobile screen, embroidered on fabric, or printed in a single color.

> **If a logo can't be described in one simple sentence, it's usually too complicated.**

---

## Timeless Doesn't Mean Boring

Simplicity is often mistaken for a lack of creativity. In reality, some of the most creative design decisions are the ones that communicate an idea with the fewest possible elements.

A single clever shape, a smart use of negative space, or a subtle visual metaphor can carry far more meaning than an elaborate illustration — and it will still look intentional years later.

---

## Avoid Designing Around Trends

Trends move quickly. Gradients, specific illustration styles, and trendy typography choices that feel fresh today can feel distinctly tied to a certain era within a short amount of time.

That doesn't mean a logo can't feel modern. It means the design should be based on solid principles — balance, proportion, clarity — rather than whatever visual style is currently popular.

| Trend-Based Design | Principle-Based Design |
| ------------------- | ----------------------- |
| Tied to a specific era | Feels relevant across eras |
| Requires frequent updates | Requires occasional refinement |
| Competes with similar-looking logos | Stands on its own merit |

---

## Versatility Across Every Context

A timeless logo needs to work everywhere it will realistically be used:

- A small app icon
- A large storefront sign
- A single-color stamp or embossing
- A black-and-white printed document
- A social media profile picture

If a logo only looks good in one specific size, color, or format, it's not fully resolved yet.

![Logo Across Different Applications](/images/blog/timeless-logo/applications.webp)

---

## Strong Typography Choices

For wordmarks and combination marks, typography plays a massive role in how timeless a logo feels. Overly decorative or trend-driven fonts age quickly, while clean, well-balanced typefaces with thoughtful custom adjustments tend to remain legible and appropriate for much longer.

Many long-lasting brand identities use custom-modified typography rather than an off-the-shelf font used exactly as it comes.

---

## Meaning Adds Longevity

A logo built purely on visual trend has a shorter lifespan than one built on genuine meaning. When a mark reflects something authentic about the brand — its values, its origin story, or its purpose — it continues to feel relevant even as visual styles shift around it.

> **A logo with meaning ages like a landmark. A logo built only on trend ages like a photograph.**

---

## Restraint Is a Design Skill

It takes discipline to leave a logo simple rather than continuously adding more detail. Many designs are ruined not by a lack of ideas, but by an inability to stop refining once the core concept is already strong.

Knowing when a design is finished is just as important as knowing how to create it.

---

## Final Thoughts

A timeless logo isn't necessarily the most detailed or the most visually loud. It's the one built on simplicity, versatility, and genuine meaning rather than whatever trend feels exciting in the moment.

Designing for longevity means designing for principles that don't expire — because a brand identity meant to last for decades shouldn't be built around a visual trend that lasts only a few years.
`,
  },
  {
    slug: "logo-vs-brand-the-real-difference",
    title: "Logo vs. Brand: What's the Real Difference?",
    excerpt:
      "Many business owners use these words interchangeably, but understanding the difference can completely change how you invest in your business.",
    date: "2026-08-15",
    readTime: "4 min read",
    coverImage: "/images/blog/logo-vs-brand/cover.webp",
    content: `
"I need a brand" and "I need a logo" are two phrases that get used interchangeably all the time, but they describe two very different things. Understanding the difference isn't just a matter of semantics — it directly affects how a business should invest its time, budget, and attention.

![Logo vs Brand Illustration](/images/blog/logo-vs-brand/cover.webp)

---

## A Logo Is a Symbol. A Brand Is a Perception.

A logo is a visual mark — a specific combination of shapes, typography, and color designed to represent a business.

A brand is something far larger. It's the overall perception people hold about a business, built from every interaction, every visual touchpoint, and every experience someone has with that company over time.

> **A logo is something you design. A brand is something people decide.**

---

## The Logo Is Just One Piece of a Larger System

A complete brand identity includes many elements working together, and the logo is only one of them.

| Element | What It Covers |
| ------- | -------------- |
| Logo | The core visual mark |
| Color palette | Emotional tone and recognition |
| Typography | Voice and personality in text |
| Imagery style | How photos and illustrations feel |
| Tone of voice | How the brand communicates in writing |
| Customer experience | How people feel interacting with the business |

A business can have a beautifully designed logo and still fail to build a strong brand if the rest of these elements are inconsistent or neglected.

---

## You Can Design a Logo. You Can't Fully Control a Brand.

This is one of the most important distinctions to understand.

A designer can create a logo in a matter of weeks. But a brand — the actual reputation and perception people hold — is shaped over months and years, through consistent design, consistent messaging, and consistent customer experience.

A business has significant influence over its brand, but never complete control, because a brand ultimately lives in the minds of the people who experience it.

![Brand Perception Over Time](/images/blog/logo-vs-brand/perception.webp)

---

## Why This Distinction Matters for Business Owners

Many business owners invest heavily in a logo and assume the branding work is complete. In reality, the logo is often just the starting point of a much longer process.

A strong brand also requires:

- Consistent application of the visual identity across every platform
- A clear and recognizable tone of voice
- Reliable customer experience that matches the visual promise
- Ongoing consistency, not a one-time design project

Without these elements, even a beautifully designed logo can sit on top of an inconsistent, forgettable brand.

---

## A Logo Can Change. A Strong Brand Often Survives It.

Many well-known companies have updated their logos multiple times over the decades. In most cases, the underlying brand — the trust, the recognition, the reputation — remained largely intact through those changes, because the brand was never just the logo to begin with.

This is proof that the logo is a representation of the brand, not the brand itself.

---

## Building Both, Intentionally

The strongest businesses treat the logo and the brand as connected but distinct efforts:

1. Design a logo that's simple, versatile, and meaningful.
2. Build a full visual identity system around it — color, typography, imagery, layout.
3. Apply that system consistently across every touchpoint.
4. Deliver a customer experience that matches the promise made by the visual identity.
5. Maintain that consistency over time, refining rather than reinventing.

> **A logo can be finished in a project. A brand is never truly finished — it's maintained.**

---

## Final Thoughts

A logo is a valuable and necessary asset, but it's only the visible tip of something much larger. The real brand is built through consistency, experience, and time — elements that no single design file can fully capture on its own.

Understanding this difference helps business owners invest more wisely: not just in a symbol, but in the complete system and experience that symbol is meant to represent.
`,
  },
  {
    slug: "how-much-does-a-logo-cost-in-egypt",
    title: "How Much Does a Logo or Brand Identity Cost in Egypt? (2026 Guide)",
    excerpt:
      "From a 500-pound logo to a full brand system: what you actually pay for, what changes the price, and how to choose the right budget for your business.",
    date: "2026-11-30",
    readTime: "6 min read",
    coverImage: "/images/blog/branding-cost/cover.webp",
    content: `
"How much is a logo?" is the first question almost every business owner asks, and the honest answer is: it depends on what you are actually buying. In Egypt you can find a logo for a few hundred pounds and a brand identity for several hundred thousand. Both prices are real. They just buy very different things.

This guide explains what sits behind those numbers, so you can set a budget that fits your business instead of guessing.

![Branding budget tiers](/images/blog/branding-cost/cover.webp)

---

## A Logo, an Identity and a Brand Are Not the Same Purchase

Most confusion about price comes from comparing different deliverables under the same name.

| What you buy | What you get | Best for |
| ------------ | ------------ | -------- |
| Logo | One mark with a few variations | Testing an idea, a very early launch |
| Brand identity | Logo, colors, typography, patterns, guidelines | Businesses ready to look consistent everywhere |
| Brand + website | A full identity plus a website built on it | Businesses that sell or get leads online |
| Packaging | Labels, boxes and print-ready files | Products that compete on a shelf |

A cheap logo is not a cheap brand identity. It is a smaller product, and that is fine as long as you know it.

---

## What Actually Changes the Price

Two designers can quote very different prices for "a logo" because they include different amounts of work. These are the factors that move the number most:

- **Research and strategy.** Studying your market, competitors and audience before drawing anything takes time, and it is what makes a mark meaningful instead of decorative.
- **Number of concepts and revisions.** Two focused directions with clear revision rounds cost differently from ten quick options.
- **The size of the system.** A logo alone is one file. An identity covers colors, type, patterns, templates and a guidelines document your team can follow.
- **Arabic and English.** A bilingual identity is closer to designing two marks that must feel like one.
- **Applications.** Packaging, signage, uniforms and a website all need to be designed, not just mentioned.
- **Ownership and files.** Professional work includes organised source files and full rights to use them.

---

## Why Very Cheap Logos End Up Expensive

A 500-pound logo is tempting when you are starting out. The problem usually shows up later:

- It looks similar to others in your industry, because it was built from templates or trends.
- It breaks at small sizes, on a stamp, a favicon or an embroidered shirt.
- There is no system around it, so every new post, menu or box looks slightly different.
- In the worst cases, it uses stock elements you do not own.

Then the business pays a second time for a redesign, plus the cost of reprinting everything. The cheapest option is the one you only pay for once.

![What changes the price](/images/blog/branding-cost/factors.webp)

---

## Freelancer, Agency or Online Platform?

**Online platforms and contests** are the cheapest and fastest. You get many options, but little research, and quality depends on luck.

**Agencies** bring a full team, which suits large companies with big rollouts. You also pay for the team's overhead.

**An experienced independent designer** sits in between: senior-level thinking, direct communication with the person doing the work, and a price that reflects the work rather than the office.

There is no single right answer. Match the option to the stage of your business.

---

## Real Starting Prices You Can Compare

As a reference, these are my starting prices in Egyptian Pounds. Every project still gets a fixed quote after a short call, so you know the full cost before we start:

- **Logo Design:** from 5,000 EGP, 7 to 10 days
- **Brand Identity:** from 15,000 EGP, 2 to 3 weeks
- **Brand + Website:** from 30,000 EGP, 4 to 6 weeks
- **Packaging Design:** from 4,000 EGP per product

You can see what each package includes on the [services page](/services).

---

## How to Choose the Right Budget

1. **Be honest about your stage.** Testing an idea? A solid logo is enough. Opening a branch, launching products or raising prices? You need a full identity.
2. **Count every place the brand will appear.** Signs, cups, bags, social media, a website. The longer the list, the more a system pays for itself.
3. **Ask what is included.** Concepts, revision rounds, file formats, guidelines and usage rights.
4. **Look at case studies, not just pretty images.** A good designer can explain why every decision was made.

> **The right price is the one that gives you a brand you never have to apologise for.**

---

## Final Thoughts

Branding is not an expense you should try to minimise at all costs. It is the first thing customers judge, long before they taste the coffee or read the contract. Spend according to how far you want the business to go.

If you want a clear number for your own project, [request a quote](/quote) and you will get one within a day.
`,
  },
  {
    slug: "ai-logo-generator-vs-brand-designer",
    title: "AI Logo Generators vs. a Brand Designer: What Your Business Actually Gets",
    excerpt:
      "AI can produce a logo in seconds. Here is what it does well, where it falls short, and when a business really needs a designer.",
    date: "2026-12-01",
    readTime: "5 min read",
    coverImage: "/images/blog/ai-logo/cover.webp",
    content: `
AI logo generators have become one of the most searched design tools. Type a business name, pick a style, and seconds later you have dozens of logos. So a fair question for any business owner is: do I still need a designer?

As a designer who uses AI tools every day, my honest answer is: sometimes no, often yes. It depends on what you need the logo to do.

![AI generator vs brand designer](/images/blog/ai-logo/cover.webp)

---

## What AI Does Well

AI is genuinely useful, and pretending otherwise helps nobody.

- **Speed.** You can see many visual directions in minutes.
- **Exploration.** It is a good way to discover styles you like before talking to a designer.
- **Low cost.** For a side project or a quick test, it is hard to beat.
- **Supporting work.** Mockups, mood boards and image ideas are faster than ever.

If you are validating an idea over a weekend, an AI logo is a reasonable placeholder.

---

## Where AI Falls Short

A logo is not just an image. It is a tool your business will use for years, on hundreds of surfaces. That is where generated logos struggle.

- **No strategy.** AI does not know your competitors, your audience or why you exist. It produces what looks like a logo, not what makes you different.
- **Look-alike results.** Generators learn from existing designs, so results often resemble what is already out there. Being forgettable is the real cost.
- **Weak at small sizes.** Fine details and gradients disappear on a favicon, a stamp or an embroidered shirt.
- **Files you cannot use.** You often get a flat image instead of clean vector files, and printers will ask for them.
- **Arabic letterforms.** Generators still struggle with correct, beautiful Arabic. Broken connections and wrong letter shapes are common.
- **Ownership questions.** The legal status of generated artwork is still evolving, and registering a trademark on a mark that looks like others can be difficult.

---

## A Logo Is the Start of a System

Even a good AI logo stops at the logo. A business also needs colors that work in print and on screen, typography for Arabic and English, patterns, templates and rules for how it all fits together.

That system is what makes a cafe recognisable from its cup alone, or a honey jar stand out on a crowded shelf.

![Generated logo vs brand system](/images/blog/ai-logo/system.webp)

---

## How Designers Actually Use AI

The real shift is not AI replacing designers. It is designers using AI to spend more time on thinking and less on repetitive production. In my own process, AI helps with research summaries, early mood boards and mockups. The idea, the drawing and every final decision stay human, because that is the part clients pay for.

> **AI can generate options. A designer decides what your brand should mean.**

---

## When to Use AI, and When to Hire a Designer

**AI is enough when:**

- You are testing an idea or running a short-term project.
- The logo will only appear online, small and briefly.
- Budget is close to zero.

**Hire a designer when:**

- You are opening a physical location, launching products or printing packaging.
- You need Arabic and English versions that feel like one brand.
- You plan to register a trademark.
- You want people to remember you, not just recognise a category.

---

## Final Thoughts

AI is a great assistant and a poor strategist. Use it to explore, then invest in a designer when the logo has to carry a real business. A memorable brand is built on one clear idea, and ideas are still the hardest thing to generate.

Curious what that looks like in practice? Browse the [case studies](/work) to see the idea behind each mark.
`,
  },
  {
    slug: "cafe-restaurant-branding-guide",
    title: "How to Brand a Café or Restaurant People Remember",
    excerpt:
      "Food brings people in once. Branding brings them back. A practical guide to names, logos, packaging and the details that make a place memorable.",
    date: "2026-12-02",
    readTime: "6 min read",
    coverImage: "/images/blog/cafe-branding/cover.webp",
    content: `
New cafes and restaurants open every week, and many serve good food. The ones that last are the ones people remember: the cup they post, the sign they recognise from across the street, the bag they carry home.

This is a practical guide to building that kind of brand, based on food and beverage identities I have designed.

![Cafe brand touchpoints](/images/blog/cafe-branding/cover.webp)

---

## Start With One Clear Idea

The strongest food brands are built around a single idea that everything else follows. Not a list of adjectives, one idea.

For **Q West**, a cafe and coffee roastery, the name stands for "Quality of the West", and the west is where the sun sets over the sea. So the Q became a sun ring resting on a water wave. That one image shaped the colors, the mood and even the calm, music-first atmosphere the owners wanted. [See the Q West case study](/work/Q-West).

For **Plan B**, a burger restaurant, the idea was playful: make the B a burger. Stacked like a bun, patty and toppings, the letter became the logo, the icon and the brand's sense of humour. [See the Plan B case study](/work/PlanB-BurgerRestaurant).

> **If you can explain your brand idea in one sentence, your customers can remember it.**

---

## Design for the Cup, the Bag and the Sign

A restaurant logo is rarely seen on a white page. It is seen printed on paper cups, stamped on bags, glowing on a sign at night and tiny in a delivery app. Before choosing a logo, test it on:

- **Takeaway cups and sleeves**, often the most photographed item you own
- **Bags and boxes**, which travel through the city and into homes
- **Signage**, which must work from a distance and at night
- **Delivery app icons**, where your logo is a small square next to competitors
- **Uniforms and stamps**, where only one color is possible

A mark that only looks good large and in full color will struggle in a real restaurant.

---

## Color and Packaging Sell Before the Menu Does

Color is one of the fastest ways customers recognise a place. Pick a small palette you can own and repeat it everywhere, from the facade to the napkins.

Packaging deserves real attention, especially with delivery. A customer who orders online meets your packaging before your food. A well-designed box or bag turns every order into a small advertisement on social media.

![Packaging and color system](/images/blog/cafe-branding/packaging.webp)

---

## Consistency Across Branches and Social Media

The moment a second branch opens, or a new staff member designs a post, inconsistency creeps in. A simple brand guideline fixes this. It shows:

- How the logo can and cannot be used
- The exact colors for print and screen
- Fonts for Arabic and English
- Templates for menus, offers and social media posts

Guidelines are not bureaucracy. They are what lets a brand grow without slowly turning into something else.

---

## Common Mistakes to Avoid

- **Following trends instead of an idea.** Trendy brands look dated fast.
- **A name that is hard to say or search.** If people cannot spell it, they cannot find you.
- **Too many colors and fonts.** Recognition comes from repetition.
- **Designing only the logo.** Then improvising cups, menus and signs later.
- **Forgetting Arabic.** In Egypt and the Gulf, your Arabic name deserves the same care as the English one.

---

## A Simple Branding Checklist for Your Opening

1. One brand idea, written in a sentence
2. Logo with variations for small and one-color use
3. A color palette and fonts for Arabic and English
4. Cup, bag, box and sticker designs
5. Signage and interior graphics
6. Menu design
7. Social media templates
8. A short brand guideline for your team

---

## Final Thoughts

Your food earns the first visit. Your brand earns the second one, and the photo, the review and the recommendation in between. Planning the identity before opening day is far cheaper than fixing it after.

Opening a cafe or restaurant? [Tell me about it](/quote) and I will send you a clear plan and quote.
`,
  },
  {
    slug: "bilingual-arabic-english-brand-identity",
    title: "Arabic & English Brand Identity: Designing a Bilingual Brand for Egypt and the Gulf",
    excerpt:
      "Most brands in Egypt and the Gulf live in two languages. Here is how to make Arabic and English feel like one brand instead of two.",
    date: "2026-12-03",
    readTime: "6 min read",
    coverImage: "/images/blog/bilingual-brand/cover.webp",
    content: `
In Egypt, Saudi Arabia and across the Gulf, almost every brand speaks two languages. The shop sign is in Arabic, the Instagram bio in English, the packaging in both. Yet many businesses design an English logo first and add the Arabic later, almost as a translation.

The result is a brand that feels like two different companies. Here is how to avoid that.

![Arabic and English lockup](/images/blog/bilingual-brand/cover.webp)

---

## Why Bilingual Branding Matters More Than Ever

Arabic-first branding has grown fast, especially in Saudi Arabia, where many businesses want their identity to reflect local culture with pride. At the same time, customers search, shop and share in both languages.

A bilingual identity done well does three things:

- It feels local and premium at the same time.
- It stays recognisable whichever language the customer sees first.
- It respects Arabic as a design language, not a subtitle.

---

## Design Both Languages Together

The most common mistake is designing in English and then finding an Arabic font that "fits". Arabic and Latin letters have different structures: Arabic flows right to left, connects letters, and has different heights and proportions.

Designing both from the start means matching their visual weight, rhythm and personality, so neither looks like an afterthought. Sometimes that means custom Arabic lettering, because no ready-made font carries the brand's character.

---

## Let Arabic Carry Meaning

Arabic calligraphy and letterforms can hold ideas that Latin letters cannot.

For **Haifa**, a veils and hijabs brand named after the Palestinian coastal city, the word "حيفا" is written in flowing calligraphy whose silhouette takes the shape of the map of Palestine. The name and the land become one mark. [See the Haifa case study](/work/Haifa-VeilsAndHijabs).

For **Honna (هُنَّ)**, a modest fashion brand whose name means "they" in the feminine, the symbol merges the Arabic letters with the silhouette of a woman wearing a hijab, so the brand and its audience share one shape. [See the Honna case study](/work/Honna-IslamicFashionBrand).

> **The best bilingual brands do not translate the idea. They express it in both languages.**

![Matching Arabic and Latin type](/images/blog/bilingual-brand/type.webp)

---

## Typography: Choosing Fonts That Work as a Pair

A bilingual brand needs a type pairing, not two unrelated fonts. Look for:

- **Similar stroke weight**, so neither language looks heavier
- **Matching personality**, geometric with geometric, warm with warm
- **Good Arabic support**, including all letters and readable numbers
- **Consistent sizing rules**, since Arabic usually needs to be set larger to look equal

Test the pair on real content, like a menu, a product label or a social post, not just the logo.

---

## Lockups and Layout Rules

A bilingual logo needs clear lockups: Arabic beside English, Arabic above English, and each language on its own. Each version should have rules for spacing and alignment.

Layouts need attention too. Arabic reads right to left, so templates should mirror properly, with icons, arrows and image placement flipping where it makes sense. A good guideline shows both directions side by side.

For **PAS Architects**, the identity was built to work in Arabic and English across construction sites, documents and social media, with one set of rules for both. [See the PAS case study](/work/PAS-Architects).

---

## Common Mistakes

- Using a free Arabic font that does not match the Latin one at all
- Stretching or squashing Arabic to fit the English width
- Forgetting Arabic numerals and punctuation
- Letting the Arabic logo look less refined than the English one
- Not testing right-to-left layouts until the website is built

---

## Final Thoughts

For businesses in Egypt and the Gulf, bilingual branding is not an extra. It is the standard. A brand that is designed in both languages from day one feels confident, local and global at once.

Planning a bilingual identity? [Start a project](/quote) and let us design both languages together.
`,
  },
  ...cityPosts,
  ...scheduledPosts,
];

// A post goes live on its date (UTC). Preview deployments and local builds
// show every post, so drafts can be checked before they publish.
export function isPublished(post: BlogPost) {
  if (process.env.VERCEL_ENV !== "production") return true;
  return post.date <= new Date().toISOString().slice(0, 10);
}

export function getPublishedPosts() {
  return posts.filter(isPublished);
}

export function getPostBySlug(slug: string) {
  const post = posts.find((p) => p.slug === slug);
  return post && isPublished(post) ? post : undefined;
}

export function getSortedPosts() {
  return getPublishedPosts().sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}