# Guest Prep: Jalil Wahdatehagh (Visualize Value)

**Episode:** Let's Vibe! Ep 6
**Date:** Wednesday, April 2, 2026 -- 3:00 PM CEST
**Platform:** Riverside
**Guest:** Jalil Sebastian Wahdatehagh (@jalilwahdat on X, @jalil on Warpcast, jalil@vv.xyz)
**Host:** Seth Goldstein (solo -- Ian TBD)
**Duration:** ~45 min

---

## WHO IS JALIL

Jalil Sebastian Wahdatehagh is the lead developer and technical co-creator behind Visualize Value -- Jack Butcher's studio. Based south of Munich, Germany (same timezone as Seth in Paris). Father of four. Runs 1001.digital UG.

He is the person who built every major VV smart contract and onchain system: Checks, Opepen Edition (87K+ ETH traded), Self Checkout, Gas Wars, Checks Elements, the MINT protocol, and the brand new VVriter MCP server. He writes Solidity from scratch, builds onchain renderers, and designs physical/digital installation hardware.

His path was emphatically non-linear. German, dropped out of university twice, married young, started a family, attempted four startups -- all failed. The fourth collapsed in 2020 after a nine-year partnership dissolved. He nearly quit entrepreneurship. Then he found Jack Butcher's Visualize Value courses, went solo, and built his way into the VV orbit without permission. He literally called his first project "The Permissionless Apprentice." He calls himself a "gardener."

GitHub: github.com/jwahdatehagh (61 repos, 653 stars). Previous podcasts: Vaulted by PROOF, Mastermind.fm, How You Create. Spoke at Consensus 2023.

**Energy in DMs with Seth:** warm, enthusiastic, humble ("you have such a calm vibe :)))"). Has done podcasts before -- comfortable in conversation format. Met Seth briefly at NODE.

---

## WHAT IS HAPPENING RIGHT NOW (Last 30 Days)

### 1. Art Basel Hong Kong: "Work, Luck, Play" (March 27-29)

Jack Butcher just showed at Art Basel Hong Kong through SILK Art House and Asprey Studio. This is the biggest VV moment of 2026 so far and Jalil almost certainly built the technical components.

- **"Work"** -- four hand-shaped sterling silver sculptures showing progression from human hand to digital cursor. Made by Asprey Studio atelier (luxury British silversmith, est. 1781). Represents the migration of labor from body to screen.
- **"Luck"** -- a six-die set in solid silver, each die showing only one number (all ones, all twos, etc.). A tool for chance re-engineered into predetermined outcome. Collectors could acquire the full silver set.
- **"Play"** -- participatory installation: visitors received randomly assigned dice-pattern coasters, could exchange them with others, then redeem for a dice roll at the booth. 3D-printed resin dice produced on-site.
- **Starbucks collaboration** -- "The Art of Conversation" extended from Art Basel to Tai Kwun courtyards and select Starbucks coffeehouses across Hong Kong. Guests received coasters and espresso martinis.

This is VV going full luxury art world -- Asprey Studio, Christie's (previous Checks Elements collab), Starbucks brand partnerships. Jalil is the infrastructure behind all of it.

### 2. VVriter: MCP Server for Visualize Value (Updated March 21)

This is the freshest and most podcast-relevant development. VV just built and open-sourced an MCP server called VVriter that packages Jack Butcher's entire knowledge base -- 50,000 tweets, 400 visuals, and a precise writing profile -- into a tool that AI agents can use to generate articles in Jack's authentic voice.

How it works:
- Install with `npx vvriter` or add to Claude Code/Claude Desktop
- Invoke with no arguments; it loads ~250 randomized tweets + ~150 VV visuals
- AI identifies compelling idea clusters; you choose from 3 generated article concepts
- Output saves to `~/vvriter/` and opens in browser

Their philosophical position: "AI will write about our ideas regardless of participation. Rather than cede control, we encoded our source material into a tool that ensures outputs sound authentically like us."

This is directly relevant to Seth's world -- MCP is the protocol, VV is using it for creative voice preservation, and the question of whether you "vibe code" your own voice or lose it is a live one.

### 3. Visualize Value Token on Zora ($10M+ market cap)

VV launched a token on Zora in July 2025 that hit $10M market cap within 2 hours. Jack noted both Checks and Opepen were originally minted on Zora's platform -- the token activated automatically when logging into the Zora iOS app. This created a new financial layer around the VV ecosystem beyond NFTs.

### 4. MINT Protocol Active Development (Last commit March 30)

The open-source MINT protocol -- VV's infrastructure for permissionless creation of digital artifacts on Ethereum -- had its most recent commit on March 30, 2026. Pricing is based on network fees at the time of creation, linking artifact value directly to Ethereum's economic activity.

### 5. Opepen App/API Updates (March 9)

Both the Opepen app and API repos were updated on March 9, 2026. Earlier X post from Jalil mentioned "just enabled interactive opepen submissions" -- the protocol continues evolving with community-curated sets.

### 6. jackbutcher.md (Updated March 19)

VV's most-starred repo (334 stars) is literally Jack Butcher's writing profile distilled from 50,000 tweets. This is the raw material that powers VVriter. It is a fascinating artifact: a human creator encoded as a markdown file so AI can write in his voice. This raises deep questions about authorship, identity, and what it means to "be" a creative voice in the age of LLMs.

---

## CONVERSATION ARCHITECTURE (3 Threads, 15 min each)

### Thread 1: The Permissionless Apprentice (15 min)

The origin story. Four failed startups by 30. Finding VV. Building PunkScape as a portfolio piece. The moment Jack noticed. The line between apprenticeship and partnership.

**Questions:**
- You call yourself a "gardener" -- what does that mean when you are building smart contracts?
- You had four startups fail before VV. What was different about this moment?
- "Permissionless Apprentice" -- you literally named your first project that. What does permissionless apprenticeship look like in practice?
- When did the collaboration with Jack shift from "fan who builds things" to "creative partner"?

**Listen for:** The emotional weight of the 2020 failure. The "truly, thank you client" moment. Where apprenticeship becomes partnership.

### Thread 2: Jack Is Vibecoding -- And You Built VVriter (15 min)

Jack wrote in January 2026 ("Vibe Meta" on Substack): "I've been down the Claude Code rabbit hole the last couple of weeks, transitioning from technically illiterate to technically illiterate but with an infinitely patient teacher." He built Pattern (pattern.vv.xyz) as his first shipped vibecoded product. Meanwhile, VV just released VVriter -- an MCP server that encodes Jack's voice into a tool for AI agents. And Jalil has been writing smart contracts by hand for years.

**Questions:**
- Jack is vibecoding with Claude Code now. How does that change your dynamic as the technical partner?
- Does it make you more important or less important when the non-technical partner can ship?
- VVriter encodes Jack's entire voice -- 50,000 tweets -- into an MCP server for AI agents. What is it like to build a tool that lets an AI write as your creative partner?
- Pattern was Jack's first vibecoded product. Did you look at the code? What did you think?
- jackbutcher.md has 334 stars on GitHub. You distilled a human into a markdown file. What does it mean to be a "writing profile" that an AI can invoke?
- Is there a version of VV where Jack does not need a developer anymore?

**Listen for:** Honesty about whether vibecoding threatens or liberates the developer role. The tension between "can ship something" and "can build infrastructure." The philosophical weight of encoding a human voice for AI consumption.

### Thread 3: Onchain Art Meets the Luxury World (15 min)

VV just showed at Art Basel Hong Kong with Asprey Studio -- hand-shaped silver sculptures, participatory dice installations, Starbucks brand activation. Previously: Checks Elements at Christie's, Self Checkout at Art Basel Miami ($114K from a pay-what-you-want kiosk). The MINT protocol is open-source infrastructure. And Botto (the DAO-governed AI artist) just showed at the same Art Basel, making $6M+ lifetime.

**Questions:**
- Art Basel Hong Kong just happened. "Work, Luck, Play" -- silver sculptures by Asprey Studio, dice coasters at Starbucks. Walk me through what you built for that.
- Self Checkout at Miami made $114K from a pay-what-you-want kiosk. You did the software AND the hardware. How do you bridge digital and physical?
- Botto showed at the same Art Basel -- a DAO-governed AI that creates 350 works a week and has made $6M. How do you think about AI-generated art versus what VV does with human craft encoded onchain?
- The MINT protocol is open source. Why give away infrastructure?
- The Infinity Checks exploit -- you and Jack took full responsibility and refunded everyone. What was that moment like?
- You blog about digital inheritance and civilization. What does it mean to build things onchain that outlast you?

**Listen for:** The craft of building physical installations with software brains. How VV differentiates from pure AI art. The vulnerability of the exploit story. Open source philosophy.

---

## 5-7 TALKING POINTS THAT SPARK CONVERSATION WITH SETH

1. **VVriter as creative identity preservation.** Seth runs 11 AI agents. Jalil built an MCP server that encodes a human creative voice for AI consumption. Seth's Spirit Protocol is about agent governance -- VVriter is about authorship governance. What happens when your "voice" is a tool other agents can invoke? This connects directly to AIRC protocol work.

2. **The vibecoding power shift.** Jack Butcher went from "technically illiterate" to shipping products with Claude Code. Jalil has been the technical partner for years. Seth lives this same tension -- he vibecodes with Claude Code but also has technical agents. When the non-technical founder can ship, what happens to the builder?

3. **Permissionless apprenticeship as a model.** Jalil did not ask permission to join VV. He built things and showed up. Spirit Protocol's Genesis cohort (launched April 15) is about earning trust through contribution. The Permissionless Apprentice story IS the Spirit Protocol ethos.

4. **Art Basel as the convergence point.** Botto (DAO-governed AI artist) and VV (human-crafted onchain art) both showed at the same Art Basel Hong Kong. Seth's SOLIENNE practice sits in this same space. The question: is the future AI-generated-DAO-curated, or human-crafted-onchain-preserved, or something else entirely?

5. **Open source infrastructure as moat.** VV open-sources MINT protocol, VVriter, and most of their tooling. Spirit Protocol is also building open governance infrastructure. The counterintuitive bet: giving away the tools creates more value than hoarding them.

6. **Rogue agents and the case for governance.** Meta's safety director lost control of her AI agent this week. Google just gave 750M people an agent that spends their money. VV is encoding a human voice for AI agents to use. Spirit Protocol argues agents need governance frameworks. Jalil is building the tools that make the governance question real.

7. **The gardener metaphor.** Jalil calls himself a gardener. Seth's agent fleet is called "the crew." Both are metaphors for tending complex systems rather than commanding them. How does a gardener think about an ecosystem of AI agents?

---

## OVERLAP WITH THIS WEEK'S NEWS STORIES

| Story | Connection to Jalil |
|-------|-------------------|
| Rogue AI agents (Meta) | VVriter gives AI agents access to a human voice -- with consent and structure. The anti-rogue model. |
| Pentagon vs Anthropic | VV uses Claude Code / Anthropic tools extensively. Jack's vibecoding is Claude Code. Builder-ethics question is live. |
| Botto at Art Basel HK | Showed at the SAME fair as VV's "Work, Luck, Play." Polar opposite approaches: DAO-governed AI vs human-crafted onchain. |
| Virtuals Agent Commerce | MINT protocol is open-source agent infrastructure. VVriter is an MCP server. VV is already building in the agent commerce stack. |
| Google Gemini agentic | VVriter lets AI agents write in Jack's voice -- a controlled version of what Gemini is doing at 750M scale. |
| Bitcoin miners pivoting to AI | Physical infrastructure story. VV's Self Checkout was physical hardware built by a software developer. The digital-physical bridge. |

---

## PROJECT TIMELINE

| Project | Year | What |
|---------|------|------|
| PunkScape | 2021 | Portfolio piece that started everything |
| Checks | Jan 2023 | $8 open edition, burn-to-merge, iconic |
| Opepen Edition | Jan 2023 | 16K NFTs, community-curated, 87K+ ETH volume |
| Infinity Checks | 2023 | Infinite supply, 0.008 ETH, smart contract exploit + full refund |
| Checks Elements | 2023 | Christie's, onchain SVG + vintage lithographic press |
| Trademark | 2023 | Made with ChatGPT 3.5 |
| Latent | 2024 | AI-generated digital negatives to silver gelatin prints |
| VV Token | Jul 2025 | Zora launch, $10M+ market cap in 2 hours |
| Gas Wars | Sep 2025 | Art Blocks, 500 networked generative combat sims |
| Self Checkout | Dec 2025 | Art Basel Miami, pay-what-you-want kiosk, $114K |
| Pattern | Jan 2026 | Jack's first vibecoded product (Claude Code) |
| Work, Luck, Play | Mar 2026 | Art Basel Hong Kong, Asprey Studio silver, Starbucks collab |
| VVriter | Mar 2026 | MCP server encoding Jack's voice for AI agents |
| jackbutcher.md | Mar 2026 | 50K tweets distilled into writing profile (334 GitHub stars) |

---

## HANDLES AND LINKS

- **Jalil:** @jalilwahdat (X), @jalil (Warpcast), jalil@vv.xyz
- **Jack Butcher:** @jackbutcher (X), jack.art, visualizevalue.substack.com
- **GitHub personal:** github.com/jwahdatehagh (61 repos, 653 stars)
- **GitHub VV org:** github.com/visualizevalue
- **VVriter:** github.com/visualizevalue/vvriter
- **MINT protocol:** github.com/visualizevalue/mint, docs.mint.vv.xyz
- **Pattern:** pattern.vv.xyz
- **Opepen:** opepen.art
- **Company:** 1001.digital UG, Valley (near Munich), Germany
- **Asprey Studio:** aspreystudio.com/pages/jack-butcher
- **SILK Art House (ABHK booth):** silkarthouse.com

---

## EPISODE TITLE IDEAS

- "The Permissionless Apprentice"
- "Gardening Onchain"
- "When the Designer Learns to Code"
- "Building Things That Break"
- "50,000 Tweets in a Markdown File"

---

## NOTES FOR SETH

- Jalil is based south of Munich -- same timezone, 3 PM CEST works for both of you
- Met Seth briefly at NODE
- Energy: warm, enthusiastic, humble
- The VV community is deeply loyal -- this episode will get organic distribution
- The VVriter/MCP angle is the freshest hook and connects directly to your Spirit Protocol / AIRC / agent work. Lead with it or save it as the reveal.
- Ask about Art Basel Hong Kong early -- it happened 4 days ago and he will have fresh stories
- The "gardener" metaphor is a thread you can pull throughout the entire conversation

---

*Prepared by LEVI | April 2, 2026*
*Previous prep: /Users/sethstudio1/Projects/vibe/podcast/letsvibe-agent/output/ep6-jalil-prep.md*
*Weekly news prep: /Users/sethstudio1/Projects/standalone/lets-vibe-podcast/ep-prep-2026-04-02.md*
