export const BLOG_HERO = {
  eyebrow: "Giving Guides",
  title: "The Giving Circle Blog",
  subtitle:
    "Practical, trust-first guides for families, students, and donors: education and 80G, verified NGO partnerships, internships with impact, Cause Champions and Young Champions, and summers that colleges can recognise for the right reasons.",
  src: "/images/causes/_shared/92db69bff355c2fc20daf700e27d23cf0f6b57dd.png",
  alt: "A schoolgirl smiling in class, representing learning and community giving",
  ctaLabel: "Browse Guides",
  ctaHref: "#guides",
} as const;

export const BLOG_ARTICLES_INTRO = {
  eyebrow: "Guides & Insights",
  title: "Read Before You Give",
  subtitle:
    "Clear writing for Cause Champions, families, students, and companies   verification, 80G, and collective impact without the jargon.",
} as const;

export const BLOG_FILTER_ALL = "All Guides";

export const BLOG_REACH = {
  eyebrow: "Why These Guides Matter",
  title: "Clarity Before You Give",
  subtitle:
    "Every guide is written so Cause Champions, families, and companies can give with verification, 80G clarity, and real outcomes in mind.",
} as const;

export const BLOG_CTA = {
  src: "/images/about-cta-desktop.png",
  mobileSrc: "/images/about-cta-mobile.png",
  alt: "Schoolchildren in our circle, smiling together",
  title: "Ready to Give with Confidence?",
  subtitle:
    "Explore verified causes, start a giving circle, and support\noutcomes you can see and follow.",
  ctaLabel: "Explore Live Causes",
  href: "/causes",
  objectPosition: "object-center",
  mobileObjectPosition: "object-[50%_62%]",
} as const;

export const BLOG_ARTICLES = [
  {
    id: "80g-donation-tax-benefits-limits-how-to-claim-and-save",
    category: "Giving Guide",
    author: "The Giving Circle Team",
    updated: "14 Mar 2026",
    title: "80G Donation: Limits, How to Claim and What You Actually Save",
    metaTitle: "80G Donation Limit 2026: What You Can Claim & Really Save",
    metaDescription:
      "Understand the 80G donation limit, 50% or 100% tax deductions, how to claim them, and how much you can save. Become a Cause Champion and make a difference.",
    keywords:
      "80G donation limit, tax deduction under 80g, 80g deduction under income tax, donation under 80g, section 80g of income tax act",
    summary:
      "How 80G works for the 2026-27 tax year: 50% vs 100% deductions, the 10% ceiling, the new-regime catch, and the mistakes that sink most claims.",
    image: "/images/blog/80g-donation-limits-claim-save.png",
    imageAlt:
      "Soft watercolor desk by a window with notebook, plant, and schoolgirls reading outside, for an 80G giving guide",
    sections: [
      {
        id: "section-1",
        heading: "First, the name has changed (sort of)",
        paragraphs: [
          "Every year, as we approach the end of the financial year, between January and February, our CA and/or HR asks for our investment proofs, and the hunt for tax savings begins. Donations under 80G usually come up late in that conversation, often in a last minute call with your CA in the last week of March.",
          "That is a pity, because 80G is the one deduction where the money does something besides sit in a fund. It is also the one people most often get wrong. Some donate expecting a full deduction and get half. Others donate the right way and then find they cannot claim anything at all, because of the tax regime they are in.",
          "This article covers how 80G works for the 2026-27 tax year, what changed when the new Income-tax Act came in, and the handful of mistakes that sink most claims.",
          "Please note that this is general information, not tax advice. Your situation is your own, so check with your CA before you file.",
          "The Income-tax Act, 2025 replaced the 1961 Act from 1 April 2026. The donation deduction that everyone knows as 80G now lives in section 133 of the new Act.",
          'Nobody calls it section 133. Your CA will say 80G, the NGO\'s receipt may say 80G, and so will this article. Just know that if you see "section 133" on a newer document, it is the same.',
          "Who can use it? Individuals and HUFs who donate to an NGO with a valid 80G approval. Businesses can claim as well, but the rules for companies are different, so a company should run it past its CA.",
        ],
      },
      {
        id: "section-2",
        heading: "How much do you actually get to deduct?",
        paragraphs: [
          "Here is the part that surprises people. For most NGOs, the Joint Women's Programme that runs the Wings of Hope campaign included, you deduct 50% of what you give, not the full amount. A small set of government funds get a 100% deduction. Almost every charity you know falls in the 50% group.",
          "There is also a ceiling. The donations that count towards 80G are capped at 10% of your adjusted gross total income, which is broadly your income after your other deductions. Give more than that and the extra still helps the cause, but it will not reduce your tax.",
        ],
      },
      {
        id: "section-3",
        heading: "What that looks like with real numbers",
        paragraphs: [
          "Take someone with a taxable income of ₹20 lakh, filing under the old regime, who gives ₹50,000 to Wings of Hope.",
          "Their 10% ceiling is around ₹2 lakh, so the whole ₹50,000 qualifies. Half of it, ₹25,000, comes off their taxable income. At the 30% slab plus 4% cess, that is a tax saving of about ₹7,800.",
          "So the gift really costs them about ₹42,200. The girls it supports still receive all ₹50,000.",
        ],
      },
      {
        id: "section-4",
        heading: "The catch most articles bury: the new tax regime",
        paragraphs: [
          "If you file under the new tax regime, you cannot claim 80G at all. Section 202 of the new Act, which sets out the new regime, switches off the donation deduction along with most others.",
          "The new regime is now the default. Plenty of salaried people are on it without ever having chosen it. So before you donate for tax reasons, check which regime you filed under last year and which one you plan to use this year. If the new regime works out better for you overall, that is fine. Give because you want to, and treat the tax side as not applicable.",
        ],
      },
      {
        id: "section-5",
        heading: "Five other ways an 80G claim goes wrong",
        paragraphs: [
          "The same few mistakes come up again and again.",
        ],
        list: [
          "Paying more than ₹2,000 in cash. A cash donation above ₹2,000 gets no deduction. Use UPI, a card, net banking or a cheque.",
          "Leaving out your PAN. The NGO reports every donation to the Income Tax Department in a donation statement (Form 113, earlier called Form 10BD), against the donor's PAN. The department then matches your claim with that statement. If your PAN is not on it, there is nothing to match.",
          "Not keeping the certificate. Once the NGO files its statement, it issues you a donation certificate: Form 114, earlier Form 10BE. It usually comes around May-June after the tax year ends. File it with your other tax papers.",
          "Giving to an NGO whose approval has lapsed. 80G approvals are now generally valid for five tax years and then have to be renewed. It is fair to ask an NGO for its current approval before you give.",
          "Donating things instead of money. Buying pads, books or blankets and handing them over is generous, but it does not qualify. 80G only covers donations of money.",
        ],
        subsections: [
          {
            paragraphs: [
              "One more practical note. Some employers will take your 80G donation into account when they calculate your TDS. Many will not, and then you simply claim it when you file your return.",
            ],
          },
        ],
      },
      {
        id: "section-6",
        heading: "When to give",
        paragraphs: [
          "For the 2026-27 tax year, the donation has to be made on or before 31 March 2027. Do not leave it until last week. Payments take a day or two to settle, PAN details get mistyped, and receipts need correcting. January or February gives you room to fix things.",
        ],
      },
      {
        id: "section-7",
        heading: "Choosing where the money goes",
        paragraphs: [
          "The tax saving is the least interesting part of the decision. Where the money goes matters far more. A few questions worth asking any NGO:",
        ],
        list: [
          'Is it properly registered? Look for 80G, 12A and NGO Darpan, plus CSR-1 if a company is giving.',
          'Is the problem specific? "Helping the underprivileged" is hard to hold anyone to. "Keeping girls in school" is easy to check.',
          "Does the help last? A one-time handout stops when the money does. Programmes that build skills or income keep going.",
          "Will you hear back? A good NGO tells you what happened.",
        ],
      },
      {
        id: "section-8",
        heading: "Why we point people to Wings of Hope",
        paragraphs: [
          "Dasra's Spot On! report found that close to one in four girls in India drops out of school when she reaches puberty. Often the reason is painfully simple. She has no safe way to manage her period at school, and nobody has explained to her what is happening to her body. Wings of Hope, an initiative of Joint Women's Programme (JWP), works on exactly that, across India. Girls get free biodegradable, reusable pads, so a period no longer means a week away from class. Schools and communities get sessions on menstrual and mental health, so myths give way to facts. And the pads are stitched by local women trained by the programme, which gives them a steady, respectable livelihood.",
          "The logic is straightforward. A girl who stays in school goes on to a career, earns her own money and gets a say at home. Donations to Wings of Hope are eligible for 80G, and JWP is registered with NGO Darpan and under 12A, 80G and CSR-1. You can check the certificates on their website and in our verification section.",
          "Your donation goes straight to the NGO, through its own payment gateway and into its own bank account.",
        ],
      },
      {
        id: "section-9",
        heading: "If you are giving anyway, take a few people with you",
        paragraphs: [
          "Here is an idea that works well in January. Instead of just donating on your own, become a Cause Champion for Wings of Hope. You start a fundraiser on The Giving Circle, pledge an amount you would like to raise, and share it with friends, family and colleagues who are hunting for tax savings at the same time you are.",
          "Each of them gets their own 80G receipt, so you are handing people a useful option that makes a real difference to lives. There is no financial liability on you if you fall short of your pledge. And when your fundraiser is complete, you receive a certificate issued jointly with the NGO.",
        ],
      },
      {
        id: "section-10",
        heading: "Quick answers",
        paragraphs: [],
        faqs: [
          {
            question: "How much tax does an 80G donation save?",
            answer:
              "For most NGOs, you deduct half your donation, within a ceiling of 10% of your adjusted gross total income. Multiply the deduction by your tax rate. At the 30% slab, ₹10,000 donated saves about ₹1,560.",
          },
          {
            question: "Can I claim 80G under the new tax regime?",
            answer: "No. It is only available under the old regime.",
          },
          {
            question: "Can I donate in cash?",
            answer:
              "Up to ₹2,000, yes. Above that, a cash donation gets no deduction.",
          },
          {
            question: "What is Form 114? I was told to collect Form 10BE.",
            answer:
              "They are the same document. The Income-tax Rules, 2026 renumbered the forms: the certificate you receive (10BE) is now Form 114, and the NGO's donation statement (10BD) is now Form 113.",
          },
          {
            question: "What is the last date for this year?",
            answer: "31 March 2027, for the 2026-27 tax year.",
          },
          {
            question: "Does 80G still exist under the new Income-tax Act?",
            answer:
              "Yes. It continues as section 133 of the Income-tax Act, 2025, in force from 1 April 2026.",
          },
        ],
      },
      {
        id: "section-11",
        heading: "Sources",
        paragraphs: [
          "Sources: Income-tax Act, 2025 (sections 3, 133, 202 and 354); Income-tax Rules, 2026 (Forms 113 and 114); ICAI, The Chartered Accountant Journal, on deductions under section 202; Dasra, Spot On! Improving Menstrual Management in India.",
        ],
      },
    ],
    relatedLinks: [
      {
        title: "Start a fundraiser for Wings of Hope →",
        href: "/causes/wings-of-hope",
      },
      {
        title: "Become a Cause Champion →",
        href: "/champion/apply",
      },
      {
        title:
          "How to Donate for Child Education in India (Step-by-Step + 80G) →",
        href: "/blog/how-to-donate-for-child-education-in-india-80g",
      },
      {
        title: "National Girl Child Day 2027 →",
        href: "/blog/national-girl-child-day",
      },
      {
        title: "Browse Campaigns →",
        href: "/causes",
      },
    ],
  },
  {
    id: "national-girl-child-day",
    category: "Giving Guide",
    author: "The Giving Circle Team",
    updated: "14 Mar 2026",
    title:
      "National Girl Child Day 2027: History, Significance and How to Mark It",
    metaTitle:
      "Happy National Girl Child Day : History, Importance & Ways to Celebrate",
    metaDescription:
      "Know why National Girl Child Day is celebrated on 24 January. Explore history, importance & ways to support girls' education and menstrual hygiene. Start Raise funds",
    keywords:
      "National Girl Child Day, National Girl Child Day 2027, girl child day India, menstrual hygiene girls education, Wings of Hope",
    summary:
      "Where National Girl Child Day comes from, why it still matters, and ways to mark 24 January that last longer than a post — including menstrual health and Wings of Hope.",
    image: "/images/blog/national-girl-child-day-2027.png",
    imageAlt:
      "Indian schoolgirls learning together in a soft watercolor classroom scene for National Girl Child Day",
    sections: [
      {
        id: "section-1",
        heading: "When is National Girl Child Day?",
        paragraphs: [
          "Every year on 24 January, schools put up posters, offices share a quote or two and social media fills with pictures of smiling girls in uniform. By the next morning, most of it is forgotten.",
          "The day deserves better than that, because the problems it was created to fix have not gone away. This guide covers where National Girl Child Day comes from, why it still matters, and some ways to mark it that last longer than a post.",
          "National Girl Child Day is observed in India every year on 24 January. In 2027 it falls on a Sunday, so many schools and offices will mark it on Friday 22 or Monday 25 January.",
        ],
      },
      {
        id: "section-2",
        heading: "History of National Girl Child Day",
        paragraphs: [
          "The Ministry of Women and Child Development started National Girl Child Day in 2008. The aim was simple: to get the country talking about the inequality girls face from birth, and to push for their rights to health, education, nutrition and safety.",
          "It also sits close to another milestone. Beti Bachao Beti Padhao, the government's campaign to save and educate the girl child, was launched in January 2015, and the two are often observed together.",
        ],
      },
      {
        id: "section-3",
        heading: "The theme for 2027",
        paragraphs: [
          "The Ministry usually announces a theme close to the day. We will add the 2027 theme here once it is official. Whatever the wording, past themes have come back to the same ideas: education, health, safety and equal opportunity for girls.",
        ],
      },
      {
        id: "section-4",
        heading: "Why National Girl Child Day still matters",
        paragraphs: [
          "India has made real progress for girls. More are being born, more are going to school and more stay in school longer than a generation ago. But the gaps are still wide.",
          "Fewer girls are born than nature would allow. The National Family Health Survey (NFHS-5, 2019-21) recorded a sex ratio at birth of 929 girls for every 1,000 boys. That is better than the 919 of five years earlier, but still short of the natural ratio.",
          "Puberty is where many girls fall behind. This is the part of the story that gets talked about least. When a girl starts her periods, her schooling often starts to slip. Dasra's Spot On! report found that around 23% of girls in India drop out of school when they reach puberty, and that girls who stay can miss up to five days of school a month, about a fifth of the school year.",
          "The reasons are practical and painfully ordinary:",
        ],
        list: [
          "no pads, or no money to buy them,",
          "no clean, private toilet at school,",
          "fear of staining a uniform in front of the class,",
          "and, most of all, silence. Many girls get their first period with no idea what is happening, and are then told to keep it hidden.",
        ],
        subsections: [
          {
            paragraphs: [
              "A girl who misses five days a month falls behind. A girl who falls behind is easier to pull out of school. And a girl who leaves school at 13 or 14 is far more likely to be married early, with fewer choices for the rest of her life.",
              "That is why menstrual health belongs on National Girl Child Day. Nobody can talk seriously about educating girls without talking about what happens to them every month.",
            ],
          },
        ],
      },
      {
        id: "section-5",
        heading: "How to celebrate National Girl Child Day meaningfully",
        paragraphs: [],
        subsections: [
          {
            subheading: "In schools",
            paragraphs: [
              'Run a poster or drawing competition with a real question behind it. Instead of a generic slogan, ask students: "What stops a girl from coming to school?" The answers are often more honest than adults expect.',
              "Hold a period talk for girls and boys. When boys understand periods, teasing drops and girls feel safer in class.",
              "Check the basics. Does every girls' toilet have water, a lock and a bin? Is there a spare pad in the staff room for a girl who needs one? Small fixes keep girls in class. Invite a woman from the community who finished her education against the odds to speak to students.",
            ],
          },
          {
            subheading: "In offices and housing societies",
            paragraphs: [
              "Skip the generic post and share one real story of a girl whose life changed because she stayed in school.",
              "Collect for a cause, not just for a day. A fundraiser that keeps running past 24 January does far more than a one-time drive.",
              "Talk about it at home. The most powerful thing a parent can tell a daughter is that periods are normal and nothing to hide.",
            ],
          },
        ],
      },
      {
        id: "section-6",
        heading: "National Girl Child Day quotes and messages",
        paragraphs: [
          "If you want something to share, here are a few lines you are free to use:",
        ],
        list: [
          '"Keep her in school today, and she will choose her own tomorrow."',
          '"A girl who knows her body knows her worth."',
          '"Periods are not a reason to miss school. Silence is."',
          '"Educate a girl, and she will lift a whole family with her."',
          '"She does not need protection from the world. She needs a fair chance in it."',
        ],
      },
      {
        id: "section-7",
        heading: "One practical way to help: Wings of Hope",
        paragraphs: [
          "Wings of Hope is an initiative of Joint Women's Programme (JWP) that works on exactly this problem, across India.",
          "It gives girls free reusable cloth pads, each of which lasts one to three years, so a girl's period no longer decides whether she goes to school. The pads are stitched by women from marginalised communities, who earn a respectable livelihood from the work. Alongside the pads, Wings of Hope runs menstrual and mental health sessions in schools and communities, so girls understand their bodies and stop feeling ashamed of them.",
          "The aim is not just a pad. It is a girl who finishes school, goes on to a career, earns her own income and stands as an equal at home.",
        ],
      },
      {
        id: "section-8",
        heading: "Become a Cause Champion this National Girl Child Day",
        paragraphs: [
          "The most useful thing you can do on 24 January is something that keeps going after it.",
          "Start a fundraiser for Wings of Hope on The Giving Circle. Pledge an amount you would like to raise, then share your page with friends, family and colleagues. Every rupee helps put pads made by women into the hands of girls who need them. There is no financial liability on you if you do not reach your pledge.",
          "Donations go directly to the partner NGO through the NGO's own payment gateway and into the NGO's own bank account, and because JWP is registered under 80G, donors can claim a tax deduction if they file under the old tax regime.",
        ],
      },
      {
        id: "section-9",
        heading: "Quick answers",
        paragraphs: [],
        faqs: [
          {
            question: "When is National Girl Child Day celebrated?",
            answer: "Every year on 24 January.",
          },
          {
            question: "Who started National Girl Child Day?",
            answer:
              "The Ministry of Women and Child Development, Government of India, in 2008.",
          },
          {
            question: "What is the theme of National Girl Child Day 2027?",
            answer:
              "The Ministry announces it close to the day. This page will be updated once it is official.",
          },
          {
            question:
              "What is the difference between National Girl Child Day and International Day of the Girl Child?",
            answer:
              "National Girl Child Day is India's own observance on 24 January. International Day of the Girl Child is observed worldwide on 11 October, as declared by the United Nations.",
          },
          {
            question: "Why is menstrual health linked to girls' education?",
            answer:
              "Without pads, clean toilets and accurate information, many girls miss days of school every month, and around 23% drop out when they reach puberty, according to Dasra's Spot On! report.",
          },
          {
            question: "How can I help on National Girl Child Day?",
            answer:
              "Start a fundraiser for a cause that keeps girls in school, such as Wings of Hope, and talk openly about periods at home and at school.",
          },
        ],
      },
      {
        id: "section-10",
        heading: "Sources",
        paragraphs: [
          "Sources: Ministry of Women and Child Development and Press Information Bureau, National Girl Child Day; National Family Health Survey (NFHS-5, 2019-21), Ministry of Health and Family Welfare; Dasra, Spot On! Improving Menstrual Management in India; United Nations, International Day of the Girl Child.",
        ],
      },
    ],
    relatedLinks: [
      {
        title: "Start a fundraiser for Wings of Hope →",
        href: "/causes/wings-of-hope",
      },
      {
        title: "Become a Cause Champion →",
        href: "/champion/apply",
      },
      {
        title:
          "How to Donate for Child Education in India (Step-by-Step + 80G) →",
        href: "/blog/how-to-donate-for-child-education-in-india-80g",
      },
      {
        title: "Browse Campaigns →",
        href: "/causes",
      },
    ],
  },
  {
    id: "meaningful-summer-projects-india",
    category: "Student & Family Guide",
    author: "The Giving Circle Team",
    updated: "25 May 2026",
    title: "Meaningful Summer Projects for High School Students in India",
    summary:
      "What is worth doing with a summer when your child is aiming for universities abroad. A guide for Indian families thinking carefully about extracurriculars.",
    image: "/images/blog/ChatGPT_Image_May_25_2026_02_29_41_PM.png",
    imageAlt:
      "High school students collaborating on a meaningful community summer project in India",
    sections: [
      {
        id: "section-1",
        heading: "Who this guide is for",
        paragraphs: [
          "Among the families who reach out to The Giving Circle in late summer, one question keeps coming back in different shapes. Their child has spent the previous year doing the things that are supposed to be done: a short internship here, a programme there, a volunteer trip somewhere. The activity list looks reasonable on paper - and yet something about it feels assembled rather than lived.",
          "This post is for parents and students who want to use the summer with intent: usefully and not just impressively. It is written for families thinking about US, UK, Canadian, Australian, or European universities, where extracurricular involvement still carries weight in admissions outcomes.",
          "A short upfront note: nothing here is a guarantee. Admissions outcomes depend on many factors. The aim is to share what universities have publicly stated they look for, and what tends to produce work students can later speak about with conviction.",
          "In short: We are not predicting admission outcomes - we are translating public guidance into practical summer planning you can defend in an essay or interview.",
        ],
      },
      {
        id: "section-2",
        heading: "What has shifted in selective admissions",
        paragraphs: [
          "A few changes are worth naming before you optimise a summer schedule:",
        ],
        list: [
          "Scores have compressed at the top. Very high SATs and strong AP-style results appear more often among selective applicants - so grades and tests differentiate less than they used to.",
          "Essays face more scrutiny. With AI drafting everywhere, readers look for specificity: details only that student could have lived through.",
          "Activity lists are read for depth, not breadth. The Common App allows ten slots, but guidance from multiple universities stresses that what happens in the strongest two or three lines matters far more.",
        ],
      },
      {
        id: "section-3",
        heading: "What universities say they value (public guidance)",
        paragraphs: [
          "We summarise public materials here - not insider rumours. Repeated themes from university-facing guidance boil down to: sustained effort in fewer areas beats scattershot résumés; intellectual curiosity (“intellectual vitality” is language Stanford has used); and evidence that the student cared about outcomes beyond themselves (language in Harvard-facing materials mentions concern for communities and others). UCAS prompts for UK personal statements push for motivation and transferable skills - not generic hero stories.",
          "In practice, helpful questions to stress-test any summer commitment: Did this require real effort? Did you stay long enough to learn something non-obvious? Did anyone or anything change because of what you did? Could you narrate specifics that prove you were present?",
          "The type of sticker on the programme matters less than how clearly the arc answers those questions.",
        ],
      },
      {
        id: "section-4",
        heading: "Shapes of summer projects that tend to yield strong stories",
        paragraphs: [
          "Most impactful summers resemble one of a handful of repeatable patterns:",
        ],
        list: [
          "Sustained service with a registered NGO: roughly eight to ten weeks, one trusted partner, roughly six hours weekly of real responsibilities. Depth grows after the novelty wears off.",
          "Design-and-run campaigns: Pick a narrowly defined issue (period stigma at one school corridor, stray feeding routes in one neighbourhood food waste audit, etc.). Research, intervene, capture honest results.",
          "Field research with an NGO ally: surveys, interviews, simplified analysis culminating in a short memo the organisation can reuse - strong for econ, public policy, or sociology angles.",
          "Skill-based lift: build a microsite, edit a video series, teach a workshop, or ship a database for a partner that actually uses it - ideal when the student already has craft-level skills.",
          "Fundraising with receipts: raise for a verified cause, document every rupee, publish what changed for beneficiaries - teaches stewardship and stakeholder communication.",
        ],
        subsections: [
          {
            subheading: "Patterns That Tend to Yield Thinner Essays",
            list: [
              "Stacking ultra-short bursts across unrelated NGOs or token “certificate farms.”",
              "Voluntourism itineraries where the traveller is centre-stage and beneficiaries stay abstract.",
              "Paid factory-style programmes whose main deliverable is a shiny credential without artefacts or supervisor testimony.",
            ],
          },
        ],
      },
      {
        id: "section-5",
        heading: "How to choose a cause",
        paragraphs: [
          "The brittle question is “Which cause photographs best?” The durable question is “Which problem refuses to leave my kid alone?” Insight often emerges from lingering conversations with people outside their usual orbit, stray moments of witnessing need, or even finishing the same depressing news article twice.",
          "If nothing has surfaced yet, try a disciplined week-long media diet serious newspaper/longform - and note only the pieces genuinely read to completion. The recurring theme becomes the thesis for the summer.",
        ],
      },
      {
        id: "section-6",
        heading: "Documentation: why it matters",
        paragraphs: [
          "Work that is undocumented frequently collapses into vague application paragraphs six months later. Ten minutes every Sunday night - what happened, who helped, one surprise, one frustration - builds a bank of concrete scenes.",
          "Also capture photos with consent, save outputs, and log supervisor names and email early. Counsellors, scholarship desks, and university readers often ask for formal verification.",
          "In short: Demand certificates only from credible, registered NGOs whose language matches delivered work. Oversold credentials can undermine trust.",
        ],
      },
      {
        id: "section-7",
        heading: "How The Giving Circle can help structure the summer",
        paragraphs: [
          "The Giving Circle partners with documented NGOs across India. Campaigns span menstrual-health and girls-education strands (including Wings of Hope), stray feeding (Bowls of Hope), vaccination and outreach for street animals (Pawsitive Protectors), bridge programmes into formal school (#PehliClass with JWP at Mera Sahara), and - as live - animal-shelter build programmes such as Brick by Brick with AnimalCare India.",
          "When students onboard as sustained volunteers through our concierge model, we help match them with a programmatic contact at the NGO, scope agreed deliverables aligned to verified campaigns, and issue completion certificates anchored in actual contribution - not theatre.",
          "If your family already has a trusted grassroots partner, deepen that alliance first. Where you need structure, disciplined routing, or cross-cause visibility, these programmes are scaffolding - not the only morally legitimate path.",
        ],
      },
      {
        id: "section-8",
        heading: "A sensible week-by-week plan",
        paragraphs: [
          "A reasonable timeline for families beginning in late spring:",
        ],
        list: [
          "This week: grounded conversation - not “resume gaps,” but which social fractures genuinely bother your child.",
          "Next week: Commit to exactly one thematic lane. Speak with your NGO partner early about organisational needs - not student vanity projects.",
          "Following weeks: protect six disciplined hours weekly of real throughput. Showing up reliably beats melodrama.",
          "Early-mid July: aim for one tangible artefact - mini campaign, annotated photo essay, field memo, annotated lesson kit, fundraiser accountability deck.",
          "August close: consolidate certificate, distill notes into a three-page honesty draft for future essay spine.",
        ],
        subsections: [
          {
            subheading: "Continuing Your Reading Journey",
            paragraphs: [
              "Pair this essay with actionable giving guides elsewhere on our blog, explore curated cause detail pages built for specificity, then route questions through our onboarding team if you want hands-on structuring.",
              "Disclaimer: Participation in programmes - ours or elsewhere - never guarantees admissions to any individual institution; use this roadmap to clarify values and evidence, not to reverse-engineer a single school’s mythical checklist.",
            ],
          },
        ],
      },
      {
        id: "section-9",
        heading: "Frequently asked questions",
        paragraphs: [
          "Common questions from students and parents planning their summer extracurriculars:",
        ],
        faqs: [
          {
            question:
              "Will volunteering once through The Giving Circle guarantee admission overseas?",
            answer:
              "No. Admissions outcomes depend on many factors including academics, intellectual vitality, personal essays, and institutional priorities. Participation in programmes - ours or elsewhere - never guarantees admission to any individual institution. What a structured programme provides is verifiable, accountable evidence and sustained responsibility that your child can speak and write about with conviction.",
          },
          {
            question:
              "Should my child chase breadth or rack up ten different NGO logos?",
            answer:
              "No. Selective universities consistently signal that depth beats breadth. Stacking ultra-short bursts across unrelated organisations often looks assembled rather than lived. Admissions officers look for sustained effort (such as 8-10 weeks with 6 hours weekly) in one or two focused areas where the student developed real understanding after the novelty wore off.",
          },
          {
            question: "What should a certificate prove?",
            answer:
              "A certificate should prove actual throughput and verified contributions, not mere attendance or vanity hours. It should come from a credible, registered NGO, clearly describe the student's responsibilities, hours completed, and the tangible outcome or deliverables achieved on the ground.",
          },
          {
            question: "Is fundraising a legitimate summer storyline?",
            answer:
              "Yes, when done with receipts and accountability. Raising funds for a verified cause, document every rupee, and publish transparently what changed for the beneficiaries teaches real stewardship, project management, and stakeholder communication.",
          },
        ],
      },
    ],
    relatedLinks: [
      {
        title: "Young Champions · School & university projects",
        href: "/become-a-cause-champion",
      },
      {
        title: "#PehliClass · donate for education India",
        href: "/causes/wings-of-hope",
      },
      {
        title: "Become a Cause Champion",
        href: "/champion/apply",
      },
      {
        title: "How to Donate for Child Education in India (Step-by-Step + 80G)",
        href: "/blog/how-to-donate-for-child-education-in-india-80g",
      },
      {
        title: "Volunteer Opportunities (Delhi focus)",
        href: "/become-a-cause-champion",
      },
      {
        title: "How to Volunteer in India (full guide)",
        href: "/become-a-cause-champion",
      },
      {
        title: "Does Community Service Help with US/UK College Applications?",
        href: "/blog/community-service-college-applications-india",
      },
    ],
  },
  {
    id: "community-service-college-applications-india",
    category: "Student & Family Guide",
    author: "The Giving Circle Team",
    updated: "25 Jun 2026",
    title: "Does Community Service Help with US/UK College Applications?",
    summary:
      "An honest look at what admissions offices have publicly said they value, and how Indian students can think about service work without falling into the most common traps.",
    image: "/images/blog/ChatGPT_Image_Jun_25_2026_12_06_46_PM.png",
    imageAlt:
      "High school student reflecting on community service and college applications in India",
    sections: [
      {
        id: "section-1",
        heading: "The short answer",
        paragraphs: [
          "Based on what admissions offices have publicly stated, community service can help with US and UK university applications - but probably not in the way many Indian families assume.",
          "Among families applying abroad, service has become something close to a default. The consultant recommends it. The neighbour's daughter who got into her first-choice university did it. The school WhatsApp group circulates forwards about it. So families add it to the pile.",
          "The challenge is that admissions readers at the universities most Indian families target have seen these dutifully-added activities for many years. Public guidance from a number of selective universities has emphasized depth over breadth and sustained engagement over short bursts. What gets noticed is involvement that looks chosen, not assigned.",
          "In short: This post offers general perspective for families navigating university applications. Admissions outcomes depend on many factors beyond extracurricular involvement, and The Giving Circle does not represent that participating in any volunteer programme - ours or anyone else's - guarantees or improves admission to any specific institution.",
        ],
      },
      {
        id: "section-2",
        heading: "What admissions offices have publicly said they value",
        paragraphs: [
          "The points below are paraphrases from public admissions materials, not internal information.",
          "Stanford's admissions communications have referenced intellectual vitality and depth of engagement. Harvard's materials have referenced concern for others. The UCAS guidance for UK personal statements asks explicitly for evidence of skills and motivation rather than lists of activities.",
          "Read across these sources, the underlying questions a reader is likely to bring to an application are roughly: did the student do something hard, did they keep going past the point where it was novel, did anything change because of their work, and can they speak about it with specificity. The form of the activity matters less than how well the work answers those questions.",
        ],
      },
      {
        id: "section-3",
        heading: "Two patterns we often see",
        paragraphs: [
          "The two scenarios below are illustrative rather than drawn from any individual student. They describe patterns that appear in different forms across applications we read about and observe.",
        ],
        list: [
          "Pattern one - assembled: A student does several short internships and volunteer stints across one or two summers. Two weeks at a hospital. A week at a think tank. A short volunteer trip. The Common App essay reaches for general lessons about empathy or perspective. Supervisor relationships are shallow because there wasn't time for them to develop. The application reads as careful but assembled.",
          "Pattern two - lived: A student commits to one cause across a summer and keeps the relationship going through the school year. They notice a specific gap in how the organization works and propose something. The proposal takes a few iterations to land. By the next summer, the student is doing more than they were asked to do. The essay focuses on one specific moment or conversation that the work made possible. The application reads as someone who has lived inside a question.",
          "The total hours invested are not always dramatically different between these two patterns. The depth is.",
        ],
      },
      {
        id: "section-4",
        heading: "What this implies for the essay",
        paragraphs: [
          "A common pitfall in essays about service work is making the essay primarily about the student's personal growth. Personal-growth essays are common enough that admissions readers tend to spot them quickly.",
          "The stronger essays about service are often not really about the student. They tend to be about a specific person, a specific moment, a specific question the student didn't know how to answer.",
          "A useful structure: begin in a close scene rather than a panoramic one. Two people talking. One specific exchange. Then pull back. Why did that conversation stay with you? What did it make you wonder about? What did you do next to try to answer the question? Where did that leave you?",
          "The essay does not need to conclude neatly. It is often stronger when it leaves the reader with the sense that the student is still thinking.",
        ],
      },
      {
        id: "section-5",
        heading: "The case for starting early",
        paragraphs: [
          "For families whose child is in Class 9 or 10, a sustained narrative across multiple years is possible in a way it is not for a student starting in Class 12.",
          "The pattern that tends to produce the strongest applications is one thread carried across at least two summers and the school year between them: picking something, staying with it, deepening the involvement, and being able to talk about it as something that has actually shaped the student's thinking.",
          "It is difficult to manufacture this in the summer before Class 12. It is much more achievable starting in Class 10.",
        ],
      },
      {
        id: "section-6",
        heading: "How this fits with our campaigns",
        paragraphs: [
          "The campaigns we run are designed to support the kind of sustained engagement that admissions offices have indicated they value.",
          "A student who connects with menstrual hygiene through Wings of Hope can stay with that cause across multiple summers, deepening from awareness work into design, research, or local advocacy.",
          "For families with younger children, the most underrated move is starting now and letting the involvement compound.",
        ],
        list: [
          "Wings of Hope - menstrual health and girls' education",
          "Bowls of Hope - stray animal feeding and community care",
          "Pawsitive Protectors - vaccination and street-animal outreach",
          "#PehliClass with JWP - bridge programmes into formal school",
          "Brick by Brick - animal-shelter build programmes with AnimalCare India",
        ],
      },
      {
        id: "section-7",
        heading: "Further reading",
        paragraphs: [
          "Pair this essay with our pillar guide on meaningful summer projects for high school students in India, explore Young Champions for school and university project structures, and start a conversation through onboarding if you want help matching your child with a verified cause.",
        ],
      },
      {
        id: "section-8",
        heading: "Frequently asked questions",
        paragraphs: [
          "Common questions families ask about community service and university admissions abroad.",
        ],
        faqs: [
          {
            question:
              "Does community service guarantee admission to US or UK universities?",
            answer:
              "No. Admissions outcomes depend on many factors beyond extracurricular involvement, and The Giving Circle does not represent that participating in any volunteer programme guarantees or improves admission to any specific institution. What selective universities value is intellectual vitality, sustained commitment, and evidence that the student cared about outcomes beyond themselves.",
          },
          {
            question:
              "How many volunteer activities should my child list on the Common App?",
            answer:
              "Selective admissions readers consistently emphasize depth over breadth. Stacking numerous short, unrelated volunteer stints across one or two summers tends to read as assembled rather than lived. Admissions officers look for one or two focused threads sustained over time where the student made a tangible, verified contribution.",
          },
          {
            question: "What makes a community service essay stand out?",
            answer:
              "The stronger essays avoid generic declarations about personal growth or sudden empathy. Instead, they often zoom in on a close scene - a specific person, a conversation, or a question the student didn't know how to answer - and follow how that curiosity shaped their subsequent actions and ongoing thinking.",
          },
          {
            question:
              "When should we start planning community service for college applications?",
            answer:
              "Starting in Class 9 or 10 allows a student to carry a sustained thread across at least two summers and the school year between them. Deepening involvement over multiple years is difficult to manufacture in the summer before Class 12, but much more natural when begun early.",
          },
        ],
      },
    ],
    relatedLinks: [
      {
        title:
          "Meaningful Summer Projects for High School Students in India →",
        href: "/blog/meaningful-summer-projects-india",
      },
      {
        title: "Young Champions · School & university projects →",
        href: "/become-a-cause-champion",
      },
      {
        title: "Become a Cause Champion →",
        href: "/champion/apply",
      },
      {
        title: "Wings of Hope · menstrual health education →",
        href: "/causes/wings-of-hope",
      },
      {
        title: "Volunteer Opportunities (Delhi focus) →",
        href: "/become-a-cause-champion",
      },
      {
        title: "How to Volunteer in India (full guide) →",
        href: "/become-a-cause-champion",
      },
    ],
  },
  {
    id: "how-to-donate-for-child-education-in-india-80g",
    category: "Giving Guide",
    author: "The Giving Circle Team",
    updated: "20 Jul 2026",
    title:
      "Maximize Your Impact: Support Child Education in India and Gain 80G Tax Benefits",
    summary:
      "Donate for child education in India and enjoy 80G tax deductions. Discover impactful NGOs and track your donations effectively.",
    image: "/images/blog/ChatGPT_Image_May_25_2026_02_32_22_PM.png",
    imageAlt:
      "Children studying in a classroom in India, supported by child education giving",
    sections: [
      {
        id: "section-1",
        heading: "Why Child Education Donations Matter",
        paragraphs: [
          "When children stay in school, families can break the cycle of poverty over time. Education funding doesn’t only cover textbooks - it supports attendance, learning, and long-term pathways to livelihoods.",
          "As of mid-2026, approximately 13% of children aged 6-14 remain out of school, showing a slight improvement but underscoring the ongoing necessity for educational support through targeted donations.",
          "A recent study by the Ministry of Education indicates that each additional year of schooling can increase a child's future income by up to 12%, showcasing even greater economic benefits from educational support.",
          "The impact of education relies on the quality of execution. Therefore, it is crucial to select a verified NGO and track your donation's progress.",
          "Recent government initiatives, including the continued emphasis on the National Education Policy 2020 and the 'Padhe India, Badhe India' mission, aim to enhance educational access and reduce dropout rates.",
          "In line with this, the government's education spending allocation for FY 2026 has risen to ₹93,000 crores, directly reinforcing initiatives in child education.",
          "In short: Goal-focused giving is more effective than one-time donations without follow-up or transparency.",
        ],
      },
      {
        id: "section-2",
        heading: "Step-by-Step: How to Donate Effectively",
        paragraphs: [
          "Here’s a simple process to donate for child education in India with clarity and confidence:",
        ],
        list: [
          "Pick the cause: choose 'education' and ensure the NGO works with children in a defined geography.",
          "Choose your giving amount: consider starting with a small recurring contribution for consistent education support.",
          "Donate through The Giving Circle: your donation flows to verified education causes.",
          "Track impact: receive updates and visibility into how the funds support beneficiaries.",
          "Get your 80G receipt (for eligible donations): use it for tax deductions, according to Indian tax rules.",
        ],
      },
      {
        id: "section-3",
        heading: "How 80G Tax Benefits Work (High-Level)",
        paragraphs: [
          "In India, eligible donations under Section 80G can qualify for tax deductions. Currently, 50% of contributions are deductible for donations made to registered NGOs specializing in child education.",
          "Donations directed towards NGOs that specialize in child education continue to qualify for these deductions.",
          "Documentation must meet specific requirements for 80G eligibility. Always confirm your eligibility for each case and consult a qualified tax professional if needed.",
        ],
      },
      {
        id: "section-4",
        heading: "How to Choose a Verified NGO",
        paragraphs: [
          "A 'verified' NGO should meet documentation and transparency standards. On The Giving Circle, we focus on causes where verification and reporting mitigate uncertainty.",
          "Before donating, look for clear beneficiary focus, documented operations, and regular updates that showcase outcomes - not just announcements.",
          "In short: Prefer NGOs that provide regular utilization and impact reports to clarify what your funds supported.",
        ],
      },
      {
        id: "section-5",
        heading: "Common Mistakes to Avoid",
        paragraphs: [
          "Avoid these pitfalls when donating for child education:",
        ],
        list: [
          "Donating without verifying if the NGO supports education outcomes (not just administrative costs).",
          "Choosing solely based on 'claims' without evidence of transparency or reporting.",
          "Making a one-time donation when recurring support is crucial for keeping children in school.",
        ],
      },
      {
        id: "section-6",
        heading: "Frequently Asked Questions",
        paragraphs: [
          "Common questions about donating for child education and claiming 80G tax deductions in India.",
        ],
        faqs: [
          {
            question: "How do I donate for child education in India?",
            answer:
              "You can donate directly through verified platforms like The Giving Circle. Choose an education campaign, select your contribution amount (one-time or recurring), complete the secure payment, and receive verified updates on how your funds help keep children in classrooms.",
          },
          {
            question:
              "What is the current percentage of out-of-school children in India?",
            answer:
              "As of mid-2026, approximately 13% of children aged 6-14 remain out of school. While enrollment has improved, targeted community support and bridge programs remain essential to bring children into formal education.",
          },
          {
            question:
              "Do donations for education qualify for 80G tax benefits?",
            answer:
              "Yes, eligible donations to registered NGOs with active 80G certification qualify for up to a 50% tax deduction under Section 80G of the Indian Income Tax Act. Always ensure you receive a formal 80G receipt with the NGO's PAN and registration details.",
          },
          {
            question:
              "What recent government initiatives are aimed at improving child education in India?",
            answer:
              "Key initiatives include the continued implementation of the National Education Policy (NEP 2020), the 'Padhe India, Badhe India' mission for foundational literacy, and an increased budget allocation of ₹93,000 crores for FY 2026 aimed at reducing dropout rates.",
          },
          {
            question:
              "What are the expected trends in education funding in 2026?",
            answer:
              "In 2026, giving trends increasingly emphasize transparent, outcomes-based funding and recurring support rather than ad-hoc donations, with digital giving circles making collective impact measurable and accountable.",
          },
        ],
      },
    ],
    relatedLinks: [
      {
        title: "Donate for Education India →",
        href: "/causes/wings-of-hope",
      },
      {
        title: "Verified NGOs Directory →",
        href: "/causes",
      },
      {
        title: "What is a Giving Circle? →",
        href: "/about",
      },
      {
        title: "Explore Live Causes →",
        href: "/causes",
      },
    ],
  },
  {
    id: "verified-ngos-in-delhi",
    category: "Trust & Verification Guide",
    author: "The Giving Circle Team",
    updated: "20 Jul 2026",
    title:
      "Your Essential Guide to Trustworthy NGOs in Delhi for Verified Philanthropy",
    summary:
      "Discover verified NGOs in Delhi for impactful donations. Empower education and social causes in 2026 with transparency and trust.",
    image: "/images/blog/ChatGPT_Image_May_25_2026_02_37_47_PM.png",
    imageAlt:
      "NGO leaders and community volunteers collaborating on transparent social impact in Delhi",
    sections: [
      {
        id: "section-1",
        heading: "What “verified” means",
        paragraphs: [
          "The term “verified” ensures that the NGO or cause partner has undergone thorough documentation and transparency reviews, guiding you on how your contributions are utilized.",
          "Rather than solely trusting announcements, we encourage donors to seek evidence of structured operations and clear reporting.",
          "In short: Verification empowers you to donate confidently by emphasizing transparency over mere claims.",
        ],
      },
      {
        id: "section-2",
        heading: "Transparency signals to check",
        paragraphs: [
          "Before making a donation to an NGO in Delhi, look for these transparency signals:",
        ],
        list: [
          "Clear beneficiary focus (who the program serves and its operational area)",
          "Regular updates that detail outcomes rather than just fundraising appeals",
          "Utilization or impact reports that demonstrate progress over time",
          "How the organization communicates and addresses inquiries",
        ],
      },
      {
        id: "section-3",
        heading: "What to expect in donation updates",
        paragraphs: [
          "Effective updates should help you answer the question: “What changed because of this donation?”",
          "Seek details such as activity summaries, measurable progress, timelines, and, where possible, evidence of learning, attendance, or service delivery.",
        ],
        list: [
          "A timeline of activities (what occurred and when)",
          "High-level explanations of program costs",
          "Impact summaries that are straightforward to understand",
        ],
      },
      {
        id: "section-4",
        heading: "How to donate to verified NGOs in Delhi",
        paragraphs: [
          "Visit our Verified NGOs in Delhi page to explore trustworthy options.",
          "Select the causes you wish to support and choose a donation method that allows you to track outcomes (for example, recurring donations).",
          "Start by exploring live verified causes, whether you are championing child education, menstrual hygiene, or community animal welfare across Delhi NCR.",
          "In short: Recurring support often facilitates a clearer view of evolving outcomes.",
        ],
      },
      {
        id: "section-5",
        heading: "Frequently asked questions",
        paragraphs: [
          "Common questions about finding, evaluating, and donating to verified NGOs in Delhi.",
        ],
        faqs: [
          {
            question: "Are all NGOs on the platform verified?",
            answer:
              "Yes. Every NGO featured on The Giving Circle undergoes thorough verification of its legal status, 80G certification, operational history, and reporting transparency before any cause is launched.",
          },
          {
            question: "Does my donation qualify for 80G?",
            answer:
              "Yes, contributions to eligible verified NGOs on our platform qualify for tax deduction under Section 80G of the Indian Income Tax Act. You will receive an official tax receipt with the NGO's registration details.",
          },
          {
            question: "How often will I get updates?",
            answer:
              "Donors and Cause Champions receive regular milestone updates and progress reporting directly from the ground, showing measurable results and transparent utilization of funds.",
          },
          {
            question:
              "What recent trends are influencing NGO donations in India?",
            answer:
              "Donors in 2026 increasingly prioritize outcome-based accountability, multi-year recurring giving, and collective giving circles where friends and families pool funds for greater impact rather than making isolated, untracked contributions.",
          },
          {
            question:
              "What are the latest government initiatives regarding NGOs?",
            answer:
              "Recent regulatory guidelines in India emphasize streamlined digital compliance, stricter annual returns, and transparent online verification via portal registries to protect donor trust and ensure non-profit accountability.",
          },
          {
            question: "What factors should I consider when choosing an NGO?",
            answer:
              "Look for documented legal registration (12A/80G), transparent audited financial accounts, clear evidence of ground impact, responsiveness to donor inquiries, and a defined geographical and community focus.",
          },
        ],
      },
    ],
    relatedLinks: [
      {
        title: "Top NGOs in Delhi You Can Trust for Donations in 2026 →",
        href: "/causes",
      },
      {
        title: "NGO Registration Verification Guide India (2026) →",
        href: "/about",
      },
      {
        title:
          "India Philanthropy Report 2026: Strengthening Philanthropy Infrastructure →",
        href: "/blog",
      },
    ],
  },
  {
    id: "csr-projects-in-india",
    category: "CSR for Companies",
    author: "The Giving Circle Team",
    updated: "20 Jul 2026",
    title:
      "Updated Trends in CSR Initiatives in India for 2026: Key Insights and Developments",
    summary:
      "Explore the latest CSR trends in India for 2026, focusing on NGO partnerships, funding dynamics, and emerging technologies in corporate philanthropy.",
    image: "/images/blog/ChatGPT_Image_May_25_2026_02_40_10_PM.png",
    imageAlt:
      "Corporate team evaluating CSR social impact and NGO partnerships in India",
    sections: [
      {
        id: "section-1",
        heading: "What CSR Means (High-Level)",
        paragraphs: [
          "Corporate Social Responsibility (CSR) refers to the initiatives companies undertake to contribute positively to society, encompassing areas like education, healthcare, and community development.",
          "A robust CSR program typically includes a clear problem statement, defined beneficiaries, a funded plan, and ongoing monitoring with reporting.",
        ],
      },
      {
        id: "section-2",
        heading: "How CSR Projects Get Funded: Step-by-Step",
        paragraphs: ["A practical process companies can follow:"],
        list: [
          "Define focus areas (education, women empowerment, health, community development, etc.)",
          "Set the CSR budget and project duration",
          "Select partners and define roles (implementation, monitoring, reporting)",
          "Approve a spending plan and expected outcomes",
          "Track progress and review impact reporting",
        ],
      },
      {
        id: "section-3",
        heading: "Choosing a Verified Partner",
        paragraphs: [
          "Select partners based on clarity, documentation, and reporting capability.",
          "On The Giving Circle, verified causes are presented with structured information so CSR teams can understand what will be delivered and how updates are shared.",
          "In short: Prioritize organizations that communicate outcomes clearly and consistently.",
        ],
      },
      {
        id: "section-4",
        heading: "CSR Reporting: What to Expect",
        paragraphs: [
          "CSR reporting is often required by internal governance and compliance processes.",
          "At a practical level, expect structured updates that summarize activities, timelines, and outcomes. For compliance-specific needs, confirm requirements with your legal/advisory team.",
        ],
        list: [
          "Activity and progress updates (what happened)",
          "High-level cost allocation context",
          "Outcome snapshots that show change over time",
        ],
      },
      {
        id: "section-5",
        heading: "Recent Policy Changes Affecting CSR in India",
        paragraphs: [
          "The Corporate Laws (Amendment) Bill, 2026, has significantly altered CSR norms, raising the net profit threshold for mandatory CSR spending from ₹5 crore to ₹10 crore. Additionally, the timeframe for transferring unspent CSR funds to a separate account has been extended from 30 to 90 days, which aims to alleviate compliance burdens and foster strategic CSR investments.",
          "The Union Budget 2026 emphasizes enhanced public-private collaboration and scalable interventions, showcasing the government's dedication to boosting CSR effectiveness.",
          "As of mid-2026, corporate spending on CSR is projected to reach ₹45,000 crore, reflecting a notable increase in corporate commitment to social responsibilities.",
          "Technological advancements, such as AI and blockchain, are being leveraged to enhance transparency and accountability in CSR initiatives.",
        ],
      },
      {
        id: "section-6",
        heading: "How The Giving Circle Supports CSR Giving",
        paragraphs: [
          "The Giving Circle helps connect companies with trust-first, verified causes by providing structured cause information and a platform for consistent updates.",
          "This makes it easier to plan, fund, and monitor CSR initiatives with clarity.",
        ],
      },
      {
        id: "section-7",
        heading: "Frequently Asked Questions",
        paragraphs: [
          "Common questions from corporate teams, CSR committees, and company leaders planning CSR programs in India.",
        ],
        faqs: [
          {
            question:
              "Can my company fund CSR projects in India through The Giving Circle?",
            answer:
              "Yes. The Giving Circle connects corporate teams and giving circles with verified grassroots NGOs across priority sectors such as education, women's health, disaster relief, and animal welfare, providing structured reporting and transparent fund allocation.",
          },
          {
            question:
              "What are the recent changes in CSR compliance for companies?",
            answer:
              "Recent updates through the Corporate Laws (Amendment) Bill, 2026, have raised the mandatory CSR net profit threshold from ₹5 crore to ₹10 crore, and extended the window to transfer unspent funds to an unspent CSR account from 30 to 90 days, easing operational compliance.",
          },
          {
            question: "What is the projected growth of CSR spending in 2026?",
            answer:
              "As of mid-2026, corporate CSR expenditure across India is projected to reach approximately ₹45,000 crore, driven by larger corporate allocations and greater strategic focus on long-term, scalable community outcomes.",
          },
          {
            question: "How is technology influencing CSR initiatives in India?",
            answer:
              "Companies are increasingly utilizing AI for impact forecasting, digital verification registries for NGO due diligence, and automated milestone tracking to provide stakeholders with real-time visibility into project delivery.",
          },
          {
            question: "What role does the government play in CSR trends?",
            answer:
              "Through policy updates in Union Budget 2026 and initiatives like the National CSR Portal, the government encourages public-private partnerships, outcome-based monitoring, and alignment with national development priorities.",
          },
        ],
      },
    ],
    relatedLinks: [
      {
        title: "CSR Projects in India →",
        href: "/partner",
      },
      {
        title: "Verified NGOs Directory →",
        href: "/causes",
      },
      {
        title: "Verified NGOs in Delhi →",
        href: "/blog/verified-ngos-in-delhi",
      },
      {
        title: "Explore Live Causes →",
        href: "/causes",
      },
    ],
  },
  {
    id: "what-is-a-philanthropist-india",
    category: "Giving Guide",
    author: "The Giving Circle Team",
    updated: "25 Jun 2026",
    title:
      "Philanthropist Meaning in India: 80G Gifts, CSR & Giving Circles (Not Just Billionaires)",
    summary:
      "India-specific breakdown: philanthropist vs donor, how CSR reshaped volunteering budgets, recurring giving with 80G receipts, and links to verified NGOs - so Google snippets match Indian tax terminology.",
    image: "/images/blog/ChatGPT_Image_May_25_2026_02_42_12_PM.png",
    imageAlt:
      "Community members in India coming together to practice collective philanthropy and giving",
    sections: [
      {
        id: "section-1",
        heading: "What is a Philanthropist?",
        paragraphs: [
          "A philanthropist is someone who actively works to promote the welfare of others - typically through donations of money, time, or expertise to causes they care about.",
          "The word comes from the Greek \"philanthropia\" meaning love of humanity. But in practice, a philanthropist is simply someone who gives with intention and purpose - not just randomly.",
          "For Indian taxpayers, philanthropy also overlaps with receipts: recurring gifts to trusts with valid 80G approval can qualify for deductions within current Income-tax limits - a topic general AI snippets often skip.",
          "Philanthropy in the traditional sense was associated with billionaires and large foundations. That picture is changing fast, especially in India.",
          "In short: You do not need a large fortune to be a philanthropist. Giving with intention and consistency is what defines it.",
        ],
      },
      {
        id: "section-2",
        heading: "Philanthropy in India: A Brief History",
        paragraphs: [
          "India has a long tradition of giving - from temple donations and community kitchens (langar) to zakat in Muslim communities and dana in Hindu philosophy. Giving has always been part of Indian culture.",
          "Modern organised philanthropy in India grew significantly after 2013 when the Companies Act introduced the CSR mandate requiring companies above a threshold to spend 2% of profits on social causes.",
          "Today, India sees billions of rupees flowing annually into education, health, women empowerment, and disaster relief through both individual and corporate philanthropy.",
        ],
      },
      {
        id: "section-3",
        heading: "India Tax Context (80G) - Information, Not Legal Advice",
        paragraphs: [
          "Section 80G and related rules change with Finance Acts; eligibility also depends on whether the donee is approved for the year you donate. Use this article for orientation only and confirm limits, eligible shares, and filings with a qualified tax adviser.",
          "When you donate through The Giving Circle partner campaigns that display 80G eligibility, keep digital receipts with your records just as you would for any charitable gift.",
        ],
      },
      {
        id: "section-4",
        heading: "You Don't Need to Be Wealthy to Give",
        paragraphs: [
          "The biggest myth about philanthropy is that it requires large sums. Research consistently shows that collective giving - many people giving smaller amounts - often creates more sustained impact than single large donations.",
          "A recurring donation of ₹500 per month from 100 people creates a consistent ₹50,000 monthly fund that an NGO can plan around. That predictability is often more valuable than a one-time large gift.",
        ],
        list: [
          "Start with ₹200-₹500 per month - that is enough to make a real difference",
          "Recurring giving is more impactful than one-time donations",
          "Choose a cause you genuinely care about, not just the most popular one",
          "Ask for impact reports and updates - accountable giving is better giving",
        ],
      },
      {
        id: "section-5",
        heading: "What is a Giving Circle?",
        paragraphs: [
          "A giving circle is a group of people who pool their donations together to fund verified causes. Instead of each person giving ₹500 to different places with uncertain outcomes, a giving circle channels that collective fund toward a single verified, tracked cause.",
          "The Giving Circle is India's platform for this model. Cause Champions lead giving circles, bring together their networks, and direct collective funds to causes that are verified, transparent, and impact-reported.",
          "This is philanthropy made accessible - you become a philanthropist not by writing a large cheque, but by building a circle of people who give together.",
          "In short: A giving circle turns everyday people into effective philanthropists by combining their giving power.",
        ],
      },
      {
        id: "section-6",
        heading: "How to Start Giving in India Today",
        paragraphs: [
          "The simplest starting point is to pick one cause area you care about - education, animal welfare, women empowerment, disaster relief - and find a verified NGO working in that space.",
          "On The Giving Circle, you can explore verified causes, understand exactly what your donation funds, and receive impact updates. All listed causes are background-checked for FCRA registration, 80G certification, and audited financials.",
        ],
        list: [
          "Browse verified causes at thegivingcircle.in/causes",
          "Start a giving circle with your colleagues, family or friends",
          "Donate with 80G tax benefit eligibility",
          "Receive quarterly impact updates on your chosen cause",
        ],
      },
      {
        id: "section-7",
        heading: "Frequently Asked Questions",
        paragraphs: [
          "Common questions about what defines a philanthropist and how collective giving works in India.",
        ],
        faqs: [
          {
            question:
              "Is Section 80G the same as calling yourself a philanthropist?",
            answer:
              "No. Section 80G is simply a provision under the Indian Income Tax Act that offers deductions for donations to eligible institutions. Being a philanthropist is about your intentionality, values, and consistent commitment to social impact, whether you claim the tax deduction or not.",
          },
          {
            question:
              "What is the difference between a philanthropist and a donor?",
            answer:
              "A donor often gives occasionally or reactively in response to an appeal. A philanthropist approaches giving strategically and intentionally-often focusing on specific outcomes, supporting verified organizations over time, or pooling collective resources to create systemic change.",
          },
          {
            question: "Can I be a philanthropist with a small income in India?",
            answer:
              "Absolutely. When you give ₹200 to ₹500 monthly or start a giving circle with friends to collectively fund a classroom or animal shelter, you are practicing active philanthropy. Predictable, recurring support is often far more valuable to grassroots NGOs than irregular windfalls.",
          },
          {
            question: "What is a giving circle in simple terms?",
            answer:
              "A giving circle is a collaborative giving model where everyday individuals pool their personal donations together, decide which verified cause to support, and track the impact of their shared contribution as a community.",
          },
          {
            question:
              "Are donations to giving circles tax deductible in India?",
            answer:
              "Yes, when contributions flow directly to verified NGO partners that hold active Section 80G certification under Indian income tax law, eligible donors receive formal 80G receipts for tax deductions.",
          },
        ],
      },
    ],
    relatedLinks: [
      {
        title: "What is a Giving Circle? →",
        href: "/about",
      },
      {
        title: "Explore Live Causes →",
        href: "/causes",
      },
      {
        title: "#PehliClass · donate for education India →",
        href: "/causes/wings-of-hope",
      },
      {
        title: "Brick by Brick · Animal Care Gurgaon shelter →",
        href: "/causes",
      },
      {
        title: "Verified NGO list (India) →",
        href: "/causes",
      },
      {
        title: "Verified NGOs hub →",
        href: "/blog/verified-ngos-in-delhi",
      },
    ],
  },
  {
    id: "what-is-philanthropy-india",
    category: "Giving Guide",
    author: "The Giving Circle Team",
    updated: "25 Jun 2026",
    title: "What is Philanthropy? Why India Needs More Collective Giving",
    summary:
      "Philanthropy in India spans CSR, temples and digital giving - but Section 80G receipts, audited NGOs and monthly habits are what separate one-off sympathy from accountable impact. Learn definitions, pitfalls and how verified lists help Indian donors.",
    image: "/images/blog/ChatGPT_Image_May_25_2026_02_44_16_PM.png",
    imageAlt:
      "Volunteers and community members participating in collective philanthropy in India",
    sections: [
      {
        id: "section-1",
        heading: "What Philanthropy Means",
        paragraphs: [
          "Philanthropy literally means \"love of humanity.\" In practice, it refers to voluntary action for the public good - typically through donations of money, time, or skills to causes that benefit society.",
          "Philanthropy is different from charity in one important way: charity addresses immediate needs (feeding someone today), while philanthropy aims to solve the root causes of problems (changing the systems that cause hunger).",
          "Both are valuable. But effective philanthropy focuses on lasting change, not just short-term relief.",
          "For Indian taxpayers, recurring gifts routed through NGOs with active 80G approval can produce deductions within current Income-tax limits - Section 80G is not \"philanthropy\" by itself (it is a compliance label), yet it overlaps with how disciplined Indian households plan CSR-style personal giving.",
          "In short: Philanthropy is not about the size of the gift. It is about the intention to create lasting change.",
        ],
      },
      {
        id: "section-2",
        heading: "Types of Philanthropy",
        paragraphs: [
          "Philanthropy takes many forms in India and globally:",
        ],
        list: [
          "Individual giving: personal donations to NGOs, causes, or individuals in need",
          "Corporate philanthropy: CSR programmes under Schedule VII of the Companies Act",
          "Collective giving: groups pooling donations together (giving circles)",
          "Volunteering: contributing skills and time instead of or alongside money",
          "Impact investing: funding social enterprises that generate both returns and social outcomes",
        ],
      },
      {
        id: "section-3",
        heading: "Philanthropy in India Today",
        paragraphs: [
          "India's philanthropy landscape is growing rapidly. The CSR mandate introduced in 2013 brought billions of rupees annually into the social sector. Digital giving platforms have made it easier for individuals to give to verified causes.",
          "Despite this growth, most philanthropy in India still flows through informal channels with limited transparency or impact tracking. This is the gap The Giving Circle is designed to fill.",
          "India also has one of the highest rates of religious giving globally. But much of that giving lacks structured impact reporting - meaning donors often don't know what their money achieved.",
        ],
      },
      {
        id: "section-4",
        heading: "Why Collective Giving Works Better",
        paragraphs: [
          "Research across global giving studies consistently shows that collective philanthropy - many people giving together toward a shared goal - produces more sustained, measurable impact than individual sporadic donations.",
          "The reasons are practical: pooled funds give NGOs the scale to plan and execute programmes properly. Individual small donations are often too unpredictable to build a programme around. A consistent collective fund changes that.",
          "The giving circle model takes this further by adding social accountability - when your friends and colleagues are in your giving circle, you stay engaged and the cause stays funded.",
          "In short: A ₹500 monthly donation from 50 people creates a ₹25,000 monthly fund an NGO can actually plan around.",
        ],
      },
      {
        id: "section-5",
        heading: "How to Give Effectively in India",
        paragraphs: [
          "Effective philanthropy in India starts with three things: choosing a verified NGO, giving consistently, and asking for impact reports.",
          "The Giving Circle makes all three easy. Every listed cause is verified for FCRA registration, 80G certification, and audited financials. Cause Champions lead giving circles that keep donations consistent. And impact updates are part of every cause page.",
        ],
        list: [
          "Choose causes with verified NGO credentials (FCRA, 80G, audited financials)",
          "Give monthly rather than one-time for sustained impact",
          "Join or start a giving circle to multiply your impact",
          "Use 80G receipts to claim tax deductions under Section 80G",
        ],
      },
      {
        id: "section-6",
        heading: "Frequently Asked Questions",
        paragraphs: [
          "Common questions about philanthropy, collective giving, and 80G tax deductions in India.",
        ],
        faqs: [
          {
            question: "What is the simplest definition of philanthropy?",
            answer:
              "Philanthropy is voluntary action, giving, or service aimed at creating systemic, lasting positive change for the public good, rather than merely offering short-term relief.",
          },
          {
            question: "Is philanthropy only for rich people in India?",
            answer:
              "No. Everyday citizens practicing monthly giving or pooling donations through community giving circles are active philanthropists. Predictable, collective contributions of ₹500/month often provide grassroots NGOs with greater stability than occasional large gifts.",
          },
          {
            question:
              "What is the difference between philanthropy and CSR in India?",
            answer:
              "Philanthropy encompasses all voluntary giving by individuals, families, and foundations. CSR refers specifically to the legally mandated 2% net-profit social expenditure required of eligible companies under Section 135 of the Indian Companies Act.",
          },
          {
            question: "Is Section 80G the same as being philanthropic?",
            answer:
              "No. Section 80G is an income tax provision enabling deductions on eligible charitable donations. Philanthropy is the intentional mindset and action of supporting social betterment; 80G is a regulatory incentive.",
          },
          {
            question:
              "How does The Giving Circle support philanthropy in India?",
            answer:
              "The Giving Circle connects Cause Champions and donors with verified grassroots NGOs, simplifies recurring giving, facilitates collective giving circles, and ensures quarterly outcome reports and 80G tax receipts.",
          },
        ],
      },
    ],
    relatedLinks: [
      {
        title: "What is a Giving Circle? →",
        href: "/about",
      },
      {
        title: "What is a Philanthropist? →",
        href: "/blog/what-is-a-philanthropist-india",
      },
      {
        title: "Verified NGO list (India) →",
        href: "/causes",
      },
      {
        title: "CSR Projects in India →",
        href: "/blog/csr-projects-in-india",
      },
      {
        title: "How to Volunteer in India (full guide) →",
        href: "/become-a-cause-champion",
      },
      {
        title: "Explore Live Causes →",
        href: "/causes",
      },
    ],
  },
  {
    id: "how-to-donate-to-ngos-india",
    category: "Giving Guide",
    author: "The Giving Circle Team",
    updated: "25 Jun 2026",
    title: "How to Donate to NGOs in India: A Complete Guide (2026)",
    summary:
      "A step-by-step guide to donating to verified NGOs in India. Learn how to find trustworthy organisations, verify credentials, claim 80G tax benefits, and track your impact.",
    image: "/images/blog/ChatGPT_Image_May_25_2026_03_02_12_PM.png",
    imageAlt:
      "Guide on how to donate to verified NGOs in India with 80G receipts and accountability",
    sections: [
      {
        id: "section-1",
        heading: "Why NGO Verification Matters Before Donating",
        paragraphs: [
          "India has over 3 million registered NGOs - but only a fraction are active, transparent, and publishing verified impact data. This makes verification essential before you donate.",
          "Street fundraisers, social media campaigns, and online drives often lack the documentation trail that gives donors confidence. A few simple checks can protect your donation and ensure it reaches the intended beneficiaries.",
          "In short: Verified NGOs are registered, audited, and transparent about how they use your money.",
        ],
      },
      {
        id: "section-2",
        heading: "Step-by-Step: How to Donate to an NGO in India",
        paragraphs: [
          "Follow this process for every donation you make to an NGO in India:",
        ],
        list: [
          "Decide your cause area: education, health, animal welfare, women empowerment, disaster relief, or CSR",
          "Find NGOs working in that area with verifiable credentials",
          "Check FCRA registration on the Ministry of Home Affairs portal",
          "Verify 80G certification on the Income Tax e-filing portal",
          "Ask for or search for audited financial statements (last 2 years)",
          "Review impact reports - what outcomes did previous donations fund?",
          "Donate through a trusted platform that holds NGOs accountable",
          "Save your donation receipt for 80G tax deduction claims",
        ],
      },
      {
        id: "section-3",
        heading: "How to Verify an NGO's Credentials",
        paragraphs: [
          "The three credentials every serious NGO in India should have are: FCRA registration, 80G certification, and audited financials.",
          "FCRA (Foreign Contribution Regulation Act) registration is issued by the Ministry of Home Affairs and is mandatory for NGOs receiving foreign funds. You can verify it at mha.gov.in.",
          "80G certification is issued by the Income Tax Department. Donations to 80G-certified NGOs are eligible for tax deductions. Verify at the incometax.gov.in portal.",
          "Audited financial statements show how previous donations were used. Any legitimate NGO should be able to share these on request.",
        ],
        list: [
          "FCRA: check at mha.gov.in",
          "80G: check at incometax.gov.in",
          "Audited accounts: ask the NGO directly or look on their website",
          "Registration: check on the NGO Darpan portal at ngoapp.gov.in",
        ],
      },
      {
        id: "section-4",
        heading: "80G Tax Deduction: What Donors Need to Know",
        paragraphs: [
          "Section 80G of the Income Tax Act allows Indian taxpayers to deduct donations made to eligible organisations from their taxable income. The deduction is typically 50% of the donated amount, subject to limits.",
          "To claim the deduction, you need a valid 80G receipt from the NGO. This receipt should include: the NGO's name, PAN, 80G registration number, your name and PAN, the donation amount, and the date.",
          "Always confirm 80G eligibility with your tax advisor, as rules and limits can vary by individual circumstances.",
          "In short: Save every 80G receipt. You will need it when filing your income tax return.",
        ],
      },
      {
        id: "section-5",
        heading: "Common Mistakes to Avoid When Donating in India",
        paragraphs: [
          "Even well-intentioned donors make avoidable mistakes. Here are the most common:",
        ],
        list: [
          "Donating based on emotional social media posts without verifying the NGO",
          "Giving cash to street fundraisers without credentials or receipts",
          "Not asking for impact reports after donating",
          "Donating one-time when recurring giving creates more sustained impact",
          "Ignoring 80G receipts and missing legitimate tax deductions",
          "Choosing NGOs only by name recognition without checking audited financials",
        ],
      },
      {
        id: "section-6",
        heading: "Frequently Asked Questions",
        paragraphs: [
          "Common questions about donating safely to NGOs in India, verifying registrations, and claiming 80G tax benefits.",
        ],
        faqs: [
          {
            question: "How do I find verified NGOs to donate to in India?",
            answer:
              "Look for organizations listed on platforms with rigorous due diligence like The Giving Circle. Verify their active 80G and 12A registrations on the Income Tax portal, check FCRA records on mha.gov.in if donating from abroad, and review recent audited annual financial reports.",
          },
          {
            question: "Is my donation to an NGO in India tax deductible?",
            answer:
              "Yes, donations made to NGOs with valid Section 80G registration are eligible for up to a 50% tax deduction under the Indian Income Tax Act. Ensure you receive an official stamped receipt containing both your PAN and the NGO's 80G registration number.",
          },
          {
            question: "What is FCRA registration and why does it matter?",
            answer:
              "FCRA (Foreign Contribution Regulation Act) registration is granted by the Ministry of Home Affairs, permitting an Indian NGO to legally receive foreign donations. It represents a stringent level of government oversight and financial compliance.",
          },
          {
            question: "Can I donate online to NGOs in India safely?",
            answer:
              "Yes, provided you use verified platforms with encrypted payment gateways, direct NGO disbursement, and instant receipt generation. Avoid unsecured direct bank transfers or UPI handles circulated on social media without verifiable institutional receipts.",
          },
        ],
      },
    ],
    relatedLinks: [
      {
        title: "Verified NGOs in Delhi →",
        href: "/blog/verified-ngos-in-delhi",
      },
      {
        title: "How to Donate for Child Education India →",
        href: "/blog/how-to-donate-for-child-education-in-india-80g",
      },
      {
        title: "NGO Directory India →",
        href: "/causes",
      },
      {
        title: "Explore Live Causes →",
        href: "/causes",
      },
    ],
  },
  {
    id: "how-to-donate-for-women-empowerment-india",
    category: "Giving Guide",
    author: "The Giving Circle Team",
    updated: "25 Jun 2026",
    title:
      "How to Donate for Women Empowerment in India: NGOs, Tax Benefits and Impact",
    summary:
      "Find verified NGOs working on women empowerment in India. Learn how to donate effectively, claim 80G tax benefits, and track real outcomes for women and girls.",
    image: "/images/blog/ChatGPT_Image_May_25_2026_03_04_17_PM.png",
    imageAlt:
      "How to donate for women empowerment in India: verified NGOs, tax benefits and impact",
    sections: [
      {
        id: "section-1",
        heading: "Why Women Empowerment Donations Matter",
        paragraphs: [
          "Women's economic empowerment is one of the highest-impact investment areas in international development. When women earn income, they reinvest 90% of it into their families - compared to 35% for men, according to UN Women data.",
          "Despite this, millions of women and girls in India face barriers to education, employment, and safety. Menstrual hygiene taboos, early marriage, lack of vocational training, and gender-based violence all limit women's potential.",
          "Donations to verified women empowerment NGOs directly fund the interventions that break these barriers - education, skills training, health access, and economic opportunity.",
          "In short: Women's empowerment is not a charity issue. It is an economic and social multiplier.",
        ],
      },
      {
        id: "section-2",
        heading: "What Does Women Empowerment Funding Actually Support?",
        paragraphs: [
          "Not all women empowerment NGOs do the same work. Before you donate, understand what specific programmes your money will fund:",
        ],
        list: [
          "Girls' education and school retention programmes (keeping girls in school through Class 10 and beyond)",
          "Menstrual hygiene education and sanitary pad distribution (addressing period poverty)",
          "Vocational and skills training for adult women (stitching, computers, handicrafts)",
          "Self-help groups and microfinance access",
          "Legal aid and support for survivors of gender-based violence",
          "Awareness campaigns on reproductive health and rights",
        ],
      },
      {
        id: "section-3",
        heading: "How to Choose a Verified Women Empowerment NGO",
        paragraphs: [
          "The same verification standards that apply to any NGO apply here: FCRA registration, 80G certification, and audited financials. But for women empowerment specifically, also look for:",
        ],
        list: [
          "Specific beneficiary data: how many women or girls are served, in which geographies",
          "Outcome metrics: enrolment rates, income increases, skills certifications issued",
          "Transparency about programme costs and delivery",
          "Evidence of community involvement and locally-led implementation",
          "Impact reports that show what changed for beneficiaries, not just activities run",
        ],
      },
      {
        id: "section-4",
        heading: "80G Tax Benefits for Women Empowerment Donations",
        paragraphs: [
          "Donations to 80G-certified NGOs working on women empowerment are eligible for tax deductions under Section 80G of the Income Tax Act, just like any other eligible donation.",
          "The deduction is typically 50% of the donated amount, subject to the limits and conditions applicable in your individual case. You need a valid 80G receipt from the NGO to claim this deduction.",
          "All verified NGOs listed on The Giving Circle are background-checked for 80G certification. Your receipt is generated automatically for eligible donations.",
          "In short: Your women empowerment donation saves you tax and changes lives. Claim your 80G deduction.",
        ],
      },
      {
        id: "section-5",
        heading: "Verified NGOs Working on Women Empowerment in India",
        paragraphs: [
          "The Giving Circle works with JWP (Joint Women's Program), which focuses on women and girls' education in Delhi NCR. Their programmes cover school retention, digital literacy for girls, and life skills training for women.",
          "Our platform verifies all partner NGOs for FCRA registration, 80G certification, and audited accounts before listing them. You can explore current women empowerment causes and donate with confidence.",
        ],
        list: [
          "JWP: girls' education and school retention, Delhi NCR",
          "Cause page: thegivingcircle.in/ngo-for-women-empowerment",
          "All NGOs verified for FCRA, 80G, and audited financials",
          "Impact updates provided for every cause",
        ],
      },
      {
        id: "section-6",
        heading: "Frequently Asked Questions",
        paragraphs: [
          "Common questions about donating to women empowerment initiatives, vetting NGOs, and claiming tax benefits in India.",
        ],
        faqs: [
          {
            question: "Which are the best NGOs for women empowerment in India?",
            answer:
              "Leading verified organizations include Joint Women's Programme (JWP), SEWA, and other grassroots non-profits registered with valid 80G and 12A certifications. Look for NGOs that publish clear beneficiary numbers, audited accounts, and regular outcome reports.",
          },
          {
            question: "Is my donation for women empowerment tax deductible?",
            answer:
              "Yes, donations made to registered Indian NGOs holding Section 80G certification qualify for a 50% tax deduction under the Income Tax Act. A formal stamped receipt with the NGO's PAN, registration number, and your PAN is provided upon donation.",
          },
          {
            question: "How do I know my women empowerment donation is being used well?",
            answer:
              "Choose platforms that conduct independent audits and track measurable indicators like school completion rates, vocational certifications, or micro-enterprise launches. Look for periodic photo and field updates from the NGO.",
          },
          {
            question: "Can companies fund women empowerment as a CSR project in India?",
            answer:
              "Yes. Promoting gender equality, empowering women, and setting up homes or hostels for women and orphans are expressly listed under Schedule VII of the Companies Act, 2013 as qualifying CSR activities.",
          },
        ],
      },
    ],
    relatedLinks: [
      {
        title: "NGO for Women Empowerment India →",
        href: "/causes/wings-of-hope",
      },
      {
        title: "#PehliClass · donate for education India →",
        href: "/causes/wings-of-hope",
      },
      {
        title: "Brick by Brick · Animal Care Gurgaon shelter →",
        href: "/causes/bricks-by-bricks",
      },
      {
        title: "Verified NGOs in Delhi →",
        href: "/blog/verified-ngos-in-delhi",
      },
      {
        title: "CSR Projects in India →",
        href: "/blog/csr-projects-in-india",
      },
    ],
  },
  {
    id: "cas-duke-of-edinburgh-volunteer-certificate-india",
    category: "Student & Family Guide",
    author: "The Giving Circle Team",
    updated: "25 Jun 2026",
    title: "CAS, Duke of Edinburgh & Verified Volunteer Certificates in India",
    summary:
      "A practical guide for Indian students to service hours and certificates that count toward CAS, DofE, and PVSA. What the frameworks require, how to document properly.",
    image: "/images/blog/ChatGPT Image Jun 25, 2026, 12_01_27 PM.png",
    imageAlt:
      "CAS, Duke of Edinburgh, and verified volunteer certificates guide for Indian students",
    sections: [
      {
        id: "section-1",
        heading: "The Frameworks: CAS, DofE, and PVSA",
        paragraphs: [
          "If your school runs CAS or the Duke of Edinburgh's Award, service is not optional and the documentation is not a formality. This post is for IB Diploma candidates, students enrolled in DofE at any level, and anyone aiming for the President's Volunteer Service Award.",
          "CAS (Creativity, Activity, Service) is part of the IB Diploma Programme. The Service strand requires engagement with a community need, demonstrated initiative, meaningful reflection, and evidence across seven learning outcomes. The current IB CAS guide is the authoritative source.",
          "The Duke of Edinburgh's Award runs at Bronze, Silver, and Gold levels. The Service section requires sustained voluntary work, with minimums that vary by level, verified by an assessor who is not a family member. Refer to the official DofE handbook for current Service requirements at each level.",
          "The President's Volunteer Service Award (PVSA) is a US-administered recognition that some Indian families pursue. It requires verified volunteer hours within a 12-month period, certified by an approved certifying organization. The official PVSA website lists current hour thresholds by age group and award level.",
          "In short: The specific hour requirements and timelines change occasionally. Check the official sources before relying on any number you see online, including in this post.",
        ],
      },
      {
        id: "section-2",
        heading: "What Counts as Service",
        paragraphs: [
          "Common principles apply across these frameworks. The work has to be voluntary - no compensation, no academic credit, no payment in any form. It has to benefit a community or cause outside the student and the student's family. It has to be supervised by someone outside the family. It has to be documented as the work happens, not reconstructed at the end. And it has to involve genuine reflection, not just a log of hours.",
          "What is generally excluded:",
        ],
        list: [
          "Helping at family events or internal school activities without external impact",
          "Social media activity without underlying work in the community",
          "Unsupervised \"research\" hours with no verifiable output or supervisor",
          "Work that was compensated in any way - including goods, gifts, or favours",
          "Hours that cannot be independently verified by a named supervisor",
        ],
      },
      {
        id: "section-3",
        heading: "Documentation That Holds Up",
        paragraphs: [
          "The most common documentation failure is treating it as a final-week task. By then, supervisors have moved on, photos are scattered, and the hours log is full of approximations. Five elements worth having in place by the end of the engagement:",
        ],
        list: [
          "A weekly log with dates, hours, what was done, and one or two lines of reflection. A few minutes per week.",
          "A named supervisor with contact details, captured early. Confirm willingness to verify hours and provide a brief letter if needed.",
          "Visual evidence: photos, short videos, screenshots of campaign materials. Permissions handled appropriately, especially where children or vulnerable adults are involved.",
          "Outputs: any work produced, saved in a usable form.",
          "A certificate from a registered organization at the end, issued in a way that the school or assessor can verify if asked.",
        ],
      },
      {
        id: "section-4",
        heading: "A Note on Certificate-Mill Programmes",
        paragraphs: [
          "There are programmes - some marketed heavily to Indian families - whose primary deliverable is a certificate in exchange for a fee. Some of these are legitimate. Many are not.",
          "A useful test: can the organization be verified on the NGO Darpan portal or the Ministry of Corporate Affairs portal? Does it have publicly available audited accounts? Does it have a track record longer than its brochure suggests?",
          "A certificate from a programme that exists primarily to issue certificates may carry less weight than no certificate at all. A CAS coordinator who receives documentation they cannot verify will ask questions - or simply not accept the hours.",
        ],
      },
      {
        id: "section-5",
        heading: "How TGC Certificates Work",
        paragraphs: [
          "Every volunteer engagement through The Giving Circle is run with a registered partner NGO. We work to match the student with a contact at the partner organization, support their involvement in defined campaign activities, and the partner NGO issues a certificate at the end documenting their participation.",
          "Where additional verification is requested by a school, assessor, or admissions office, we work to provide it. The intent is straightforward: nothing about the documentation should require an asterisk.",
        ],
      },
      {
        id: "section-6",
        heading: "Practical Advice by Framework",
        paragraphs: [
          "For IB students starting CAS: the Service strand often has the thinnest evidence among the three CAS components. A sustained summer with one campaign, with reflections written as the work happens, can address this. Use concrete language in reflections, not the generic register. \"I learned about inequality\" is not a reflection. \"The supervisor told me that of the twenty girls who dropped out of school last year, fourteen cited period-related absences\" is.",
          "For DofE candidates: plan the calendar backward from the deadline. Bronze, Silver, and Gold each have minimum durations. Starting early in the season generally helps. Make sure the supervisor you identify is willing and reachable throughout - losing a supervisor mid-engagement is the most common avoidable disruption.",
          "For PVSA aspirants: track hours weekly, in writing. Students consistently undercount when they estimate at the end. The hour thresholds for the teen levels are achievable with sustained summer involvement plus continuation through one school term.",
        ],
      },
      {
        id: "section-7",
        heading: "Frequently Asked Questions",
        paragraphs: [
          "Common questions from students and parents regarding CAS hours, DofE assessor sign-offs, and service verification.",
        ],
        faqs: [
          {
            question: "Does a certificate from The Giving Circle count as CAS evidence?",
            answer:
              "Yes, provided your school's CAS coordinator approves the activity proposal beforehand. Because TGC partners with registered NGOs and provides a named supervisor, detailed hour logs, and clear reflections, students can fulfill IB CAS learning outcomes with verifiable proof.",
          },
          {
            question: "What documentation should I bring to my CAS coordinator?",
            answer:
              "Bring a completed activity plan with learning outcomes mapped, weekly timestamped hour logs signed by the NGO project supervisor, photo evidence of completed fieldwork or workshops, and the formal certificate of completion.",
          },
          {
            question: "How do I verify that an NGO is legitimate for DofE purposes?",
            answer:
              "Check that the non-profit is officially registered (e.g., under NGO Darpan or Registrar of Societies), has a non-family assessor willing to write the final assessor report, and has operated verifiable on-ground programmes with clear community impact.",
          },
          {
            question: "What are the current PVSA hour requirements for Indian teens?",
            answer:
              "Under current PVSA guidelines, teens aged 11-15 generally require 50-74 hours for Bronze, 75-99 hours for Silver, and 100+ hours for Gold within a 12-month period. Young adults aged 16-25 require 100-174 hours for Bronze, 175-249 hours for Silver, and 250+ hours for Gold. Confirm specific guidelines with your certifying organization.",
          },
        ],
      },
    ],
    relatedLinks: [
      {
        title: "Meaningful Summer Projects for High School Students in India →",
        href: "/blog/meaningful-summer-projects-india",
      },
      {
        title: "Does Community Service Help with US/UK College Applications? →",
        href: "/blog/community-service-college-applications-india",
      },
      {
        title: "Five Volunteer Project Ideas for Indian Students This Summer →",
        href: "/blog/volunteer-project-ideas-students-india",
      },
      {
        title: "A Parent's Guide to a Meaningful Summer →",
        href: "/blog/parents-guide-meaningful-summer-india",
      },
      {
        title: "Browse Campaigns →",
        href: "/causes",
      },
      {
        title: "How to Volunteer in India (full guide) →",
        href: "/become-a-cause-champion",
      },
    ],
  },
  {
    id: "volunteer-project-ideas-students-india",
    category: "Student & Family Guide",
    author: "The Giving Circle Team",
    updated: "25 Jun 2026",
    title: "Five Volunteer Project Ideas for Indian Students This Summer",
    summary:
      "Concrete projects students can take on across menstrual hygiene, women's empowerment, hunger, animal welfare, and education. For IB, DofE, and college applicants.",
    image: "/images/blog/ChatGPT Image Jun 25, 2026, 12_01_48 PM.png",
    imageAlt:
      "Five volunteer project ideas for Indian students across education, hunger, and animal welfare",
    sections: [
      {
        id: "section-1",
        heading: "1. Menstrual Hygiene",
        paragraphs: [
          "Menstruation continues to contribute to school absence and dropouts - 23 million underprivileged girls every year. The causes are partly material (access to products) and partly cultural (silence, stigma, inadequate information).",
          "Projects worth doing:",
        ],
        list: [
          "Design a three-session workshop module for one government school in your area, covering biology, hygiene, and the most common myths. Run the workshop. Track whether questions changed between session one and session three.",
          "Build a set of explanation cards in your local language, properly designed, that the partner NGO can use across multiple schools.",
          "Conduct a small survey of menstrual awareness in twenty households in an under-served community. Write it up as a short report. The act of doing the survey teaches more than reading about the issue.",
          "Work with the distribution team on logistics, then write a short piece about what you learned about why distribution alone does not solve the problem.",
        ],
      },
      {
        id: "section-2",
        heading: "2. Women's Empowerment",
        paragraphs: [
          "The word \"empowerment\" has been used so often it has lost meaning. The work that actually changes things tends to be concrete: vocational skills, financial literacy, market access, and confidence with transactions and tools many women have been kept away from.",
          "Projects worth doing:",
        ],
        list: [
          "Run three financial literacy sessions for women in a partner programme, covering savings, digital payments, and how micro-loans work. Use real examples, not abstract ones.",
          "Help women artisans set up basic online storefronts on Instagram or a simple platform. Write the product descriptions. Take the photographs.",
          "Document the lives and work of ten women in the programme, with their permission. Short written profiles or a photo essay. These often become useful for the NGO's own communications.",
          "Create a simple skills directory: which women in the programme can do what, who in the local area might hire them, who has hired them before.",
        ],
      },
      {
        id: "section-3",
        heading: "3. Hunger",
        paragraphs: [
          "Hunger in urban India is largely a problem of distribution and what nutritionists describe as hidden hunger - enough calories, not enough micronutrients. The interesting work is often in the logistics and the mapping, not just the moment of giving food.",
          "Projects worth doing:",
        ],
        list: [
          "Help map food access in a specific neighbourhood: where do children eat, how often, what. Unglamorous fieldwork, but produces something the NGO can use afterwards.",
          "Support meal distribution operations and introduce basic data discipline: routes, quantities, gaps. Build a simple donor and inventory tracking spreadsheet for a partner organization that probably doesn't have one. Show them how to use it.",
          "Run a focused food waste audit in your own school or apartment complex. The audit and the awareness campaign that follows it can be genuinely useful.",
        ],
      },
      {
        id: "section-4",
        heading: "4. Animal Welfare",
        paragraphs: [
          "Animal welfare is one of the faster-growing areas of philanthropic interest in India. It consistently produces engaged student volunteers, possibly because the work is immediate and tactile.",
          "Projects worth doing:",
        ],
        list: [
          "Volunteer at a partner shelter doing the actual work: feeding, basic care, socialization with newer rescues. The least glamorous option and often the one that produces the strongest material later.",
          "Run a sterilization and vaccination awareness drive in one residential community. The goal is changed behaviour from a specific RWA, not a poster nobody reads.",
          "Document rescue cases and produce short videos for the partner NGO. There is a real shortage of decent video content in this space.",
          "Build a basic lost-and-found portal or adoption-matching system for the shelter. Many still run on WhatsApp, which works poorly at scale.",
        ],
      },
      {
        id: "section-5",
        heading: "5. Education of Children",
        paragraphs: [
          "This is the most volunteered-for cause and often the most superficially performed. The work matters when you engage with the actual problem, which is rarely \"the children need someone to spend time with them\" and usually \"the curriculum or method isn't working and nobody has time to fix it.\"",
          "Projects worth doing:",
        ],
        list: [
          "Pick one topic - phonics, basic arithmetic, environmental science. Design a five-session module. Teach it. Refine it after session two when you discover it isn't working the way you thought.",
          "Build low-cost teaching aids the NGO can use after you leave: game-based math materials, story cards, simple science kits.",
          "Run a small reading programme with weekly progress tracking. Don't try to scale it. Twenty children, twelve weeks, careful records.",
          "Develop short video lessons in the local language and hand the files over to the NGO.",
        ],
      },
      {
        id: "section-6",
        heading: "Choosing the Right Cause for You",
        paragraphs: [
          "You don't choose causes purely rationally. You notice that one of the descriptions above made you slightly uncomfortable, or curious, or annoyed. That is information.",
          "The most reliable signal is not \"which cause looks most impressive\" but \"which one I kept reading past the point where I was supposed to stop.\" Pay attention to that.",
        ],
      },
      {
        id: "section-7",
        heading: "Frequently Asked Questions",
        paragraphs: [
          "Practical guidance on selecting a volunteer project, balancing time, and completing school service requirements.",
        ],
        faqs: [
          {
            question: "How do I pick one cause if more than one interests me?",
            answer:
              "Select the one where you can commit consistently for 4 to 8 weeks rather than trying to split your time across multiple causes. Deep engagement with measurable outputs in one cause always produces more meaningful learning and documentation than superficial hours across many.",
          },
          {
            question: "How many hours a week do these projects require?",
            answer:
              "Most student projects take between 4 to 8 hours per week, typically structured around one or two weekend field sessions or dedicated weekday afternoon workshop planning.",
          },
          {
            question: "Can I do these projects remotely?",
            answer:
              "Yes, aspects such as building donor tracking sheets, designing multilingual learning cards, conducting curriculum research, or producing video lessons can be completed remotely in coordination with the partner NGO.",
          },
          {
            question: "Do these project ideas count for CAS or DofE service hours?",
            answer:
              "Yes. When arranged through a verified non-profit partner with a designated supervisor, clear weekly goals, and documented reflections, these projects directly satisfy CAS service strands and DofE volunteer criteria.",
          },
        ],
      },
    ],
    relatedLinks: [
      {
        title: "Meaningful Summer Projects for High School Students in India →",
        href: "/blog/meaningful-summer-projects-india",
      },
      {
        title: "CAS, Duke of Edinburgh & Verified Volunteer Certificates →",
        href: "/blog/cas-duke-of-edinburgh-volunteer-certificate-india",
      },
      {
        title: "Does Community Service Help with US/UK College Applications? →",
        href: "/blog/community-service-college-applications-india",
      },
      {
        title: "A Parent's Guide to a Meaningful Summer →",
        href: "/blog/parents-guide-meaningful-summer-india",
      },
      {
        title: "Browse Campaigns →",
        href: "/causes",
      },
      {
        title: "How to Volunteer in India (full guide) →",
        href: "/become-a-cause-champion",
      },
    ],
  },
  {
    id: "parents-guide-meaningful-summer-india",
    category: "Family & Parent Guide",
    author: "The Giving Circle Team",
    updated: "25 Jun 2026",
    title:
      "A Parent's Guide to a Meaningful Summer: Helping Your Teen Use This Break Well",
    summary:
      "How to help your teenager use the summer well, without it turning into another item on your to-do list. For Indian parents thinking about universities abroad.",
    image: "/images/blog/ChatGPT Image Jun 25, 2026, 12_02_00 PM.png",
    imageAlt:
      "A parent's guide to a meaningful summer for teenagers in India: service, balance, and university readiness",
    sections: [
      {
        id: "section-1",
        heading: "Why This Matters More Than It Did When You Were Eighteen",
        paragraphs: [
          "The admissions landscape has shifted in ways your generation did not encounter. Standardized scores have compressed at the top across selective US universities, so they differentiate less than they used to. Essays are now read with more scrutiny because AI tools can produce a competent paragraph. Activity lists have grown similar enough that admissions readers focus on depth rather than length.",
          "What still differentiates, based on public guidance from admissions offices: a student who has done something for someone else, sustained it long enough to learn something from it, and can speak about it in a way that does not sound rehearsed.",
          "This is partly good news and partly hard news. Good because money buys less of this advantage than it used to. Hard because there is no shortcut.",
          "In short: This post offers general perspective for families navigating university applications. Admissions outcomes depend on many factors beyond extracurricular involvement, and The Giving Circle does not represent that participating in any volunteer programme guarantees or improves admission to any specific institution.",
        ],
      },
      {
        id: "section-2",
        heading: "The Two Conversations That Matter More Than the Planning",
        paragraphs: [
          "Before searching for programmes or NGOs, two conversations tend to do most of the useful work.",
          "The first is about what bothers your child. Not what would look good. Not what you think they should care about. Ask them what stories they keep noticing, what they argue with their friends about, what they get angry about online. The answer is often more specific than parents expect, and it is usually the right starting point.",
          "The second is about what they are actually good at. A child who is good with people can contribute to a cause differently from one who is good with code, design, or numbers. Matching the skill to the cause tends to produce better work and, as a side effect, better essays.",
          "Both conversations work best when they don't feel like interviews. Try them in the car or at dinner. Anywhere that isn't your study with the laptop open.",
        ],
      },
      {
        id: "section-3",
        heading: "Patterns That Tend to Produce Thin Summers",
        paragraphs: [
          "A few patterns produce summers that look full and feel empty. Worth naming so they can be recognized.",
        ],
        list: [
          "Short volunteer trips abroad. The two-week trip to a school in Tanzania, the photo-heavy week in Ladakh, the orphanage visit in Nepal. Admissions readers see many of these, and they are sometimes read for what they often are: paid experiences.",
          "Many shallow involvements rather than one or two deep ones. A few days at five organizations tends to read weaker than one month at one. This is counterintuitive enough that many parents do not believe it until later.",
          "Volunteering at a family friend's NGO. It can be difficult to make this read as independent work. Not impossible. Difficult.",
          "Programmes priced disproportionately to what they deliver. There are good paid programmes; many marketed heavily to Indian parents are not among the strongest. If the programme exists primarily to sell certificates, the certificate is likely to carry less weight than it appears to.",
          "Performative documentation. A summer documented heavily on Instagram and lightly in real life is increasingly easy to spot.",
        ],
      },
      {
        id: "section-4",
        heading: "What a Good Summer Tends to Look Like",
        paragraphs: [
          "It is, frankly, less photogenic than parents would like. The child commits to one cause, signs up with a registered organization, spends six to eight hours a week for eight to ten weeks doing real work, and ends with one tangible thing they produced. A campaign, a report, a set of materials, a piece of writing.",
          "A useful test: in October, can the child tell you the name of the person they worked with at the NGO, one specific thing they did in early July, and one thing they thought about differently after the summer ended. If those three answers exist, the summer worked.",
          "The certificate at the end is almost a side effect, but it is the side effect that everyone asks for. So it needs to come from a real organization.",
        ],
      },
      {
        id: "section-5",
        heading: "How TGC Fits In",
        paragraphs: [
          "The Giving Circle partners with registered NGOs working in India. Our five campaigns are built around the kind of sustained engagement that admissions offices have indicated they value. Students who sign up are matched with a contact at the partner organization, contribute to defined campaign activities, and receive a certificate at the end documenting their participation.",
          "We are not the only way to do this well. We are a reasonable place to start, particularly if you do not already have a relationship with an NGO you trust.",
        ],
      },
      {
        id: "section-6",
        heading: "A Realistic Plan for the Next Eight Weeks",
        paragraphs: [
          "Have the two conversations this weekend. Pick a cause by next weekend. Sign up. Start the first week of summer break, even if only a few hours, so that the rhythm is established.",
          "Then sit back. This is the hard part. The summer will go better if you let your child report on it to you rather than manage it for them. Ask what they did this week. Listen. Resist the urge to suggest improvements. Much of what they will learn, they will learn from problems you would have prevented.",
          "In short: In September, ask them to write three pages about what they noticed. Save those pages. They become the spine of the eventual application essay.",
        ],
        list: [
          "This week: have the \"what bothers you\" conversation, without the laptop open.",
          "Next week: commit to one cause. Contact a registered NGO or sign up through a structured platform.",
          "First week of summer: begin - even two or three hours - to establish the habit before it can be deferred.",
          "July: look for one tangible output to produce by the end of August. Let your child define what it is.",
          "August: save the output. Ask your child to write three pages about what they noticed. These become the spine of the eventual application essay.",
        ],
      },
      {
        id: "section-7",
        heading: "Frequently Asked Questions",
        paragraphs: [
          "Answers to common dilemmas parents face when helping high schoolers plan constructive, authentic summer engagement.",
        ],
        faqs: [
          {
            question: "My child is not motivated to plan this. What do I do?",
            answer:
              "Start with what genuinely frustrates or interests them in daily life rather than imposing an academic extracurricular requirement. Give them agency to choose the cause, schedule their own calls with the NGO coordinator, and set their own goals.",
          },
          {
            question: "How much should a meaningful summer cost?",
            answer:
              "Real community service and authentic student projects with verified non-profits should cost little to nothing. Be wary of commercial programmes charging exorbitant fees solely to issue an international certificate.",
          },
          {
            question: "My child is starting Class 12. Is it too late to make this count?",
            answer:
              "No. A single 6 to 8 week summer engagement in early Class 12 with deep focus, an accountable non-profit, and concrete output can provide the primary personal narrative for college supplemental essays and interviews.",
          },
          {
            question: "Should I manage the summer, or let my child lead?",
            answer:
              "Provide structural scaffolding (safety, transport, schedule boundaries) but let the student own day-to-day coordination and delivery. Admissions committees and interviewers quickly sense when a teenager is reciting parent-directed activities versus describing genuine personal ownership.",
          },
        ],
      },
    ],
    relatedLinks: [
      {
        title: "Meaningful Summer Projects for High School Students in India →",
        href: "/blog/meaningful-summer-projects-india",
      },
      {
        title: "Does Community Service Help with US/UK College Applications? →",
        href: "/blog/community-service-college-applications-india",
      },
      {
        title: "CAS, Duke of Edinburgh & Verified Volunteer Certificates →",
        href: "/blog/cas-duke-of-edinburgh-volunteer-certificate-india",
      },
      {
        title: "Five Volunteer Project Ideas for Indian Students This Summer →",
        href: "/blog/volunteer-project-ideas-students-india",
      },
      {
        title: "Browse Campaigns →",
        href: "/causes",
      },
      {
        title: "How to Volunteer in India (full guide) →",
        href: "/become-a-cause-champion",
      },
    ],
  },
] as const;

export type BlogArticle = (typeof BLOG_ARTICLES)[number];
export type BlogSection = BlogArticle["sections"][number];

export function getBlogArticle(id: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((article) => article.id === id);
}

export function getBlogCategories(): string[] {
  return [...new Set(BLOG_ARTICLES.map((article) => article.category))];
}
