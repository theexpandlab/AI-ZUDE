import type { CompareData } from "@/components/expandlab/ComparePage";

/** Data for the /guides/* pages. Each one answers a question buyers ask in
 * public (Reddit r/onlinecourses, r/therapists, r/Solopreneur, Dec 2026), with
 * the answer in the first sentence so AI search engines can quote it. Kept
 * fair: a page that only praises us does not get trusted or cited. */

export type Guide = CompareData & {
  slug: string;
  title: string;
  description: string;
  crumb: string;
};

const LINKS = [
  { href: "/pricing", label: "See pricing →" },
  { href: "/method", label: "See the method →" },
  { href: "/results", label: "See client results →" },
];

export const GUIDES: Guide[] = [
  {
    slug: "course-launch-agency-profit-split",
    title: "Is a 70/30 Profit Split Fair for a Course Launch Agency? · The Expand Lab",
    description:
      "How course launch agency deals work: profit splits when the agency funds ads, fee plus percentage, and flat-fee launch strategists, and how to choose.",
    crumb: "Course launch agency deals",
    eyebrow: "Guide",
    h1: "Is a 70/30 profit split fair for a course launch agency?",
    intro: [
      "A 70/30 split in the agency's favor can be fair when the agency funds and manages the ads, because it carries the risk. It gets expensive when you still deliver all the coaching, since your share has to cover months of delivery on the smallest slice of the profit.",
      "There are three common ways launch help is priced. Here is how they compare, so you can read any offer you get.",
    ],
    columns: ["Agency funds ads, takes most of the profit", "Fee plus a percentage of sales", "Flat-fee launch strategist"],
    rows: [
      { label: "Who pays for ads", cells: ["The agency", "You", "You, if you run ads at all"] },
      { label: "Your downside risk", cells: ["Low", "Highest: ad spend plus fee", "The fee only"] },
      { label: "Your upside", cells: ["Smallest share of profit", "Large, once ads and fees are covered", "100% of revenue is yours"] },
      { label: "Who owns the list and ad account", cells: ["Often the agency; check the contract", "Varies; check the contract", "You"] },
      { label: "Best for", cells: ["No budget for ads, cold audience", "Proven offer, budget to test", "Warm audience, first launch, busy founder"] },
    ],
    choices: [
      { title: "Take an agency-funded deal if", body: "You have no ad budget, your offer is already proven, and you have the capacity to deliver to a large cohort for a small share." },
      { title: "Choose a flat fee if", body: "You have a warm audience or industry inquiries, want to keep the revenue and the customer list, and mainly need the launch built and run for you." },
    ],
    faq: [
      { q: "What should I ask before signing a revenue share launch deal?", a: "Ask how profit is calculated, what delivery costs they subtract, who owns the email list, ad account and customer data after launch, and what happens if the launch misses their forecast." },
      { q: "Is a flat fee better than a revenue share for a first launch?", a: "Usually, if you already have a warm audience. You keep all of the revenue and the list, and you are not paying a percentage on sales that came from your own reputation." },
      { q: "What does the Expand Lab charge?", a: "The 90-Day Build is $9,897 for the full offer, build and launch, with a payment plan available. There is no revenue share, and you own everything we build." },
    ],
    crossLinks: LINKS,
  },
  {
    slug: "first-high-ticket-course-price",
    title: "How to Price Your First High-Ticket Course · The Expand Lab",
    description:
      "Should your first high-ticket course launch at $2,000 or $6,000? How founding cohorts, testimonials and audience warmth decide the starting price.",
    crumb: "Pricing a first high-ticket course",
    eyebrow: "Guide",
    h1: "Should your first high-ticket course launch at $2,000 or $6,000?",
    intro: [
      "Most experts should launch a first high-ticket course as a founding cohort at a lower price, then raise it once the first students have results. Price follows proof: with no testimonials, a top-of-market price asks strangers to trust you before anyone else has.",
      "The exception is an expert whose existing reputation already does that work. Here is how the two approaches compare.",
    ],
    columns: ["Founding cohort price", "Full premium price"],
    rows: [
      { label: "Who buys", cells: ["Warm audience, past clients, referrals", "Buyers who already trust your name or your results"] },
      { label: "Sales effort", cells: ["Lower: a webinar or a short call", "Higher: usually sales calls"] },
      { label: "What you get besides revenue", cells: ["Testimonials, case studies, feedback to improve the program", "Revenue and positioning"] },
      { label: "Main risk", cells: ["Leaving some money on the table in round one", "Low conversion with no proof"] },
      { label: "When to raise the price", cells: ["After the first cohort has documented results", "Already there"] },
    ],
    choices: [
      { title: "Start with a founding price if", body: "You have no testimonials for this program yet and your audience is small or mostly warm." },
      { title: "Start at full price if", body: "You have published results, a strong referral network, and buyers who already pay you premium rates for one-to-one work." },
    ],
    faq: [
      { q: "How many founding students should I take?", a: "Enough to produce several case studies, often 5 to 15. Small enough that you can give each one close attention and document their results." },
      { q: "Should I discount the founding cohort?", a: "Frame it as a founding price with a clear end date and an expectation of feedback and testimonials, not as a discount. That keeps the full price credible later." },
      { q: "Can the Expand Lab help price and launch my first course?", a: "Yes. Pricing and offer design are part of the 90-Day Build, which is $9,897 with a payment plan available." },
    ],
    crossLinks: LINKS,
  },
  {
    slug: "course-launch-help-busy-founder",
    title: "Launch Agency vs Launch Strategist vs DIY: Course Launch Options · The Expand Lab",
    description:
      "For a busy founder with a finished course: when to hire a launch agency, a flat-fee launch strategist, or run the launch yourself.",
    crumb: "Course launch options",
    eyebrow: "Guide",
    h1: "Launch agency, launch strategist, or DIY: who should launch your course?",
    intro: [
      "If your course is already built and you are short on time, a flat-fee launch strategist is usually the best fit: they build and run the launch around your schedule while you keep the revenue. An ad-driven launch agency fits when you have no warm audience and budget for paid traffic. DIY fits when you have more time than budget.",
    ],
    columns: ["Launch agency", "Launch strategist", "DIY"],
    rows: [
      { label: "What you do", cells: ["Show up for live sessions and deliver", "Record, show up live, approve copy", "Everything"] },
      { label: "Traffic source", cells: ["Mostly paid ads", "Your audience, list and referrals, plus ads if wanted", "Whatever you can do"] },
      { label: "How you pay", cells: ["Revenue share or fee plus percentage", "Flat fee", "Your time and tools"] },
      { label: "Best for", cells: ["Cold audience, ad budget", "Warm audience, busy founder", "Small first test, time to spare"] },
    ],
    choices: [
      { title: "Hire a strategist if", body: "You have a course ready, a warm audience or inquiries, and no time to run emails, pages and a webinar yourself." },
      { title: "Hire an agency if", body: "You need new buyers from paid ads and are comfortable sharing profit for it." },
    ],
    faq: [
      { q: "How long does a course launch take to prepare?", a: "Usually four to six weeks of preparation for a webinar-style launch with a week of open cart, if the course content is already done." },
      { q: "What if my course isn't built yet?", a: "Then you need the build and the launch together. That is the Expand Lab's 90-Day Build: offer, curriculum, platform, funnel and launch for $9,897, with a payment plan available." },
    ],
    crossLinks: LINKS,
  },
  {
    slug: "fix-course-student-drop-off",
    title: "Why Students Drop Off by Week 3 and How to Fix It · The Expand Lab",
    description:
      "Why online course students drop off around week three, and the course design changes that improve completion: quick wins, milestones and accountability pods.",
    crumb: "Fixing course drop-off",
    eyebrow: "Guide",
    h1: "Why do course students drop off by week 3, and how do you fix it?",
    intro: [
      "Students usually drop off by week 3 because the course has not given them a visible win yet and nothing pulls them back each week. It is a design problem more than a motivation problem, which is good news: design can be fixed before the next cohort.",
    ],
    columns: ["What's happening", "What fixes it"],
    rows: [
      { label: "No early win", cells: ["Week 1 is all theory and setup", "A quick-win lesson that produces a result in the first 15 minutes"] },
      { label: "Weeks feel too big", cells: ["Long modules with no clear finish line", "Short weekly milestones with one deliverable each"] },
      { label: "No reason to come back", cells: ["Self-paced with no rhythm", "A live check-in tied to each milestone"] },
      { label: "Students feel alone", cells: ["Big community, low engagement", "Accountability pods of 4 to 6 students"] },
      { label: "Reminders ignored", cells: ["Generic emails", "Messages that name the next single step"] },
    ],
    choices: [
      { title: "Fix structure first if", body: "Completion drops at the same week every cohort. That points to a specific lesson or gap." },
      { title: "Add community support if", body: "Students finish lessons but stop implementing. They need accountability, not more content." },
    ],
    faq: [
      { q: "Do text reminders improve course completion?", a: "They help a little. Structure, early wins and live milestones help much more, because they give students a reason to come back." },
      { q: "Can the Expand Lab restructure an existing course?", a: "Yes. The Optimize phase of the 90-Day Build reviews where students drop and what to change before the next run." },
    ],
    crossLinks: LINKS,
  },
  {
    slug: "therapist-ce-course",
    title: "How Therapists Build and Sell Continuing Education Courses · The Expand Lab",
    description:
      "How licensed therapists turn clinical expertise into continuing education trainings: live vs self-paced CE, filling seats every month, and revenue splits with a practice.",
    crumb: "Therapist CE courses",
    eyebrow: "Guide",
    h1: "How do therapists build and sell continuing education courses?",
    intro: [
      "Therapists build profitable CE courses by teaching one modality they are known for, to a narrow group of clinicians, and filling a live training on a regular schedule. Selling to other professionals with training budgets is steadier than selling to consumers.",
      "The Expand Lab built this for a specialized trainer of licensed therapists: a five-day, $1,997 training that fills seats every month and has run for two years.",
    ],
    columns: ["Live CE training", "Self-paced CE course"],
    rows: [
      { label: "Price per seat", cells: ["Higher", "Lower"] },
      { label: "Your time", cells: ["Each run", "Upfront, then light support"] },
      { label: "How it sells", cells: ["Email list, professional communities, referrals from past attendees, practices with training budgets", "Search, directories, bundles with live trainings"] },
      { label: "Best for", cells: ["Experts who enjoy teaching and want premium pricing", "A proven topic you want available year-round"] },
    ],
    choices: [
      { title: "Start live if", body: "You are still refining the material and want feedback and premium pricing from the first runs." },
      { title: "Add self-paced if", body: "The live training fills consistently and you want a lower-priced entry point that feeds it." },
    ],
    faq: [
      { q: "Do I need approval to offer CE credits?", a: "Usually, from your licensing board or an approved provider program such as NBCC's. Requirements differ by profession and state, so confirm with the approving body before you sell CE hours." },
      { q: "How should I split revenue with my group practice?", a: "Tie the split to who owns the content and who brings the audience. If you wrote the training and the practice lends its approval and list, a split in your favor or a flat licensing fee is common. Put IP ownership in writing first." },
      { q: "Can the Expand Lab build a CE training business?", a: "Yes. We built the acquisition system for a therapist trainer that fills a $1,997 training monthly. The 90-Day Build is $9,897 with a payment plan available." },
    ],
    crossLinks: LINKS,
  },
  {
    slug: "course-vs-cohort-vs-membership",
    title: "Course, Cohort or Membership: What Should an Expert Launch First? · The Expand Lab",
    description:
      "Self-paced course, live cohort or paid membership: which to launch first as a coach, consultant or expert, and how they fit into one offer ladder.",
    crumb: "Course vs cohort vs membership",
    eyebrow: "Guide",
    h1: "Course, cohort or membership: what should an expert launch first?",
    intro: [
      "Most experts should launch a live cohort first. It sells at a higher price, needs less content upfront, and produces the results and recordings that later become a self-paced course. A membership works best once you have an audience that wants ongoing support.",
    ],
    columns: ["Live cohort", "Self-paced course", "Membership"],
    rows: [
      { label: "Price", cells: ["Highest", "Low to mid", "Monthly, lower per month"] },
      { label: "Content needed upfront", cells: ["An outline", "The whole course", "A starting library plus ongoing content"] },
      { label: "Your ongoing time", cells: ["Each run", "Low", "Every month"] },
      { label: "What it builds", cells: ["Results and testimonials", "Scalable revenue", "Recurring revenue and community"] },
    ],
    choices: [
      { title: "Launch a cohort first if", body: "You have a proven method and a warm audience, and you want proof before building everything." },
      { title: "Launch a membership if", body: "Your audience wants ongoing help more than a one-time transformation." },
    ],
    faq: [
      { q: "Can I combine them?", a: "Yes, and the strongest businesses do: a free or low-priced community as the front door, a course or cohort in the middle, and a high-ticket mentorship at the top." },
      { q: "Which platform should I use?", a: "Skool suits community-first memberships, Kajabi suits courses with funnels and email in one place, and GoHighLevel suits sales-heavy businesses. The offer decides the tool." },
    ],
    crossLinks: [{ href: "/compare/kajabi-vs-skool-vs-gohighlevel", label: "Kajabi vs Skool vs GoHighLevel →" }, ...LINKS.slice(0, 2)],
  },
  {
    slug: "cost-to-hire-someone-to-build-an-online-course",
    title: "How Much Does It Cost to Hire Someone to Build an Online Course? · The Expand Lab",
    description:
      "What it costs in 2026 to hire a freelancer, a done-for-you course agency or a production studio to build your online course, and what each price includes.",
    crumb: "Cost to hire a course builder",
    eyebrow: "Guide",
    h1: "How much does it cost to hire someone to build an online course?",
    intro: [
      "In 2026, hiring someone to build an online course costs roughly $500 to $5,000 with a freelancer who sets up your platform, $5,000 to $25,000 with a done-for-you course agency that also builds the offer and runs the launch, and $15,000 to $50,000 or more with a production studio. The price depends less on the number of videos and more on how much of the strategy, selling and launch you hand off.",
      "Here is what you get at each level, so you can compare quotes on the same terms.",
    ],
    columns: ["Freelancer (platform setup)", "Done-for-you course agency", "Production studio or enterprise"],
    rows: [
      { label: "Typical price", cells: ["$500 to $5,000", "$5,000 to $25,000", "$15,000 to $50,000+"] },
      { label: "What you get", cells: ["Course uploaded, pages and checkout set up on Kajabi, Skool or similar", "Offer and pricing, curriculum, platform build, sales page, emails and the launch", "Studio filming, custom graphics, instructional design, often paid ads"] },
      { label: "Who decides what the course is", cells: ["You", "Shared: the agency leads, you approve", "Shared, with an instructional designer"] },
      { label: "Who gets buyers", cells: ["You", "The agency builds and runs the launch with you", "Usually a separate marketing budget"] },
      { label: "Time to launch", cells: ["2 to 6 weeks once your content is ready", "60 to 100 days", "3 to 6 months"] },
      { label: "Best for", cells: ["Experts who already know the offer and have an audience", "Busy experts who want the whole thing built and launched", "Companies with large training budgets"] },
    ],
    choices: [
      { title: "Hire a freelancer if", body: "You already know exactly what you are selling, your content is recorded, and you only need it set up and looking right on the platform." },
      { title: "Hire a done-for-you agency if", body: "You have the expertise but not the time to turn it into an offer, build it and sell it, and you want one team accountable from outline to launch." },
    ],
    faq: [
      { q: "Why do quotes for the same course vary so much?", a: "Most quotes price different jobs. A $500 quote is usually platform setup only. A $10,000 quote usually includes the offer, curriculum, sales page, emails and the launch. Ask each provider to list what is included and who is responsible for getting the first buyers." },
      { q: "What should a course build quote include?", a: "The offer and price, the curriculum outline, the platform build, the sales page and checkout, the email sequences, video editing or upload, and a launch plan. Also check who owns the content, the list and the accounts afterward." },
      { q: "Is a revenue share cheaper than a flat fee?", a: "It costs less upfront and more if the course sells well. A flat fee keeps all future revenue with you. A revenue share makes sense when the agency also funds the ads and carries the risk." },
      { q: "What does the Expand Lab charge?", a: "The 90-Day Build is $9,897, with a payment plan available. It covers the offer, curriculum, platform build on Kajabi, Skool or GoHighLevel, sales page, emails and the launch, and you own everything we build." },
    ],
    crossLinks: [{ href: "/compare/course-agency-vs-freelancer", label: "Course agency vs freelancer →" }, ...LINKS],
  },
];

export const GUIDE_BY_SLUG = Object.fromEntries(GUIDES.map((g) => [g.slug, g])) as Record<string, Guide>;
