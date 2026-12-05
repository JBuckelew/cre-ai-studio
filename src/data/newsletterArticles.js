/* Newsletter-adapted guides (In Practice + Perspectives), credited to Topher, Jonathan or a friend of the Studio.
 * Generated from content/newsletter-to-web/tools/build_entries.py (do not edit by hand; edit the draft and rebuild).
 * Related cards and the Person author schema are resolved in useCases.js. */
export const newsletterArticles = [
 {
  "slug": "how-to-create-a-claude-skill-for-teams",
  "titleTag": "How to Create a Claude Skill Your Team Will Use | CRE AI Studio",
  "metaDescription": "How to create a Claude skill a CRE team will trust: build it from three finished BOVs, hide one as the answer key, grade line by line, then test on another.",
  "h1": "How to Create a Claude Skill for Your Team: The Answer-Key Method, With a BOV Example",
  "dek": "A skill you build for yourself can be fixed as you go. A skill you hand to your team has to work the first time. Topher Stephenson's 7-step method tests it against finished BOVs your team already produced.",
  "answerHtml": "<strong>TL;DR:</strong> How to create a Claude skill your whole team will trust: build it against finished work you already have. Take three finished BOVs, give AI the inputs behind one of them plus a different BOV as the template, hold the real one back as the answer key, grade AI's version line by line, then lock the lessons into the skill and test it on the third. The grading is where the time goes, and it's what makes the skill work for people who weren't there when you built it.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/how-to-create-a-claude-skill-for-teams",
  "ogImage": "https://creaistudio.com/use-cases-images/how-to-create-a-claude-skill-for-teams.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/how-to-create-a-claude-skill-for-teams.png",
  "ogImageAlt": "Diagram by Topher Stephenson: five-step method to create a Claude skill for a team, using a BOV generator as the example. Step 1, gather three finished BOVs (A, B and C) plus the real inputs behind A and B. Step 2, first run: give AI BOV A's inputs, your instructions and BOV C as the template. Step 3, hide the answer key: never show AI BOV A, and grade its version against it. Step 4, grade and lock: give line-by-line feedback, have it try again, then lock what it learned into the skill. Step 5, test on BOV B's inputs and repeat until it gets it right every time.",
  "imageCaption": "Diagram summarizing Topher Stephenson's answer-key method for team skills, adapted from the Nov 18, 2026 CRE AI Studio newsletter.",
  "ogDescription": "Three finished BOVs, one held back as the answer key, line-by-line grading, then a test on a deal the skill never saw. The method behind Claude skills CRE teams actually use.",
  "twitterDescription": "Personal Claude skills can be fixed as you go. Team skills can't. A 7-step method for building one from finished BOVs, with the prompts for each step.",
  "faqHeading": "FAQ: How to create a Claude skill",
  "faq": [
   {
    "q": "How do I create a Claude skill for my team?",
    "a": "Start from finished work. Gather three completed examples of the deliverable and the real inputs behind two of them. Give AI one set of inputs, your instructions and a different example as the template, but hold the matching finished version back as an answer key. Grade AI's output line by line, have it try again, lock the lessons into the skill, then test it on the second set of inputs."
   },
   {
    "q": "How do I test a Claude skill before rolling it out?",
    "a": "Run it on real inputs it never saw during the build and compare the output to the finished version your team produced, line by line. If it misses, give feedback, update the skill and run it again. Keep testing against real examples until it gets them right on repeat, and have someone who wasn't part of the build run it once."
   },
   {
    "q": "Why shouldn't I give AI the finished example I'm grading against?",
    "a": "Because it's the answer key. If AI sees the finished BOV you want it to recreate, it copies instead of learning the process, and you can't tell whether the skill will work on a new property. Give it a different finished example as the template and keep the matching one back so you have something honest to grade against."
   },
   {
    "q": "How many examples do I need to build a reliable Claude skill?",
    "a": "Three finished examples is the starting point: one to build against, one as the template and one to test on. Processes with lots of nuance or outliers need more test runs. If the nuance never ends, split the work into separate skills, such as one BOV skill per property type, rather than forcing one skill to cover everything."
   },
   {
    "q": "How do I share a Claude skill with my team?",
    "a": "On Claude Team and Enterprise plans, open Customize, then Skills, and use the menu next to the skill to share it with teammates. Shared skills are view-only and update for everyone when you change them. Team and Enterprise owners can also provision a skill for the whole organization. ChatGPT offers skills on eligible Business, Enterprise, Healthcare and Edu plans."
   },
   {
    "q": "Can AI build a BOV?",
    "a": "AI can draft a broker opinion of value from your comps, property information and analysis, in your template, if you teach it how your team does it. Use the answer-key method so you know it matches your team's work before anyone relies on it. Do your own analysis anyway; the skill should speed up the write-up, not replace your judgment on value."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/how-to-create-a-claude-skill-for-teams.png",
  "heroImageSrc": "/use-cases-images/how-to-create-a-claude-skill-for-teams.png",
  "author": "topher",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/cre-ai-studio-newsletter-november-18-2026",
    "label": "Nov 18, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/cre-ai-studio-newsletter-november-18-2026",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-11-18",
  "bylineDate": "Dec 4, 2026",
  "kicker": "AI Guide · Brokerage",
  "kickerHref": "/use-cases/task/brokerage",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 9,
  "tools": [
   "claude",
   "chatgpt"
  ],
  "tasks": [
   "brokerage"
  ],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    },
    {
     "key": "chatgpt",
     "name": "ChatGPT",
     "href": "/use-cases/tool/chatgpt"
    }
   ],
   "tasks": [
    {
     "key": "brokerage",
     "name": "Brokerage",
     "href": "/use-cases/task/brokerage"
    }
   ]
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "how-to-install-claude-skills-cre-library",
   "ai-agent-vs-workflow-claude-skills-cre",
   "claude-skills-commercial-real-estate-deal-analyzer"
  ],
  "featured": false,
  "primaryKeyword": "how to create a claude skill",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/how-to-create-a-claude-skill-for-teams#article",
   "headline": "How to Create a Claude Skill for Your Team: The Answer-Key Method, With a BOV Example",
   "description": "How to create a Claude skill a CRE team will trust: build it from three finished BOVs, hide one as the answer key, grade line by line, then test on another.",
   "articleSection": "AI Guides",
   "keywords": [
    "how to create a claude skill",
    "claude skills for teams",
    "how to test claude skills",
    "claude skills best practices",
    "broker opinion of value",
    "bov",
    "claude skills",
    "chatgpt skills"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/how-to-create-a-claude-skill-for-teams.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/how-to-create-a-claude-skill-for-teams",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/how-to-create-a-claude-skill-for-teams",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "AI Skills that Actually Work for CRE Teams",
     "url": "https://creaistudio.beehiiv.com/p/cre-ai-studio-newsletter-november-18-2026",
     "datePublished": "2026-11-18",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/how-to-create-a-claude-skill-for-teams#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "How do I create a Claude skill for my team?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Start from finished work. Gather three completed examples of the deliverable and the real inputs behind two of them. Give AI one set of inputs, your instructions and a different example as the template, but hold the matching finished version back as an answer key. Grade AI's output line by line, have it try again, lock the lessons into the skill, then test it on the second set of inputs."
     }
    },
    {
     "@type": "Question",
     "name": "How do I test a Claude skill before rolling it out?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Run it on real inputs it never saw during the build and compare the output to the finished version your team produced, line by line. If it misses, give feedback, update the skill and run it again. Keep testing against real examples until it gets them right on repeat, and have someone who wasn't part of the build run it once."
     }
    },
    {
     "@type": "Question",
     "name": "Why shouldn't I give AI the finished example I'm grading against?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Because it's the answer key. If AI sees the finished BOV you want it to recreate, it copies instead of learning the process, and you can't tell whether the skill will work on a new property. Give it a different finished example as the template and keep the matching one back so you have something honest to grade against."
     }
    },
    {
     "@type": "Question",
     "name": "How many examples do I need to build a reliable Claude skill?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Three finished examples is the starting point: one to build against, one as the template and one to test on. Processes with lots of nuance or outliers need more test runs. If the nuance never ends, split the work into separate skills, such as one BOV skill per property type, rather than forcing one skill to cover everything."
     }
    },
    {
     "@type": "Question",
     "name": "How do I share a Claude skill with my team?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "On Claude Team and Enterprise plans, open Customize, then Skills, and use the menu next to the skill to share it with teammates. Shared skills are view-only and update for everyone when you change them. Team and Enterprise owners can also provision a skill for the whole organization. ChatGPT offers skills on eligible Business, Enterprise, Healthcare and Edu plans."
     }
    },
    {
     "@type": "Question",
     "name": "Can AI build a BOV?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "AI can draft a broker opinion of value from your comps, property information and analysis, in your template, if you teach it how your team does it. Use the answer-key method so you know it matches your team's work before anyone relies on it. Do your own analysis anyway; the skill should speed up the write-up, not replace your judgment on value."
     }
    }
   ]
  },
  "bodyHtml": "<p>We get more requests from CRE firms to build ChatGPT or Claude skills for their teams than we can take on. So we showed CRE AI Studio members the framework we actually use, so they can do it themselves. It isn't rocket science. It's time invested now so your team saves time later.</p>\n<h2>Why a Team Skill Is Different From a Personal One</h2>\n<p>Building a skill for yourself is simple. Have AI do something for you, iterate until it gets it right, then ask it to bundle the work into a skill. Now you can run that task on repeat just by using the skill. If you hit a roadblock later, you update the skill for the nuance and keep going.</p>\n<p>Building a skill for a team is different. If your team tries it and it doesn't work, they probably won't use it again. People lose confidence in AI quickly. So a team skill has to work before you hand it over, and the way to get there is to test it against work you've already finished and know is right.</p>\n<h2>What You Need Before You Create a Claude Skill for Your Team</h2>\n<p>The example here is a BOV generator. A broker opinion of value (BOV) is a broker's written estimate of what a property should sell for, backed by comps and analysis. The method works for any deliverable your team produces over and over: investor updates, lease abstracts, market surveys, LOIs.</p>\n<ul>\n<li><strong>Three finished BOVs</strong> your team already produced. Call them BOV A, BOV B and BOV C. The fresher the better, so the inputs are still easy to find.</li>\n<li><strong>The real inputs behind BOV A and BOV B:</strong> comps, property information, your analysis, whatever the person who built them actually used.</li>\n<li><strong>Your instructions:</strong> how someone on your team turns those inputs into a finished BOV.</li>\n</ul>\n<p>Just because AI can perform its own analysis doesn't mean you should skip yours. The inputs should be the ones your team really used.</p>\n<h2>How to Create a Claude Skill in 7 Steps (the Answer-Key Method)</h2>\n<h3>Steps 1 and 2: Gather the Finished Work and Its Inputs</h3>\n<p>Pull BOV A, B and C, then dig up the actual inputs used to create A and B. You'll use A to build the skill, C as the template and B as the final test.</p>\n<h3>Step 3: Give AI the Inputs, the Template and Your Instructions, but Not the Answer</h3>\n<p>Give AI BOV A's inputs, your instructions on how to turn inputs into a BOV, and BOV C as the template for what the finished product looks like.</p>\n<p>Do <strong>not</strong> give it BOV A. That's the answer key. You grade against it. You don't hand it over. You're trying to get AI to recreate what you did on BOV A from the inputs, the template and your instructions.</p>\n<h3>Step 4: Make AI Ask Its Questions First</h3>\n<p>Before AI starts work, tell it to ask you every question it needs answered to do the task. This exposes gaps in your inputs and places in your instructions where it would otherwise guess. AI is getting better at asking on its own, but asking for it up front saves you a round.</p>\n<pre class=\"prompt\"><code>I want to build a reusable skill that creates a broker opinion of value (BOV) the way our team does.\n\nAttached:\n- The inputs for one property: [comps, rent roll or lease abstract, expenses, property details, our analysis]\n- A finished BOV for a different property, to use as the template for structure, sections and formatting: [BOV C]\n- Our instructions for turning inputs into a BOV: [paste instructions]\n\nBefore you start, ask me every question you need answered to do this the way we would. List them all at once. Do not start the BOV until I answer.</code></pre>\n<h3>Step 5: Compare AI's Version to the Real One, Line by Line</h3>\n<p>AI produces its own version of BOV A. Call it BOV A2. Compare BOV A (your work) against BOV A2 (AI's work) line by line. This is the evaluation, and it's where most of the time goes when we build skills with teams. The more thorough the evaluation, the more likely AI nails it on the next try. How to give the feedback is covered in the next section.</p>\n<h3>Step 6: Run It Again, Then Create a Claude Skill From It</h3>\n<p>Have AI try again with the feedback in mind. Most of the time it nails the second pass. When it does, tell it to lock everything it learned into the skill.</p>\n<pre class=\"prompt\"><code>That version matches what we would have produced. Turn this whole process into a skill: the inputs it needs, the questions it should ask first, the steps, the template structure, and every correction I gave you, written as rules.\n\nInclude what NOT to put in the BOV. Before you bundle it, ask me anything else you need to make the skill work for someone on my team who wasn't part of this conversation.</code></pre>\n<h3>Step 7: Test the Skill on BOV B</h3>\n<p>Now use the skill. Give it the inputs for BOV B and compare AI's work against the real BOV B. If you followed the steps, it often nails this run. Run step 7 as many times as you need, against real inputs and real finished examples, until it nails it on repeat.</p>\n<h2>How to Grade AI's Work So the Next Pass Lands</h2>\n<p>Give the feedback in one prompt, or on a marked-up copy of the deliverable. A marked-up copy works well for spreadsheets and reports, where you can add a column for line-by-line feedback. It also works well in Claude Design, where you can leave comments on different pages. Cover three things:</p>\n<ul>\n<li><strong>What it got right.</strong> So it keeps doing it.</li>\n<li><strong>What it got wrong or missed.</strong> For each one, ask why. Often the answer is another gap in your inputs or instructions, or an assumption you don't want it making again.</li>\n<li><strong>Anything extra you don't want.</strong> Extra information in the output is often more common than wrong or missing information.</li>\n</ul>\n<pre class=\"prompt\"><code>Here is our real BOV for this property [attach BOV A]. Compare it to yours line by line.\n\nWhat you got right: [list]\nWhat you got wrong or missed: [list]. For each one, tell me why you did it that way.\nWhat you included that we don't want in a BOV: [list]\n\nDon't redo the BOV yet. First tell me what you would change in your approach and what was missing from my inputs or instructions.</code></pre>\n<h2>When One Skill Isn't Enough</h2>\n<p>The more nuance and outliers a process has, the more examples you'll need to run before you can trust the skill. If the nuance never ends, split it. Repeat the whole process for separate skills, such as BOVs for different property types, instead of forcing one skill to cover everything.</p>\n<h2>Rolling the Skill Out to Your Team</h2>\n<p>Once it passes on BOV B and any extra test runs, it's ready to share. On Claude Team and Enterprise plans, you can share a skill from Customize, then Skills, using the menu next to the skill. Shared skills are view-only, and when you update the skill, your teammates get the new version automatically. Team and Enterprise owners can also provision a skill for everyone in the organization. On ChatGPT, skills are available to eligible Business, Enterprise, Healthcare and Edu users, subject to workspace settings.</p>\n<p>If your team is installing a skill for the first time, point them to our walkthrough on <a href=\"/use-cases/how-to-install-claude-skills-cre-library\">how to install Claude skills</a>.</p>\n<h2>What to Check Before You Call It Done</h2>\n<ul class=\"checks\">\n<li>BOV A was never in the conversation before you graded it.</li>\n<li>The skill passed on a BOV it never saw while you were building it (BOV B).</li>\n<li>The skill includes the questions it should ask before starting, as well as the steps.</li>\n<li>Your \"don't include\" rules made it into the skill, not only the conversation.</li>\n<li>Someone on your team who wasn't part of the build has run it once.</li>\n<li>You know which property types or situations it hasn't been tested on yet.</li>\n</ul>\n<h2>How to Start</h2>\n<p>Pick the deliverable your team produces most often and has the most finished examples of. Block real time for the first evaluation, because that's where the time goes. Again, it's not rocket science. It's time. The time spent on the evaluation and feedback is the difference between a skill you need to fix as you go and one that works.</p>\n<p>If you're still deciding whether a task should be a skill at all, read <a href=\"/use-cases/ai-agent-vs-workflow-claude-skills-cre\">AI agent vs workflow</a> first. For an example of a finished CRE skill built from other people's skill files, see this <a href=\"/use-cases/claude-skills-commercial-real-estate-deal-analyzer\">Claude deal analyzer skill</a>. Our full workshop on building skills with Claude is inside <a href=\"https://creaistudio.com/#pricing\">CRE AI Studio</a>.</p>"
 },
 {
  "slug": "claude-excel-skill-underwriting-rules",
  "titleTag": "Claude Excel Skill for Underwriting Rules | CRE AI Studio",
  "metaDescription": "Set up a Claude Excel skill, Instructions and a Standards tab so Claude in Excel applies your vacancy floor, exit cap spread and tab order on every deal.",
  "h1": "Claude Excel Skill Setup: Make Claude in Excel Follow Your Underwriting Rules on Every Deal",
  "dek": "Claude in Excel keeps chat history on one computer and won't carry your house rules to the next deal or the next analyst. Jonathan Buckelew's fix uses three layers: Instructions, an underwriting skill and a Standards tab inside the workbook.",
  "answerHtml": "<strong>TL;DR:</strong> A Claude Excel skill, paired with Instructions and a Standards tab, is how you get Claude in Excel to apply your underwriting rules (a 5% vacancy floor, an exit cap at going-in plus 50 bps, tabs in a set order) on every deal. Claude in Excel stores chat history in your browser on one computer and doesn't sync it, so old chats won't carry your rules. Put house rules in Instructions, your process in a skill, and your assumptions in a Standards tab that travels with the file.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/claude-excel-skill-underwriting-rules",
  "ogImage": "https://creaistudio.com/use-cases-images/claude-excel-skill-underwriting-rules.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/claude-excel-skill-underwriting-rules.png",
  "ogImageAlt": "Diagram by Jonathan Buckelew: three layers that make Claude in Excel follow your underwriting rules. Layer 1, Instructions: house rules set in the add-in Settings, applied to every Excel conversation. Layer 2, a Claude Excel skill: your underwriting process, with the same tab order and pass/fail tests on every deal. Layer 3, a Standards tab: every assumption inside the workbook, with its source and last-updated date. Result: the rules apply on any computer and for any teammate, because chat history stays on one computer.",
  "imageCaption": "Diagram summarizing Jonathan Buckelew's setup for Claude in Excel underwriting rules, adapted from the Nov 4, 2026 CRE AI Studio newsletter.",
  "ogDescription": "Claude in Excel doesn't remember your 5% vacancy floor. Three fixes that do: Instructions in settings, an underwriting skill, and a Standards tab that travels with the workbook.",
  "twitterDescription": "Chat history in Claude in Excel stays on one computer. Here's how to make your underwriting rules apply on every deal and for every analyst instead.",
  "faqHeading": "FAQ: Claude Excel skill and underwriting rules",
  "faq": [
   {
    "q": "Does Claude in Excel have memory?",
    "a": "Not the way the Claude app does. Claude in Excel stores chat history locally in your browser, doesn't sync it across devices, and lets you clear it from Settings. To make your rules stick, write them where Claude looks every time: Instructions in the add-in settings, a skill for your process, and a Standards tab inside the workbook."
   },
   {
    "q": "How do I add a Claude Excel skill?",
    "a": "Create or upload the skill in your Claude settings and make sure it's enabled. Skills you've enabled in Claude are available in the Excel add-in. Claude applies relevant skills automatically, or you can type a forward slash in the add-in sidebar and pick the skill. Test it on a deal you already underwrote before relying on it."
   },
   {
    "q": "Where do I set custom instructions in Claude for Excel?",
    "a": "Open Settings in the Claude add-in sidebar and use the Instructions field. Instructions apply to every conversation in Excel, so they suit house rules like a vacancy floor, an exit cap spread, hurdle rates and never hardcoding numbers in formulas. They only apply in Excel and are separate from Instructions in PowerPoint or Word."
   },
   {
    "q": "How can my team share the same underwriting assumptions in Claude in Excel?",
    "a": "Put them in a Standards tab in your underwriting template: each assumption, its value, where it came from and when it was last updated. Claude reads the whole workbook, so the rules travel with the file to any computer and any teammate. Instructions and chat history don't travel that way."
   },
   {
    "q": "Is Claude in Excel good for real estate underwriting?",
    "a": "It's useful for building and populating models, tracing assumptions and catching errors, and it works better when your rules are written into Instructions, a skill and a Standards tab. Anthropic says it isn't recommended for final client deliverables without human review or for audit-critical calculations without verification, so review every model before it goes to IC."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/claude-excel-skill-underwriting-rules.png",
  "heroImageSrc": "/use-cases-images/claude-excel-skill-underwriting-rules.png",
  "author": "jonathan",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/make-claude-in-excel-follow-your-underwriting-rules-every-time",
    "label": "Nov 4, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/make-claude-in-excel-follow-your-underwriting-rules-every-time",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-11-04",
  "bylineDate": "Dec 4, 2026",
  "kicker": "AI Guide · Underwriting",
  "kickerHref": "/use-cases/task/underwriting",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 8,
  "tools": [
   "claude",
   "excel"
  ],
  "tasks": [
   "underwriting"
  ],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    },
    {
     "key": "excel",
     "name": "Excel",
     "href": "/use-cases/tool/excel"
    }
   ],
   "tasks": [
    {
     "key": "underwriting",
     "name": "Underwriting",
     "href": "/use-cases/task/underwriting"
    }
   ]
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "claude-for-excel-real-estate-proforma",
   "real-estate-underwriting-model-review-claude-chatgpt",
   "how-to-create-a-claude-skill-for-teams"
  ],
  "featured": false,
  "primaryKeyword": "claude excel skill",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/claude-excel-skill-underwriting-rules#article",
   "headline": "Claude Excel Skill Setup: Make Claude in Excel Follow Your Underwriting Rules on Every Deal",
   "description": "Set up a Claude Excel skill, Instructions and a Standards tab so Claude in Excel applies your vacancy floor, exit cap spread and tab order on every deal.",
   "articleSection": "AI Guides",
   "keywords": [
    "claude excel skill",
    "claude in excel",
    "claude for excel",
    "underwriting assumptions",
    "claude skills",
    "excel underwriting",
    "commercial real estate underwriting",
    "standards tab"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/claude-excel-skill-underwriting-rules.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/claude-excel-skill-underwriting-rules",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/claude-excel-skill-underwriting-rules",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "How to make Claude in Excel follow your underwriting rules every time",
     "url": "https://creaistudio.beehiiv.com/p/make-claude-in-excel-follow-your-underwriting-rules-every-time",
     "datePublished": "2026-11-04",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/claude-excel-skill-underwriting-rules#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "Does Claude in Excel have memory?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Not the way the Claude app does. Claude in Excel stores chat history locally in your browser, doesn't sync it across devices, and lets you clear it from Settings. To make your rules stick, write them where Claude looks every time: Instructions in the add-in settings, a skill for your process, and a Standards tab inside the workbook."
     }
    },
    {
     "@type": "Question",
     "name": "How do I add a Claude Excel skill?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Create or upload the skill in your Claude settings and make sure it's enabled. Skills you've enabled in Claude are available in the Excel add-in. Claude applies relevant skills automatically, or you can type a forward slash in the add-in sidebar and pick the skill. Test it on a deal you already underwrote before relying on it."
     }
    },
    {
     "@type": "Question",
     "name": "Where do I set custom instructions in Claude for Excel?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Open Settings in the Claude add-in sidebar and use the Instructions field. Instructions apply to every conversation in Excel, so they suit house rules like a vacancy floor, an exit cap spread, hurdle rates and never hardcoding numbers in formulas. They only apply in Excel and are separate from Instructions in PowerPoint or Word."
     }
    },
    {
     "@type": "Question",
     "name": "How can my team share the same underwriting assumptions in Claude in Excel?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Put them in a Standards tab in your underwriting template: each assumption, its value, where it came from and when it was last updated. Claude reads the whole workbook, so the rules travel with the file to any computer and any teammate. Instructions and chat history don't travel that way."
     }
    },
    {
     "@type": "Question",
     "name": "Is Claude in Excel good for real estate underwriting?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "It's useful for building and populating models, tracing assumptions and catching errors, and it works better when your rules are written into Instructions, a skill and a Standards tab. Anthropic says it isn't recommended for final client deliverables without human review or for audit-critical calculations without verification, so review every model before it goes to IC."
     }
    }
   ]
  },
  "bodyHtml": "<p>A team I was coaching had been using Claude in Excel for underwriting, and one of them said something I hear all the time: Claude in Excel doesn't have memory. That's partly true. It doesn't apply your underwriting rules unless you set them up, things like a 5% vacancy floor, an exit cap at going-in plus 50 bps, or tabs in a set order. The fix is writing those rules down in the places Claude looks every time.</p>\n<p>(Anthropic's own docs call the add-in Claude for Excel. Same product. For the basics of building a proforma with it, start with our <a href=\"/use-cases/claude-for-excel-real-estate-proforma\">Claude for Excel proforma guide</a>.)</p>\n<h2>Why Claude in Excel Forgets Your Underwriting Rules</h2>\n<p>Claude in Excel keeps its chat history on the one computer you used. Anthropic's documentation says the history is stored locally in your browser, isn't synced across devices, and can be cleared from Settings at any time. So chat history alone won't carry your rules from one computer to the next, or from you to an analyst on your team.</p>\n<p>There's a second reason not to lean on chat history. As of December 2026, Anthropic's Excel documentation warns that after the September and October 2026 Microsoft 365 updates on Windows, some users were missing their chat history and uploaded skills in the Claude add-in. Rules that live only in old conversations can disappear with them.</p>\n<h2>Three Places to Put Your Rules: Instructions, a Claude Excel Skill and a Standards Tab</h2>\n<table>\n<thead><tr><th>Layer</th><th>Where it lives</th><th>What goes there</th><th>Travels with the file?</th></tr></thead>\n<tbody>\n<tr><td>Instructions</td><td>Settings in the Claude add-in sidebar</td><td>House rules that apply to every Excel chat</td><td>No. Not part of the workbook</td></tr>\n<tr><td>Skill</td><td>Your Claude skills, enabled in settings</td><td>Your underwriting process, start to finish</td><td>No. Each user needs it shared and turned on</td></tr>\n<tr><td>Standards tab</td><td>A tab inside your underwriting template</td><td>Every assumption, its value, its source, its last update</td><td>Yes. Any computer, any teammate</td></tr>\n</tbody>\n</table>\n<p>Use all three. Instructions set the guardrails, the skill runs the process, and the Standards tab keeps the numbers inside the workbook.</p>\n<h2>Layer 1: Instructions in the Claude in Excel Settings</h2>\n<p>Open Settings in the add-in sidebar and paste your house rules into the Instructions field. Per Anthropic's docs, Instructions apply to every conversation in Excel. Put the rules you'd give a new analyst on day one: hurdle rates, the vacancy floor, the exit cap spread, and \"never hardcode a number in a formula.\" Here's a sample to swap your own numbers into:</p>\n<pre class=\"prompt\"><code>You are helping me underwrite commercial real estate acquisitions. Follow these rules in every workbook:\n\n- Vacancy: never underwrite economic vacancy below 5%, even if the rent roll shows full occupancy.\n- Exit cap: set the exit cap at the going-in cap rate plus 50 bps unless I say otherwise.\n- Hurdles: flag any deal below a [X]% levered IRR or [X]x equity multiple.\n- Formulas: never hardcode a number inside a formula. Every input lives in an input cell or on the Standards tab.\n- Tabs: keep tabs in this order: [Summary, Assumptions, Rent Roll, T12, Cash Flow, Debt, Returns, Standards].\n- If a workbook has a Standards tab, read it first. Its values override these rules.\n- When an assumption breaks one of these rules, say so before you change anything.</code></pre>\n<p>One catch: Instructions you set in Excel only apply in Excel. They're separate from Instructions in PowerPoint or Word. If your model feeds an IC deck, you're setting rules in two places.</p>\n<h2>Layer 2: Build a Claude Excel Skill for Acquisition Underwriting</h2>\n<p>Write out your underwriting process from start to finish, then have Claude turn it into a skill. Every deal gets the same tab order and the same pass/fail test. Skills you've enabled in your Claude settings are available inside the Excel add-in. Claude applies relevant skills on its own, or you can type <code>/</code> in the sidebar and pick the skill.</p>\n<p>A prompt to get the skill started:</p>\n<pre class=\"prompt\"><code>I want to turn my acquisition underwriting process into a skill I can run in Claude for Excel on every deal.\n\nHere is my process, start to finish: [paste your steps: what you read first, how you build the rent roll and T12 tabs, how you set each assumption, which tests a deal has to pass, what the summary shows].\n\nBuild the skill so it:\n1. Reads the Standards tab first and uses those values.\n2. Builds or fills the tabs in my order.\n3. Runs my pass/fail tests and lists each one with pass or fail and the number behind it.\n4. Flags any input that breaks a standard instead of quietly changing it.\n\nAsk me any questions you need answered before you write the skill.</code></pre>\n<h3>Test the Claude Excel Skill on a Deal You Already Underwrote</h3>\n<p>Before you rely on it, run the skill on a deal your team already underwrote by hand and compare the tabs line by line. Fix what it gets wrong, update the skill and run it again. The method in <a href=\"/use-cases/how-to-create-a-claude-skill-for-teams\">how to create a Claude skill for your team</a> works the same way for underwriting models.</p>\n<h2>Layer 3: A Standards Tab That Travels With the File</h2>\n<p>Add a tab to your underwriting template that lists every assumption with its value, where it came from and when it was last updated. Claude reads the whole workbook, so your rules travel with the file to any computer and any teammate. A starting layout:</p>\n<table>\n<thead><tr><th>Assumption</th><th>Value</th><th>Source</th><th>Last updated</th></tr></thead>\n<tbody>\n<tr><td>Vacancy floor</td><td>5%</td><td>[Investment committee policy]</td><td>[Date]</td></tr>\n<tr><td>Exit cap</td><td>Going-in cap + 50 bps</td><td>[Investment committee policy]</td><td>[Date]</td></tr>\n<tr><td>Levered IRR hurdle</td><td>[X]%</td><td>[Fund documents]</td><td>[Date]</td></tr>\n<tr><td>Management fee</td><td>[X]% of EGI</td><td>[Property management agreement]</td><td>[Date]</td></tr>\n<tr><td>Replacement reserves</td><td>[$X] per unit per year</td><td>[Lender requirement]</td><td>[Date]</td></tr>\n</tbody>\n</table>\n<p>The Standards tab is my favorite of the three. It fixes the sync problem, and it gives your team one place to argue about assumptions, which they were going to do anyway.</p>\n<h2>What It Looks Like on a New Deal</h2>\n<ol>\n<li>An analyst opens your underwriting template, which already has the Standards tab.</li>\n<li>They drop in the rent roll and T12 for the new deal.</li>\n<li>They run the underwriting skill. Claude reads the Standards tab, builds the tabs in order and applies your Instructions.</li>\n<li>Claude lists the pass/fail tests and flags anything that breaks a standard, like a broker's 2% vacancy, instead of quietly using it.</li>\n<li>The analyst reviews the flags and the model before it goes anywhere.</li>\n</ol>\n<p>Your rules apply on every deal, and the Standards tab travels with the file.</p>\n<h2>Limits and What to Check</h2>\n<ul class=\"checks\">\n<li><strong>Review before it leaves your desk.</strong> Anthropic says Claude for Excel isn't recommended for final client deliverables without human review or for audit-critical calculations without verification.</li>\n<li><strong>Rules in two apps.</strong> Excel Instructions don't carry over to PowerPoint or Word. Set them in each app you use.</li>\n<li><strong>Keep the Standards tab current.</strong> It only works if someone updates the values and the \"last updated\" dates when policy changes.</li>\n<li><strong>Check that your skill is still on.</strong> After an Office update, confirm the skill still shows up when you type <code>/</code>.</li>\n<li><strong>Be careful with outside files.</strong> Anthropic warns that downloaded templates and vendor files can contain hidden instructions (prompt injection). Run Claude on trusted copies.</li>\n</ul>\n<p>For a second set of eyes on a finished model, see our guide to <a href=\"/use-cases/real-estate-underwriting-model-review-claude-chatgpt\">reviewing an underwriting model with Claude and ChatGPT</a>.</p>\n<h2>How to Start</h2>\n<p>Start with the Standards tab. It's the one layer that follows the file. Then paste your rules into Instructions, and build the skill once you've written your process down. The four-page guide with sample Instructions, a sample acquisition underwriting skill and a sample Standards tab is in <a href=\"https://creaistudio.com/#pricing\">CRE AI Studio</a>.</p>"
 },
 {
  "slug": "1password-for-agents-ai-login-cre",
  "titleTag": "1Password for Agents: Let AI Log In Safely | CRE AI Studio",
  "metaDescription": "1Password for Agents lets an AI agent log in without seeing your password. How it works, what it costs, which agents support it, and where CRE pros start.",
  "h1": "1Password for Agents: Let Your AI Log In Without Seeing Your Password",
  "dek": "Rent rolls, violations and deeds all sit behind logins. 1Password for Agents lets an agent use one approved login for one task while the password stays hidden. Here's how it works and where to start.",
  "answerHtml": "<strong>TL;DR:</strong> 1Password for Agents, announced October 22, 2026, lets an AI agent ask for one login, you approve it on your own device, and 1Password fills the password or one-time code without the agent ever seeing it. It's included in Individual and Family plans, and as of December 4, 2026 it works with agents including Muse, Grok Bot and ChatGPT Work. The password stays hidden, but the agent can still act once it's in, so start with low-risk sites.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/1password-for-agents-ai-login-cre",
  "ogImage": "https://creaistudio.com/use-cases-images/1password-for-agents-ai-login-cre.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/1password-for-agents-ai-login-cre.png",
  "ogImageAlt": "Four-step diagram by Topher Stephenson of how 1Password for Agents works. Step 1, agent asks: the AI agent proves who it is to 1Password with its own digital key. Step 2, you see why: 1Password shows which login it wants and why. Step 3, you approve: approve or decline on your own device. Step 4, secret stays hidden: 1Password fills the password into the form and the agent never sees it.",
  "imageCaption": "Diagram summarizing Topher Stephenson's walkthrough of 1Password for Agents, adapted from the Oct 28, 2026 CRE AI Studio newsletter.",
  "ogDescription": "Your agent needs a login to pull a rent roll or a deed. With 1Password for Agents it asks, you approve, and the password never reaches the AI. Start small.",
  "twitterDescription": "AI agents can now log in for you without seeing the password. What 1Password for Agents costs, which agents support it, and which sites to try first.",
  "faqHeading": "FAQ: 1Password for Agents and AI Logins",
  "faq": [
   {
    "q": "What is 1Password for Agents?",
    "a": "It's a 1Password feature, announced October 22, 2026, that lets an AI agent use a saved login without seeing the password. The agent asks for a login, 1Password shows you which one and why, you approve on your own device, and 1Password fills the password or one-time code into the form. The rest of your vault stays locked."
   },
   {
    "q": "How much does 1Password for Agents cost?",
    "a": "1Password says it is included in all Individual and Family plans at no extra cost, and 1Password offers a 14-day free trial. It is built for personal vaults today, so business coverage isn't stated. If you want an agent to use your firm's shared logins, ask your IT lead or 1Password before you set it up."
   },
   {
    "q": "Does 1Password for Agents work with Claude?",
    "a": "As of December 4, 2026, Claude is not on 1Password's list of agents available today. Claude users have a separate option released in July 2026: 1Password for Claude, a browser integration on Mac that works with the Claude desktop app and browser extensions, with the 1Password desktop app and extension installed, covering Business, Family and Individual plans. Check 1Password's site for current status."
   },
   {
    "q": "Is it safe to let an AI agent log in for me?",
    "a": "The password stays hidden from the agent, but the agent can still act once it's logged in. It could order the wrong thing or book the wrong trip, and some actions can't be undone. Start with low-risk sites like a county records site or utility portal, and keep bank and wire portals out for now."
   },
   {
    "q": "Which sites should CRE pros try first with 1Password for Agents?",
    "a": "Start with sites where a logged-in agent can only read: a county records site for deeds, a utility portal, or a news subscription. Watch what the agent does after it's in for a few weeks. Add your property management portal later, and keep bank accounts and wire portals out until you trust the setup."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/1password-for-agents-ai-login-cre.png",
  "heroImageSrc": "/use-cases-images/1password-for-agents-ai-login-cre.png",
  "author": "topher",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/it-s-here-your-ai-can-now-log-in-for-you-without-ever-seeing-your-password",
    "label": "Oct 28, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/it-s-here-your-ai-can-now-log-in-for-you-without-ever-seeing-your-password",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-10-28",
  "bylineDate": "Dec 4, 2026",
  "kicker": "AI Guide · Property Management",
  "kickerHref": "/use-cases/task/property-management",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 5,
  "tools": [
   "1password",
   "grok-bot",
   "chatgpt",
   "claude"
  ],
  "tasks": [
   "property-management",
   "due-diligence"
  ],
  "filedUnder": {
   "tools": [
    {
     "key": "grok-bot",
     "name": "Grok Bot",
     "href": "/use-cases/tool/grok-bot"
    },
    {
     "key": "chatgpt",
     "name": "ChatGPT",
     "href": "/use-cases/tool/chatgpt"
    },
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    }
   ],
   "tasks": [
    {
     "key": "property-management",
     "name": "Property Management",
     "href": "/use-cases/task/property-management"
    },
    {
     "key": "due-diligence",
     "name": "Due Diligence",
     "href": "/use-cases/task/due-diligence"
    }
   ]
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "grok-bot-for-real-estate-investors",
   "mcps-for-commercial-real-estate",
   "due-diligence-request-list-claude-code"
  ],
  "featured": false,
  "primaryKeyword": "1password for agents",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/1password-for-agents-ai-login-cre#article",
   "headline": "1Password for Agents: Let Your AI Log In Without Seeing Your Password",
   "description": "1Password for Agents lets an AI agent log in without seeing your password. How it works, what it costs, which agents support it, and where CRE pros start.",
   "articleSection": "AI Guides",
   "keywords": [
    "1password for agents",
    "ai agent login",
    "password manager",
    "agent authentication",
    "county records",
    "property management portal",
    "grok bot",
    "muse"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/1password-for-agents-ai-login-cre.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/1password-for-agents-ai-login-cre",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/1password-for-agents-ai-login-cre",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "It's Here. Your AI can now log in for you without ever seeing your password.",
     "url": "https://creaistudio.beehiiv.com/p/it-s-here-your-ai-can-now-log-in-for-you-without-ever-seeing-your-password",
     "datePublished": "2026-10-28",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/1password-for-agents-ai-login-cre#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "What is 1Password for Agents?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "It's a 1Password feature, announced October 22, 2026, that lets an AI agent use a saved login without seeing the password. The agent asks for a login, 1Password shows you which one and why, you approve on your own device, and 1Password fills the password or one-time code into the form. The rest of your vault stays locked."
     }
    },
    {
     "@type": "Question",
     "name": "How much does 1Password for Agents cost?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "1Password says it is included in all Individual and Family plans at no extra cost, and 1Password offers a 14-day free trial. It is built for personal vaults today, so business coverage isn't stated. If you want an agent to use your firm's shared logins, ask your IT lead or 1Password before you set it up."
     }
    },
    {
     "@type": "Question",
     "name": "Does 1Password for Agents work with Claude?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "As of December 4, 2026, Claude is not on 1Password's list of agents available today. Claude users have a separate option released in July 2026: 1Password for Claude, a browser integration on Mac that works with the Claude desktop app and browser extensions, with the 1Password desktop app and extension installed, covering Business, Family and Individual plans. Check 1Password's site for current status."
     }
    },
    {
     "@type": "Question",
     "name": "Is it safe to let an AI agent log in for me?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "The password stays hidden from the agent, but the agent can still act once it's logged in. It could order the wrong thing or book the wrong trip, and some actions can't be undone. Start with low-risk sites like a county records site or utility portal, and keep bank and wire portals out for now."
     }
    },
    {
     "@type": "Question",
     "name": "Which sites should CRE pros try first with 1Password for Agents?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Start with sites where a logged-in agent can only read: a county records site for deeds, a utility portal, or a news subscription. Watch what the agent does after it's in for a few weeks. Add your property management portal later, and keep bank accounts and wire portals out until you trust the setup."
     }
    }
   ]
  },
  "bodyHtml": "<h2>Why Logins Are the Bottleneck for AI Agents in CRE</h2>\n<p>A member of the CRE AI Studio community asked in October whether 1Password works with AI agents yet. It finally does. A few members had already moved over from LastPass, one tried the agent feature and said it worked, and we're making the switch too.</p>\n<p>This fixes a real bottleneck in the work we're trying to hand to AI: getting past a login safely. Pulling a rent roll from your property management portal, checking a building's violations, grabbing a deed off the county records site. Every one of those starts at a login.</p>\n<p>Until now you had three options, all bad:</p>\n<ul>\n<li>Paste the password into the chat and lose control of every copy.</li>\n<li>Put it in a .env file, if you're on the more technical side.</li>\n<li>Keep the agent out of the job altogether.</li>\n</ul>\n\n<h2>How 1Password for Agents Works</h2>\n<p>1Password announced 1Password for Agents on October 22, 2026. Here's the flow:</p>\n<ol>\n<li>The agent reaches a login and proves who it is to 1Password with its own digital key.</li>\n<li>1Password shows you which login it wants and why.</li>\n<li>You approve or decline on your own device.</li>\n<li>If you approve, 1Password types the password (or the one-time code) straight into the form. The agent learns the login worked and never sees the secret.</li>\n</ol>\n<p>That's one login for one task. Connecting an agent doesn't give it access to everything in your vault. If you have several saved logins for a site, you pick which one it uses. And when you change a password later, you update it in one place. If you're going to let an agent act for you, this is the right model.</p>\n\n<h2>What 1Password for Agents Costs and Which Agents Support It</h2>\n<h3>Plans and Price</h3>\n<p>1Password for Agents is included in the Individual and Family plans at no extra cost, and 1Password offers a 14-day free trial. Availability can still vary by integration, region, device and sign-in method.</p>\n<h3>Which Agents Work With 1Password for Agents Today</h3>\n<p>This has moved fast. When we covered it on October 28, Meta's Muse worked, Grok Bot was rolling out, and Claude Duet and OpenAI's dots were named partners still listed as in the works. As of December 4, 2026, 1Password's integrations page lists these as available today:</p>\n<ul>\n<li>ChatGPT dots</li>\n<li>ChatGPT Work</li>\n<li>Grok Bot</li>\n<li>Instinct</li>\n<li>Muse</li>\n<li>Perplexity</li>\n<li>Town</li>\n</ul>\n<p>Claude isn't on that list. Claude users have a separate route: in July 2026 1Password released 1Password for Claude, a browser integration on Mac that works with the Claude desktop app and browser extensions (setup needs the 1Password desktop app and browser extension), for Business, Family and Individual plans. Check 1Password's integrations page before you plan around any specific agent; the list keeps changing.</p>\n<p>If you use Grok Bot already, our guide to <a href=\"/use-cases/grok-bot-for-real-estate-investors\">Grok Bot for real estate investors</a> covers what it's good at.</p>\n<h3>A Flag for Firms</h3>\n<p>1Password for Agents is built for personal vaults today, so don't assume your firm's shared logins are covered. Ask your IT lead or 1Password about business coverage before you point an agent at company credentials. I'm sure this will become common among firms that want their teams working more securely, but we're a way away from that.</p>\n\n<h2>The Part That Still Needs Your Judgment</h2>\n<p>The password stays hidden, but the agent can still act once it's in. It can order the wrong thing or book the wrong trip, and some of those actions can't be undone. Before you tap approve, ask yourself what a logged-in agent could do on that site.</p>\n<p>So start small: a utility portal, a county records site, a news subscription. Keep bank accounts and wire portals out until you've watched it work for a few weeks. Expect approval pop-ups, too. How often they show up depends on the agent; 1Password says it varies by integration.</p>\n<table>\n<thead><tr><th>Site</th><th>What the agent could do once logged in</th><th>Start here?</th></tr></thead>\n<tbody>\n<tr><td>County records site</td><td>Search and download deeds</td><td>Yes</td></tr>\n<tr><td>Utility portal</td><td>Read bills and usage</td><td>Yes</td></tr>\n<tr><td>News subscription</td><td>Read articles</td><td>Yes</td></tr>\n<tr><td>Property management portal</td><td>Pull reports, but possibly change records too</td><td>After a few weeks</td></tr>\n<tr><td>Bank or wire portal</td><td>Move money</td><td>Not yet</td></tr>\n</tbody>\n</table>\n\n<h2>Worked Example: A Deed Pull From a County Records Site</h2>\n<p>Here's how a low-risk first run looks. This is an illustration of the flow, not a test we're reporting results from.</p>\n<ol>\n<li><strong>The ask:</strong> you tell your agent to pull the most recent deed for a property you're underwriting from a county records site you have an account on.</li>\n<li><strong>The login:</strong> the agent reaches the sign-in page and requests the login from 1Password. Your phone or computer shows which saved login it wants and why.</li>\n<li><strong>The approval:</strong> you approve. 1Password fills the username and password into the form. The agent only learns that the sign-in worked.</li>\n<li><strong>The work:</strong> the agent searches the records and downloads the deed. On a read-only site like this, the worst case is a wrong search, not a wrong purchase.</li>\n<li><strong>The review:</strong> you check that it pulled the right parcel, and note anything it did on the site that you didn't ask for.</li>\n</ol>\n<p>Do that a few times on sites like this before you approve a login anywhere an agent could spend money or change records. The approval step is the control. Read the request each time instead of tapping approve out of habit.</p>\n\n<h2>Try 1Password for Agents This Week</h2>\n<ul class=\"checks\">\n<li>Check that you're on an Individual or Family 1Password plan.</li>\n<li>Check whether the agent you actually use is listed as available. If it isn't, join the waitlist for it.</li>\n<li>Give it one low-risk login.</li>\n<li>Watch what it does after it's in, and note anything you didn't expect.</li>\n<li>Only then add a second site.</li>\n</ul>\n<p>Once logins stop being the blocker, the next question is what you want the agent to do on the other side. For the connector side of that, see our guide to <a href=\"/use-cases/mcps-for-commercial-real-estate\">MCPs for commercial real estate</a>, and for a site-heavy research job, <a href=\"/use-cases/due-diligence-request-list-claude-code\">how one team filled a due diligence request list with Claude Code</a>.</p>\n<p>Got a setup or a question? Members trade notes in the 1Password thread in CRE AI Studio, which you can try with a <a href=\"https://creaistudio.com/#pricing\">7-day free trial</a>.</p>\n"
 },
 {
  "slug": "claude-code-tips-and-tricks-cre-builders",
  "titleTag": "Claude Code Tips and Tricks From a CRE Developer | CRE AI Studio",
  "metaDescription": "Claude Code tips and tricks from CRE investor and developer Stefan Martinovic: the Caveman plug-in, Figma, /pstat and /next skills, and handoff prompts.",
  "h1": "Claude Code Tips and Tricks From a CRE Investor Who Builds Software",
  "dek": "Stefan Martinovic, an NYU AI instructor and early Placer.ai team member, shared how he keeps coding agents on track: tighter instructions, handoff prompts, Caveman, Figma, and two skills that track and keep work moving across threads.",
  "answerHtml": "<strong>TL;DR:</strong> The best Claude Code tips and tricks from Stefan Martinovic's October 2026 CRE AI Studio session start before you code: have the AI interview you, tell it what not to write, and make it hand you a fresh-thread prompt when a chat gets long. Then run parallel threads with two of his skills, /pstat for status and /next to pick and build the next task. Caveman trims filler and Figma handles design fixes.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/claude-code-tips-and-tricks-cre-builders",
  "ogImage": "https://creaistudio.com/use-cases-images/claude-code-tips-and-tricks-cre-builders.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/claude-code-tips-and-tricks-cre-builders.png",
  "ogImageAlt": "Five-part diagram of Stefan Martinovic's AI coding setup, from a CRE AI Studio session hosted by Topher Stephenson. Interview first: let the AI ask about your work and save it to memory. Say what not to write: ban filler, recaps and postmortems. Hand off: flag long threads and write a fresh-thread prompt. /pstat and /next: a status report across threads, then build the next open task. Caveman and Figma: shorter replies, and fix layout in Figma instead of in chat.",
  "imageCaption": "Diagram summarizing Stefan Martinovic's AI coding tips from a session hosted by Topher Stephenson, adapted from the Oct 21, 2026 CRE AI Studio newsletter.",
  "ogDescription": "A CRE investor who builds software shares his coding setup: interview-first instructions, handoff prompts, Caveman, Figma, and /pstat and /next for parallel agents.",
  "twitterDescription": "Stefan Martinovic runs four coding threads overnight. His setup: a 'what not to write' list, handoff prompts, Caveman, Figma, and two custom skills.",
  "faqHeading": "FAQ: Claude Code Tips and Tricks",
  "faq": [
   {
    "q": "What are the most useful Claude Code tips and tricks for beginners?",
    "a": "Start with your instructions. Stefan Martinovic has the AI interview him about his work and goals, saves the answers, lists exactly what he doesn't want Claude to write, and tells it to flag long threads with a handoff prompt. Give each build its own project. Those habits matter more than any single command when you're new."
   },
   {
    "q": "What is the Caveman plug-in for Claude?",
    "a": "Caveman is a free, open source plug-in that strips filler from Claude's replies. Stefan said that without it Claude can write a couple hundred words when 20 would do. Shorter answers are faster to read and use fewer tokens, so chats last longer. He suggests dialing it back for client-facing writing. The GitHub README has install steps."
   },
   {
    "q": "How do I keep Claude Code from losing context in long threads?",
    "a": "Tell Claude in your instructions to warn you when a thread is getting long and to write a copy-paste handoff prompt covering the goal, what's done, what's decided and what's next. Start a fresh thread with that prompt. Stefan says it picks up right where he left off, without the old thread's clutter."
   },
   {
    "q": "How do I run multiple Claude Code agents on one project?",
    "a": "Stefan runs several threads at once, each on a different part of the project, and uses his /pstat skill for a status report across all of them. His /next skill picks the most valuable unclaimed task and builds it. He suggests limiting yourself to about four threads, especially when starting out. Claude Code's docs also describe git worktrees for parallel sessions."
   },
   {
    "q": "Can Figma sync design changes with Claude Code?",
    "a": "Figma's MCP server connects to Claude Code, so you can adjust a layout in Figma's editor and have Claude update your code from the design instead of describing pixel moves in chat. Stefan uses it to stop fighting the agent over button placement. Check Figma's current docs for exactly which changes carry over."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/claude-code-tips-and-tricks-cre-builders.png",
  "heroImageSrc": "/use-cases-images/claude-code-tips-and-tricks-cre-builders.png",
  "author": "topher",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/advanced-ai-coding-tips-cre-investor-software-developer",
    "label": "Oct 21, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/advanced-ai-coding-tips-cre-investor-software-developer",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-10-21",
  "bylineDate": "Dec 4, 2026",
  "kicker": "AI Guide · Claude",
  "kickerHref": "/use-cases/tool/claude",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 5,
  "tools": [
   "claude",
   "claude-code"
  ],
  "tasks": [],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    }
   ],
   "tasks": []
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "real-estate-deal-analyzer-claude-code",
   "mcps-for-commercial-real-estate",
   "due-diligence-request-list-claude-code"
  ],
  "featured": false,
  "primaryKeyword": "claude code tips and tricks",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/claude-code-tips-and-tricks-cre-builders#article",
   "headline": "Claude Code Tips and Tricks From a CRE Investor Who Builds Software",
   "description": "Claude Code tips and tricks from CRE investor and developer Stefan Martinovic: the Caveman plug-in, Figma, /pstat and /next skills, and handoff prompts.",
   "articleSection": "AI Guides",
   "keywords": [
    "claude code tips and tricks",
    "claude code",
    "caveman",
    "figma mcp",
    "custom slash commands",
    "plan mode",
    "git worktrees",
    "vibe coding"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/claude-code-tips-and-tricks-cre-builders.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/claude-code-tips-and-tricks-cre-builders",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/claude-code-tips-and-tricks-cre-builders",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "Advanced AI Coding Tips from a CRE Tech Pro",
     "url": "https://creaistudio.beehiiv.com/p/advanced-ai-coding-tips-cre-investor-software-developer",
     "datePublished": "2026-10-21",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/claude-code-tips-and-tricks-cre-builders#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "What are the most useful Claude Code tips and tricks for beginners?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Start with your instructions. Stefan Martinovic has the AI interview him about his work and goals, saves the answers, lists exactly what he doesn't want Claude to write, and tells it to flag long threads with a handoff prompt. Give each build its own project. Those habits matter more than any single command when you're new."
     }
    },
    {
     "@type": "Question",
     "name": "What is the Caveman plug-in for Claude?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Caveman is a free, open source plug-in that strips filler from Claude's replies. Stefan said that without it Claude can write a couple hundred words when 20 would do. Shorter answers are faster to read and use fewer tokens, so chats last longer. He suggests dialing it back for client-facing writing. The GitHub README has install steps."
     }
    },
    {
     "@type": "Question",
     "name": "How do I keep Claude Code from losing context in long threads?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Tell Claude in your instructions to warn you when a thread is getting long and to write a copy-paste handoff prompt covering the goal, what's done, what's decided and what's next. Start a fresh thread with that prompt. Stefan says it picks up right where he left off, without the old thread's clutter."
     }
    },
    {
     "@type": "Question",
     "name": "How do I run multiple Claude Code agents on one project?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Stefan runs several threads at once, each on a different part of the project, and uses his /pstat skill for a status report across all of them. His /next skill picks the most valuable unclaimed task and builds it. He suggests limiting yourself to about four threads, especially when starting out. Claude Code's docs also describe git worktrees for parallel sessions."
     }
    },
    {
     "@type": "Question",
     "name": "Can Figma sync design changes with Claude Code?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Figma's MCP server connects to Claude Code, so you can adjust a layout in Figma's editor and have Claude update your code from the design instead of describing pixel moves in chat. Stefan uses it to stop fighting the agent over button placement. Check Figma's current docs for exactly which changes carry over."
     }
    }
   ]
  },
  "bodyHtml": "<h2>Who These Claude Code Tips and Tricks Come From</h2>\n<p>On October 14, 2026, Stefan Martinovic joined us for a live CRE AI Studio session on the techniques he uses to keep his AI coding projects on track and get his coding agents to run without him. Stefan is an NYU AI instructor, an early Placer.ai team member, and a CRE investor and software developer. Every tip below is his, from that session. Where I've added something from the official Claude Code docs, I say so.</p>\n<p>We covered far more than fits here. These are the Claude Code tips and tricks I'd hand to anyone in CRE who has a first app working and wants the next one to go faster.</p>\n\n<h2>Set Up the Harness Before You Build</h2>\n<h3>Let the AI Interview You First</h3>\n<p>Before you prompt anything, Stefan has the AI interview him: for CRE work, that means what markets and asset classes you work in and your longer-term objectives and priorities for the next year. Save the answers to memory. A few minutes helps; spend closer to an hour and, in his words, it gets a much clearer picture of who you are and what you're trying to do.</p>\n<h3>Tell It What Not to Write</h3>\n<p>Stefan's account instructions ban the filler: the \"let me...\" lead-ins, the recaps, the postmortems on why something failed. My own instructions were mostly \"don't be verbose,\" and that doesn't always do the trick. Listing exactly what to leave out works better.</p>\n<h3>Have Claude Flag Long Threads and Hand You a Handoff Prompt</h3>\n<p>Long threads chew through context and start losing track of what you already decided. Stefan's instructions tell Claude to call that out on its own and write a copy-paste prompt to restart in a fresh thread. In his words, it'll \"pick up right where I left off.\"</p>\n<p>Here's a sample you can adapt:</p>\n<pre class=\"prompt\"><code>CRE AI Studio sample (written for this article, not Stefan's own instructions). Paste into your account or project instructions and edit.\n\nHow I want you to answer:\n- Answer first. No preamble, no \"let me...\" before you start.\n- Don't recap what you just did at the end of a reply.\n- Don't write a postmortem on why something failed unless I ask. Tell me what you changed.\n- When this thread is getting long enough that you may lose track of earlier decisions, say so. Then give me a copy-paste handoff prompt for a fresh thread: the goal, what's done, what's decided, what's next, and which files matter.</code></pre>\n<h3>One Project per Build</h3>\n<p>Give each build its own project with its own instructions. That keeps context from bleeding across unrelated work. Skills saved inside the project then fire when the question fits.</p>\n\n<h2>Claude Code Tips and Tricks for Running Agents in Parallel</h2>\n<h3>/Pstat: A Status Report Across Every Thread</h3>\n<p>Stefan usually has several chat threads coding different parts of a project at once. /pstat (project status) is a skill he built that gets his coding agent to report on everything being worked on across the project: what's done, what needs his attention, and what's left. Instant visibility across all of his agents. (Stefan calls it Pstat on his own machine; the version he shared in the Studio installs as /ps.)</p>\n<h3>/Next: Pick the Next Task and Build It</h3>\n<p>/next is one of the skills Stefan uses to keep projects running without him. It reviews project status, finds the most valuable task nobody else is working on yet, builds it, verifies it and tells him what's next. If everything is already claimed, it says so and stops.</p>\n<p>I usually take the word \"autonomous\" with a grain of salt. Stefan sets /next running on several threads before he goes to bed. \"If it takes 12 hours, it takes 12 hours.\"</p>\n<h3>Cap Yourself at Four Threads</h3>\n<p>Stefan's advice, especially when you're getting started: limit yourself to about four threads at a time, and even that's a lot. It's easy to lose track of what each one is doing, which is what /pstat and throwaway dashboards are for.</p>\n<h3>From the Claude Code Docs: Plan Mode and Worktrees</h3>\n<p>Two built-in features pair well with Stefan's setup. These come from Anthropic's documentation, not from the session. Plan Mode has Claude read the files and propose a plan without making edits until you approve it, and Shift+Tab switches into it. Git worktrees let you run separate Claude Code sessions in parallel on the same repository without them editing the same files.</p>\n\n<h2>Tools That Cut Tokens and Design Fights</h2>\n<h3>Caveman: Shorter Answers, Longer Chats</h3>\n<p>Caveman is a free plug-in that strips the filler out of Claude's replies. Without it, Stefan said, Claude \"can produce a couple hundred words when 20 would do.\" Shorter answers are faster to read and use fewer tokens, so your chat goes further before it fills its context and before you burn through your usage. His one caution: for anything client-facing, like a market study, dial it back so the writing still reads normally. It's open source on GitHub, and the README lists the current install command and intensity levels.</p>\n<h3>Figma: Fix the Layout by Hand, Not by Arguing</h3>\n<p>Figma is a design tool, and its MCP server connects to Claude Code. Say AI codes a screen and it looks a little off. Instead of going back and forth with the agent trying to get a button into the right place, you move it in Figma's editor and have Claude update your code from the design. Check Figma's docs for what syncs today; the setup is a connector, covered in our guide to <a href=\"/use-cases/mcps-for-commercial-real-estate\">MCPs for commercial real estate</a>.</p>\n<h3>Three Smaller Claude Code Tips and Tricks</h3>\n<ul>\n<li><strong>Throwaway dashboards.</strong> Ask for a one-time dashboard instead of a wall of status text.</li>\n<li><strong>Talk, don't type.</strong> Stefan uses voice input to get more context onto the page, faster.</li>\n<li><strong>Expect fixing.</strong> He said coding runs about two-thirds building and one-third fixing what broke. Plan for it.</li>\n</ul>\n\n<h2>Where to Start This Week</h2>\n<ul class=\"checks\">\n<li>Have the AI interview you, and save the answers to memory.</li>\n<li>Add a \"what not to write\" list and the long-thread handoff rule to your instructions.</li>\n<li>Give your next build its own project.</li>\n<li>Install Caveman and see how your chat length changes.</li>\n<li>Run two threads, not one, and ask for a status report across both.</li>\n</ul>\n<p>If you want to see these on a real CRE build, here's how one <a href=\"/use-cases/real-estate-deal-analyzer-claude-code\">real estate deal analyzer was built in Claude Code</a>.</p>\n<p>Stefan's /pstat and /next skills, his exact session instructions and the full replay are in CRE AI Studio, which you can try with a <a href=\"https://creaistudio.com/#pricing\">7-day free trial</a>.</p>\n"
 },
 {
  "slug": "commercial-real-estate-due-diligence-checklist-claude-skill",
  "titleTag": "Commercial Real Estate Due Diligence Checklist | CRE AI Studio",
  "metaDescription": "A Claude skill that fills in your commercial real estate due diligence checklist from the deal room: Received, Partial or Outstanding, plus a Conflicts tab.",
  "h1": "A Commercial Real Estate Due Diligence Checklist That Fills Itself In From the Deal Room",
  "dek": "Topher's Due Diligence Checklist skill reads every file in a deal room, marks each checklist item Received, Partial or Outstanding, and quotes both documents whenever two of them disagree.",
  "answerHtml": "<strong>TL;DR:</strong> Your commercial real estate due diligence checklist can be filled in by a Claude skill that reads every file in the deal room. The Due Diligence Checklist skill learns your own checklist on the first run, then returns one workbook with each item marked Received, Partial or Outstanding and a Conflicts tab that quotes both documents when they disagree. Run it again as files arrive and it reads only the new ones.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/commercial-real-estate-due-diligence-checklist-claude-skill",
  "ogImage": "https://creaistudio.com/use-cases-images/commercial-real-estate-due-diligence-checklist-claude-skill.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/commercial-real-estate-due-diligence-checklist-claude-skill.png",
  "ogImageAlt": "Four-step diagram by Topher Stephenson of the Due Diligence Checklist skill for Claude. Step 1, learn it: on the first run, hand it your own checklist or pick a starter for industrial, multifamily, retail or office. Step 2, read the room: it reads every file in the deal room folder in full. Step 3, one workbook: every item marked Received, Partial or Outstanding, plus a Conflicts tab quoting both documents when they disagree. Step 4, keep current: reruns read only new files, and a scheduled task checks the folder every weekday morning.",
  "imageCaption": "Diagram summarizing Topher Stephenson's Due Diligence Checklist skill, adapted from the Oct 14, 2026 CRE AI Studio newsletter.",
  "ogDescription": "Point a Claude skill at the deal room. It fills in your DD checklist, quotes both documents when they disagree, and checks the folder again every weekday morning.",
  "twitterDescription": "Rent roll says 28,600 SF, the estoppel says 27,350. This Claude skill catches that, fills in your DD checklist, and updates as the deal room fills.",
  "faqHeading": "FAQ: Commercial Real Estate Due Diligence Checklists and AI",
  "faq": [
   {
    "q": "Can AI fill in a commercial real estate due diligence checklist?",
    "a": "Yes, as a first pass. The Due Diligence Checklist skill for Claude reads every file in a deal room folder and marks each item on your checklist Received, Partial or Outstanding, with the file that covers it. You still review the documents and the conflicts it flags before relying on the checklist."
   },
   {
    "q": "Can I use my own due diligence checklist template?",
    "a": "Yes. On the first run the skill asks for the checklist you already use, in Excel, Word, PDF or pasted text, maps your columns, keeps your layout and saves the setup for later runs. If you don't have one, you can pick a starter checklist for industrial, multifamily, retail or office."
   },
   {
    "q": "How does the skill find conflicts between due diligence documents?",
    "a": "It reads each file in full and compares facts across documents. When two documents state the same fact differently, such as a rent roll showing 28,600 SF and an estoppel showing 27,350 SF, it lists the conflict with quotes from both and shows the gap and dollar impact. It flags the conflicts it can find, not every one."
   },
   {
    "q": "Does it update when new files land in the deal room?",
    "a": "Yes. Run it again and it reads only the new files, updates the same workbook and marks a conflict resolved when a new document settles it. After the first run it offers a scheduled task that checks the folder every weekday morning and reports back only when something changed."
   },
   {
    "q": "What is the difference between a due diligence checklist and a due diligence request list?",
    "a": "A due diligence checklist tracks what you have received and what is still missing, usually on the buy side as a deal room fills. A due diligence request list is what the other party asks you to provide, which the seller answers. CRE AI Studio has a separate article on answering a request list with Claude Code."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/commercial-real-estate-due-diligence-checklist-claude-skill.png",
  "heroImageSrc": "/use-cases-images/commercial-real-estate-due-diligence-checklist-claude-skill.png",
  "author": "topher",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/due-diligence-checklist-skill-claude",
    "label": "Oct 14, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/due-diligence-checklist-skill-claude",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-10-14",
  "bylineDate": "Dec 4, 2026",
  "kicker": "AI Guide · Due Diligence",
  "kickerHref": "/use-cases/task/due-diligence",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 6,
  "tools": [
   "claude"
  ],
  "tasks": [
   "due-diligence"
  ],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    }
   ],
   "tasks": [
    {
     "key": "due-diligence",
     "name": "Due Diligence",
     "href": "/use-cases/task/due-diligence"
    }
   ]
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "due-diligence-request-list-claude-code",
   "real-estate-due-diligence-package-grok-bot",
   "ai-rent-roll-cleanup-prompt"
  ],
  "featured": false,
  "primaryKeyword": "commercial real estate due diligence checklist",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/commercial-real-estate-due-diligence-checklist-claude-skill#article",
   "headline": "A Commercial Real Estate Due Diligence Checklist That Fills Itself In From the Deal Room",
   "description": "A Claude skill that fills in your commercial real estate due diligence checklist from the deal room: Received, Partial or Outstanding, plus a Conflicts tab.",
   "articleSection": "AI Guides",
   "keywords": [
    "commercial real estate due diligence checklist",
    "due diligence checklist",
    "due diligence data room",
    "ai due diligence",
    "claude skill",
    "estoppel",
    "rent roll",
    "deal room"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/commercial-real-estate-due-diligence-checklist-claude-skill.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/commercial-real-estate-due-diligence-checklist-claude-skill",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/commercial-real-estate-due-diligence-checklist-claude-skill",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "This Claude Skill Fills In Your Due Diligence Checklist From the Deal Room",
     "url": "https://creaistudio.beehiiv.com/p/due-diligence-checklist-skill-claude",
     "datePublished": "2026-10-14",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/commercial-real-estate-due-diligence-checklist-claude-skill#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "Can AI fill in a commercial real estate due diligence checklist?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes, as a first pass. The Due Diligence Checklist skill for Claude reads every file in a deal room folder and marks each item on your checklist Received, Partial or Outstanding, with the file that covers it. You still review the documents and the conflicts it flags before relying on the checklist."
     }
    },
    {
     "@type": "Question",
     "name": "Can I use my own due diligence checklist template?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes. On the first run the skill asks for the checklist you already use, in Excel, Word, PDF or pasted text, maps your columns, keeps your layout and saves the setup for later runs. If you don't have one, you can pick a starter checklist for industrial, multifamily, retail or office."
     }
    },
    {
     "@type": "Question",
     "name": "How does the skill find conflicts between due diligence documents?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "It reads each file in full and compares facts across documents. When two documents state the same fact differently, such as a rent roll showing 28,600 SF and an estoppel showing 27,350 SF, it lists the conflict with quotes from both and shows the gap and dollar impact. It flags the conflicts it can find, not every one."
     }
    },
    {
     "@type": "Question",
     "name": "Does it update when new files land in the deal room?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes. Run it again and it reads only the new files, updates the same workbook and marks a conflict resolved when a new document settles it. After the first run it offers a scheduled task that checks the folder every weekday morning and reports back only when something changed."
     }
    },
    {
     "@type": "Question",
     "name": "What is the difference between a due diligence checklist and a due diligence request list?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "A due diligence checklist tracks what you have received and what is still missing, usually on the buy side as a deal room fills. A due diligence request list is what the other party asks you to provide, which the seller answers. CRE AI Studio has a separate article on answering a request list with Claude Code."
     }
    }
   ]
  },
  "bodyHtml": "<h2>Why a Commercial Real Estate Due Diligence Checklist Eats Your Week</h2>\n<p>Deal doc review is tedious. Every file that lands in the deal room has to be checked against your checklist, and against every other document. Is the estoppel in? Does it match the rent roll? Did the survey show up, or just the title commitment? On a deal with a busy deal room, keeping the checklist current becomes its own job.</p>\n<p>I built the Due Diligence Checklist skill for Claude to take the first pass off your plate. Point it at a deal room folder and it reads every document, fills in your commercial real estate due diligence checklist, and flags every place it can find that two documents disagree. You keep the judgment calls. The skill does the hours of assembly.</p>\n\n<h2>How the Skill Fills in Your Commercial Real Estate Due Diligence Checklist</h2>\n<h3>First Run: It Learns Your Commercial Real Estate Due Diligence Checklist</h3>\n<p>The first time you run it, the skill asks for your checklist. Hand it the one you already use: Excel, Word, PDF, or pasted into the chat. It maps your columns, keeps your layout and saves the setup for next time, so you only do this once. No checklist? Pick a starter one for industrial, multifamily, retail or office.</p>\n<p>It also asks for the deal room folder. After that, you just point it at a deal room.</p>\n<h3>It Reads the Whole Deal Room</h3>\n<p>The skill reads every file in the folder in full, not just file names. That's what lets it decide whether a document actually covers a checklist item, and what lets it compare one document against another.</p>\n<h3>You Get One Workbook Back</h3>\n<table>\n<thead><tr><th>Tab</th><th>What's in it</th></tr></thead>\n<tbody>\n<tr><td>Checklist</td><td>Every item marked Received, Partial or Outstanding, which file covers it, what's still missing, and whether anyone has asked for it yet</td></tr>\n<tr><td>Conflicts</td><td>Every fact two documents state differently (that it could find), with quotes from both documents</td></tr>\n<tr><td>Observations</td><td>Lender conditions the deal room doesn't meet yet, numbers that don't foot, and stale dates</td></tr>\n<tr><td>Files reviewed</td><td>A log of every file it read and what it changed</td></tr>\n</tbody>\n</table>\n<p>Received, Partial and Outstanding are the three statuses that matter when you're deciding what to chase. Partial covers the in-between case, for example operating statements that are in for only two of the three years requested.</p>\n\n<h2>The Conflicts Tab: Where Two Documents Disagree</h2>\n<p>This is the part I'd want even if the checklist filled itself in some other way. When two documents in the deal room state the same fact differently, the skill puts both on the Conflicts tab and quotes each one.</p>\n<p>Here is the kind of thing it catches. The rent roll says a space is 28,600 SF. The tenant's estoppel says 27,350 SF. That's a 1,250 SF gap, and the skill shows you the gap and the dollar impact so you can decide whether it matters before you rely on either number. A difference like that is easy to miss when the rent roll and the estoppel are reviewed by different people on different days.</p>\n<p>The quotes are the point. You don't have to trust the skill's read of the conflict. You can see both sentences side by side and go to the source documents yourself.</p>\n\n<h2>It Keeps Up as the Deal Room Fills</h2>\n<p>Deal rooms fill up over weeks. Run the skill again and it reads only the new files, updates the same workbook, and marks a conflict resolved when a new document settles it. You don't get a fresh workbook every run; you get the same one, current.</p>\n<p>At the end of the first run it offers to set up a scheduled task that checks the folder every weekday morning and only reports back when something changed. One tip from setting this up in Claude Cowork: when it creates the task, open the task, click Run now once, and approve what it asks for. Otherwise the first unattended run sits waiting for permission.</p>\n\n<h2>Worked Example: One Week on an Acquisition</h2>\n<p>Here's how a week with the skill plays out on a buy-side deal. This is an illustration of the workflow, not a specific deal.</p>\n<ol>\n<li><strong>Monday:</strong> the seller opens the deal room. You run the skill once with your multifamily checklist. The Checklist tab shows what's Received, Partial and Outstanding, and the Conflicts tab flags a square footage difference between the rent roll and an estoppel.</li>\n<li><strong>Monday afternoon:</strong> you review the conflicts, check the source docs, and send your follow-up document requests.</li>\n<li><strong>Tuesday to Friday:</strong> the weekday morning task checks the folder. Quiet mornings produce nothing. When the seller uploads the corrected estoppel, the skill reads only that file, updates the workbook and marks the conflict resolved.</li>\n</ol>\n<p>The skill doesn't send the follow-up requests for you. If you want help drafting them, this prompt turns the workbook into emails:</p>\n<pre class=\"prompt\"><code>CRE AI Studio prompt (not part of the skill). Attach the workbook the skill produced.\n\nUsing the Checklist and Conflicts tabs in this workbook:\n1. List every item marked Outstanding or Partial, grouped by who most likely holds it (seller, seller's property manager, title company, lender, broker). If a tab says who has been asked already, note it.\n2. For each Conflicts row, write one plain question to the seller that quotes both documents and asks which is correct.\n3. Draft one follow-up email per recipient. Keep each under 200 words, number the requests, and reference the checklist item names exactly as they appear.\nDon't invent items, dates or amounts that aren't in the workbook. If something is unclear, list it at the end as a question for me.</code></pre>\n\n<h2>What Goes on a Commercial Real Estate Due Diligence Checklist?</h2>\n<p>The skill works with whatever checklist you give it, so the content of your list stays yours. The starter versions cover industrial, multifamily, retail and office, because each asset type asks for different documents. Whatever template you use, the review loop is the same: what's in, what's partial, what's missing, and where the documents contradict each other.</p>\n<p>If you're on the other side of the table, answering a buyer's list as the seller, see Jonathan's walkthrough of a <a href=\"/use-cases/due-diligence-request-list-claude-code\">due diligence request list answered with Claude Code</a>. For a buy-side package review with a GPT, see <a href=\"/use-cases/real-estate-due-diligence-package-grok-bot\">our real estate due diligence package article</a>, and for checking the rent roll itself, the <a href=\"/use-cases/ai-rent-roll-cleanup-prompt\">rent roll cleanup prompt</a>.</p>\n\n<h2>What to Check Before You Rely on the Checklist</h2>\n<ul class=\"checks\">\n<li><strong>The conflicts, in the source documents.</strong> The skill flags every conflict it can find. It won't find all of them, and a flagged one still needs your read.</li>\n<li><strong>Every \"Received\" on a critical item.</strong> Open the file it cites for title, survey, environmental and anything your lender conditions on.</li>\n<li><strong>The Partial items.</strong> Read what it says is missing before you write the follow-up request.</li>\n<li><strong>The column mapping on the first run.</strong> Make sure it mapped your checklist's columns to the right fields before you rely on the output.</li>\n<li><strong>The scheduled task's permissions.</strong> Run it once by hand and approve it, or the first unattended run will stall.</li>\n</ul>\n<p>This skill gives you a running start. It doesn't handle your deal doc review from start to finish. Review your docs and check the conflicts.</p>\n\n<h2>How to Start</h2>\n<ol>\n<li>Install the skill in Claude (I set it up in Claude Cowork).</li>\n<li>Run it and hand it your checklist template, or pick a starter for your asset type.</li>\n<li>Point it at the deal room folder and read the workbook it returns, starting with the Conflicts tab.</li>\n<li>Accept the weekday morning check, then click Run now once and approve it.</li>\n<li>Send your follow-up requests and run it again as files arrive.</li>\n</ol>\n<p>The Due Diligence Checklist skill is in the CRE AI Studio Skills Library, which you can try with a <a href=\"https://creaistudio.com/#pricing\">7-day free trial</a>.</p>\n"
 },
 {
  "slug": "claude-effort-level-test-prompt",
  "titleTag": "Claude Effort Level: A Prompt That Picks It | CRE AI Studio",
  "metaDescription": "Which Claude effort level fits your work? Paste this prompt into Claude or ChatGPT to test every level on a real CRE task and find the lowest one that holds.",
  "h1": "Which Claude Effort Level Should You Use? Let This Prompt Test It on Your Own Work",
  "dek": "Claude and ChatGPT both let you set how hard the model thinks. There is no formula for the right level, so this prompt runs one of your real tasks at every level, side by side, and picks the lowest one where quality stops improving.",
  "answerHtml": "<strong>TL;DR:</strong> The right Claude effort level is the lowest one where the output on your own work stops getting better, and the only way to know is to test it. The prompt below has Claude or ChatGPT pick one of your recurring tasks, run it at every effort level with a fresh start each time, time each run, and show the results side by side with a recommendation. Run it on a variance report, then a rent roll review.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/claude-effort-level-test-prompt",
  "ogImage": "https://creaistudio.com/use-cases-images/claude-effort-level-test-prompt.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/claude-effort-level-test-prompt.png",
  "ogImageAlt": "Diagram titled Find your Claude effort level, by Jonathan Buckelew, showing four steps. Step 1, Pick a task: one real task you do often and can judge by eye. Step 2, Run every level: same task, same files, fresh start each time. Step 3, Compare: a side-by-side HTML page with time and usage per column. Step 4, Pick: the lowest level where quality stops getting better. The takeaway reads: try it on a variance report, then a rent roll review; works in Claude or ChatGPT.",
  "imageCaption": "Diagram summarizing Jonathan's effort-level test prompt, adapted from the Oct 7, 2026 CRE AI Studio newsletter.",
  "ogDescription": "Stop guessing effort settings. One prompt runs a real CRE task at every level in Claude or ChatGPT, compares time and usage, and tells you where extra thinking stops paying.",
  "twitterDescription": "Low, medium, high, max? Let Claude test it: this prompt runs one of your real tasks at every effort level and shows the results side by side.",
  "faqHeading": "FAQ: Claude Effort Level",
  "faq": [
   {
    "q": "What Claude effort level should I use for CRE analysis?",
    "a": "There is no formula. Anthropic describes Low and Medium as good for routine tasks and for stretching your usage, High as the best overall balance of quality and speed, Extra high for long-running coding and agentic work, and Max as the most thorough. The practical answer is the lowest level where quality on your own task stops improving, which is what the test prompt finds."
   },
   {
    "q": "Does a higher Claude effort level use more of my usage limit?",
    "a": "Yes. Anthropic's help center says higher effort gives more thorough responses but takes longer and uses more tokens, so you reach your usage limits faster. That is why it is worth testing: if Medium produces the same rent roll review as Max, every Max run is spending usage for nothing."
   },
   {
    "q": "How do I change the effort level in Claude?",
    "a": "In the Claude apps, click the model name, choose Effort, then pick a level. Each model has a recommended level marked Default. Thinking is a separate toggle, and some newer models can't turn thinking off, so lowering effort is how you make them think less. Claude Code has its own effort setting for coding sessions."
   },
   {
    "q": "ChatGPT thinking vs instant: which should I use?",
    "a": "OpenAI's help center lists Instant, Medium, High, Extra High and Pro thinking levels in ChatGPT, with access depending on your plan. OpenAI describes Instant as fast responses for everyday questions; the higher levels add extended thinking for harder analysis. The same test prompt works in ChatGPT: it runs your task at each level your plan offers and shows where the extra thinking actually changes the answer."
   },
   {
    "q": "What if my setup can't switch effort levels?",
    "a": "The prompt handles that case. It tells Claude or ChatGPT to say so and show you the closest thing that works, such as comparing a faster and a more thorough model, or thinking on and off. You still end up with a side-by-side comparison on a task you actually do, which beats picking a setting based on a guess."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/claude-effort-level-test-prompt.png",
  "heroImageSrc": "/use-cases-images/claude-effort-level-test-prompt.png",
  "author": "jonathan",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/stop-picking-the-wrong-effort-level-when-using-claude-or-chatgpt-plus-new-workshop-announcement",
    "label": "Oct 7, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/stop-picking-the-wrong-effort-level-when-using-claude-or-chatgpt-plus-new-workshop-announcement",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-10-07",
  "bylineDate": "Dec 4, 2026",
  "kicker": "AI Guide · Claude",
  "kickerHref": "/use-cases/tool/claude",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 6,
  "tools": [
   "claude",
   "chatgpt"
  ],
  "tasks": [
   "rent-rolls"
  ],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    },
    {
     "key": "chatgpt",
     "name": "ChatGPT",
     "href": "/use-cases/tool/chatgpt"
    }
   ],
   "tasks": [
    {
     "key": "rent-rolls",
     "name": "Rent Rolls",
     "href": "/use-cases/task/rent-rolls"
    }
   ]
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "how-to-set-up-claude-cowork-claude-md",
   "ai-rent-roll-cleanup-prompt",
   "ai-prompt-framework-commercial-real-estate"
  ],
  "featured": false,
  "primaryKeyword": "claude effort level",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/claude-effort-level-test-prompt#article",
   "headline": "Which Claude Effort Level Should You Use? Let This Prompt Test It on Your Own Work",
   "description": "Which Claude effort level fits your work? Paste this prompt into Claude or ChatGPT to test every level on a real CRE task and find the lowest one that holds.",
   "articleSection": "AI Guides",
   "keywords": [
    "claude effort level",
    "claude effort levels",
    "claude effort level explained",
    "claude code effort level",
    "chatgpt thinking vs instant",
    "reasoning effort",
    "chatgpt thinking level",
    "ai effort setting"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/claude-effort-level-test-prompt.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/claude-effort-level-test-prompt",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/claude-effort-level-test-prompt",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "Stop Picking The Wrong Effort Level When Using Claude or ChatGPT (Plus New Workshop Announcement!)",
     "url": "https://creaistudio.beehiiv.com/p/stop-picking-the-wrong-effort-level-when-using-claude-or-chatgpt-plus-new-workshop-announcement",
     "datePublished": "2026-10-07",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/claude-effort-level-test-prompt#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "What Claude effort level should I use for CRE analysis?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "There is no formula. Anthropic describes Low and Medium as good for routine tasks and for stretching your usage, High as the best overall balance of quality and speed, Extra high for long-running coding and agentic work, and Max as the most thorough. The practical answer is the lowest level where quality on your own task stops improving, which is what the test prompt finds."
     }
    },
    {
     "@type": "Question",
     "name": "Does a higher Claude effort level use more of my usage limit?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes. Anthropic's help center says higher effort gives more thorough responses but takes longer and uses more tokens, so you reach your usage limits faster. That is why it is worth testing: if Medium produces the same rent roll review as Max, every Max run is spending usage for nothing."
     }
    },
    {
     "@type": "Question",
     "name": "How do I change the effort level in Claude?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "In the Claude apps, click the model name, choose Effort, then pick a level. Each model has a recommended level marked Default. Thinking is a separate toggle, and some newer models can't turn thinking off, so lowering effort is how you make them think less. Claude Code has its own effort setting for coding sessions."
     }
    },
    {
     "@type": "Question",
     "name": "ChatGPT thinking vs instant: which should I use?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "OpenAI's help center lists Instant, Medium, High, Extra High and Pro thinking levels in ChatGPT, with access depending on your plan. OpenAI describes Instant as fast responses for everyday questions; the higher levels add extended thinking for harder analysis. The same test prompt works in ChatGPT: it runs your task at each level your plan offers and shows where the extra thinking actually changes the answer."
     }
    },
    {
     "@type": "Question",
     "name": "What if my setup can't switch effort levels?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "The prompt handles that case. It tells Claude or ChatGPT to say so and show you the closest thing that works, such as comparing a faster and a more thorough model, or thinking on and off. You still end up with a side-by-side comparison on a task you actually do, which beats picking a setting based on a guess."
     }
    }
   ]
  },
  "bodyHtml": "<p>By October 2026, Anthropic and OpenAI had both added effort levels: the setting that controls how hard the model thinks before it answers. Everyone asked the same thing. Which one do I use?</p>\n<p>There's no formula. You have to test it on your own work. Luckily I found a prompt that does the testing for you and shared it in our Circle community. Here's how it works and how to run it on CRE tasks.</p>\n\n<h2>What a Claude Effort Level Actually Controls</h2>\n<p>Claude Academy describes effort as the setting that <a href=\"https://academy.claude.com/tutorials/how-to-select-the-right-effort-setting-for-claude-cowork-and-chat\">controls how thoroughly Claude works through a task on its own before returning an answer</a>. More effort means more checking and more reasoning. It also means more time and more of your usage.</p>\n<h3>Claude Effort Levels Explained</h3>\n<p>Here's how <a href=\"https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings\">Anthropic's help center</a> describes each level as of December 2026:</p>\n<table>\n<thead><tr><th>Level</th><th>Anthropic's description</th></tr></thead>\n<tbody>\n<tr><td>Low and Medium</td><td>Work well for routine tasks and stretch your usage further</td></tr>\n<tr><td>High</td><td>The best overall balance of quality and speed</td></tr>\n<tr><td>Extra high</td><td>For long-running coding and agentic tasks</td></tr>\n<tr><td>Max</td><td>The most thorough option</td></tr>\n</tbody>\n</table>\n<p>Each model has a recommended level marked Default. Anthropic is also direct about the cost: higher effort takes longer and uses more tokens, so you reach your usage limits faster. And Claude Academy makes a point worth remembering: a frontier model at medium or low effort often outperforms an older model at high or maximum effort.</p>\n\n<h2>How to Change the Claude Effort Level (and ChatGPT's)</h2>\n<ul>\n<li><strong>Claude:</strong> click the model name, choose Effort, then pick a level. Thinking is a separate toggle. Some newer models can't turn thinking off, so lowering effort is how you make them think less. Claude Code has its own effort setting, which is what people mean by the Claude Code effort level.</li>\n<li><strong>ChatGPT:</strong> per <a href=\"https://help.openai.com/en/articles/11909943\">OpenAI's help center</a>, in Chat on the web you open the thinking-level control in the message box. Levels run Instant, Medium, High, Extra High and Pro, and which ones you get depends on your plan.</li>\n</ul>\n\n<h2>The Prompt That Tests Every Effort Level</h2>\n<p>Paste this into Claude or ChatGPT as is:</p>\n<pre class=\"prompt\"><code>I want to find the right effort level for my agent. Effort is the setting that controls how hard the model thinks before it answers.\n\n- Look at what I actually use you for most, then pick one real task that makes a fair test: something I do often, with a result I can judge by eye. Tell me the task and why you picked it in two lines\n\n- Run that exact same task at every effort level my setup offers, lowest to highest (for example low, medium, high, extra high, max). same instructions, same files, a fresh start each time so no run sees another\n\n- For each run, note how long it took and roughly how much usage it cost\n\n- Build one html page that shows every result side by side in columns, lowest effort on the left, with the time and usage at the top of each column\n\n- At the bottom, give me your pick: the lowest level where the quality stops getting better\n\nIf my setup can't switch effort levels, say so and show me the closest thing that works. I want to see the difference on the work I really do.</code></pre>\n\n<h3>What the Prompt Does, Step by Step</h3>\n<ol>\n<li>It looks at what you actually use it for, picks one recurring task that makes a fair test, and tells you why in two lines.</li>\n<li>It runs that exact task at every effort level your setup offers, from lowest to highest, with a fresh start each time so no run sees another.</li>\n<li>It times each run and estimates the usage it cost.</li>\n<li>It builds one HTML page with every result side by side, lowest effort on the left.</li>\n<li>At the bottom it gives you a pick: the lowest level where quality stops getting better.</li>\n</ol>\n<p>If your setup can't switch effort levels, the prompt says so and shows you the closest thing that works.</p>\n<p>It works best where Claude can run tasks on its own and open your files, like Claude Cowork. If you haven't set that up, our guide on <a href=\"/use-cases/how-to-set-up-claude-cowork-claude-md\">how to set up Claude Cowork</a> covers the folder and the two files that give Claude your context.</p>\n\n<h2>Run the Claude Effort Level Test on Two CRE Tasks</h2>\n<p>Run it once on a variance report, then again on a rent roll review. You'll see where the extra thinking pays off and where you're burning usage for the same answer. If you want to steer the test instead of letting Claude pick, add one line to the top of the prompt:</p>\n<pre class=\"prompt\"><code>Use this task for the test: review the attached rent roll and flag every unit where the lease rent is more than 10% below the market rent column, with a one-line reason for each.</code></pre>\n\n<h3>Test 1: A Variance Report</h3>\n<p>Give it last month's budget vs actual and ask for the variance commentary you'd send to ownership. (If the numbers themselves need checking first, our <a href=\"/use-cases/ai-spreadsheet-analysis-error-check-real-estate\">AI spreadsheet error check</a> is the step before this.) Compare the columns on three things: did it catch the same line items, did it explain the cause or just restate the number, and did the higher levels find anything the lower ones missed. If Medium and Max flag the same items with the same reasoning, Medium is your level for that report.</p>\n\n<h3>Test 2: A Rent Roll Review</h3>\n<p>A rent roll review is a good contrast because it is mostly careful reading, not deep reasoning. Check each column for missed units, wrong lease dates and invented numbers. Pair it with a cleanup pass like our <a href=\"/use-cases/ai-rent-roll-cleanup-prompt\">AI rent roll cleanup prompt</a> so every run starts from the same clean file.</p>\n\n<h2>ChatGPT Thinking vs Instant and Other Reasoning Effort Settings</h2>\n<p>The same logic applies outside Claude. In ChatGPT, the choice between Instant and the thinking levels is a reasoning effort setting under another name. The prompt was written to work in either tool: it asks for \"every effort level my setup offers,\" so it adapts to whatever your plan includes. Run it in both if you pay for both and compare which tool gives you the better answer at the lower setting.</p>\n\n<h2>Limits and What to Check</h2>\n<ul class=\"checks\">\n<li>Judge the results yourself. The prompt picks a task you can judge by eye for a reason. Don't let the model grade its own work without reading the columns.</li>\n<li>Treat the usage numbers as estimates. The prompt asks for \"roughly how much usage it cost,\" not an exact bill.</li>\n<li>Re-run the test when your model changes. A new model can shift where quality levels off.</li>\n<li>One task is one data point. A level that is enough for a rent roll review may not be enough for underwriting a complicated deal.</li>\n<li>A weak prompt at Max still gives a weak answer. Fix the prompt first with a structure like our <a href=\"/use-cases/ai-prompt-framework-commercial-real-estate\">AI prompt framework</a>, then test effort.</li>\n<li>Running the same task five times uses real usage. Pick a task that is small enough to run repeatedly.</li>\n</ul>\n\n<h2>How to Start</h2>\n<p>Pick the report you produce most often, paste the prompt and let it run. Save the HTML page so you can compare after the next model update. Then set your default to the level it recommends for that kind of work and stop paying for thinking you don't need. If you want more prompts like this from people doing the same work, they live in the <a href=\"https://creaistudio.com/#pricing\">CRE AI Studio</a> community.</p>"
 },
 {
  "slug": "how-to-install-claude-skills-cre-library",
  "titleTag": "How to Install Claude Skills for CRE Work | CRE AI Studio",
  "metaDescription": "How to install Claude skills from a ready-made CRE library: upload the ZIP, turn it on, vet it, then test it on a closed deal before you trust it live.",
  "h1": "How to Install Claude Skills From a Ready-Made CRE Skills Library and Run Them on Your Deals",
  "dek": "You don't have to build every skill yourself. Here's how to install a downloaded skill in Claude or ChatGPT, vet it before it touches your files, and test it on a deal you already closed.",
  "answerHtml": "<strong>TL;DR:</strong> How to install Claude skills: download the skill as a ZIP, go to Customize, then Skills, click +, choose Create skill, then Upload a skill, and make sure it's toggled on (code execution has to be enabled). A ready-made CRE skills library saves you the build: install the skill for the job, read its SKILL.md first, answer its setup questions, and test it on a deal you already closed before you use it on a live one.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/how-to-install-claude-skills-cre-library",
  "ogImage": "https://creaistudio.com/use-cases-images/how-to-install-claude-skills-cre-library.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/how-to-install-claude-skills-cre-library.png",
  "ogImageAlt": "Diagram by Topher Stephenson: five steps to install Claude skills from a ready-made CRE skills library. Step 1, pick the skill built for a task you repeat. Step 2, read the SKILL.md and any scripts before installing. Step 3, install it in Claude through Customize, Skills, the plus button and Upload a skill, then toggle it on. Step 4, answer its setup questions about your market and templates. Step 5, test it on a deal you already closed before using it on a live one. The skill finds the information and does the work; you keep the judgment.",
  "imageCaption": "Diagram summarizing Topher Stephenson's guide to installing and running ready-made CRE skills, adapted from the Oct 1, 2026 CRE AI Studio newsletter.",
  "ogDescription": "Download, vet, install, onboard, test. How CRE pros put ready-made Claude skills for owner lookups, LOIs, rent rolls and investor reports to work on their own deals.",
  "twitterDescription": "Installing a Claude skill takes a minute. Trusting it takes one test on a closed deal. The install steps for Claude and ChatGPT, plus what to check first.",
  "faqHeading": "FAQ: How to install Claude skills",
  "faq": [
   {
    "q": "How do I install a Claude skill I downloaded?",
    "a": "Make sure the skill is a ZIP with the skill folder at the top level and a SKILL.md file inside. In Claude, open Customize, then Skills, click the plus button, choose Create skill, then Upload a skill, and select the ZIP. Check that it's toggled on. Code execution must be enabled, because skills need Claude's code execution environment to work."
   },
   {
    "q": "Why won't my Claude skill upload?",
    "a": "Anthropic's help center lists four common causes: the ZIP exceeds the size limit, the folder name doesn't match the skill name, the SKILL.md file is missing, or the name or description contains invalid characters. Also check that the skill folder is the top level of the ZIP rather than nested inside another folder."
   },
   {
    "q": "How do I add skills to ChatGPT?",
    "a": "Skills in ChatGPT are available to eligible Business, Enterprise, Healthcare and Edu users, depending on workspace settings. In the sidebar, select Plugins, open the Skills tab, select Add, then Upload from your computer. ChatGPT scans uploaded skills before they're available, but OpenAI says that scan doesn't replace your own review."
   },
   {
    "q": "Is it safe to install Claude skills from the internet?",
    "a": "Only install skills from sources you trust. Anthropic names prompt injection and data exfiltration as the main risks. Before you enable a skill, read its SKILL.md, check any scripts in the folder, and look for instructions that send data to outside services. Review skills a colleague shares with you the same way."
   },
   {
    "q": "Do Claude skills work in Excel?",
    "a": "Yes. Skills you've enabled in your Claude settings are available in the Claude add-ins for Excel, PowerPoint, Word and Outlook. Claude applies relevant skills automatically, or you can type a forward slash in the add-in sidebar to pick one for the app you're in."
   },
   {
    "q": "Are there ready-made Claude skills for commercial real estate?",
    "a": "Yes. Libraries exist for owner lookups, prospecting, LOIs, critical dates from a P&S, due diligence checklists, rent roll and T12 analysis, and investor reporting. Some are free and open source, others come with a membership such as CRE AI Studio's Skills Library. Whichever you use, test each skill on a closed deal before relying on it."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/how-to-install-claude-skills-cre-library.png",
  "heroImageSrc": "/use-cases-images/how-to-install-claude-skills-cre-library.png",
  "author": "topher",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/cre-ai-studio-skills-library-is-live",
    "label": "Oct 1, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/cre-ai-studio-skills-library-is-live",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-10-01",
  "bylineDate": "Dec 4, 2026",
  "kicker": "AI Guide · Claude",
  "kickerHref": "/use-cases/tool/claude",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 8,
  "tools": [
   "claude",
   "chatgpt"
  ],
  "tasks": [
   "deal-sourcing",
   "rent-rolls",
   "brokerage"
  ],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    },
    {
     "key": "chatgpt",
     "name": "ChatGPT",
     "href": "/use-cases/tool/chatgpt"
    }
   ],
   "tasks": [
    {
     "key": "deal-sourcing",
     "name": "Deal Sourcing",
     "href": "/use-cases/task/deal-sourcing"
    },
    {
     "key": "rent-rolls",
     "name": "Rent Rolls",
     "href": "/use-cases/task/rent-rolls"
    },
    {
     "key": "brokerage",
     "name": "Brokerage",
     "href": "/use-cases/task/brokerage"
    }
   ]
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "how-to-create-a-claude-skill-for-teams",
   "commercial-real-estate-due-diligence-checklist-claude-skill",
   "how-to-find-out-who-owns-a-commercial-property"
  ],
  "featured": false,
  "primaryKeyword": "how to install claude skills",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/how-to-install-claude-skills-cre-library#article",
   "headline": "How to Install Claude Skills From a Ready-Made CRE Skills Library and Run Them on Your Deals",
   "description": "How to install Claude skills from a ready-made CRE library: upload the ZIP, turn it on, vet it, then test it on a closed deal before you trust it live.",
   "articleSection": "AI Guides",
   "keywords": [
    "how to install claude skills",
    "how to add skills to claude",
    "claude skills for real estate",
    "claude skills download",
    "claude skills library",
    "chatgpt skills",
    "commercial real estate ai",
    "cre skills"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/how-to-install-claude-skills-cre-library.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/how-to-install-claude-skills-cre-library",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/how-to-install-claude-skills-cre-library",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "The CRE AI Studio Skills Library Is Live",
     "url": "https://creaistudio.beehiiv.com/p/cre-ai-studio-skills-library-is-live",
     "datePublished": "2026-10-01",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/how-to-install-claude-skills-cre-library#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "How do I install a Claude skill I downloaded?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Make sure the skill is a ZIP with the skill folder at the top level and a SKILL.md file inside. In Claude, open Customize, then Skills, click the plus button, choose Create skill, then Upload a skill, and select the ZIP. Check that it's toggled on. Code execution must be enabled, because skills need Claude's code execution environment to work."
     }
    },
    {
     "@type": "Question",
     "name": "Why won't my Claude skill upload?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Anthropic's help center lists four common causes: the ZIP exceeds the size limit, the folder name doesn't match the skill name, the SKILL.md file is missing, or the name or description contains invalid characters. Also check that the skill folder is the top level of the ZIP rather than nested inside another folder."
     }
    },
    {
     "@type": "Question",
     "name": "How do I add skills to ChatGPT?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Skills in ChatGPT are available to eligible Business, Enterprise, Healthcare and Edu users, depending on workspace settings. In the sidebar, select Plugins, open the Skills tab, select Add, then Upload from your computer. ChatGPT scans uploaded skills before they're available, but OpenAI says that scan doesn't replace your own review."
     }
    },
    {
     "@type": "Question",
     "name": "Is it safe to install Claude skills from the internet?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Only install skills from sources you trust. Anthropic names prompt injection and data exfiltration as the main risks. Before you enable a skill, read its SKILL.md, check any scripts in the folder, and look for instructions that send data to outside services. Review skills a colleague shares with you the same way."
     }
    },
    {
     "@type": "Question",
     "name": "Do Claude skills work in Excel?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes. Skills you've enabled in your Claude settings are available in the Claude add-ins for Excel, PowerPoint, Word and Outlook. Claude applies relevant skills automatically, or you can type a forward slash in the add-in sidebar to pick one for the app you're in."
     }
    },
    {
     "@type": "Question",
     "name": "Are there ready-made Claude skills for commercial real estate?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes. Libraries exist for owner lookups, prospecting, LOIs, critical dates from a P&S, due diligence checklists, rent roll and T12 analysis, and investor reporting. Some are free and open source, others come with a membership such as CRE AI Studio's Skills Library. Whichever you use, test each skill on a closed deal before relying on it."
     }
    }
   ]
  },
  "bodyHtml": "<p>Building your own skills is worth learning. But for a lot of CRE jobs, someone has already built the skill, tested it and written the onboarding. A ready-made skills library lets you skip the build: download the skill for the job, install it in your AI tool, and run it on your own deals, properties and markets. The skill finds the information it needs and does the work. You keep the judgment.</p>\n<p>This guide covers how to install Claude skills from a library like that, how to vet them first, and how to make a downloaded skill fit the way your shop works.</p>\n<h2>What a CRE Skills Library Is (and What's in One)</h2>\n<p>A skill is a packaged set of instructions, sometimes with templates and scripts, that your AI tool runs when you call it or when your request matches it. A skills library is a collection of them, organized by job. When we launched the CRE AI Studio Skills Library in October 2026, most of its skills worked across Claude, ChatGPT Work, Gemini Spark and Copilot Cowork.</p>\n<p>The jobs a CRE library should cover look like this. The examples come from our own library:</p>\n<table>\n<thead><tr><th>Job</th><th>Example skill</th><th>What you get back</th></tr></thead>\n<tbody>\n<tr><td>Prospecting and owner contact info</td><td><a href=\"https://cre-ai-studio.circle.so/c/resource-library/find-the-owner-new-claude-skill-drop\">Find the Owner</a>, <a href=\"https://cre-ai-studio.circle.so/c/resource-library/prospecting-pipeline-builder-new-skill-drop\">Prospecting Pipeline Builder</a></td><td>The owner behind a property address, or a list of target properties from public records</td></tr>\n<tr><td>Investor reporting</td><td><a href=\"https://cre-ai-studio.circle.so/c/resource-library/quick-investor-update-skill\">Quick Investor Update</a>, <a href=\"https://cre-ai-studio.circle.so/c/resource-library/quarterly-investor-report-skill\">Quarterly Investor Report</a></td><td>A quick investor update or a quarterly performance report built from your financials</td></tr>\n<tr><td>Rent roll and T12 analysis</td><td><a href=\"https://cre-ai-studio.circle.so/c/resource-library/rent-roll-analyzer-skill\">Rent Roll Analyzer</a>, <a href=\"https://cre-ai-studio.circle.so/c/resource-library/t12-analyzer-skill\">T12 Analyzer</a></td><td>Occupancy, loss-to-lease and anomaly flags, written up as a PDF report</td></tr>\n<tr><td>Deal paperwork</td><td><a href=\"https://cre-ai-studio.circle.so/c/resource-library/easy-loi-builder-new-claude-skill-drop\">Easy LOI Builder</a>, <a href=\"https://cre-ai-studio.circle.so/c/resource-library/critical-dates-watch-dog-new-skill-drop\">Critical Dates Watch Dog</a>, <a href=\"https://cre-ai-studio.circle.so/c/resource-library/due-diligence-checklist-new-skill-drop-5e14b2\">Due Diligence Checklist</a></td><td>An LOI in your template, P&amp;S dates on your calendar, your DD checklist filled in from the deal room</td></tr>\n<tr><td>Marketing</td><td><a href=\"https://cre-ai-studio.circle.so/c/resource-library/retail-map-builder-skill-2-0-for-claude-cowork\">Retail Map Builder</a>, <a href=\"https://cre-ai-studio.circle.so/c/resource-library/my-social-media-secret-weapon-the-claude-social-skill\">Claude Social Skill</a></td><td>A branded retailer map, or social posts drafted in your voice</td></tr>\n</tbody>\n</table>\n<p>Each skill above links to its page in the CRE AI Studio <a href=\"https://cre-ai-studio.circle.so/c/resource-library/\">Resource Library</a>, where members download it and watch the setup video. Whatever library you use, the install steps below are the same.</p>\n<h2>How to Install Claude Skills, Step by Step</h2>\n<p>Skills are available on Claude's Free, Pro, Max, Ultra, Team and Enterprise plans. They need code execution turned on, because skills need Claude's code execution environment to work.</p>\n<h3>Install a Skill in Claude (Web and Desktop)</h3>\n<ol>\n<li>Download the skill. It should come as a ZIP file, or as a folder you zip yourself. The skill folder must be the top level of the ZIP, with the SKILL.md file inside it.</li>\n<li>In Claude, go to <strong>Customize</strong>, then <strong>Skills</strong>.</li>\n<li>Click the <strong>+</strong> button, then <strong>Create skill</strong>.</li>\n<li>Choose <strong>Upload a skill</strong> and select the ZIP.</li>\n<li>Make sure the skill is toggled on in your list.</li>\n</ol>\n<p>You don't have to call a skill by name. Claude decides when a skill is needed based on your request, so \"find the owner of 123 Main St\" will pick up an owner-lookup skill if it's on. If an upload fails, Anthropic's help center lists the usual causes: the ZIP is too large, the folder name doesn't match the skill name, the SKILL.md file is missing, or the name or description has invalid characters.</p>\n<h3>How to Install Claude Skills for Your Whole Team</h3>\n<p>On Claude Team and Enterprise plans, you can share a skill from Customize, then Skills, using the menu next to it. Shared skills are view-only, and teammates get updates automatically. Owners can also provision a skill for everyone in the organization so it shows up in each member's list.</p>\n<h3>How to Add Skills to ChatGPT</h3>\n<p>In ChatGPT, skills are available to eligible Business, Enterprise, Healthcare and Edu users. In the sidebar, select <strong>Plugins</strong>, open the <strong>Skills</strong> tab, select <strong>Add</strong>, then <strong>Upload from your computer</strong>. ChatGPT scans uploaded skills before they become available, and OpenAI says the scan shouldn't replace your own review.</p>\n<h3>Use Your Skills in Claude in Excel and the Other Microsoft 365 Add-Ins</h3>\n<p>Skills you've enabled in your Claude settings carry into the Claude add-ins for Excel, PowerPoint, Word and Outlook. Claude applies them automatically, or you can type <code>/</code> in the sidebar to pick one. For an underwriting example, see <a href=\"/use-cases/claude-excel-skill-underwriting-rules\">setting up a Claude Excel skill for your underwriting rules</a>.</p>\n<h2>Check a Skill Before You Install It</h2>\n<p>A skill is instructions plus, sometimes, code that runs on your files. Anthropic's guidance is to install skills only from trusted sources. For anything else, including skills a colleague sends you, review the bundled files first. The main risks Anthropic names are prompt injection and data exfiltration. Before you turn one on:</p>\n<ul class=\"checks\">\n<li>Open the SKILL.md and read it. It's plain English. You should be able to tell what it does.</li>\n<li>Look for scripts in the folder and know what they do before you run them.</li>\n<li>Flag any instruction that sends data to an outside website or service you didn't expect.</li>\n<li>Check which connectors or accounts it needs. Some skills need more than Claude: our <a href=\"https://cre-ai-studio.circle.so/c/resource-library/critical-dates-watch-dog-new-skill-drop\">Critical Dates Watch Dog</a> needs your calendar connected, and <a href=\"https://cre-ai-studio.circle.so/c/resource-library/find-the-tenants-for-your-listings-new-skill-drop\">Find the Tenants</a> needs a free Apify account to pull Google Maps data.</li>\n<li>Prefer libraries that show who built the skill and when it was last updated.</li>\n</ul>\n<h2>After You Install Claude Skills: Run Them on Your Own Deals</h2>\n<p>Installing the skill is the easy part. Making it fit your shop takes one more round.</p>\n<ol>\n<li><strong>Do the onboarding.</strong> Good CRE skills ask setup questions the first time you run them: your market, your template, your checklist, how you want dates on your calendar. Answer them carefully. Several of our skills save those preferences for the next run.</li>\n<li><strong>Test it on a deal you already closed.</strong> Run it on a property where you know the right answer, and compare. You'll see what it gets right and where your process differs.</li>\n<li><strong>Tune it.</strong> Tell Claude what to change and ask it to update the skill, or edit the SKILL.md yourself. If the skill will be shared across a team, use the testing method in <a href=\"/use-cases/how-to-create-a-claude-skill-for-teams\">how to create a Claude skill for your team</a> before you roll it out.</li>\n<li><strong>Keep the judgment.</strong> The skill gathers the information and drafts the work. You still decide whether the owner is worth a call, the LOI terms are right, or the investor update says what you'd say.</li>\n</ol>\n<p>Here's a prompt for the test run:</p>\n<pre class=\"prompt\"><code>I just installed the [skill name] skill. Before I use it on a live deal, I want to test it on one I've already closed.\n\nRun the skill on the attached files for [property]. When you're done, list every assumption you made, every place you had to guess, and every field you couldn't fill from the files.\n\nThen I'll give you our actual [deliverable] for this deal and you'll tell me what you would change in the skill so it matches how we work.</code></pre>\n<h2>Limits and What to Check</h2>\n<ul class=\"checks\">\n<li>Skills need code execution on. If a skill won't run, check that setting first.</li>\n<li>A skill interprets instructions. It can still make inferences you don't want, so read the output before it goes to a client or investor.</li>\n<li>Skills that use connectors only work as well as the connection. Check that the calendar, drive or data source is connected to the account you're using.</li>\n<li>If a skill doesn't fit a job that runs on a trigger, like every new email or file, it may belong in an automation instead. See <a href=\"/use-cases/ai-agent-vs-workflow-claude-skills-cre\">AI agent vs workflow</a>.</li>\n</ul>\n<h2>How to Start</h2>\n<p>Pick the one task you repeated most last month. Find a skill built for that job, read its SKILL.md, install it, do the onboarding and test it on a closed deal. If it holds up, that job runs on the skill from now on. If it doesn't, you've learned exactly what your own version needs.</p>\n<p>Every skill in the table above lives in the CRE AI Studio <a href=\"https://cre-ai-studio.circle.so/c/resource-library/\">Resource Library</a>, available with a 7-day trial of <a href=\"https://creaistudio.com/#pricing\">CRE AI Studio</a>.</p>"
 },
 {
  "slug": "tenant-market-survey-chatgpt-mapbox",
  "titleTag": "Tenant Market Survey with ChatGPT and Mapbox | CRE AI Studio",
  "metaDescription": "Build a client-facing tenant market survey in one prompt: ChatGPT pulls listing details, Mapbox adds a real interactive map, your brand file sets the look.",
  "h1": "How to Build a Client-Facing Tenant Market Survey with ChatGPT and Mapbox",
  "dek": "We built a six-space office survey with real interactive maps in one run. The five-step workflow, a prompt you can adapt, and the checks that make it safe to send a client.",
  "answerHtml": "<strong>TL;DR:</strong> You can build a client-facing tenant market survey with ChatGPT in one prompt by feeding it the listings, your brand file and a Mapbox connection for real maps. Set the rules up front (published facts only, \"Contact broker\" for anything not public, a source link and date-checked stamp on every listing) and you get a map and card workspace, comparison table, CSV export and printable version.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/tenant-market-survey-chatgpt-mapbox",
  "ogImage": "https://creaistudio.com/use-cases-images/tenant-market-survey-chatgpt-mapbox.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/tenant-market-survey-chatgpt-mapbox.png",
  "ogImageAlt": "Five-step diagram titled Tenant market survey with ChatGPT and Mapbox: 1 Properties, upload brochures or link the listings; 2 Brand file, logo, colors, fonts and spacing rules; 3 Mapbox, real street and satellite maps with synced pins; 4 Rules, published facts, source links and a date checked; 5 One run, map and cards, comparison, CSV, print version and a link. Caveat: show Contact broker for anything not public, and check every figure against its source.",
  "imageCaption": "Diagram summarizing Topher Stephenson's tenant market survey workflow, adapted from the Sep 23, 2026 CRE AI Studio newsletter.",
  "ogDescription": "Stop sending garbled AI maps. How we built a six-space office survey with ChatGPT, Mapbox and a brand file, plus the prompt to copy.",
  "twitterDescription": "A tenant survey with a real interactive map, built in one ChatGPT run. Here's the workflow, the prompt, and what to check first.",
  "faqHeading": "FAQ: Tenant market survey",
  "faq": [
   {
    "q": "What is a tenant market survey?",
    "a": "A tenant market survey is the deliverable a tenant rep broker builds to show a client the available spaces that fit their requirement. Each space gets photos, a floor plan, asking rent, lease structure, availability, parking and the leasing contact, plus a map and a side-by-side comparison so the client can shortlist spaces before touring."
   },
   {
    "q": "Can ChatGPT make a real map?",
    "a": "Not with the image generator. It produces garbled maps that you can't hand to a client. Connect ChatGPT to Mapbox instead and ask it to build the survey as a web page with Mapbox GL JS. You get real street and satellite views, zoom controls and pins that sync to the property cards, which is what a client-facing deliverable needs."
   },
   {
    "q": "How do I build a tenant market survey with ChatGPT?",
    "a": "Feed it the properties as brochures or listing links, give it your brand file, connect Mapbox, and set the rules up front: published facts only, Contact broker for unpublished rent, and a source link and date-checked stamp on every listing. One prompt can then return a map and card workspace, a comparison table, CSV export, a printable version and a working link."
   },
   {
    "q": "Do I need a paid Mapbox account for a property survey map?",
    "a": "You need a Mapbox account and access token, because Mapbox GL JS requires one. As of December 2026, Mapbox's pricing page lists the first 50,000 monthly map loads as free, and a load counts each time the map starts on a page. A survey for one tenant rep client will typically sit well inside that free allowance."
   },
   {
    "q": "Which AI model should I use for a tenant market survey?",
    "a": "We built ours with OpenAI's GPT-6 Astra in ChatGPT in September 2026, and also ran the same job through Claude's Fable and ChatGPT's Sol. Whichever model you use, the pieces that make the survey client-ready are the same: real map data through Mapbox, your brand file, and strict rules on published facts and source links. Test it on a survey you've already sent and compare."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/tenant-market-survey-chatgpt-mapbox.png",
  "heroImageSrc": "/use-cases-images/tenant-market-survey-chatgpt-mapbox.png",
  "author": "topher",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/build-a-client-facing-tenant-market-survey-using-chatgpt-s-astra",
    "label": "Sep 23, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/build-a-client-facing-tenant-market-survey-using-chatgpt-s-astra",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-09-23",
  "bylineDate": "Dec 4, 2026",
  "kicker": "AI Guide · ChatGPT",
  "kickerHref": "/use-cases/tool/chatgpt",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 5,
  "tools": [
   "chatgpt",
   "mapbox"
  ],
  "tasks": [
   "leasing",
   "brokerage"
  ],
  "filedUnder": {
   "tools": [
    {
     "key": "chatgpt",
     "name": "ChatGPT",
     "href": "/use-cases/tool/chatgpt"
    }
   ],
   "tasks": [
    {
     "key": "leasing",
     "name": "Leasing",
     "href": "/use-cases/task/leasing"
    },
    {
     "key": "brokerage",
     "name": "Brokerage",
     "href": "/use-cases/task/brokerage"
    }
   ]
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "retailer-map-claude-cowork-skill",
   "claude-design-system-cre-investor-decks",
   "mcps-for-commercial-real-estate"
  ],
  "featured": false,
  "primaryKeyword": "tenant market survey",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/tenant-market-survey-chatgpt-mapbox#article",
   "headline": "How to Build a Client-Facing Tenant Market Survey with ChatGPT and Mapbox",
   "description": "Build a client-facing tenant market survey in one prompt: ChatGPT pulls listing details, Mapbox adds a real interactive map, your brand file sets the look.",
   "articleSection": "AI Guides",
   "keywords": [
    "tenant market survey",
    "tenant rep survey",
    "office space survey",
    "chatgpt map",
    "how to make a map in chatgpt",
    "mapbox api",
    "mapbox gl js",
    "market survey template",
    "chatgpt astra"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/tenant-market-survey-chatgpt-mapbox.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/tenant-market-survey-chatgpt-mapbox",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/tenant-market-survey-chatgpt-mapbox",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "Build a Client-Facing Tenant Market Survey using ChatGPT's Astra",
     "url": "https://creaistudio.beehiiv.com/p/build-a-client-facing-tenant-market-survey-using-chatgpt-s-astra",
     "datePublished": "2026-09-23",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/tenant-market-survey-chatgpt-mapbox#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "What is a tenant market survey?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "A tenant market survey is the deliverable a tenant rep broker builds to show a client the available spaces that fit their requirement. Each space gets photos, a floor plan, asking rent, lease structure, availability, parking and the leasing contact, plus a map and a side-by-side comparison so the client can shortlist spaces before touring."
     }
    },
    {
     "@type": "Question",
     "name": "Can ChatGPT make a real map?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Not with the image generator. It produces garbled maps that you can't hand to a client. Connect ChatGPT to Mapbox instead and ask it to build the survey as a web page with Mapbox GL JS. You get real street and satellite views, zoom controls and pins that sync to the property cards, which is what a client-facing deliverable needs."
     }
    },
    {
     "@type": "Question",
     "name": "How do I build a tenant market survey with ChatGPT?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Feed it the properties as brochures or listing links, give it your brand file, connect Mapbox, and set the rules up front: published facts only, Contact broker for unpublished rent, and a source link and date-checked stamp on every listing. One prompt can then return a map and card workspace, a comparison table, CSV export, a printable version and a working link."
     }
    },
    {
     "@type": "Question",
     "name": "Do I need a paid Mapbox account for a property survey map?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "You need a Mapbox account and access token, because Mapbox GL JS requires one. As of December 2026, Mapbox's pricing page lists the first 50,000 monthly map loads as free, and a load counts each time the map starts on a page. A survey for one tenant rep client will typically sit well inside that free allowance."
     }
    },
    {
     "@type": "Question",
     "name": "Which AI model should I use for a tenant market survey?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "We built ours with OpenAI's GPT-6 Astra in ChatGPT in September 2026, and also ran the same job through Claude's Fable and ChatGPT's Sol. Whichever model you use, the pieces that make the survey client-ready are the same: real map data through Mapbox, your brand file, and strict rules on published facts and source links. Test it on a survey you've already sent and compare."
     }
    }
   ]
  },
  "bodyHtml": "<h2>What a Tenant Market Survey Is, and Why the Map Is the Hard Part</h2>\n<p>Every tenant rep broker builds the same deliverable over and over: a tenant market survey. A set of available spaces that fit the client's requirement, with photos, floor plans, asking rent, lease terms, parking and the listing contact, plus a map so the client can see where everything sits.</p>\n<p>The cards are the easy part. The map has been the problem. Ask ChatGPT's image generator for a map and you get something garbled: streets that don't exist, pins in the wrong place. You can't hand that to a client.</p>\n<p>So we tested a different approach. In September 2026 we built a client-facing tenant survey for six office spaces with ChatGPT, using actual interactive maps from Mapbox. It came together in one shot.</p>\n\n<h2>What We Tested: Astra, Fable and Sol on the Same Survey</h2>\n<p>We ran the build on OpenAI's GPT-6 Astra, which was new at the time and is available in ChatGPT Work, Codex and the API. We ran the same job through Claude's Fable and ChatGPT's Sol too, so this wasn't a one-model test. The workflow below is the Astra version.</p>\n\n<h2>How to Build a Tenant Market Survey With ChatGPT, Step by Step</h2>\n<h3>1. Feed It the Properties</h3>\n<p>Upload the brochures or link straight to the listings. Astra pulls the photos, floor plans, asking rent, lease structure, availability, parking and leasing contact from the source. Give it exactly the spaces you want in the survey and tell it not to go looking for others.</p>\n<h3>2. Give It Your Brand File</h3>\n<p>Logo, colors, fonts, spacing rules. Astra applies them across every card, map pin and comparison table instead of guessing at your look. If you don't have a brand file yet, the same thinking applies as a <a href=\"/use-cases/claude-design-system-cre-investor-decks\">Claude design system</a>: write the rules down once and reuse them.</p>\n<h3>3. Connect Mapbox for a Real Map</h3>\n<p>This is the part that separates a usable deliverable from a toy: real street and satellite views, zoom controls, and pins that sync to the property cards instead of a flat image.</p>\n<p>Mapbox GL JS is a JavaScript library for building web maps, and it needs a Mapbox access token tied to your account. Point ChatGPT to where your token lives rather than pasting it into the chat. On cost, Mapbox's pricing page (checked December 2026) lists the first 50,000 monthly map loads as free, and a load counts each time the map starts up on a page. A tenant survey for one client won't come close.</p>\n<h3>4. Set the Rules for the Tenant Market Survey Up Front</h3>\n<p>Published facts only. \"Contact broker\" for anything not public. Source links and a date-checked stamp on every listing. That's what makes it defensible enough to hand a client.</p>\n<h3>5. Let It Finish the Job</h3>\n<p>One prompt gets you a split-screen map and card workspace, a side-by-side comparison of all six spaces, CSV export, a printable version and a working link back, all in a single run.</p>\n\n<h2>A Tenant Market Survey Prompt You Can Adapt</h2>\n<p>This template follows the five steps above. Swap the brackets for your requirement.</p>\n<pre class=\"prompt\"><code>Build a client-facing tenant market survey website for [client name]\nfrom [my brokerage], using Mapbox GL JS.\n\nPROPERTIES\nUse only these [6] spaces. Do not add or substitute others.\n[Links to listings, or attached brochures]\n\nCONTENT\nFor each space, collect from the source: photos, the suite's floor plan,\nasking rent, lease structure, availability, parking and leasing contact.\nOne card per suite. Keep suite square footage separate from building size.\n\nRULES\nPublished facts only. Show \"Contact broker\" for rent that isn't public.\nAdd a source link and the date checked to every listing.\nCredit the actual listing firm and contacts. Don't imply we represent these properties.\n\nBRAND\nApply the attached brand file to cards, map pins, comparison tables and print.\n\nMAP\nMapbox token: [where to find it]. Split-screen map and cards.\nNumbered pins synced to the cards. Street and satellite views. Zoom controls.\n\nOUTPUT\nSide-by-side comparison of all spaces, CSV export, a printable survey,\nand a working link. Check the map and every card before you finish.</code></pre>\n\n<h2>Worked Example: Six Office Spaces for a Tenant Rep Client</h2>\n<p>Say a 25-person firm wants 6,000 to 8,000 SF of office space in one submarket, with parking. You've narrowed the market to six spaces. Collect the six listing links or brochures, attach your brand file, and run the prompt.</p>\n<p>What comes back is a single link your client can open: a map on one side with six numbered pins, the property cards on the other, a comparison table, and a printable version for the tour. Before you send it, you check every number against its source link. Where a landlord hasn't published rent, the card says \"Contact broker,\" which is the honest answer and the one your client expects from you anyway.</p>\n<p>Your next tenant needs retail instead of office? The <a href=\"/use-cases/retailer-map-claude-cowork-skill\">retailer map skill</a> handles the \"what's nearby\" side of a retail site.</p>\n\n<h2>Limits and What to Check Before It Goes to a Client</h2>\n<ul class=\"checks\">\n<li>Every rent, size and availability figure matches its source link.</li>\n<li>Unpublished rent says \"Contact broker,\" not a number the model estimated.</li>\n<li>Suite square footage isn't confused with building size.</li>\n<li>Each pin sits on the right building.</li>\n<li>The listing firm and leasing contact are correct, and nothing implies you represent the property.</li>\n<li>The date-checked stamp is current; availability changes fast.</li>\n<li>The printable version and CSV match what's on screen.</li>\n</ul>\n<p>Two practical limits. The model is only as current as the listings it reads, so a space that leased last week can still show as available. And a Mapbox token is tied to your account, so treat it like any other credential.</p>\n\n<h2>How to Start</h2>\n<p>Take a survey you already sent, with the spaces you already vetted, and rebuild it with the prompt above. You'll see in one run whether the result is good enough to send. If you'd rather keep the data side inside Claude, our guide to <a href=\"/use-cases/mcps-for-commercial-real-estate\">MCPs for commercial real estate</a> explains how those tool connections work.</p>\n<p>If you build tenant surveys, comps, or any client-facing deliverable that needs a real map instead of a decoration, this is a workflow you can copy this week. The full tutorial and our Astra, Fable and Sol comparison are in <a href=\"https://creaistudio.com/#pricing\">CRE AI Studio</a>.</p>"
 },
 {
  "slug": "lp-reporting-investor-update-claude-skill",
  "titleTag": "LP Reporting: Ad Hoc Investor Updates With Claude | CRE AI Studio",
  "metaDescription": "LP reporting without the hours of assembly: a Claude skill builds ad hoc investor updates from AppFolio or standard reports and ties YTD to the ledger.",
  "h1": "LP Reporting Without the Scramble: Ad Hoc Investor Updates That Tie to the Cent",
  "dek": "Jonathan's Quick Investor Update skill turns AppFolio data or standard reports into an investor-ready PDF, stops to ask when a mapping is unclear, and won't produce a PDF if YTD doesn't tie to the ledger.",
  "answerHtml": "<strong>TL;DR:</strong> Ad hoc LP reporting doesn't need the full quarterly package, just performance for a period, a short deal narrative and where the debt stands. The Quick Investor Update skill for Claude builds that PDF from AppFolio, a shared drive or standard reports, and stops to ask about anything it can't resolve. It re-checks YTD against the ledger to the cent, and a mismatch means no PDF goes out.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/lp-reporting-investor-update-claude-skill",
  "ogImage": "https://creaistudio.com/use-cases-images/lp-reporting-investor-update-claude-skill.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/lp-reporting-investor-update-claude-skill.png",
  "ogImageAlt": "Five-step diagram by Jonathan Buckelew of the Quick Investor Update skill for Claude. Step 1, scope once: branding, investor, last closed month and as-of dates. Step 2, connect data: AppFolio, a shared drive, or standard reports. Step 3, ask, don't guess: the skill stops on unknown columns and mismatched property names. Step 4, tie to ledger: YTD figures are checked to the cent and a mismatch fails the run. Step 5, confirm and send: clear the confirmation list, then send the PDF.",
  "imageCaption": "Diagram summarizing Jonathan Buckelew's Quick Investor Update skill, adapted from the Sep 16, 2026 CRE AI Studio newsletter.",
  "ogDescription": "An LP asks how the deal is doing. This Claude skill builds the update from AppFolio or your reports, flags what it can't support, and checks YTD to the cent.",
  "twitterDescription": "Ad hoc investor updates in a fraction of the time: a Claude skill that pulls the numbers, asks instead of guessing, and fails the run if YTD doesn't tie.",
  "faqHeading": "FAQ: LP Reporting and Investor Updates With AI",
  "faq": [
   {
    "q": "Can AI handle ad hoc LP reporting?",
    "a": "It can handle the assembly. The Quick Investor Update skill for Claude pulls the numbers, builds portfolio and property pages and produces an investor-ready PDF where every number traces to a source you provided. Anything it cannot support shows up as a flag. You still review the confirmation list and decide what to send."
   },
   {
    "q": "What reports does the skill need to build an investor update?",
    "a": "If AppFolio is connected it can pull directly. Otherwise it can search a shared drive, or you drop in the standard reports: rent roll, YTD actual vs budget, monthly ledger, balance sheet, chart of accounts and loan schedule, with AR aging recommended. Blank templates ship with the package for anyone feeding files by hand."
   },
   {
    "q": "How does it avoid making up numbers?",
    "a": "It stops and asks about anything it cannot resolve, such as unknown columns, mismatched property names or unclear loan rows, instead of guessing a mapping. After building the pages it re-checks YTD figures against the ledger to the cent. A mismatch fails the run, and no PDF goes out until the issue is cleared up."
   },
   {
    "q": "What is the difference between an investor update and a quarterly investor report?",
    "a": "An ad hoc investor update covers financial performance for a period, a short narrative on the deal, and where the debt stands, meaning maturity and loan proceeds left. A full quarterly package adds the balance sheet, P&L, rent roll, aged AR and capex. The Quick Investor Update skill is built for the shorter request."
   },
   {
    "q": "Do I need AppFolio to use the investor update skill?",
    "a": "No. AppFolio is one of three data paths. If it isn't connected, you can train the skill to search a shared drive for the reports it needs, or drop the standard reports into the run folder yourself. The scope questions on the first run ask which system your data came from."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/lp-reporting-investor-update-claude-skill.png",
  "heroImageSrc": "/use-cases-images/lp-reporting-investor-update-claude-skill.png",
  "author": "jonathan",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/commercial-real-estate-investor-updates-with-ai",
    "label": "Sep 16, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/commercial-real-estate-investor-updates-with-ai",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-09-16",
  "bylineDate": "Dec 4, 2026",
  "kicker": "AI Guide · Claude",
  "kickerHref": "/use-cases/tool/claude",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 6,
  "tools": [
   "claude"
  ],
  "tasks": [
   "property-management"
  ],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    }
   ],
   "tasks": [
    {
     "key": "property-management",
     "name": "Property Management",
     "href": "/use-cases/task/property-management"
    }
   ]
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "owner-statement-owner-report-claude-skill",
   "property-management-reporting-email-dashboard-claude",
   "due-diligence-request-list-claude-code"
  ],
  "featured": false,
  "primaryKeyword": "LP reporting",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/lp-reporting-investor-update-claude-skill#article",
   "headline": "LP Reporting Without the Scramble: Ad Hoc Investor Updates That Tie to the Cent",
   "description": "LP reporting without the hours of assembly: a Claude skill builds ad hoc investor updates from AppFolio or standard reports and ties YTD to the ledger.",
   "articleSection": "AI Guides",
   "keywords": [
    "LP reporting",
    "investor update",
    "investor reporting",
    "asset management reporting",
    "AppFolio",
    "claude skill",
    "YTD actual vs budget",
    "loan schedule"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/lp-reporting-investor-update-claude-skill.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/lp-reporting-investor-update-claude-skill",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/lp-reporting-investor-update-claude-skill",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "This Claude Skill Builds Investor-Ready Updates That Tie to the Cent",
     "url": "https://creaistudio.beehiiv.com/p/commercial-real-estate-investor-updates-with-ai",
     "datePublished": "2026-09-16",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/lp-reporting-investor-update-claude-skill#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "Can AI handle ad hoc LP reporting?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "It can handle the assembly. The Quick Investor Update skill for Claude pulls the numbers, builds portfolio and property pages and produces an investor-ready PDF where every number traces to a source you provided. Anything it cannot support shows up as a flag. You still review the confirmation list and decide what to send."
     }
    },
    {
     "@type": "Question",
     "name": "What reports does the skill need to build an investor update?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "If AppFolio is connected it can pull directly. Otherwise it can search a shared drive, or you drop in the standard reports: rent roll, YTD actual vs budget, monthly ledger, balance sheet, chart of accounts and loan schedule, with AR aging recommended. Blank templates ship with the package for anyone feeding files by hand."
     }
    },
    {
     "@type": "Question",
     "name": "How does it avoid making up numbers?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "It stops and asks about anything it cannot resolve, such as unknown columns, mismatched property names or unclear loan rows, instead of guessing a mapping. After building the pages it re-checks YTD figures against the ledger to the cent. A mismatch fails the run, and no PDF goes out until the issue is cleared up."
     }
    },
    {
     "@type": "Question",
     "name": "What is the difference between an investor update and a quarterly investor report?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "An ad hoc investor update covers financial performance for a period, a short narrative on the deal, and where the debt stands, meaning maturity and loan proceeds left. A full quarterly package adds the balance sheet, P&L, rent roll, aged AR and capex. The Quick Investor Update skill is built for the shorter request."
     }
    },
    {
     "@type": "Question",
     "name": "Do I need AppFolio to use the investor update skill?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "No. AppFolio is one of three data paths. If it isn't connected, you can train the skill to search a shared drive for the reports it needs, or drop the standard reports into the run folder yourself. The scope questions on the first run ask which system your data came from."
     }
    }
   ]
  },
  "bodyHtml": "<h2>Why Ad Hoc LP Reporting Takes Longer Than It Should</h2>\n<p>Ad hoc investor update requests show up all year. An LP wants to know how a property did through last month, or a co-investor asks where the debt stands before a call. They don't want the full quarterly deck with the balance sheet, P&amp;L, rent roll, aged AR and capex. They want a clean read on financial performance for a period, a short narrative on the deal, and where the debt stands: maturity and loan proceeds left.</p>\n<p>It still takes hours. Someone pulls the numbers, retypes occupancy, rebuilds the NOI bridge and checks the math under a tight deadline. I get a lot of these requests through the year, so we built a Claude skill for it. The method was the same one we use for most of our skills: do the work in Claude first, refine it until the output is right, then turn it into a skill.</p>\n<p>The result is the Quick Investor Update skill. It produces a finished, investor-ready PDF where every number traces to a source you provided. Anything it can't support shows up as a flag instead of a guess.</p>\n\n<h2>What Goes in an Ad Hoc Update vs Full Quarterly LP Reporting</h2>\n<p>The skill is built for the short version. Our full quarterly package runs on a separate skill. Here's the split:</p>\n<table>\n<thead><tr><th></th><th>Ad hoc investor update</th><th>Full quarterly package</th></tr></thead>\n<tbody>\n<tr><td>Financials</td><td>Financial performance for a period, plus where the debt stands (maturity and loan proceeds left)</td><td>Balance sheet and P&amp;L</td></tr>\n<tr><td>Operations</td><td>A short narrative on the deal</td><td>Rent roll, aged AR, capex update and more</td></tr>\n<tr><td>When it's needed</td><td>Whenever an investor asks</td><td>Every quarter</td></tr>\n</tbody>\n</table>\n<p>If you're sending the quarterly deck every time someone asks a question, you're doing more work than the request needs.</p>\n\n<h2>How the Skill Builds an LP Reporting Update, Step by Step</h2>\n<h3>1. Answer the Scope Questions Once</h3>\n<p>The first run asks for firm branding, which investor the update is for, the last closed month, the as-of dates for occupancy and receivables, the order your property list should appear in, and which system the data came from. You answer once.</p>\n<h3>2. Connect the Data Path for Your LP Reporting</h3>\n<p>There are three options. If AppFolio is connected, the skill can pull from it directly. If not, train it to search a shared drive for what it needs. Or drop the standard reports into the run folder:</p>\n<ul>\n<li>Rent roll</li>\n<li>YTD actual vs budget</li>\n<li>Monthly ledger</li>\n<li>Balance sheet</li>\n<li>Chart of accounts</li>\n<li>Loan schedule</li>\n<li>AR aging (recommended, not required)</li>\n</ul>\n<p>Blank templates ship with the package if you're feeding files by hand.</p>\n<h3>3. It Stops on Anything It Can't Resolve</h3>\n<p>The skill reads the sources and stops to ask about unknown columns, mismatched property names and unclear loan rows. It doesn't guess mappings or invent numbers. This is the step that makes the output safe to send: a wrong mapping in LP reporting is worse than a late update.</p>\n<h3>4. It Ties YTD to the Ledger to the Cent</h3>\n<p>It builds portfolio and property pages, then re-checks YTD figures against the ledger to the cent. A mismatch fails the run, and the skill stops for clarification. No PDF goes out on a failed check.</p>\n<h3>5. You Review the Confirmation List and Send</h3>\n<p>It hands you a list of any items that need confirmation. Review the list, resolve the items, and send. You keep the judgment calls. The skill finds what it needs and takes the hours of assembly off your plate.</p>\n\n<h2>Worked Example: An LP Asks for an Update Before the Quarter Closes</h2>\n<p>Here's how a request plays out. This is an illustration of the workflow, not a specific deal.</p>\n<ol>\n<li><strong>The ask:</strong> an LP emails mid-quarter asking how a property has done year to date and when the loan matures.</li>\n<li><strong>The run:</strong> you point the skill at AppFolio (or drop the reports in the run folder), pick the investor and the last closed month, and start it.</li>\n<li><strong>The stop:</strong> the ledger names a property differently from the rent roll. The skill asks which one is right instead of guessing. You answer, and it keeps going.</li>\n<li><strong>The check:</strong> YTD figures tie to the ledger to the cent, so the PDF builds.</li>\n<li><strong>The send:</strong> you clear the confirmation list, read the PDF once, and reply to the LP.</li>\n</ol>\n<p>The skill writes a short narrative, but most of us still want to shape that paragraph ourselves. If you want a starting draft that stays inside the numbers, here's a prompt for that:</p>\n<pre class=\"prompt\"><code>CRE AI Studio prompt (not part of the skill). Run it after the skill's checks pass, and attach the finished PDF.\n\nWrite a short deal narrative for the investor named in this update, 150 to 200 words, plain English.\n1. Open with the one thing that moved most this period, using only numbers that appear in the attached PDF.\n2. Explain why it moved in one or two sentences. If the PDF doesn't explain why, write [NEED REASON] instead of guessing.\n3. Add one line on the debt: maturity date and loan proceeds left, exactly as the PDF shows them.\n4. End with what we're doing next, marked [CONFIRM] so I fill it in.\nNo adjectives like \"strong\" or \"solid\" unless a number in the PDF backs them up.</code></pre>\n\n<h2>LP Reporting Checks to Run Before You Send</h2>\n<ul class=\"checks\">\n<li><strong>The confirmation list is empty.</strong> Every item resolved, not skipped.</li>\n<li><strong>The as-of dates match the request.</strong> Occupancy and receivables dates are the ones the investor asked about.</li>\n<li><strong>The debt line is current.</strong> Maturity and loan proceeds left match the loan schedule you have today.</li>\n<li><strong>The investor is the right one.</strong> Branding and recipient were set in the scope questions; check them anyway.</li>\n<li><strong>You've read the narrative.</strong> Every claim in it should point back to a number on the page.</li>\n</ul>\n<p>Using this skill will get you most of the way there. The last step, reading it before it goes out, is still yours.</p>\n\n<h2>Where This Fits With Your Other Reporting</h2>\n<p>Investor updates sit next to the reports your property management side already produces. If you're building owner reports, see the <a href=\"/use-cases/owner-statement-owner-report-claude-skill\">owner statement and owner report skill</a>. For recurring property management reporting, see <a href=\"/use-cases/property-management-reporting-email-dashboard-claude\">property management reporting from email to dashboard</a>. And if your AppFolio data is already feeding Claude, the same setup helped answer a full <a href=\"/use-cases/due-diligence-request-list-claude-code\">due diligence request list with Claude Code</a>.</p>\n<p>The Quick Investor Update skill, along with every other skill we've built, is in CRE AI Studio, which you can try with a <a href=\"https://creaistudio.com/#pricing\">7-day free trial</a>.</p>\n"
 },
 {
  "slug": "due-diligence-request-list-claude-code",
  "titleTag": "Due Diligence Request List With Claude Code | CRE AI Studio",
  "metaDescription": "How a multifamily seller answered a due diligence request list with Claude Code in under an hour: the four-bucket column, the exact prompt and the review.",
  "h1": "How I Answered a Full Due Diligence Request List in Under an Hour With Claude Code",
  "dek": "A buyer's due diligence request list arrived on an 80-unit Manhattan building Jonathan's firm is selling. One spreadsheet column and one planning prompt later, Claude Code had a filled subfolder for every line item.",
  "answerHtml": "<strong>TL;DR:</strong> You can answer a seller-side due diligence request list with Claude Code by adding one column to the buyer's spreadsheet that says where each item lives (Dropbox, the PMS, build it, or ask property management), then giving Claude one planning prompt in Plan Mode. On an 80-unit Manhattan sale, every line item had its own filled subfolder 25 minutes after the run started, and the whole job took under an hour. The human review still takes the team about three days.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/due-diligence-request-list-claude-code",
  "ogImage": "https://creaistudio.com/use-cases-images/due-diligence-request-list-claude-code.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/due-diligence-request-list-claude-code.png",
  "ogImageAlt": "Four-step diagram by Jonathan Buckelew for answering a due diligence request list with Claude Code. Step 1, mark the list: add a column to the buyer's spreadsheet saying where each item lives, in four buckets (Dropbox, AppFolio, build from scratch, ask property management). Step 2, Plan Mode: one prompt, Claude asks clarifying questions and you edit its plan. Step 3, run it: a filled subfolder for every line item 25 minutes later. Step 4, team review: about three days of human review before the package goes to the broker.",
  "imageCaption": "Diagram summarizing Jonathan Buckelew's due diligence request list workflow, adapted from the Sep 9, 2026 CRE AI Studio newsletter.",
  "ogDescription": "One pink spreadsheet column, one Plan Mode prompt, and Claude Code filed every item on an 80-unit building's DD list into its own subfolder in 25 minutes.",
  "twitterDescription": "Seller-side due diligence with Claude Code: mark where each item lives, plan first, then let it pull from Dropbox and AppFolio. The prompt is inside.",
  "faqHeading": "FAQ: Due Diligence Request Lists and AI",
  "faq": [
   {
    "q": "What is a due diligence request list in commercial real estate?",
    "a": "It is the list of documents and reports the buyer's side asks the seller to provide once a sale gets serious, usually as a spreadsheet: leases, financials, title reports, photos and property reports. The seller's team answers each line, reviews the package, and sends it to the broker, who passes it to the buyer."
   },
   {
    "q": "Can AI answer a due diligence request list for a seller?",
    "a": "It can do the aggregation. Jonathan Buckelew had Claude Code create a subfolder per line item and fill it from Dropbox, from AppFolio through the API, from reports it built, and from emails it sent to property management. His team still reviews everything, which takes about three days, before the broker sends it on."
   },
   {
    "q": "How long does a due diligence request list take with Claude Code?",
    "a": "On an 80-unit Manhattan building, every line item had its own filled subfolder 25 minutes after the run started, and the whole job, planning included, took under an hour. The team review that follows took about three days. Your time depends on how many systems hold the documents and how clean your files are."
   },
   {
    "q": "Should I use Claude Code or Claude Cowork for due diligence?",
    "a": "Cowork will get you most of the way on a shorter DD list. Claude Code fits better when one run has to reach your PMS, file storage and team inbox together and you have already set up .md files, MCP connections and folder access. Jonathan uses Claude Code for big jobs because he trusts its Plan Mode."
   },
   {
    "q": "What is the difference between a due diligence request list and a due diligence checklist?",
    "a": "A request list is what the other side asks you for, so the seller answers it. A due diligence checklist is your own tracker of what has arrived and what is still outstanding, usually on the buy side as files land in a deal room. CRE AI Studio covers both: this seller workflow and a checklist skill for buyers."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/due-diligence-request-list-claude-code.png",
  "heroImageSrc": "/use-cases-images/due-diligence-request-list-claude-code.png",
  "author": "jonathan",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/dd-checklist-using-ai",
    "label": "Sep 9, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/dd-checklist-using-ai",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-09-09",
  "bylineDate": "Dec 4, 2026",
  "kicker": "AI Guide · Due Diligence",
  "kickerHref": "/use-cases/task/due-diligence",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 7,
  "tools": [
   "claude"
  ],
  "tasks": [
   "due-diligence"
  ],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    }
   ],
   "tasks": [
    {
     "key": "due-diligence",
     "name": "Due Diligence",
     "href": "/use-cases/task/due-diligence"
    }
   ]
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "commercial-real-estate-due-diligence-checklist-claude-skill",
   "real-estate-due-diligence-package-grok-bot",
   "mcps-for-commercial-real-estate"
  ],
  "featured": false,
  "primaryKeyword": "due diligence request list",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/due-diligence-request-list-claude-code#article",
   "headline": "How I Answered a Full Due Diligence Request List in Under an Hour With Claude Code",
   "description": "How a multifamily seller answered a due diligence request list with Claude Code in under an hour: the four-bucket column, the exact prompt and the review.",
   "articleSection": "AI Guides",
   "keywords": [
    "due diligence request list",
    "seller due diligence",
    "sell side due diligence",
    "due diligence list real estate",
    "claude code",
    "plan mode",
    "multifamily due diligence",
    "lease trade-out report",
    "appfolio"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/due-diligence-request-list-claude-code.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/due-diligence-request-list-claude-code",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/due-diligence-request-list-claude-code",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "I Started and Finished an Entire DD Checklist in Under an Hour using Claude Code.",
     "url": "https://creaistudio.beehiiv.com/p/dd-checklist-using-ai",
     "datePublished": "2026-09-09",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/due-diligence-request-list-claude-code#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "What is a due diligence request list in commercial real estate?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "It is the list of documents and reports the buyer's side asks the seller to provide once a sale gets serious, usually as a spreadsheet: leases, financials, title reports, photos and property reports. The seller's team answers each line, reviews the package, and sends it to the broker, who passes it to the buyer."
     }
    },
    {
     "@type": "Question",
     "name": "Can AI answer a due diligence request list for a seller?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "It can do the aggregation. Jonathan Buckelew had Claude Code create a subfolder per line item and fill it from Dropbox, from AppFolio through the API, from reports it built, and from emails it sent to property management. His team still reviews everything, which takes about three days, before the broker sends it on."
     }
    },
    {
     "@type": "Question",
     "name": "How long does a due diligence request list take with Claude Code?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "On an 80-unit Manhattan building, every line item had its own filled subfolder 25 minutes after the run started, and the whole job, planning included, took under an hour. The team review that follows took about three days. Your time depends on how many systems hold the documents and how clean your files are."
     }
    },
    {
     "@type": "Question",
     "name": "Should I use Claude Code or Claude Cowork for due diligence?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Cowork will get you most of the way on a shorter DD list. Claude Code fits better when one run has to reach your PMS, file storage and team inbox together and you have already set up .md files, MCP connections and folder access. Jonathan uses Claude Code for big jobs because he trusts its Plan Mode."
     }
    },
    {
     "@type": "Question",
     "name": "What is the difference between a due diligence request list and a due diligence checklist?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "A request list is what the other side asks you for, so the seller answers it. A due diligence checklist is your own tracker of what has arrived and what is still outstanding, usually on the buy side as files land in a deal room. CRE AI Studio covers both: this seller workflow and a checklist skill for buyers."
     }
    }
   ]
  },
  "bodyHtml": "<h2>Why a Due Diligence Request List Eats a Seller's Week</h2>\n<p>A due diligence request list is the spreadsheet the buyer's side sends over once a sale gets serious: line after line of leases, reports, financials and property documents they want to see. Everyone who buys, sells or brokers deals has seen one. On the sell side, every line means someone on your team digging through file storage, the property management system and old email threads.</p>\n<p>In late August 2026, on a Sunday night, I was going through email and one came in for an 80-unit building we're selling in Manhattan. Instead of parceling it out across the team, I ran the whole thing through Claude Code. Twenty-five minutes after it started running, every line item had its own subfolder, filled. Planning included, the job took under an hour.</p>\n<p>Here is exactly how I set it up, the prompt I used, and what my team still had to do by hand.</p>\n\n<h2>How I Ran the Due Diligence Request List Through Claude Code</h2>\n<p>Two steps. The first one is the part most people skip, and it's the reason the second one works.</p>\n<h3>Step 1: Mark Where Each Item on the Due Diligence Request List Lives</h3>\n<p>I opened the DD spreadsheet and added a column, highlighted in pink, with commentary on where I thought each item lived. Everything fell into four buckets:</p>\n<table>\n<thead><tr><th>Bucket</th><th>What goes in it</th><th>What Claude did with it</th></tr></thead>\n<tbody>\n<tr><td>Dropbox</td><td>Where we keep most of our files</td><td>Found the documents and filed them into the matching subfolder</td></tr>\n<tr><td>AppFolio</td><td>Our property management system (I have the API keys)</td><td>Pulled financials directly out of the PMS</td></tr>\n<tr><td>Build from scratch</td><td>Reports that don't exist yet, like a 180-day lease trade-out report</td><td>Built the report</td></tr>\n<tr><td>Ask property management</td><td>Items only the property management team can pull</td><td>Drafted and sent the request emails</td></tr>\n</tbody>\n</table>\n<p>That column does the thinking a junior analyst would otherwise have to ask you about. You know where the T-12 lives and which reports have to be built. Claude doesn't, unless you tell it. One line of commentary per item is enough.</p>\n<h3>Step 2: One Planning Prompt</h3>\n<p>Here is a version of the prompt I used. \"Property x\" stands in for the real address, and APEX is who we'd ask for anything that isn't in AppFolio or Dropbox. Column C is the pink commentary column from step 1.</p>\n<pre class=\"prompt\"><code>We are in talks to sell property x. A due diligence list was sent over, which can be found in the ad hoc subfolder, in the DD subfolder (there is a DD spreadsheet in there). Please confirm that you see this. I'd like you to work through that spreadsheet and create subfolders for each line item in there. Then let's create a plan that has you pull all of the information being requested and puts them in those right folders. Please ask as many clarifying questions as possible. I'm looking at the list now- it's either going to be in AppFolio, Dropbox or asking APEX or me to pull it. I added commentary in column c that you should follow. Let's plan this out. The goal is to have all of this information in the subfolders this week.</code></pre>\n<p>Three parts of that prompt carry the weight:</p>\n<ul>\n<li><strong>\"Please confirm that you see this.\"</strong> Before anything else, make sure Claude found the right spreadsheet in the right folder.</li>\n<li><strong>\"Create subfolders for each line item.\"</strong> The folder structure mirrors the request list, so the buyer's side can match every answer to their own line.</li>\n<li><strong>\"Ask as many clarifying questions as possible.\"</strong> Claude surfaces the gaps before it starts pulling files, not after.</li>\n</ul>\n<h3>Why I Build the Plan First in Plan Mode</h3>\n<p>I ran this in Claude Code's Plan Mode. In Plan Mode, Claude reads the files and proposes a plan but makes no changes until you approve it (you can switch to it mid-session with Shift+Tab). I always recommend this for jobs this size. Claude built the plan, I reviewed it, made some edits, and then let it run.</p>\n<p>On a request list with dozens of lines touching four systems, reviewing the plan is the cheapest place to catch a mistake. Fixing a misread line item in the plan takes a minute. Fixing it after files are pulled and emails are sent takes a lot longer.</p>\n\n<h2>What the Due Diligence Request List Looked Like 25 Minutes Later</h2>\n<p>Every line item had its own subfolder, filled. Inside them:</p>\n<ul>\n<li>Reports Claude built, including the lease trade-out report</li>\n<li>Marketing photos</li>\n<li>Title reports</li>\n<li>Leases</li>\n<li>Financials pulled directly out of the PMS</li>\n</ul>\n<p>The human review is still on me and my team, and that's the piece that takes three days. After that it goes to the broker, who passes it along to the buyer. But the aggregation, the part everyone dreads and nobody adds any value doing, was finished in about an hour.</p>\n<p>Doing it all by hand would have taken way too long. Doing it by hand while prompting Claude to build the reports one at a time would have been faster, but still too long. Letting Claude Code build the plan and execute it was the difference. I got to go to sleep on time that night, which was nice.</p>\n\n<h2>Claude Code or Cowork for Due Diligence?</h2>\n<p>One of our Studio members, Darren Smith, asked a fair question when I posted this in the community: why Claude Code instead of Cowork?</p>\n<p>The honest answer is the setup underneath it. I've built a system around Claude Code with .md files, MCP connections and folder access, and complex jobs that touch four systems at once land better there. I probably could have used Cowork. I just trust Claude Code's Plan Mode and execution more for larger projects with a lot of moving parts.</p>\n<table>\n<thead><tr><th>Use Cowork when</th><th>Use Claude Code when</th></tr></thead>\n<tbody>\n<tr><td>The DD list is shorter</td><td>The list is long and has a lot of moving parts</td></tr>\n<tr><td>You haven't built your .md files and connections yet</td><td>You already run Claude Code with .md files, MCP connections and folder access</td></tr>\n<tr><td>The files mostly sit in one place</td><td>One run has to reach your PMS, your file storage and your team's inbox</td></tr>\n</tbody>\n</table>\n<p>If you haven't built that scaffolding yet, Cowork will get you most of the way on a shorter DD list. The gap only shows up when the job needs to reach into several systems in the same run. If you're working out which connections to add first, our list of <a href=\"/use-cases/mcps-for-commercial-real-estate\">MCPs for commercial real estate</a> is a good place to start.</p>\n\n<h2>Request List vs Due Diligence Checklist: Which Side Are You On?</h2>\n<p>A due diligence request list is what the other side asks you for. As the seller, your job is to answer it. A due diligence checklist is your own tracker of what has come in and what is still missing, which is the buyer's problem when the documents start landing in a deal room.</p>\n<p>This workflow is the seller's side. For the buyer's side, Topher built a skill that reads a deal room and fills in your checklist: see <a href=\"/use-cases/commercial-real-estate-due-diligence-checklist-claude-skill\">the commercial real estate due diligence checklist skill</a>. For a package review on the buy side, see <a href=\"/use-cases/real-estate-due-diligence-package-grok-bot\">our real estate due diligence package article</a>.</p>\n\n<h2>What to Check Before the Files Go to the Broker</h2>\n<ul class=\"checks\">\n<li><strong>Every subfolder against its line item.</strong> Open each one and confirm the file answers what was asked, not something close to it.</li>\n<li><strong>Reports Claude built from scratch.</strong> Spot-check a few rows of the lease trade-out report against the PMS before anyone outside your firm sees it.</li>\n<li><strong>Financials pulled from the PMS.</strong> Confirm the periods and as-of dates match what the request list asked for.</li>\n<li><strong>Emails to property management.</strong> Decide up front whether Claude sends them or only drafts them. In my run it drafted and sent them.</li>\n<li><strong>What the buyer should see at this stage.</strong> A request list doesn't decide what you're obligated to hand over. Your team and your broker do.</li>\n<li><strong>Access.</strong> Claude Code needs folder access and, for AppFolio, API keys. Give it the folders this job needs, not your whole drive.</li>\n</ul>\n\n<h2>How to Start on Your Next Due Diligence Request List</h2>\n<ol>\n<li><strong>Put the request list in a deal folder.</strong> Mine sat in a DD subfolder inside an ad hoc folder. Any structure works as long as the prompt names it.</li>\n<li><strong>Add the where-it-lives column.</strong> One line per item: which system, which folder, or who to ask.</li>\n<li><strong>Open Claude Code on that folder and switch to Plan Mode.</strong> Paste the prompt above and swap in your property, your systems and your column letter.</li>\n<li><strong>Answer the clarifying questions and edit the plan.</strong> Don't approve a plan you haven't read.</li>\n<li><strong>Let it run, then review with your team.</strong> Budget the review time. The aggregation is what gets fast; the judgment doesn't.</li>\n</ol>\n<p>If you're not set up in Claude Code yet, run the same two steps in Cowork on a shorter list first. The full post and Darren's comment thread are in the <a href=\"https://creaistudio.com/#pricing\">CRE AI Studio community</a>.</p>\n"
 },
 {
  "slug": "how-to-find-tax-delinquent-properties-code-violations",
  "titleTag": "How to Find Tax Delinquent Properties With AI | CRE AI Studio",
  "metaDescription": "How to find tax delinquent properties and code violations in your market, by hand or with Distress Diver, a Claude skill that builds a weekly leads dashboard.",
  "h1": "How to Find Tax Delinquent Properties and Code Violations in Your Market With AI",
  "dek": "Distress shows up in public records before it shows up in a listing. Where the tax and violation data lives, and how the Distress Diver skill pulls, connects and refreshes it on a schedule.",
  "answerHtml": "<strong>TL;DR:</strong> Here is how to find tax delinquent properties. Pull the county's tax status data, match it to recent code violations and assessor parcel data, then repeat on a schedule. Distress Diver, a Claude skill introduced in the September 2, 2026 newsletter, scopes those public records for your market, picks the cheapest tool for each source, records a playbook and builds a leads dashboard. Its first pull covers recent violations (up to the last 30 days, narrowed to 14 or 7 in busy cities) and it can run as a saved task.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/how-to-find-tax-delinquent-properties-code-violations",
  "ogImage": "https://creaistudio.com/use-cases-images/how-to-find-tax-delinquent-properties-code-violations.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/how-to-find-tax-delinquent-properties-code-violations.png",
  "ogImageAlt": "Diagram by Topher Stephenson: five steps of the Distress Diver skill for how to find tax delinquent properties. Step 1, scope: name your market and property types and it finds the local records. Step 2, pick tools: web fetch, API or browser per source to spare your usage. Step 3, pull: recent violations matched to tax and parcel data. Step 4, lock: the playbook is saved so later pulls run faster. Step 5, repeat: a saved task delivers fresh leads on your cadence. Caveat: records lag, so confirm status on the official site before reaching out.",
  "imageCaption": "Diagram summarizing Topher Stephenson's Distress Diver skill for tax delinquency and code violation leads, adapted from the Sep 2, 2026 CRE AI Studio newsletter.",
  "ogDescription": "Unpaid taxes and fresh code violations are public before the owner calls a broker. How to pull both and tie them to the same parcel with a Claude skill.",
  "twitterDescription": "Tax status + code violations + parcel data, matched and refreshed weekly. The Distress Diver skill for CRE prospecting.",
  "faqHeading": "FAQ: How to Find Tax Delinquent Properties",
  "faq": [
   {
    "q": "How do I find tax delinquent properties?",
    "a": "Start with your county treasurer or tax collector, which tracks unpaid property tax and often publishes a delinquent or tax sale list or a parcel payment search. Match those parcels to assessor data for property type and owner. To keep it current, repeat the pull on a schedule, or use a Claude skill like Distress Diver to scope the sources and refresh the list for you."
   },
   {
    "q": "How do I find properties with code violations in my city?",
    "a": "Check whether your city posts code enforcement data on an open data portal, where you can usually filter by date and address. If not, look for a search-by-address page on the building or code enforcement department's site. Distress Diver's first pull covers violations from the last 30 days, narrowed to 14 or 7 days when a city returns too many, and it can go further back when you ask."
   },
   {
    "q": "Can AI build a list of distressed commercial properties?",
    "a": "Yes, if your market publishes the records. Distress Diver asks for your market and property types, finds the local violation, tax and property records, and works out how to cross-reference them. It picks the most efficient tool for each source, saves that as a playbook, and builds a leads dashboard that refreshes on the cadence you set."
   },
   {
    "q": "Why does the tool choice matter for usage?",
    "a": "Some public records sites offer data you can fetch directly or through an API, while others only work in a browser, which uses more of your Claude usage. Distress Diver picks the most efficient tool for each source and records it in a playbook, so later pulls skip the trial and error and run faster."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/how-to-find-tax-delinquent-properties-code-violations.png",
  "heroImageSrc": "/use-cases-images/how-to-find-tax-delinquent-properties-code-violations.png",
  "author": "topher",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/tracking-cre-property-violations-delinquent-taxes-with-ai-in-your-market",
    "label": "Sep 2, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/tracking-cre-property-violations-delinquent-taxes-with-ai-in-your-market",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-09-02",
  "bylineDate": "Dec 4, 2026",
  "kicker": "AI Guide · Deal Sourcing",
  "kickerHref": "/use-cases/task/deal-sourcing",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 6,
  "tools": [
   "claude"
  ],
  "tasks": [
   "deal-sourcing"
  ],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    }
   ],
   "tasks": [
    {
     "key": "deal-sourcing",
     "name": "Deal Sourcing",
     "href": "/use-cases/task/deal-sourcing"
    }
   ]
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "off-market-commercial-real-estate-ai-deal-sourcing",
   "how-to-find-out-who-owns-a-commercial-property",
   "commercial-real-estate-prospecting-claude-cowork"
  ],
  "featured": false,
  "primaryKeyword": "how to find tax delinquent properties",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/how-to-find-tax-delinquent-properties-code-violations#article",
   "headline": "How to Find Tax Delinquent Properties and Code Violations in Your Market With AI",
   "description": "How to find tax delinquent properties and code violations in your market, by hand or with Distress Diver, a Claude skill that builds a weekly leads dashboard.",
   "articleSection": "AI Guides",
   "keywords": [
    "how to find tax delinquent properties",
    "tax delinquent property list",
    "code violation list",
    "how to find distressed properties",
    "distressed commercial real estate",
    "code violations by address",
    "distress diver",
    "claude skill"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/how-to-find-tax-delinquent-properties-code-violations.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/how-to-find-tax-delinquent-properties-code-violations",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/how-to-find-tax-delinquent-properties-code-violations",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "Tracking CRE Property Violations & Delinquent Taxes with AI in Your Market",
     "url": "https://creaistudio.beehiiv.com/p/tracking-cre-property-violations-delinquent-taxes-with-ai-in-your-market",
     "datePublished": "2026-09-02",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/how-to-find-tax-delinquent-properties-code-violations#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "How do I find tax delinquent properties?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Start with your county treasurer or tax collector, which tracks unpaid property tax and often publishes a delinquent or tax sale list or a parcel payment search. Match those parcels to assessor data for property type and owner. To keep it current, repeat the pull on a schedule, or use a Claude skill like Distress Diver to scope the sources and refresh the list for you."
     }
    },
    {
     "@type": "Question",
     "name": "How do I find properties with code violations in my city?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Check whether your city posts code enforcement data on an open data portal, where you can usually filter by date and address. If not, look for a search-by-address page on the building or code enforcement department's site. Distress Diver's first pull covers violations from the last 30 days, narrowed to 14 or 7 days when a city returns too many, and it can go further back when you ask."
     }
    },
    {
     "@type": "Question",
     "name": "Can AI build a list of distressed commercial properties?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes, if your market publishes the records. Distress Diver asks for your market and property types, finds the local violation, tax and property records, and works out how to cross-reference them. It picks the most efficient tool for each source, saves that as a playbook, and builds a leads dashboard that refreshes on the cadence you set."
     }
    },
    {
     "@type": "Question",
     "name": "Why does the tool choice matter for usage?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Some public records sites offer data you can fetch directly or through an API, while others only work in a browser, which uses more of your Claude usage. Distress Diver picks the most efficient tool for each source and records it in a playbook, so later pulls skip the trial and error and run faster."
     }
    }
   ]
  },
  "bodyHtml": "<h2>Why Distressed Commercial Real Estate Shows Up in Public Records First</h2>\n<p>An owner who stops paying property tax or racks up code violations is often an owner who needs something: capital, a buyer, a better manager, or a contractor. That shows up in public records well before a listing does. The intel is typically all there. The tedious part is working with AI to figure out how to pull it efficiently without burning through your tokens.</p>\n<p>In late August 2026 we got a request for help tracking CRE property violations and delinquent taxes. That request became the Distress Diver skill. This guide covers where the records live, how the skill pulls and connects them, and what to check before you reach out.</p>\n\n<h2>Where the Data Lives: How to Find Tax Delinquent Properties and Code Violations by Hand</h2>\n<p>Three kinds of public records do the work. Every market publishes them differently, which is why this is hard to do at scale.</p>\n<h3>How to Find Tax Delinquent Properties on a County Tax List</h3>\n<p>The county treasurer or tax collector tracks unpaid property tax. Many publish a delinquent list or a tax sale list, and some let you search a parcel's payment status online. Others only post a PDF once a year or print the list in a local paper.</p>\n<h3>Code Violation List</h3>\n<p>Code enforcement usually sits with the city or the building department. Larger cities often post violations on an open data portal you can filter by date. Smaller ones may only have a search-by-address page.</p>\n<h3>Property Records to Tie It Together</h3>\n<p>The assessor's parcel data is the glue. It tells you the property type, the owner of record and the parcel ID, so you can match a violation at an address to the tax status of the same parcel and filter out property types you do not work.</p>\n<p>Doing this by hand means three sites, three formats and a spreadsheet to join them. Then you do it again next week.</p>\n\n<h2>How to Find Tax Delinquent Properties With AI: The Distress Diver Skill</h2>\n<p>Distress Diver is a Claude skill that does the scoping, the pulling and the cross-referencing for you. Here is how it works.</p>\n<h3>Step 1: Tell It Your Market and Property Types</h3>\n<p>On the first run, give it your market and the property types you work. The skill scopes local public records to find the property records, violation data and delinquent tax intel, and works out how to cross-reference them so the data points tie together.</p>\n<h3>Step 2: It Picks the Most Efficient Tool for Each Source</h3>\n<p>Different public records sites let you pull data different ways: web fetch, scripts or APIs, the browser. The skill determines the most efficient tool it can use for each source, so it does not mow through your usage with the browser if it does not have to. It records all of that in a playbook it can use going forward, along with how to cross-reference the intel.</p>\n<h3>Step 3: It Finds Tax Delinquent Properties Tied to Recent Violations</h3>\n<p>It pulls the properties, violations and tax data and builds your leads dashboard. The first pull covers violations from the last 30 days. In a busy city that returns more than 75 properties, it narrows the window to 14 days, then 7. It will dive further back if you tell it to.</p>\n<h3>Step 4: It Locks the Playbook</h3>\n<p>Every pull after the first is faster and more efficient, because it does not need to re-learn how to pull the info, what to cross-reference or which tools to use.</p>\n<h3>Step 5: It Runs on Your Cadence</h3>\n<p>Tell Claude how often you want fresh leads, and the skill creates a saved task on that cadence. Every time it runs, it pulls fresh violations, cross-references the tax intel and delivers fresh leads to your dashboard. Point it at your market once and it feeds you leads on repeat.</p>\n\n<h2>Prompts to Run It</h2>\n<p>The newsletter did not publish prompts for this skill, so these are examples of a first run and a follow-up. Replace the brackets with your market.</p>\n<pre class=\"prompt\"><code>Run Distress Diver.\nMy market is [city or county, state].\nI work [property types, e.g. small multifamily and neighborhood retail].\nShow me which sources you found for violations, tax status and property records, and which tool you plan to use for each, before you pull.</code></pre>\n<pre class=\"prompt\"><code>Go back 90 days instead of 7 for this first pull.\nOnly keep properties where a recent violation and a tax delinquency land on the same parcel.\nThen set up a weekly task that pulls new violations every Monday morning.</code></pre>\n\n<h2>A Worked Example (Illustration)</h2>\n<p>Here is how a first run plays out for a broker who works small multifamily in one city. This is an illustration of the flow, not a reported result.</p>\n<ol>\n<li>The broker names the city and \"multifamily, 5 to 50 units.\"</li>\n<li>The skill finds that violations sit on the city's open data portal, which it can read without the browser, while the county's tax search needs a browser lookup per parcel. It writes that into the playbook.</li>\n<li>It pulls recent violations (narrowing from 30 days to 14 or 7 if the list runs long), keeps only multifamily parcels using assessor data, then checks tax status for that short list instead of every parcel in the city.</li>\n<li>The dashboard shows each property with its violation, tax status and owner of record. The broker reviews it and asks for a weekly run.</li>\n</ol>\n<p>The order matters. Filtering first and doing the expensive per-parcel lookups last is what keeps the usage down.</p>\n\n<h2>Limits and What to Check Before You Reach Out</h2>\n<ul class=\"checks\">\n<li><strong>Records lag.</strong> A tax payment or a cleared violation may not show up right away. Confirm status on the official site before you call.</li>\n<li><strong>Every market is different.</strong> Some cities do not publish violations online at all. The playbook can only use what your market makes public.</li>\n<li><strong>Match the parcel as well as the address.</strong> Multi-parcel properties and condos can tie a violation to the wrong owner.</li>\n<li><strong>Watch the first runs.</strong> Check the usage on the first few pulls before you widen the date range or add property types.</li>\n</ul>\n\n<h2>How to Start</h2>\n<p>You can download the Distress Diver skill, and every AI skill we have built, in <a href=\"https://creaistudio.com/#pricing\">CRE AI Studio</a>. Run it on one market and one or two property types first.</p>\n<p>When a lead looks real, the next step is the person behind the LLC: see <a href=\"/use-cases/how-to-find-out-who-owns-a-commercial-property\">how to find out who owns a commercial property</a>. For a wider weekly pipeline built on your own criteria, see <a href=\"/use-cases/commercial-real-estate-prospecting-claude-cowork\">commercial real estate prospecting with Claude Cowork</a>, and for the full off-market playbook, read <a href=\"/use-cases/off-market-commercial-real-estate-ai-deal-sourcing\">our off-market deal sourcing guide</a>.</p>\n"
 },
 {
  "slug": "ai-for-financial-analysis-pin-check",
  "titleTag": "AI for Financial Analysis: Add a Pin Check | CRE AI Studio",
  "metaDescription": "AI for financial analysis can tie to the wrong data and still look perfect. One asset manager's pin check makes Claude match four control totals first.",
  "h1": "AI for Financial Analysis in CRE: The Pin Check That Stops Claude From Reporting the Wrong Numbers",
  "dek": "An AI that pulled the wrong data writes just as confidently as one that pulled the right data. Jonathan Buckelew's investor report skill won't run until a person enters four control totals and the pulled numbers tie to the cent.",
  "answerHtml": "<strong>TL;DR:</strong> The biggest risk in AI for financial analysis isn't bad math. It's the AI working on the wrong data set and writing up the result with full confidence. My fix is a pin: before my investor report skill runs, I enter four numbers from AppFolio (YTD income and expense, actual and budget), and the run stops unless the data Claude pulls ties to them to the cent.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/ai-for-financial-analysis-pin-check",
  "ogImage": "https://creaistudio.com/use-cases-images/ai-for-financial-analysis-pin-check.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/ai-for-financial-analysis-pin-check.png",
  "ogImageAlt": "Diagram by Jonathan Buckelew: five-step pin check for AI financial analysis. Step 1, open your property management system and run the trusted report for the period on an accrual basis. Step 2, enter four numbers: YTD income actual and budget, YTD expense actual and budget. Step 3, save the pin as a file keyed by month, with the accounting basis, date range and property. Step 4, the data the AI pulls must tie to the pin to the cent or the run stops. Step 5, only a tied run is built into the PDF or deck. A person sets a fresh pin every period.",
  "imageCaption": "Diagram summarizing Jonathan Buckelew's pin check for AI financial analysis, adapted from the Aug 26, 2026 CRE AI Studio newsletter.",
  "ogDescription": "A misspelled filter returned a whole portfolio. A lowercase 'accrual' returned cash basis. One asset manager's fix: four human-entered numbers every AI report must tie to.",
  "twitterDescription": "Before his investor report skill runs, Jonathan Buckelew enters four control totals from AppFolio. No match to the cent, no report. Here's how to build the same check.",
  "faqHeading": "FAQ: AI for financial analysis",
  "faq": [
   {
    "q": "Can ChatGPT or Claude do financial analysis accurately?",
    "a": "They can read statements, total columns and explain variances, and the output usually looks right. The bigger risk is that the AI analyzes the wrong data set, such as the whole portfolio instead of one property, or cash basis instead of accrual, without flagging it. A pin check, where a person supplies a few control totals the AI must match first, catches that before a report goes out."
   },
   {
    "q": "What is a pin in AI financial analysis?",
    "a": "A pin is a small file of numbers a person pulls from the system of record for one period, plus the settings used: accounting basis, date range and property. Jonathan Buckelew pins YTD income actual and budget and YTD expense actual and budget. His Claude skill checks every pulled number against the pin and refuses to build the report unless all four tie to the cent."
   },
   {
    "q": "What are control totals?",
    "a": "Control totals are known sums from a trusted source that a batch of data must match before you accept it. In AI reporting, they confirm the model is working on the right property, period and accounting basis. They don't verify the analysis itself, so you still review the commentary and conclusions the AI writes."
   },
   {
    "q": "How do I check an AI-generated T12 or rent roll analysis?",
    "a": "Pin a few totals a person can read straight off the source. For a T12: total revenue, total opex, NOI and the month count. For a rent roll: unit count, occupied units, total scheduled rent and total actual rent. If the AI's totals don't match exactly, stop and find out why before you react to any variance it flagged."
   },
   {
    "q": "Why can't the AI set the pin itself?",
    "a": "Because then the automation is checking its own homework. If the AI pulled the wrong data, a pin it generated from that same data will agree with it. The value comes from a person opening the source report for that period and vouching for the numbers. For the same reason, never reuse last month's pin."
   },
   {
    "q": "What does human in the loop mean for AI financial reporting?",
    "a": "It means a person has to act at a set point before the process can continue, rather than reviewing the finished output afterward. In a pin check, the report can't be built until someone enters fresh control totals from the system of record. That small step catches wrong-property, wrong-period and wrong-basis errors that a skim of a polished report would miss."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/ai-for-financial-analysis-pin-check.png",
  "heroImageSrc": "/use-cases-images/ai-for-financial-analysis-pin-check.png",
  "author": "jonathan",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/claude-skills-pin",
    "label": "Aug 26, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/claude-skills-pin",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-08-26",
  "bylineDate": "Dec 4, 2026",
  "kicker": "AI Guide · Property Management",
  "kickerHref": "/use-cases/task/property-management",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 9,
  "tools": [
   "claude",
   "appfolio"
  ],
  "tasks": [
   "property-management",
   "rent-rolls"
  ],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    }
   ],
   "tasks": [
    {
     "key": "property-management",
     "name": "Property Management",
     "href": "/use-cases/task/property-management"
    },
    {
     "key": "rent-rolls",
     "name": "Rent Rolls",
     "href": "/use-cases/task/rent-rolls"
    }
   ]
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "ai-spreadsheet-analysis-error-check-real-estate",
   "owner-statement-owner-report-claude-skill",
   "claude-excel-skill-underwriting-rules"
  ],
  "featured": false,
  "primaryKeyword": "ai for financial analysis",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/ai-for-financial-analysis-pin-check#article",
   "headline": "AI for Financial Analysis in CRE: The Pin Check That Stops Claude From Reporting the Wrong Numbers",
   "description": "AI for financial analysis can tie to the wrong data and still look perfect. One asset manager's pin check makes Claude match four control totals first.",
   "articleSection": "AI Guides",
   "keywords": [
    "ai for financial analysis",
    "ai financial analysis",
    "control totals",
    "human in the loop ai",
    "claude skills",
    "investor reporting",
    "t12 analysis",
    "rent roll analysis",
    "appfolio"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/ai-for-financial-analysis-pin-check.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/ai-for-financial-analysis-pin-check",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/ai-for-financial-analysis-pin-check",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "Forcing Claude to Pick the Right Data by Creating a \"Pin\" in My Skills",
     "url": "https://creaistudio.beehiiv.com/p/claude-skills-pin",
     "datePublished": "2026-08-26",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/ai-for-financial-analysis-pin-check#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "Can ChatGPT or Claude do financial analysis accurately?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "They can read statements, total columns and explain variances, and the output usually looks right. The bigger risk is that the AI analyzes the wrong data set, such as the whole portfolio instead of one property, or cash basis instead of accrual, without flagging it. A pin check, where a person supplies a few control totals the AI must match first, catches that before a report goes out."
     }
    },
    {
     "@type": "Question",
     "name": "What is a pin in AI financial analysis?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "A pin is a small file of numbers a person pulls from the system of record for one period, plus the settings used: accounting basis, date range and property. Jonathan Buckelew pins YTD income actual and budget and YTD expense actual and budget. His Claude skill checks every pulled number against the pin and refuses to build the report unless all four tie to the cent."
     }
    },
    {
     "@type": "Question",
     "name": "What are control totals?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Control totals are known sums from a trusted source that a batch of data must match before you accept it. In AI reporting, they confirm the model is working on the right property, period and accounting basis. They don't verify the analysis itself, so you still review the commentary and conclusions the AI writes."
     }
    },
    {
     "@type": "Question",
     "name": "How do I check an AI-generated T12 or rent roll analysis?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Pin a few totals a person can read straight off the source. For a T12: total revenue, total opex, NOI and the month count. For a rent roll: unit count, occupied units, total scheduled rent and total actual rent. If the AI's totals don't match exactly, stop and find out why before you react to any variance it flagged."
     }
    },
    {
     "@type": "Question",
     "name": "Why can't the AI set the pin itself?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Because then the automation is checking its own homework. If the AI pulled the wrong data, a pin it generated from that same data will agree with it. The value comes from a person opening the source report for that period and vouching for the numbers. For the same reason, never reuse last month's pin."
     }
    },
    {
     "@type": "Question",
     "name": "What does human in the loop mean for AI financial reporting?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "It means a person has to act at a set point before the process can continue, rather than reviewing the finished output afterward. In a pin check, the report can't be built until someone enters fresh control totals from the system of record. That small step catches wrong-property, wrong-period and wrong-basis errors that a skim of a polished report would miss."
     }
    }
   ]
  },
  "bodyHtml": "<p>Everyone in CRE is pointing AI at financial analysis right now: T12s, rent rolls, budget variance, underwriting an OM. The output looks great almost every time, and that's the problem. A model that pulled the wrong data set writes exactly as confidently as one that pulled the right one.</p>\n<p>We've seen too many young, overly confident analysts present the wrong information time and time again, and then blame it on Claude. So my investor report skill refuses to run without a pin. Here's what that means and how to build one for your own reports.</p>\n<h2>Why AI for Financial Analysis Fails Quietly</h2>\n<p>Financial analysis is a place where AI can fail hard. There are so many numbers that errors hide easily, and the failures I've hit didn't come from bad math. They came from the AI working on the wrong data without saying so. Two examples:</p>\n<ul>\n<li><strong>A filter spelled slightly wrong.</strong> Send an API a filter with a small typo and it doesn't throw an error. It ignores the filter and hands you the whole portfolio instead of the one property you asked for.</li>\n<li><strong>The wrong accounting basis.</strong> Ask for accrual with a lowercase \"a\" and you can get cash basis back.</li>\n</ul>\n<p>Either way you end up with a beautifully formatted 25-page report, footnotes and charts and all, that is completely wrong. The only person who would catch it is the investor reading it. I've spent 25 minutes building a crazy beautiful deck, then 8 hours fixing it afterward. I wanted to throw my computer against the wall.</p>\n<p>The failure mode is the same whether the AI is building a report or reading a T12 you uploaded. Nobody checks whether the model summed the right rows before they start reacting to the variance it flagged.</p>\n<h2>What Is a Pin in AI Financial Analysis?</h2>\n<p>A pin is a small set of numbers a person pulls from the system of record and hands to the AI before it starts. Before the script in my investor report skill pulls a single number, I open AppFolio (my property management system), run the same report a human would run for that period on an accrual basis, and give Claude four numbers:</p>\n<ul>\n<li>YTD income actual</li>\n<li>YTD income budget</li>\n<li>YTD expense actual</li>\n<li>YTD expense budget</li>\n</ul>\n<p>Those four go into a small file, keyed by the month. That's the pin. Everything the pipeline pulls afterward gets checked against it. If the numbers match, it builds the report. If they don't tie to the cent, the run stops and Claude works to figure out where the right information is before it builds the PDF, the PowerPoint presentation or anything else. You don't need AppFolio for this. Any reference numbers from reports you give the AI will work.</p>\n<h3>Control Totals in AI Financial Analysis</h3>\n<p>Accountants call these control totals: a known sum from a trusted source that a batch of data has to match before you accept it. A pin is a control total set by a person, for one period, before the AI runs. It doesn't check the analysis. It checks that the AI is analyzing the right data.</p>\n<h2>The One Rule That Makes the Pin Work</h2>\n<p>You can't carry a pin forward from last month, and the machine can't generate it. A stale pin is an automation checking its own homework. The point is that a person looked at the source screen for this period and vouched for it.</p>\n<p>That forces a human in the loop. It isn't a reviewer skimming the finished report afterward. The report can't be built until someone has done one small, specific check against the real numbers.</p>\n<h2>How to Add a Pin Check to AI Financial Analysis in About an Hour</h2>\n<ol>\n<li><strong>Pick the screen you already trust.</strong> Not a dashboard, and not something the automation built. Use the actual report in your system of record that your controller runs and would defend in a meeting.</li>\n<li><strong>Pull the fewest numbers that would catch a bad run.</strong> Four works for me. Two wouldn't catch a budget mapping error, and ten turns the whole thing into data entry, which is how you end up skipping it.</li>\n<li><strong>Write them into a plain file keyed by the period, with the settings next to them.</strong> Accounting basis, date range, which property. The settings matter as much as the figures, because when a pin fails you need to know whether the automation ran a different configuration than you did.</li>\n<li><strong>Make it refuse to run without a pin for that period.</strong> Hard stop, not a warning. A warning gets clicked past at 6pm on a Friday when the report is due, and that's exactly the run you need it to catch.</li>\n<li><strong>Compare to the cent and fail loud.</strong> Expected, actual and difference, printed where you'll see them. Rounding tolerance is where this stops working, because the errors that hurt you don't show up as pennies.</li>\n</ol>\n<p>Here's the shape of a pin file. Fill it in from your own report each period:</p>\n<pre class=\"prompt\"><code>period: [YYYY-MM]\nproperty: [property name as it appears in your PMS]\naccounting_basis: accrual\ndate_range: [first day of fiscal year] to [last day of period]\nsource_report: [report name, e.g. budget vs actual]\nytd_income_actual: [from the report]\nytd_income_budget: [from the report]\nytd_expense_actual: [from the report]\nytd_expense_budget: [from the report]\nentered_by: [your name]\nentered_on: [date]</code></pre>\n<p>And here's the instruction block to add to the top of your skill:</p>\n<pre class=\"prompt\"><code>Before you pull or analyze any financial data, find the pin file for the period I asked for.\n\n1. If there is no pin file for this exact period, stop. Do not use a pin from another period. Ask me to create one.\n2. Use the property, accounting basis and date range in the pin file for every data pull.\n3. After pulling the data, total YTD income actual, YTD income budget, YTD expense actual and YTD expense budget yourself.\n4. Compare each total to the pin, to the cent. Print a table: line, expected (pin), actual (pulled), difference.\n5. If any difference is not zero, stop. Do not build the report, PDF or deck. Tell me which line failed and the most likely cause (wrong property, wrong basis, wrong date range, missing accounts), then look for the right data and re-check.\n6. Only build the report after all four lines tie exactly.</code></pre>\n<h2>What to Pin for a T12, Rent Roll or Investor Report</h2>\n<p>The same idea works on any document you hand to AI. Pick the totals a person can read straight off the source:</p>\n<table>\n<thead><tr><th>Document</th><th>What to pin</th></tr></thead>\n<tbody>\n<tr><td>T12</td><td>Total revenue, total opex, NOI, month count</td></tr>\n<tr><td>Rent roll</td><td>Unit count, occupied units, total scheduled rent, total actual rent</td></tr>\n<tr><td>Investor report</td><td>YTD income actual and budget, YTD expense actual and budget</td></tr>\n</tbody>\n</table>\n<p>The month count on a T12 earns its spot. An AI that quietly reads 11 months, or 13, can still produce totals that look reasonable. If your rent rolls arrive messy, clean them first with a <a href=\"/use-cases/ai-rent-roll-cleanup-prompt\">rent roll cleanup prompt</a>, then pin the cleaned totals against your PMS.</p>\n<h2>Limits: What a Pin Check Won't Catch</h2>\n<ul class=\"checks\">\n<li><strong>It proves the inputs, not the analysis.</strong> A tied pin means the AI is working on the right data set. You still read the variance commentary and the narrative before anything goes to an investor.</li>\n<li><strong>It only works if a person sets it fresh.</strong> The moment someone copies last month's numbers or lets the automation fill them in, the check is gone.</li>\n<li><strong>Settings drift is the usual culprit.</strong> When a pin fails, check basis, date range and property before you blame the AI's math.</li>\n<li><strong>No tolerance.</strong> If you allow \"close enough,\" a wrong property with similar totals can slip through.</li>\n<li><strong>Too many pinned numbers backfires.</strong> Keep it to the handful that would catch a bad run, or people stop entering them.</li>\n</ul>\n<p>For a broader second pass on models and spreadsheets, pair the pin with an <a href=\"/use-cases/ai-spreadsheet-analysis-error-check-real-estate\">AI spreadsheet error check</a>. The pin catches the wrong data. The error check catches broken formulas.</p>\n<h2>How to Start</h2>\n<p>Pick one report you send every month, ideally the one where a mistake would embarrass you most. Decide which four numbers you'd want to see before you trust it, set up the pin file, and add the instruction block to the skill that builds it. Building it takes about an hour. After that, each run starts with one fresh report in your PMS.</p>\n<p>Human-in-the-loop guardrails like this have become my new thing. If you're building AI reporting on Claude, the same approach carries into an <a href=\"/use-cases/owner-statement-owner-report-claude-skill\">owner statement skill</a> or a <a href=\"/use-cases/claude-excel-skill-underwriting-rules\">Claude Excel skill for underwriting</a>. We're constantly sharing new skills and tutorials like this inside <a href=\"https://creaistudio.com/#pricing\">CRE AI Studio</a>.</p>"
 },
 {
  "slug": "retailer-map-claude-cowork-skill",
  "titleTag": "Retailer Map Builder for CRE: Claude Cowork Skill | CRE AI Studio",
  "metaDescription": "Build a branded retailer map from an address with a Claude Cowork skill: it finds nearby retailers, places logos on a map, and gives you an editable file.",
  "h1": "Retailer Map Builder: A Branded Retailer Map from Any Address with Claude Cowork",
  "dek": "Give Claude Cowork an address and it builds an editable retailer map with your logo and colors. What the skill does, what changed between April and August 2026, and what to check before it goes to a client.",
  "answerHtml": "<strong>TL;DR:</strong> The Retailer Map Builder is a Claude Cowork skill that turns a property address into a branded retailer map. It finds nearby retailers through the Claude in Chrome extension, places their logos on an open-source map with your logo and colors, and hands you an interactive HTML file to edit before you export the PDF.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/retailer-map-claude-cowork-skill",
  "ogImage": "https://creaistudio.com/use-cases-images/retailer-map-claude-cowork-skill.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/retailer-map-claude-cowork-skill.png",
  "ogImageAlt": "Five-step diagram titled Retailer map with a Claude Cowork skill: 1 Brand once, pulls logo and colors from a brochure into a settings file; 2 Address, give it the site and the categories you want; 3 Find, searches nearby retailers via Claude in Chrome; 4 Place, puts retailer logos on an open-source map; 5 Edit, export, drag, resize and recolor in HTML, then export a PDF. Caveat: check every retailer is still open; an API data source burns fewer credits than the browser.",
  "imageCaption": "Diagram summarizing Topher Stephenson's Retailer Map Builder skill, adapted from the Apr 14 and Aug 19, 2026 CRE AI Studio newsletters.",
  "ogDescription": "Address in, branded retailer map out. How our Claude Cowork skill finds nearby retailers, applies your brand and gives you an editable map.",
  "twitterDescription": "Skip the hour of pulling retailer data by hand. Our Claude Cowork skill builds an editable, on-brand retailer map from an address.",
  "faqHeading": "FAQ: Retailer map",
  "faq": [
   {
    "q": "How do I make a retailer map for a retail site?",
    "a": "With the Retailer Map Builder, a Claude Cowork skill, you give it the property address and answer a few questions about which categories you want. It finds nearby retailers through the Claude in Chrome extension, places their logos on an open-source map, and hands you an interactive HTML file to edit. Export the PDF when it looks right."
   },
   {
    "q": "Can AI make a retailer map without GIS software?",
    "a": "Yes. The Retailer Map Builder runs inside Claude Cowork with no GIS software and no extra subscription. Claude can't draw a map itself, so the skill places retailer logos on an open-source base map and builds an editable HTML file. You still check every retailer before the map goes to a client, because browser searches can return closed locations."
   },
   {
    "q": "Can I put my brokerage's logo and colors on the retailer map?",
    "a": "Yes. On the first run the skill asks for a brochure or design doc, pulls your logo and brand colors, and saves them as a settings file in your project folder. It reads that file at the start of every map after, so every retailer map comes out on-brand without setting it up again."
   },
   {
    "q": "Why does the retailer map skill use the Chrome extension?",
    "a": "Most people don't have a list of nearby retailers to hand Claude, so the skill opens the Claude in Chrome extension and searches for them. Chrome is easy to turn on. The tradeoff is credits: connecting a retailer data source by API burns far fewer credits than the browser, which matters if you build maps every week."
   },
   {
    "q": "How do I edit a retailer map after Claude builds it?",
    "a": "The skill builds the map as an interactive HTML file with drag, resize, delete and recolor editors built in. You can change logo sizes, header text and the color of individual map layers directly in the file, which is faster than asking Claude for each change. When it looks right, export the PDF for your package."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/retailer-map-claude-cowork-skill.png",
  "heroImageSrc": "/use-cases-images/retailer-map-claude-cowork-skill.png",
  "author": "topher",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/build-a-retailer-map-with-ai",
    "label": "Apr 14, 2026"
   },
   {
    "url": "https://creaistudio.beehiiv.com/p/retailer-maps-built-for-your-brand-with-claude-cowork",
    "label": "Aug 19, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/retailer-maps-built-for-your-brand-with-claude-cowork",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-08-19",
  "bylineDate": "Dec 4, 2026",
  "kicker": "AI Guide · Leasing",
  "kickerHref": "/use-cases/task/leasing",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 5,
  "tools": [
   "claude",
   "claude-cowork"
  ],
  "tasks": [
   "leasing",
   "brokerage"
  ],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    }
   ],
   "tasks": [
    {
     "key": "leasing",
     "name": "Leasing",
     "href": "/use-cases/task/leasing"
    },
    {
     "key": "brokerage",
     "name": "Brokerage",
     "href": "/use-cases/task/brokerage"
    }
   ]
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "tenant-market-survey-chatgpt-mapbox",
   "claude-skills-commercial-real-estate-deal-analyzer",
   "mcps-for-commercial-real-estate"
  ],
  "featured": false,
  "primaryKeyword": "retailer map",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/retailer-map-claude-cowork-skill#article",
   "headline": "Retailer Map Builder: A Branded Retailer Map from Any Address with Claude Cowork",
   "description": "Build a branded retailer map from an address with a Claude Cowork skill: it finds nearby retailers, places logos on a map, and gives you an editable file.",
   "articleSection": "AI Guides",
   "keywords": [
    "retailer map",
    "retail map",
    "retailer map builder",
    "trade area map",
    "ai map generator",
    "claude cowork skill",
    "claude in chrome",
    "retail leasing",
    "site selection package"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/retailer-map-claude-cowork-skill.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/retailer-map-claude-cowork-skill",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/retailer-map-claude-cowork-skill",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "Building Commercial Real Estate Retailer Maps with AI",
     "url": "https://creaistudio.beehiiv.com/p/build-a-retailer-map-with-ai",
     "datePublished": "2026-04-14",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    },
    {
     "@type": "CreativeWork",
     "name": "Retailer Maps Built for Your Brand with Claude Cowork",
     "url": "https://creaistudio.beehiiv.com/p/retailer-maps-built-for-your-brand-with-claude-cowork",
     "datePublished": "2026-08-19",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/retailer-map-claude-cowork-skill#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "How do I make a retailer map for a retail site?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "With the Retailer Map Builder, a Claude Cowork skill, you give it the property address and answer a few questions about which categories you want. It finds nearby retailers through the Claude in Chrome extension, places their logos on an open-source map, and hands you an interactive HTML file to edit. Export the PDF when it looks right."
     }
    },
    {
     "@type": "Question",
     "name": "Can AI make a retailer map without GIS software?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes. The Retailer Map Builder runs inside Claude Cowork with no GIS software and no extra subscription. Claude can't draw a map itself, so the skill places retailer logos on an open-source base map and builds an editable HTML file. You still check every retailer before the map goes to a client, because browser searches can return closed locations."
     }
    },
    {
     "@type": "Question",
     "name": "Can I put my brokerage's logo and colors on the retailer map?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes. On the first run the skill asks for a brochure or design doc, pulls your logo and brand colors, and saves them as a settings file in your project folder. It reads that file at the start of every map after, so every retailer map comes out on-brand without setting it up again."
     }
    },
    {
     "@type": "Question",
     "name": "Why does the retailer map skill use the Chrome extension?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Most people don't have a list of nearby retailers to hand Claude, so the skill opens the Claude in Chrome extension and searches for them. Chrome is easy to turn on. The tradeoff is credits: connecting a retailer data source by API burns far fewer credits than the browser, which matters if you build maps every week."
     }
    },
    {
     "@type": "Question",
     "name": "How do I edit a retailer map after Claude builds it?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "The skill builds the map as an interactive HTML file with drag, resize, delete and recolor editors built in. You can change logo sizes, header text and the color of individual map layers directly in the file, which is faster than asking Claude for each change. When it looks right, export the PDF for your package."
     }
    }
   ]
  },
  "bodyHtml": "<h2>What a Retailer Map Is for, and Why I Built a Skill for It</h2>\n<p>If you work retail leasing, you've built a retailer map. A site selection package or a landlord presentation needs one: the subject property in the middle, the grocery anchors, restaurants, banks and gyms around it. If you've ever spent an hour manually pulling competitive retailer data for one of those, you know it's slow, fiddly work.</p>\n<p>In April 2026 I added the Retailer Map Builder to the Studio's Prompt Library. It's a Claude Cowork skill: give it a property address, answer a few questions about what you're looking for, and it builds the map. No subscriptions. No GIS software. Just an address and a question.</p>\n<p>In August we shipped an upgrade after a lot of feedback from Studio members. This guide covers the current version and what changed.</p>\n\n<h2>What Changed in the Retailer Map Skill Between April and August</h2>\n<table>\n<thead><tr><th></th><th>April 2026 version</th><th>August 2026 version</th></tr></thead>\n<tbody>\n<tr><td>Branding</td><td>Color-coded markers by category with a legend</td><td>Pulls your logo and brand colors from a brochure and builds the whole map around them</td></tr>\n<tr><td>What's on the map</td><td>Nearby retailers by category (grocery, dining, banking, services, fitness)</td><td>Retailer logos placed on an open-source map</td></tr>\n<tr><td>Customizing</td><td>Radius, marker sizes and categories</td><td>Every feature: logo sizes, header text, the color of individual map layers</td></tr>\n<tr><td>Finding retailers</td><td>Address plus a few questions</td><td>Opens the Claude in Chrome extension and finds them</td></tr>\n<tr><td>Output</td><td>A visual retailer map</td><td>An interactive HTML file with drag, resize, delete and recolor editors; export the PDF when it looks right</td></tr>\n</tbody>\n</table>\n<p>The April version took about 2 minutes. The core idea didn't change: it's a reusable skill, so you can run it once or run it a hundred times and get the same clean output every time.</p>\n\n<h2>How the Retailer Map Skill Works, Step by Step</h2>\n<ol>\n<li><strong>First run: brand onboarding.</strong> The skill asks for a brochure (or any design doc you hand it). It pulls your logo and brand colors and saves them as a settings file in your project folder. Every map after that reads the file at the start. Set it once, every map is on-brand.</li>\n<li><strong>Give it the address.</strong> Tell Claude Cowork the subject property and answer its questions about what you want shown.</li>\n<li><strong>It finds the retailers.</strong> Most people don't have a list of nearby retailers sitting around to hand Claude, so the skill opens the Claude in Chrome extension and finds them.</li>\n<li><strong>It places them on a map.</strong> Claude can't draw a map on its own, so it places the logos on an open-source map. The current build uses MapLibre GL JS, an open-source library for publishing maps on a website.</li>\n<li><strong>You edit, then export.</strong> You get an interactive HTML file. Drag, resize, delete or recolor anything, then export the PDF.</li>\n</ol>\n<p>We build onboarding steps like the brochure step into every skill we share, so you can customize them around your work.</p>\n<h3>Why the Retailer Map Uses Claude in Chrome Instead of an API</h3>\n<p>We built the skill to use Chrome because it's easy to turn on. The Claude in Chrome extension lets Claude open tabs and work in your browser, so you don't need a data subscription before your first map.</p>\n<p>The tradeoff is cost. There are sources with this data you could connect to by API, and that burns far fewer credits than the browser. If you run retailer maps every week, it's worth looking at a data connection. Our guide to <a href=\"/use-cases/mcps-for-commercial-real-estate\">MCPs for commercial real estate</a> covers how those connections work.</p>\n<h3>Why the Retailer Map Is an HTML File, Not a PDF</h3>\n<p>The skill doesn't hand you a PDF or an image, because you're going to want to make edits. A logo overlaps the subject pin. The client wants the header to say something else. A pad site closed last month. Fixing those in an editor built into the file is much faster than going back and forth with Claude. You export the PDF when it looks right.</p>\n\n<h2>Worked Example: A Retailer Map for a Retail Leasing Pitch</h2>\n<p>Say you're pitching a vacant endcap in a grocery-anchored center to a regional restaurant group. The tenant wants to know who's nearby before they'll tour. Your request to the skill can be this short:</p>\n<pre class=\"prompt\"><code>Build a retailer map for [address].\nShow grocery, dining, banking and fitness within [radius].\nHeader: \"[Center name]: Nearby Retail.\"\nMark the subject property clearly.</code></pre>\n<p>On a first run, the skill asks for your brochure before anything else. After that, it searches, places the logos and hands you the HTML file. You spend your time on the part that needs a broker: removing a closed restaurant, resizing the anchor logos so the grocery store reads first, and adjusting the header for this tenant. Then export the PDF and drop it into the package.</p>\n<p>Same address, different tenant next month? Run it again with different categories. The brand settings are already saved.</p>\n\n<h2>Limits and What to Check on Every Retailer Map</h2>\n<p>A retailer map goes in front of a client, so treat it like any other client deliverable:</p>\n<ul class=\"checks\">\n<li>Every retailer on the map is still open. Browser searches can surface closed locations.</li>\n<li>The subject property pin sits on the right parcel.</li>\n<li>Nothing important is missing just outside the radius you set.</li>\n<li>Logos are the right brand and not stretched or recolored by accident.</li>\n<li>Your own logo and colors match your current brochure.</li>\n<li>The header and any notes say what you mean for this specific tenant or owner.</li>\n</ul>\n<p>Two more limits. Browser-based searching costs more credits than an API data source. And Claude isn't drawing the map; it's placing logos on an open-source base map, so map detail comes from that base layer.</p>\n\n<h2>Skills Beat One-Off Prompts for Work Like This</h2>\n<p>AI skills aren't limited to reviewing documents and giving summaries. A retailer map is a good example of an \"outside the box\" skill: it searches, places, styles and hands you an editable file. That's the power of building AI into your workflow instead of using it ad hoc. If you're new to skills, our guide to <a href=\"/use-cases/claude-skills-commercial-real-estate-deal-analyzer\">Claude skills for commercial real estate</a> explains how they work, and <a href=\"/use-cases/cam-reconciliation-claude-cowork\">CAM reconciliation with Claude Cowork</a> shows another Claude Cowork workflow.</p>\n\n<h2>How to Start</h2>\n<p>Pull your most recent brochure and the address of a retail deal you're working now. Run the skill once to set your brand, then build a map for that deal and compare it to the last one you made by hand. If your next deliverable is a tenant survey instead of a retailer map, see <a href=\"/use-cases/tenant-market-survey-chatgpt-mapbox\">how we build a tenant market survey with ChatGPT and Mapbox</a>.</p>\n<p>The fully built Retailer Map Builder skill is in <a href=\"https://creaistudio.com/#pricing\">CRE AI Studio</a>.</p>"
 },
 {
  "slug": "multiple-ai-tools-claude-code-notebooklm-manus",
  "titleTag": "Multiple AI Tools in One CRE Research Workflow | CRE AI Studio",
  "metaDescription": "How to use multiple AI tools on one CRE research project: Claude Code moves the work, NotebookLM does the deep research and Manus builds the deck.",
  "h1": "How to Use Multiple AI Tools Together for CRE Research: Claude Code, NotebookLM and Manus",
  "dek": "Studio member Andrew Poncher ran one research project through Claude Code, NotebookLM and Manus, giving each tool the job it does best. Here is the chain and how to use it on a submarket deep dive or IC deck.",
  "answerHtml": "<strong>TL;DR:</strong> Using multiple AI tools on one project beats asking a single chat window to do everything. Studio member Andrew Poncher had Claude Code send a concept to NotebookLM for deep research, pass the results to Manus for an image-driven deck, and retrieve the finished file. The friction is real (separate accounts, manual handoffs), but the ceiling is far higher than one chat.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/multiple-ai-tools-claude-code-notebooklm-manus",
  "ogImage": "https://creaistudio.com/use-cases-images/multiple-ai-tools-claude-code-notebooklm-manus.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/multiple-ai-tools-claude-code-notebooklm-manus.png",
  "ogImageAlt": "Diagram by Jonathan Buckelew: how Studio member Andrew Poncher chained multiple AI tools into one research deck. Step 1, Claude Code sends the presentation concept to NotebookLM. Step 2, NotebookLM does the deep research and synthesizes the sources. Step 3, Manus builds an image-driven deck in a chosen design style. Step 4, Claude Code moves the files and retrieves the finished deck. Caveat: the friction is real, with accounts on each tool and manual handoffs, and no one-button version yet.",
  "imageCaption": "Diagram summarizing Jonathan Buckelew's write-up of Andrew Poncher's multi-tool research chain, adapted from the Aug 12, 2026 CRE AI Studio newsletter.",
  "ogDescription": "NotebookLM for synthesis, Manus for the deck, Claude Code in the middle moving files. One member's chain for CRE research presentations.",
  "twitterDescription": "Stop asking one model to do every job. How a Studio member chained Claude Code, NotebookLM and Manus into one research deck.",
  "faqHeading": "FAQ: Using Multiple AI Tools Together",
  "faq": [
   {
    "q": "How do I use multiple AI tools together on one project?",
    "a": "Give each tool the job it does best and put one tool in the middle to move the work. In Andrew Poncher's chain, Claude Code held the concept and files, NotebookLM did the deep research, and Manus built the deck. Start with a written brief, check the research before it goes to design, and keep every output in one project folder."
   },
   {
    "q": "Is NotebookLM better than Claude for research?",
    "a": "For synthesizing a large pile of sources, we have found NotebookLM does a better job, which is why it handles the research step in this chain. Claude Code is better at moving files and keeping track of the project. As of December 2026, notebooklm.google redirects to a Google page branded Gemini Notebook, so check there for current features."
   },
   {
    "q": "Is Manus better than Claude for making slide decks?",
    "a": "In this workflow, Manus built a better-looking deck than either Claude Code or NotebookLM, and it followed a visual reference to a design house Andrew likes. That is why it gets the presentation step. Check the research and numbers before they go to Manus, because a polished deck built on a wrong figure is still wrong."
   },
   {
    "q": "What does Claude Code do in a multi-tool workflow?",
    "a": "Claude Code is Anthropic's agentic tool that reads and edits files and runs commands. In this chain it sits at the center: it sends the concept out, pulls the research back, passes material to the deck tool and retrieves the finished file. It also keeps track of where everything is, so the backup for each slide stays in one place."
   },
   {
    "q": "What are the downsides of chaining multiple AI tools?",
    "a": "You need an account on each tool, and moving material between them still takes hands on the keyboard. Nobody has turned this into one button yet. You also need to know each tool's data terms before uploading confidential deal material. The payoff is output well above what a single chat window can produce."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/multiple-ai-tools-claude-code-notebooklm-manus.png",
  "heroImageSrc": "/use-cases-images/multiple-ai-tools-claude-code-notebooklm-manus.png",
  "author": "jonathan",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/learning-how-to-combine-multiple-ai-tools-in-your-cre-workflows",
    "label": "Aug 12, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/learning-how-to-combine-multiple-ai-tools-in-your-cre-workflows",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-08-12",
  "bylineDate": "Dec 4, 2026",
  "kicker": "AI Guide · Claude",
  "kickerHref": "/use-cases/tool/claude",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 5,
  "tools": [
   "claude",
   "notebooklm",
   "manus"
  ],
  "tasks": [
   "underwriting",
   "due-diligence"
  ],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    },
    {
     "key": "manus",
     "name": "Manus",
     "href": "/use-cases/tool/manus"
    }
   ],
   "tasks": [
    {
     "key": "underwriting",
     "name": "Underwriting",
     "href": "/use-cases/task/underwriting"
    },
    {
     "key": "due-diligence",
     "name": "Due Diligence",
     "href": "/use-cases/task/due-diligence"
    }
   ]
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "ai-market-research-claude-500-podcasts",
   "claude-mcp-connectors-linkedin-lead-list-apify-apollo",
   "mcps-for-commercial-real-estate"
  ],
  "featured": false,
  "primaryKeyword": "multiple ai tools",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/multiple-ai-tools-claude-code-notebooklm-manus#article",
   "headline": "How to Use Multiple AI Tools Together for CRE Research: Claude Code, NotebookLM and Manus",
   "description": "How to use multiple AI tools on one CRE research project: Claude Code moves the work, NotebookLM does the deep research and Manus builds the deck.",
   "articleSection": "AI Guides",
   "keywords": [
    "multiple ai tools",
    "notebooklm vs claude",
    "manus vs claude",
    "notebooklm deep research",
    "claude code workflow",
    "ai agent workflow",
    "cre research",
    "andrew poncher"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/multiple-ai-tools-claude-code-notebooklm-manus.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/multiple-ai-tools-claude-code-notebooklm-manus",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/multiple-ai-tools-claude-code-notebooklm-manus",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "Learning How to Combine Multiple AI Tools in Your CRE Workflows",
     "url": "https://creaistudio.beehiiv.com/p/learning-how-to-combine-multiple-ai-tools-in-your-cre-workflows",
     "datePublished": "2026-08-12",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/multiple-ai-tools-claude-code-notebooklm-manus#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "How do I use multiple AI tools together on one project?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Give each tool the job it does best and put one tool in the middle to move the work. In Andrew Poncher's chain, Claude Code held the concept and files, NotebookLM did the deep research, and Manus built the deck. Start with a written brief, check the research before it goes to design, and keep every output in one project folder."
     }
    },
    {
     "@type": "Question",
     "name": "Is NotebookLM better than Claude for research?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "For synthesizing a large pile of sources, we have found NotebookLM does a better job, which is why it handles the research step in this chain. Claude Code is better at moving files and keeping track of the project. As of December 2026, notebooklm.google redirects to a Google page branded Gemini Notebook, so check there for current features."
     }
    },
    {
     "@type": "Question",
     "name": "Is Manus better than Claude for making slide decks?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "In this workflow, Manus built a better-looking deck than either Claude Code or NotebookLM, and it followed a visual reference to a design house Andrew likes. That is why it gets the presentation step. Check the research and numbers before they go to Manus, because a polished deck built on a wrong figure is still wrong."
     }
    },
    {
     "@type": "Question",
     "name": "What does Claude Code do in a multi-tool workflow?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Claude Code is Anthropic's agentic tool that reads and edits files and runs commands. In this chain it sits at the center: it sends the concept out, pulls the research back, passes material to the deck tool and retrieves the finished file. It also keeps track of where everything is, so the backup for each slide stays in one place."
     }
    },
    {
     "@type": "Question",
     "name": "What are the downsides of chaining multiple AI tools?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "You need an account on each tool, and moving material between them still takes hands on the keyboard. Nobody has turned this into one button yet. You also need to know each tool's data terms before uploading confidential deal material. The payoff is output well above what a single chat window can produce."
     }
    }
   ]
  },
  "bodyHtml": "<h2>Why Multiple AI Tools Beat One Chat Window</h2>\n<p>Most of us still use AI one tool at a time. Open Claude, ask a question, copy the answer, close the tab. That works for a quick answer. It falls short when the job is a real research deliverable, because no single model is the best at every part of it.</p>\n<p>Andrew Poncher, a member in our community, ran a single research project through several tools instead and let each one handle the part it is actually good at. The result was a finished, image-driven research deck. The method is worth copying even if you never touch his topic.</p>\n\n<h2>How One Member Chained Multiple AI Tools on a Single Project</h2>\n<p>Here is the chain, in order:</p>\n<ol>\n<li><strong>Claude Code</strong> sent a presentation concept over to NotebookLM.</li>\n<li><strong>NotebookLM</strong> did the deep research.</li>\n<li><strong>Claude Code</strong> pulled that research back, then passed the material to Manus.</li>\n<li><strong>Manus</strong> built an image-driven deck styled after a design house Andrew likes.</li>\n<li><strong>Claude Code</strong> retrieved the finished file at the end.</li>\n</ol>\n<p>The output was a research presentation on how site selection is changing for delivery robots and operators like Wonder. Don't get hung up on the topic. The pattern works on anything you actually underwrite: a submarket deep dive, a tenant credit review, a repositioning thesis you need to put in front of an IC next month.</p>\n\n<h3>Which of the Multiple AI Tools Does Which Job</h3>\n<p>What makes it work is that Andrew stopped asking one model to do every job.</p>\n<table>\n<thead><tr><th>Tool</th><th>Job in the chain</th><th>Why it gets that job</th></tr></thead>\n<tbody>\n<tr><td>NotebookLM</td><td>Deep research</td><td>It synthesizes a pile of sources better than Claude does.</td></tr>\n<tr><td>Manus</td><td>The deck</td><td>It builds a better-looking deck than either of the others.</td></tr>\n<tr><td>Claude Code</td><td>The center</td><td>It can pass files around and keep track of where everything is, so it sits in the middle and moves the work.</td></tr>\n</tbody>\n</table>\n<h3>NotebookLM vs Claude for Research</h3>\n<p>NotebookLM is Google's research notebook: you load sources and ask questions across them. In this chain it handles the synthesis because, in our experience, it does a better job pulling a large stack of sources together. One housekeeping note: as of December 2026, notebooklm.google redirects to a Google page branded Gemini Notebook, so that is where to look if you go to sign up.</p>\n<h3>Manus vs Claude for the Deck</h3>\n<p>Manus is an AI tool that builds slides, websites and other outputs from a prompt. Here it gets the presentation because it builds a better-looking deck, and it can follow a visual reference, like the design house Andrew pointed it to.</p>\n<h3>Why Claude Code Sits in the Middle</h3>\n<p>Claude Code is Anthropic's agentic tool that reads and edits files and runs commands on your machine. That makes it the traffic controller. It holds the concept, hands material to the next tool, picks up what comes back and knows where the final file lives.</p>\n\n<h2>How to Run Multiple AI Tools on Your Next CRE Project</h2>\n<p>You do not need Andrew's exact setup to use the pattern. Start with one project and four moves.</p>\n<ol>\n<li><strong>Write the brief in Claude Code.</strong> Define the question, the sources you trust and what the final deliverable is. Save it to a project folder.</li>\n<li><strong>Send the research job to NotebookLM.</strong> Load the sources and have it answer each question in the brief.</li>\n<li><strong>Bring the research back to Claude Code.</strong> Have it check the output against the brief and package it for the deck.</li>\n<li><strong>Send the deck job to Manus,</strong> with a visual reference. Then have Claude Code file the finished deck with the brief and research.</li>\n</ol>\n<p>The newsletter did not publish Andrew's prompts (his full breakdown is in the Studio community), so the ones below are examples of each handoff.</p>\n<pre class=\"prompt\"><code>Claude Code:\nCreate a project folder for a research deck on [submarket or topic].\nWrite brief.md with the core question, 5 to 8 sub-questions, the sources I trust, and what the final deck needs to show an investment committee.\nKeep a log.md of every file that comes in or goes out.</code></pre>\n<pre class=\"prompt\"><code>NotebookLM:\nUsing only the sources in this notebook, answer each question in the brief.\nCite the source for every claim and list anything the sources do not cover.</code></pre>\n<pre class=\"prompt\"><code>Manus:\nBuild an image-driven slide deck from this research.\nStyle it after [design reference].\nOne idea per slide, the source on every chart.</code></pre>\n\n<h2>A Worked Example: A Submarket Deep Dive (Illustration)</h2>\n<p>Here is how the same chain could run on a common CRE task. This is an illustration of the routing, not a reported result. Say you are preparing a deep dive on an industrial submarket for next month's IC.</p>\n<ul>\n<li><strong>Claude Code</strong> writes the brief: vacancy trend, new supply, recent leases, who is expanding, and what would change the thesis. It sets up the folder and the log.</li>\n<li><strong>NotebookLM</strong> gets the broker reports, news coverage and your own notes, and answers each question with citations.</li>\n<li><strong>Claude Code</strong> checks that every sub-question got an answer and flags gaps before anything goes to design.</li>\n<li><strong>Manus</strong> turns the checked research into a deck in your firm's look.</li>\n<li><strong>Claude Code</strong> files the deck next to the brief and the research, so the backup for every slide is one folder away.</li>\n</ul>\n\n<h2>Limits: The Friction Is Real</h2>\n<p>You need accounts on each tool. Moving material between them still takes your hands on the keyboard. Nobody has turned this into one button. But the ceiling on what you can produce is a long way above what comes out of a single chat window.</p>\n<ul class=\"checks\">\n<li><strong>Check the research before the design.</strong> A good-looking deck built on a wrong number is worse than an ugly one.</li>\n<li><strong>Keep sources attached.</strong> Ask every tool to cite, and keep the citations through to the final slides.</li>\n<li><strong>Watch what you upload.</strong> Know each tool's data terms before you load confidential deal material.</li>\n<li><strong>Start with one project.</strong> Learn the handoffs on something low stakes before an IC deadline.</li>\n</ul>\n\n<h2>How to Start</h2>\n<p>Knowing which tools are best for what takes education and practice. Andrew's full breakdown, the tutorial and our guides, prompts and skills are in <a href=\"https://creaistudio.com/#pricing\">CRE AI Studio</a>.</p>\n<p>For a single-tool take on research at scale, see <a href=\"/use-cases/ai-market-research-claude-500-podcasts\">AI market research with Claude across 500 podcasts</a>. To connect more tools directly to Claude, start with <a href=\"/use-cases/mcps-for-commercial-real-estate\">MCPs for commercial real estate</a> and the hands-on <a href=\"/use-cases/claude-mcp-connectors-linkedin-lead-list-apify-apollo\">Claude MCP connectors recipe with Apify and Apollo</a>.</p>\n"
 },
 {
  "slug": "claude-design-system-cre-investor-decks",
  "titleTag": "Claude Design System for CRE Investor Decks | CRE AI Studio",
  "metaDescription": "Build a Claude design system in 30 minutes so your CRE investor decks stop looking like everyone else's. Borrow the structure, strip the brand, fix the voice.",
  "h1": "How to Build a Claude Design System So Your CRE Decks Stop Looking Like Everyone Else's",
  "dek": "The failure mode of AI design isn't ugly output, it's identical output. A Claude design system fixes that in about 30 minutes, using public design specs you strip down and rebuild around your brand.",
  "answerHtml": "<strong>TL;DR:</strong> A Claude design system is a reusable brand layer Claude Design reads before it builds anything, and it's how your investor deck stops looking like everyone else's. Borrow the structure from public DESIGN.md files (VoltAgent/awesome-design-md), strip the brand, build the system in about 25 to 30 minutes, then rewrite its voice section from your own voice files.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/claude-design-system-cre-investor-decks",
  "ogImage": "https://creaistudio.com/use-cases-images/claude-design-system-cre-investor-decks.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/claude-design-system-cre-investor-decks.png",
  "ogImageAlt": "Five-step diagram titled Claude design system for CRE decks: 1 Borrow, pull a DESIGN.md for type scale, spacing and layout; 2 Strip, remove licensed brand material in Claude; 3 Build, name the system for the job, upload and describe the deck; 4 Fix, close gaps with follow-up prompts; 5 Voice, rewrite the voice section from voice.md. Caveat: one template per job, for investor decks, offering memorandums and listing pitches.",
  "imageCaption": "Diagram summarizing Topher Stephenson's Claude design system method, adapted from the Aug 5, 2026 CRE AI Studio newsletter.",
  "ogDescription": "Why AI decks all look alike, and the 5-step fix: borrow public design specs, strip the brand, and rebuild them around your firm in Claude Design.",
  "twitterDescription": "AI decks all look the same. Here's the 30-minute Claude Design fix for CRE investor decks, OMs and listing pitches.",
  "faqHeading": "FAQ: Claude design system",
  "faq": [
   {
    "q": "What is a Claude design system?",
    "a": "A Claude design system is a reusable brand layer that Claude Design reads before it builds anything. It captures your colors, typography, components and layout patterns, plus a voice section Claude Design uses to write the copy in your decks. Build it once, in about 25 to 30 minutes, and every deck comes out looking like your firm instead of the default."
   },
   {
    "q": "What is awesome-design-md on GitHub?",
    "a": "VoltAgent/awesome-design-md is a public GitHub repo of DESIGN.md files based on the design systems of well-known brands, including Apple, Stripe, Nike, Shopify and Airtable. It's useful for learning how professional teams handle type scale, spacing and repeated components. Use it for the structure, then strip the brand before you upload anything to Claude Design."
   },
   {
    "q": "Can I copy Apple's or Stripe's design into Claude Design?",
    "a": "No, and you shouldn't try. The DESIGN.md files carry proprietary and licensed content, and the repo itself says it does not claim ownership of any site's visual identity. Run one cleanup pass in Claude to remove the brand names, licensed fonts and brand colors, keep the structural rules, and put your own brand in their place."
   },
   {
    "q": "How long does it take to build a design system in Claude Design?",
    "a": "About 25 to 30 minutes, and most of that is waiting while Claude processes the files. The steps: pull a DESIGN.md from the awesome-design-md repo, strip the brand in Claude, create the design system with your own colors and logo, fix gaps with follow-up prompts, and rewrite the voice section from your voice.md file."
   },
   {
    "q": "Do I need a paid plan to use Claude Design design systems?",
    "a": "Yes. As of Anthropic's help center in late 2026, design systems are in beta on Pro, Max, Ultra, Team and Enterprise plans. On Enterprise, an organization owner has to turn them on under Organization settings, then Artifacts. Claude Design also counts toward Claude's regular usage limits, so a heavier plan helps if you build decks often."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/claude-design-system-cre-investor-decks.png",
  "heroImageSrc": "/use-cases-images/claude-design-system-cre-investor-decks.png",
  "author": "topher",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/building-decks-that-stand-out-with-claude-design-systems",
    "label": "Aug 5, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/building-decks-that-stand-out-with-claude-design-systems",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-08-05",
  "bylineDate": "Dec 4, 2026",
  "kicker": "AI Guide · Claude",
  "kickerHref": "/use-cases/tool/claude",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 6,
  "tools": [
   "claude",
   "claude-design"
  ],
  "tasks": [
   "brokerage"
  ],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    }
   ],
   "tasks": [
    {
     "key": "brokerage",
     "name": "Brokerage",
     "href": "/use-cases/task/brokerage"
    }
   ]
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "how-to-use-claude-design-cre-decks",
   "offering-memorandum-review-two-claude-agents",
   "claude-skills-commercial-real-estate-deal-analyzer"
  ],
  "featured": false,
  "primaryKeyword": "claude design system",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/claude-design-system-cre-investor-decks#article",
   "headline": "How to Build a Claude Design System So Your CRE Decks Stop Looking Like Everyone Else's",
   "description": "Build a Claude design system in 30 minutes so your CRE investor decks stop looking like everyone else's. Borrow the structure, strip the brand, fix the voice.",
   "articleSection": "AI Guides",
   "keywords": [
    "claude design system",
    "claude design",
    "awesome design md",
    "design md",
    "brand design system",
    "how to create a design system",
    "claude design templates",
    "investor presentation template",
    "investor deck"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/claude-design-system-cre-investor-decks.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/claude-design-system-cre-investor-decks",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/claude-design-system-cre-investor-decks",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "Building Decks that Stand Out with Claude Design Systems",
     "url": "https://creaistudio.beehiiv.com/p/building-decks-that-stand-out-with-claude-design-systems",
     "datePublished": "2026-08-05",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/claude-design-system-cre-investor-decks#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "What is a Claude design system?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "A Claude design system is a reusable brand layer that Claude Design reads before it builds anything. It captures your colors, typography, components and layout patterns, plus a voice section Claude Design uses to write the copy in your decks. Build it once, in about 25 to 30 minutes, and every deck comes out looking like your firm instead of the default."
     }
    },
    {
     "@type": "Question",
     "name": "What is awesome-design-md on GitHub?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "VoltAgent/awesome-design-md is a public GitHub repo of DESIGN.md files based on the design systems of well-known brands, including Apple, Stripe, Nike, Shopify and Airtable. It's useful for learning how professional teams handle type scale, spacing and repeated components. Use it for the structure, then strip the brand before you upload anything to Claude Design."
     }
    },
    {
     "@type": "Question",
     "name": "Can I copy Apple's or Stripe's design into Claude Design?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "No, and you shouldn't try. The DESIGN.md files carry proprietary and licensed content, and the repo itself says it does not claim ownership of any site's visual identity. Run one cleanup pass in Claude to remove the brand names, licensed fonts and brand colors, keep the structural rules, and put your own brand in their place."
     }
    },
    {
     "@type": "Question",
     "name": "How long does it take to build a design system in Claude Design?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "About 25 to 30 minutes, and most of that is waiting while Claude processes the files. The steps: pull a DESIGN.md from the awesome-design-md repo, strip the brand in Claude, create the design system with your own colors and logo, fix gaps with follow-up prompts, and rewrite the voice section from your voice.md file."
     }
    },
    {
     "@type": "Question",
     "name": "Do I need a paid plan to use Claude Design design systems?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes. As of Anthropic's help center in late 2026, design systems are in beta on Pro, Max, Ultra, Team and Enterprise plans. On Enterprise, an organization owner has to turn them on under Organization settings, then Artifacts. Claude Design also counts toward Claude's regular usage limits, so a heavier plan helps if you build decks often."
     }
    }
   ]
  },
  "bodyHtml": "<h2>Why Every AI Deck Looks the Same, and What a Claude Design System Fixes</h2>\n<p>Most people use Claude Design the same way. Type the prompt, take what comes back, ship it. That's how you end up presenting a deck that looks exactly like the deck of the speaker before you. Same layout, same type, same everything. Nobody did anything wrong.</p>\n<blockquote>The failure mode of AI design isn't ugly output. It's identical output.</blockquote>\n<p>A design system fixes that. It's a reusable brand layer Claude Design reads before it builds anything, so your investor deck comes out looking like your firm instead of the default. You build it once, in about 25 to 30 minutes.</p>\n<h3>What Goes Into a Claude Design System</h3>\n<p>Anthropic describes a design system as the thing that captures your colors, typography, components and layout patterns. In practice it also holds a voice section that Claude Design uses to write the copy inside your decks. Both halves matter, and the voice half is the easy one to skip (more on that in Step 5).</p>\n\n<h2>What You Need Before You Start</h2>\n<ul>\n<li>Claude Design on a paid plan. As of Anthropic's help center in late 2026, design systems are in beta on Pro, Max, Ultra, Team and Enterprise. On Enterprise, an owner has to turn them on under Organization settings, then Artifacts.</li>\n<li>A browser. The repo in Step 1 is public, no account needed.</li>\n<li>Your voice.md file, if you built one with us in July.</li>\n<li>25 to 30 minutes, most of it waiting.</li>\n</ul>\n\n<h2>How to Build a Claude Design System in 5 Steps</h2>\n<h3>Step 1: Borrow the Discipline From Awesome-Design-Md, Not the Brand</h3>\n<p>The <a href=\"https://github.com/VoltAgent/awesome-design-md\">VoltAgent/awesome-design-md</a> repo on GitHub publishes design specification files (DESIGN.md files) from teams like Apple, Stripe, Nike, Shopify and Airtable. These aren't skins you should copy. But they hold great intel on how professional design teams make decisions: how type scales from a headline down to a caption, how much space separates sections, how components repeat across a layout.</p>\n<p>That craft is the difference between a deck that looks expensive and one that looks like a template, and none of it belongs to anyone. The brand-specific pieces come out in the next step, and yours go in. The repo itself is clear on this: it says it does not claim ownership of any site's visual identity.</p>\n<h3>Step 2: Strip the Brand Before You Upload It</h3>\n<p>The file arrives carrying proprietary and licensed content, and it can't go into Claude Design that way. One cleanup pass in Claude removes the licensed material, replaces it with neutral choices you can point at your own brand, and leaves every structural rule intact. Strip the brand, keep the system.</p>\n<p>A starting prompt for that pass:</p>\n<pre class=\"prompt\"><code>Attached is a DESIGN.md file from a public design-spec repo.\nRewrite it as a brand-neutral design spec I can adapt for my firm.\n\nRemove: company names, logos, trademarked product names,\nlicensed or proprietary fonts, brand colors, and any copied imagery.\nReplace each with a neutral placeholder I can fill in\n(for example [PRIMARY COLOR], [HEADING FONT]).\n\nKeep every structural rule: type scale, spacing, grid,\ncomponent patterns, layout rules and how components repeat.\n\nList what you removed at the end so I can check it.</code></pre>\n<h3>Step 3: Build the Claude Design System, Then the Template</h3>\n<p>Create a design system, name it for the job it does (\"quarterly investor deck,\" not \"brand\"), and upload the cleaned file along with your own colors, logo and fonts. Then describe the deck you actually need: cover, property by property, occupancy and leasing, financials, CapEx.</p>\n<p>Where you do this has changed since our August issue. Per Anthropic's help center, you now create a design system from a regular Claude chat using uploaded files, Figma files, decks, logos and fonts, then turn on its \"Published\" toggle so new Claude Design projects pick it up. Anthropic says the standalone claude.ai/design site closes on December 14, 2026, and systems built there can be moved into Claude.</p>\n<h3>Step 4: Fix and Adjust With Follow-Up Prompts</h3>\n<p>Expect gaps. Claude Design will miss some things on the first run. Fix them with follow-up prompts instead of starting over: \"the section headers are too close to the body text,\" \"use the secondary color only for chart accents,\" \"the cover logo is stretched.\"</p>\n<h3>Step 5: Rewrite the Design System's Voice Section</h3>\n<p>Your system includes a voice section, and Claude Design uses it to write the copy that goes inside your decks. Left alone, it fills that in with boilerplate descriptors it invented for you. Replace it. Tell Claude to rewrite the voice section from your voice.md and anti-AI-writing files.</p>\n<pre class=\"prompt\"><code>Rewrite the voice section of my [quarterly investor deck] design system.\nUse only the attached voice.md and anti-AI-writing files.\nReplace every generic descriptor with rules from those files.\nKeep it under 200 words.</code></pre>\n<p>Skip this and the deck stops looking generic but still reads generic.</p>\n\n<h2>Worked Example: A Quarterly Investor Deck Template</h2>\n<p>Say you send LPs a quarterly update on a small portfolio. Name the design system \"Quarterly investor deck.\" Upload the cleaned DESIGN.md, your logo and your brand colors. Then describe the template:</p>\n<pre class=\"prompt\"><code>Using the Quarterly investor deck design system, build a template with:\n1. Cover: fund or portfolio name, quarter, date.\n2. One slide per property: photo, address, SF, occupancy, one-line update.\n3. Occupancy and leasing: portfolio occupancy by quarter, new leases, renewals.\n4. Financials: NOI vs budget, distributions.\n5. CapEx: projects completed, in progress, next quarter.\nLeave every number as a placeholder. I will paste real figures each quarter.</code></pre>\n<p>Each quarter you paste in that quarter's numbers. The layout, type and voice stay the same, and none of it looks like the default. For the content side of building a deck, see <a href=\"/use-cases/how-to-use-claude-design-cre-decks\">how to use Claude Design for CRE decks</a>.</p>\n\n<h2>One Design System Template per Job</h2>\n<p>Once you have your design system in place, create one template per job, not one for your whole company. Build one for investor decks, one for offering memorandums, one for listing pitches, and pick based on the project. An OM and an investor update have different jobs, and a single \"brand\" template ends up serving neither well. If you're building the OM version, check the numbers that feed it first; our <a href=\"/use-cases/offering-memorandum-review-two-claude-agents\">two-agent OM review</a> is a good companion.</p>\n<p>Anthropic's launch announcement says teams can maintain more than one design system, so this isn't a workaround. It's how the tool is meant to be used.</p>\n\n<h2>Limits and What to Check</h2>\n<ul class=\"checks\">\n<li>No brand names, logos, licensed fonts or brand colors from the source DESIGN.md survived the cleanup pass.</li>\n<li>Your fonts are ones your firm is licensed to use.</li>\n<li>The voice section quotes your voice rules, not invented descriptors.</li>\n<li>The system is set to Published, so new projects actually use it.</li>\n<li>Every number in a finished deck was pasted from your source, not filled in by Claude.</li>\n<li>Exports to PowerPoint or Canva kept your type and colors.</li>\n</ul>\n<p>Design systems are still labeled beta, so expect some rough edges and re-check after updates.</p>\n\n<h2>How to Start</h2>\n<p>Pick the deck you send most often. Pull one DESIGN.md from the repo whose spacing and type you like, strip it, build a design system named for that deck, and rewrite the voice section. Thirty minutes now saves you from looking like the speaker before you. A design system is the same idea as a <a href=\"/use-cases/claude-skills-commercial-real-estate-deal-analyzer\">Claude skill</a>: set the rules once, reuse them every time.</p>\n<p>We recorded the full tutorial, and members can watch it alongside all our guides, prompts and skills in <a href=\"https://creaistudio.com/#pricing\">CRE AI Studio</a>.</p>"
 },
 {
  "slug": "relay-app-alternative-email-leads-to-crm",
  "titleTag": "Relay.app Alternative: Email Leads to Your CRM | CRE AI Studio",
  "metaDescription": "Relay.app shut down in September 2026. Pick a Relay.app alternative (Zapier, Make or n8n) and rebuild an AI step that sends CRE email leads to your CRM.",
  "h1": "Relay.app Alternative for CRE: Rebuild Your Email-Lead-to-CRM Automation",
  "dek": "Relay.app is gone. Topher compares Zapier, Make and n8n, explains when a Claude skill or saved task beats an automation, and walks through a no-code build that sends email leads to your CRM.",
  "answerHtml": "<strong>TL;DR:</strong> The best Relay.app alternative for most CRE teams is Zapier: it's the next simplest builder and has the most integrations, while n8n suits complex or self-hosted builds. Relay's shutdown was announced by July 2026, and its site now says it shut down in September 2026. Before rebuilding, decide whether the workflow should be a Claude skill, a saved task or an automation. Then rebuild lead intake with one AI step that sends email inquiries to your CRM.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/relay-app-alternative-email-leads-to-crm",
  "ogImage": "https://creaistudio.com/use-cases-images/relay-app-alternative-email-leads-to-crm.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/relay-app-alternative-email-leads-to-crm.png",
  "ogImageAlt": "Four-step diagram by Topher Stephenson of a Zapier automation that replaces a Relay.app workflow. Step 1, label it: Gmail's New Labeled Email trigger starts the Zap. Step 2, one AI step: extract the inquirer's name, contact details, property address and square footage. Step 3, send it: map the fields to a Google Sheet or a CRM. Step 4, unlabel: remove the label so the Zap doesn't fire twice.",
  "imageCaption": "Diagram summarizing Topher Stephenson's email-lead-to-CRM build, adapted from the Jul 22, 2026 CRE AI Studio newsletter.",
  "ogDescription": "Relay.app is gone. Here's where to rebuild, when you don't need an automation at all, and a no-code Zap that turns lead emails into CRM records.",
  "twitterDescription": "Relay.app shut down. Zapier, Make or n8n? Plus the one-prompt AI step that pulls name, phone, property and square footage out of lead emails.",
  "faqHeading": "FAQ: Relay.app Alternatives and AI Lead Automation",
  "faq": [
   {
    "q": "Is Relay.app shutting down?",
    "a": "It already has. Relay.app's shutdown was announced by July 2026, and as of December 2026 its website says the service shut down in September 2026 and that all accounts, workflows and run history were permanently deleted. Anything you had running there needs to be rebuilt from scratch in another tool or replaced with a Claude skill or saved task."
   },
   {
    "q": "What is the best Relay.app alternative?",
    "a": "For most teams, Zapier. It is the next simplest automation builder and has the most integrations, which is why CRE AI Studio runs most of its own automations there. Make is similar. n8n is better for complex builds and can be self-hosted for free, though AI steps still send data to the AI provider."
   },
   {
    "q": "Do I need an automation platform or a Claude skill?",
    "a": "Use a skill when the work is ad hoc and you'll iterate on the result with AI. Use a saved task or routine for overnight or weekly runs, not every few minutes, because each run uses credits. Use an automation when an event elsewhere should trigger it right away and only one step needs AI."
   },
   {
    "q": "How do I send email leads to my CRM automatically?",
    "a": "Trigger a Zap with Gmail's New Labeled Email on a label like lead. Add one AI step that extracts the inquirer's name, email, phone, title and company plus the property address and square footage. Map those fields into a Google Sheet or your CRM, then remove the label so the Zap doesn't fire twice."
   },
   {
    "q": "Is n8n free to use?",
    "a": "The n8n Community edition is free to self-host, which saves a subscription compared with Zapier or Make. You run and maintain it yourself. Self-hosting doesn't keep AI steps private, though: any data you send through an AI step still goes to that AI provider's servers, so treat it the same as a hosted tool."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/relay-app-alternative-email-leads-to-crm.png",
  "heroImageSrc": "/use-cases-images/relay-app-alternative-email-leads-to-crm.png",
  "author": "topher",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/ai-automation-shakeup-cre",
    "label": "Jul 22, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/ai-automation-shakeup-cre",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-07-22",
  "bylineDate": "Dec 4, 2026",
  "kicker": "AI Guide · Brokerage",
  "kickerHref": "/use-cases/task/brokerage",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 5,
  "tools": [
   "zapier",
   "claude",
   "chatgpt"
  ],
  "tasks": [
   "brokerage"
  ],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    },
    {
     "key": "chatgpt",
     "name": "ChatGPT",
     "href": "/use-cases/tool/chatgpt"
    }
   ],
   "tasks": [
    {
     "key": "brokerage",
     "name": "Brokerage",
     "href": "/use-cases/task/brokerage"
    }
   ]
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "property-management-automation-n8n-claude-maintenance",
   "invoice-processing-automation-cre-yardi",
   "ai-chief-of-staff-cre-brokerage-claude"
  ],
  "featured": false,
  "primaryKeyword": "relay.app alternative",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/relay-app-alternative-email-leads-to-crm#article",
   "headline": "Relay.app Alternative for CRE: Rebuild Your Email-Lead-to-CRM Automation",
   "description": "Relay.app shut down in September 2026. Pick a Relay.app alternative (Zapier, Make or n8n) and rebuild an AI step that sends CRE email leads to your CRM.",
   "articleSection": "AI Guides",
   "keywords": [
    "relay.app alternative",
    "zapier",
    "make",
    "n8n",
    "ai by zapier",
    "zapier copilot",
    "email to crm",
    "lead parsing"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/relay-app-alternative-email-leads-to-crm.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/relay-app-alternative-email-leads-to-crm",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/relay-app-alternative-email-leads-to-crm",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "The AI Automation Shakeup: What You Should Know & What to Try Next",
     "url": "https://creaistudio.beehiiv.com/p/ai-automation-shakeup-cre",
     "datePublished": "2026-07-22",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/relay-app-alternative-email-leads-to-crm#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "Is Relay.app shutting down?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "It already has. Relay.app's shutdown was announced by July 2026, and as of December 2026 its website says the service shut down in September 2026 and that all accounts, workflows and run history were permanently deleted. Anything you had running there needs to be rebuilt from scratch in another tool or replaced with a Claude skill or saved task."
     }
    },
    {
     "@type": "Question",
     "name": "What is the best Relay.app alternative?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "For most teams, Zapier. It is the next simplest automation builder and has the most integrations, which is why CRE AI Studio runs most of its own automations there. Make is similar. n8n is better for complex builds and can be self-hosted for free, though AI steps still send data to the AI provider."
     }
    },
    {
     "@type": "Question",
     "name": "Do I need an automation platform or a Claude skill?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Use a skill when the work is ad hoc and you'll iterate on the result with AI. Use a saved task or routine for overnight or weekly runs, not every few minutes, because each run uses credits. Use an automation when an event elsewhere should trigger it right away and only one step needs AI."
     }
    },
    {
     "@type": "Question",
     "name": "How do I send email leads to my CRM automatically?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Trigger a Zap with Gmail's New Labeled Email on a label like lead. Add one AI step that extracts the inquirer's name, email, phone, title and company plus the property address and square footage. Map those fields into a Google Sheet or your CRM, then remove the label so the Zap doesn't fire twice."
     }
    },
    {
     "@type": "Question",
     "name": "Is n8n free to use?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "The n8n Community edition is free to self-host, which saves a subscription compared with Zapier or Make. You run and maintain it yourself. Self-hosting doesn't keep AI steps private, though: any data you send through an AI step still goes to that AI provider's servers, so treat it the same as a hosted tool."
     }
    }
   ]
  },
  "bodyHtml": "<h2>Relay.app Shut Down: What Happened and When</h2>\n<p>By July 2026, Relay.app had announced it was shutting down. It was one of the simplest AI automation builders out there, and a lot of people in our community had workflows running in it. As of December 2026, Relay's own site says the service shut down in September 2026 and that all accounts, workflows and run history have been permanently deleted. If you haven't rebuilt yet, there's nothing left to export. You're starting fresh.</p>\n<p>The bigger question isn't only which Relay.app alternative to pick. With Claude skills, routines and saved tasks, some workflows no longer need an external automation platform at all. So before you rebuild anything, decide whether it should still be an automation.</p>\n\n<h2>Do You Still Need an Automation Platform?</h2>\n<p>Here's the rule of thumb I use. It's the short version of the framework in <a href=\"/use-cases/ai-agent-vs-workflow-claude-skills-cre\">Do You Need a Skill or an Automation?</a></p>\n<table>\n<thead><tr><th>Use this</th><th>When</th></tr></thead>\n<tbody>\n<tr><td>A Claude skill</td><td>The work is ad hoc, and you'll go back and forth with AI on the result</td></tr>\n<tr><td>A saved task or routine</td><td>It runs on a schedule, like overnight or weekly, not every five minutes, because each run uses credits</td></tr>\n<tr><td>An automation</td><td>An event in another platform should trigger it right away, AI is needed for only one step, and the team needs to know immediately</td></tr>\n</tbody>\n</table>\n<p>Lead intake is a clear automation. An email lands, one step needs AI to read it, and the lead should reach your CRM (and anyone on your team who needs to follow up) right away, not in an overnight batch.</p>\n<p>For a working example of a skill replacing an automation platform end to end, see <a href=\"/use-cases/commercial-real-estate-prospecting-claude-cowork\">Turn Claude Cowork Into Your Prospecting Pipeline</a>.</p>\n\n<h2>Picking a Relay.app Alternative: Zapier, Make or n8n</h2>\n<h3>Zapier: The Closest Relay.app Alternative for Most Teams</h3>\n<p>Zapier is the next simplest option and has the most integrations. We run most of our own automations in Zapier because it integrates with Circle, where our community lives. If Relay was your first automation tool, this is where I'd land.</p>\n<h3>Make</h3>\n<p>Make is similar to Zapier. If your team already uses it, there's no reason to switch.</p>\n<h3>n8n vs Zapier</h3>\n<p>n8n handles more complex builds and can be self-hosted. The Community edition is free to self-host, which saves a subscription. One thing to know: if a workflow has an AI step, the data in that step still goes to the AI provider's servers. Self-hosting doesn't change that. For an n8n build in property management, see our <a href=\"/use-cases/property-management-automation-n8n-claude-maintenance\">n8n and Claude maintenance automation</a>.</p>\n<p>One thing Relay did that the others don't: it let you tap into LinkedIn without an external account. With Zapier, Make or n8n, you'll need an enrichment platform for that.</p>\n\n<h2>The Build: Email Leads Into Your CRM, With One AI Step</h2>\n<p>The live build in my July 2026 tutorial takes incoming email leads and sends them straight to your CRM. No code. The whole automation hinges on one AI step: trigger it with an email label, have AI pull out the details, and send structured output to the CRM.</p>\n<h3>Step 1: Trigger on a Gmail Label</h3>\n<p>Create a label in Gmail, like \"lead.\" In Zapier, use the Gmail trigger New Labeled Email. Now any inquiry you (or a Gmail filter) label as a lead starts the Zap.</p>\n<h3>Step 2: One AI Step Pulls Out the Lead</h3>\n<p>Add an AI by Zapier step (you can also call Claude or ChatGPT through their APIs). Give it this prompt:</p>\n<pre class=\"prompt\"><code>You are my commercial real estate leads processor. From the email subject, body, and sender, extract: the first name, last name, email, phone number, title, and company of the person who inquired; the address of the property they asked about; and the square footage they are looking for.</code></pre>\n<p>Set up the output as separate fields: first name, last name, email, phone, title, company, property address and square footage. You can mark fields as required.</p>\n<h3>Step 3: Send It to a Google Sheet or Your CRM</h3>\n<p>Map those fields into a Google Sheet, or into your CRM (HubSpot, Salesforce or whatever you use). The more complex your CRM, the more steps your workflow might need.</p>\n<h3>Step 4: Remove the Label So It Doesn't Fire Twice</h3>\n<p>Add a final step that removes the \"lead\" label from the email. I built this step with Zapier Copilot, the AI assistant inside Zapier. A warning from experience: Copilot is finicky. Earlier in the same build, it took two tries to fill in the Google Sheet fields. Check every step it builds before you turn the Zap on.</p>\n\n<h2>Rebuilding the Rest of Your Relay Workflows</h2>\n<p>Lead intake is one workflow. Most people who used Relay had several. Before you rebuild each one in Zapier, run it through the table above. You may find that fewer of them need an automation platform than you expected.</p>\n<ol>\n<li><strong>List every workflow you had.</strong> Relay's data is deleted, so this comes from memory, old notification emails or whatever the workflows produced.</li>\n<li><strong>Mark what triggered each one.</strong> An incoming email, a form, a new CRM record or a schedule.</li>\n<li><strong>Move the scheduled ones first.</strong> A weekly report or an overnight check is often a better fit for a saved task or routine in Claude than for a Zap.</li>\n<li><strong>Move the ad hoc ones to skills.</strong> If you were triggering a workflow by hand and then editing the result, a Claude skill does that job with less setup.</li>\n<li><strong>Rebuild what's left as automations.</strong> The event-driven ones with a single AI step, like lead intake, belong in Zapier, Make or n8n.</li>\n</ol>\n\n<h2>Test Before You Trust the Relay.app Alternative</h2>\n<ul class=\"checks\">\n<li><strong>Send yourself a fake inquiry.</strong> Include a name, phone, company, property address and square footage, then label it.</li>\n<li><strong>Read the AI step's output.</strong> Every field should match the email exactly. Nothing should be filled in that wasn't there.</li>\n<li><strong>Test a messy one.</strong> Forward an inquiry with no phone number or a signature block full of other names.</li>\n<li><strong>Check the label is removed.</strong> Otherwise a reply to the thread can trigger the Zap again.</li>\n<li><strong>Check the destination.</strong> One row in the sheet or one record in the CRM per inquiry, no duplicates.</li>\n</ul>\n<p>Take the prompt, test it and customize it for your own inquiries. If your leads come with other details you track, like asset type or budget, add them to the list of fields.</p>\n<p>If you'd rather see another approach to an AI step inside an automation, our <a href=\"/use-cases/invoice-processing-automation-cre-yardi\">invoice processing automation</a> walks through one for accounts payable.</p>\n<p>The full tutorial, including the build start to finish, is in CRE AI Studio, which you can try with a <a href=\"https://creaistudio.com/#pricing\">7-day free trial</a>.</p>\n"
 },
 {
  "slug": "claude-mcp-connectors-linkedin-lead-list-apify-apollo",
  "titleTag": "Claude MCP Connectors: LinkedIn Post to Lead List | CRE AI Studio",
  "metaDescription": "Claude MCP connectors in practice: use Apify to pull every commenter on a LinkedIn post and Apollo to match verified emails, then export a CRE lead list.",
  "h1": "Claude MCP Connectors for CRE: Turn a LinkedIn Post Into a Lead List With Apify and Apollo",
  "dek": "Your post comments are warm leads that scroll away. Two Claude connectors, Apify and Apollo, turn them into a spreadsheet of verified contacts. One run: 78 commenters, 37 verified work emails.",
  "answerHtml": "<strong>TL;DR:</strong> Claude MCP connectors let Claude use outside tools, and two of them turn a LinkedIn post into a lead list. Apify pulls every commenter (name, comment, headline, profile URL), then Apollo matches verified emails in batches while counting credits. One run in July 2026 went from 78 commenters to 37 verified work emails for 42 Apollo credits.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/claude-mcp-connectors-linkedin-lead-list-apify-apollo",
  "ogImage": "https://creaistudio.com/use-cases-images/claude-mcp-connectors-linkedin-lead-list-apify-apollo.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/claude-mcp-connectors-linkedin-lead-list-apify-apollo.png",
  "ogImageAlt": "Diagram by Topher Stephenson: four steps for turning a LinkedIn post into a lead list with Claude MCP connectors. Step 1, hand Claude the URL of a LinkedIn post that landed with your audience. Step 2, Apify pulls every commenter's name, comment, headline and profile URL. Step 3, Apollo matches verified emails in batches while counting credits. Step 4, masked names get a recovery pass and the list exports to a spreadsheet with no code. Result from one run: 78 commenters, 42 matched, 37 verified work emails, 42 Apollo credits.",
  "imageCaption": "Diagram summarizing Topher Stephenson's LinkedIn-post-to-lead-list workflow with Claude, Apify and Apollo, adapted from the Jul 14, 2026 CRE AI Studio newsletter.",
  "ogDescription": "The people commenting on your LinkedIn posts are your warmest leads. Here is how Claude, Apify and Apollo turn them into a contact sheet.",
  "twitterDescription": "78 commenters, 42 matched, 37 verified work emails, 42 Apollo credits. The Claude + Apify + Apollo recipe for CRE lead lists.",
  "faqHeading": "FAQ: Claude MCP Connectors for Lead Lists",
  "faq": [
   {
    "q": "What are Claude MCP connectors?",
    "a": "They are connections that let Claude use outside tools and data through MCP, the Model Context Protocol, an open standard for linking AI apps to other software. Once a connector is added, Claude can call that tool inside a conversation. In this workflow, the Apify connector scrapes a LinkedIn post and the Apollo connector looks up verified work emails for the people who commented."
   },
   {
    "q": "How do I connect Apify to Claude?",
    "a": "Apify runs a hosted MCP server at mcp.apify.com, according to Apify's documentation as of December 2026. Add it as a connector in Claude, sign in to your Apify account, and Claude can then search for a scraper, run it and read the results. Check Apify's docs for the current setup steps, since connector menus change."
   },
   {
    "q": "Is there an Apollo MCP server for Claude?",
    "a": "Yes. Apollo publishes an official MCP server at mcp.apollo.io/mcp, according to its documentation as of December 2026. With it, Claude can search Apollo's database and enrich contacts. Each match uses Apollo credits, and what your plan includes varies, so set a credit limit and have Claude count as it goes."
   },
   {
    "q": "How do I get emails for people who commented on my LinkedIn post?",
    "a": "Give Claude the post URL and have it pull the commenters with Apify: name, comment, headline and profile URL. Then have it match that list in Apollo for verified work emails, in batches, with a credit count. Ask for a recovery pass on masked names, and export the results to a spreadsheet."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/claude-mcp-connectors-linkedin-lead-list-apify-apollo.png",
  "heroImageSrc": "/use-cases-images/claude-mcp-connectors-linkedin-lead-list-apify-apollo.png",
  "author": "topher",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/using-claude-mcp-connectors-to-find-anything",
    "label": "Jul 14, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/using-claude-mcp-connectors-to-find-anything",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-07-14",
  "bylineDate": "Dec 4, 2026",
  "kicker": "AI Guide · Brokerage",
  "kickerHref": "/use-cases/task/brokerage",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 5,
  "tools": [
   "claude",
   "apify",
   "apollo"
  ],
  "tasks": [
   "brokerage",
   "deal-sourcing"
  ],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    }
   ],
   "tasks": [
    {
     "key": "brokerage",
     "name": "Brokerage",
     "href": "/use-cases/task/brokerage"
    },
    {
     "key": "deal-sourcing",
     "name": "Deal Sourcing",
     "href": "/use-cases/task/deal-sourcing"
    }
   ]
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "mcps-for-commercial-real-estate",
   "how-to-find-out-who-owns-a-commercial-property",
   "commercial-real-estate-prospecting-claude-cowork"
  ],
  "featured": false,
  "primaryKeyword": "claude mcp connectors",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/claude-mcp-connectors-linkedin-lead-list-apify-apollo#article",
   "headline": "Claude MCP Connectors for CRE: Turn a LinkedIn Post Into a Lead List With Apify and Apollo",
   "description": "Claude MCP connectors in practice: use Apify to pull every commenter on a LinkedIn post and Apollo to match verified emails, then export a CRE lead list.",
   "articleSection": "AI Guides",
   "keywords": [
    "claude mcp connectors",
    "apify mcp",
    "apollo mcp",
    "linkedin lead generation",
    "how to get emails from linkedin",
    "apify linkedin scraper",
    "apollo enrichment",
    "claude connectors",
    "cre lead list"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/claude-mcp-connectors-linkedin-lead-list-apify-apollo.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/claude-mcp-connectors-linkedin-lead-list-apify-apollo",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/claude-mcp-connectors-linkedin-lead-list-apify-apollo",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "Turn a LinkedIn Post Into a CRE Lead List with Claude, Apify + Apollo",
     "url": "https://creaistudio.beehiiv.com/p/using-claude-mcp-connectors-to-find-anything",
     "datePublished": "2026-07-14",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/claude-mcp-connectors-linkedin-lead-list-apify-apollo#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "What are Claude MCP connectors?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "They are connections that let Claude use outside tools and data through MCP, the Model Context Protocol, an open standard for linking AI apps to other software. Once a connector is added, Claude can call that tool inside a conversation. In this workflow, the Apify connector scrapes a LinkedIn post and the Apollo connector looks up verified work emails for the people who commented."
     }
    },
    {
     "@type": "Question",
     "name": "How do I connect Apify to Claude?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Apify runs a hosted MCP server at mcp.apify.com, according to Apify's documentation as of December 2026. Add it as a connector in Claude, sign in to your Apify account, and Claude can then search for a scraper, run it and read the results. Check Apify's docs for the current setup steps, since connector menus change."
     }
    },
    {
     "@type": "Question",
     "name": "Is there an Apollo MCP server for Claude?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes. Apollo publishes an official MCP server at mcp.apollo.io/mcp, according to its documentation as of December 2026. With it, Claude can search Apollo's database and enrich contacts. Each match uses Apollo credits, and what your plan includes varies, so set a credit limit and have Claude count as it goes."
     }
    },
    {
     "@type": "Question",
     "name": "How do I get emails for people who commented on my LinkedIn post?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Give Claude the post URL and have it pull the commenters with Apify: name, comment, headline and profile URL. Then have it match that list in Apollo for verified work emails, in batches, with a credit count. Ask for a recovery pass on masked names, and export the results to a spreadsheet."
     }
    }
   ]
  },
  "bodyHtml": "<h2>What Claude MCP Connectors Do for a CRE Pro</h2>\n<p>Your last LinkedIn post is a lead list. The people who comment on your posts are your warmest leads. They know you, they engaged, and they told you what they care about in the comment they left. Then they sat in your notification feed until they disappeared.</p>\n<p>Claude MCP connectors fix that. MCP (Model Context Protocol) is an open standard for connecting AI apps like Claude to outside tools and data. In practice, a connector gives Claude a new set of hands: one connector can scrape a website, another can look up a verified email. This guide uses two of them, Apify and Apollo, to turn the comments on one post into a spreadsheet of contacts. Credit to Pietro Montaldo for the workflow.</p>\n<p>For the broader picture of which MCPs matter in commercial real estate, see our guide to <a href=\"/use-cases/mcps-for-commercial-real-estate\">MCPs for commercial real estate</a>. This page is the hands-on recipe.</p>\n\n<h2>Setting Up the Two Claude MCP Connectors</h2>\n<h3>Apify MCP: The Scraper</h3>\n<p>Apify is a marketplace of pre-built scrapers you point at almost any site. Apify runs a hosted MCP server at mcp.apify.com, so Claude can search for a scraper, run it and read the results (per Apify's docs, December 2026). In this workflow, it is the piece that reads the LinkedIn post and pulls every commenter.</p>\n<h3>Apollo MCP: The Contact Database</h3>\n<p>Apollo is a B2B database of hundreds of millions of people, plus the tools to reach them. Apollo publishes an official MCP server at mcp.apollo.io/mcp (per Apollo's docs, December 2026). In this workflow, it matches each commenter to a verified work email. Matches cost Apollo credits, and what your plan includes varies, so check your account before a big run.</p>\n\n<h2>How to Get Emails From LinkedIn Commenters, Step by Step</h2>\n<ol>\n<li><strong>Pick the post.</strong> Grab the URL of a post that landed with your audience and hand it to Claude.</li>\n<li><strong>Pull the commenters.</strong> Claude pulls every commenter through Apify: name, comment, headline and profile URL.</li>\n<li><strong>Match in Apollo.</strong> Claude runs the list through Apollo for verified emails, matching in batches and counting credits as it goes.</li>\n<li><strong>Recover masked names.</strong> Names that come back masked get a recovery pass instead of getting dropped.</li>\n<li><strong>Export.</strong> Everything lands in a spreadsheet. No code.</li>\n</ol>\n<p>The full build, with the exact prompts and both connectors, is in the Studio lesson \"Week 33: Finding More Leads with Claude Cowork using Apify and Apollo.\"</p>\n\n<h2>Prompts to Run It</h2>\n<p>The lesson has the exact prompts. The two below are shorter examples of the same idea, so you can see the shape of the ask.</p>\n<pre class=\"prompt\"><code>Here is one of my LinkedIn posts: [post URL].\nUse Apify to pull every commenter: name, comment text, headline and profile URL.\nShow me the count before you do anything else.</code></pre>\n<pre class=\"prompt\"><code>Now match these commenters in Apollo for verified work emails.\nWork in batches, tell me how many Apollo credits each batch uses, and stop if the total passes [credit limit].\nIf a name comes back masked, try to recover it from the headline and profile before you drop it.\nExport the results to a spreadsheet with a column for why each person might be worth a call.</code></pre>\n\n<h2>A Worked Example From the Newsletter</h2>\n<p>Here is what one run produced, as reported in the July 14, 2026 issue: 78 commenters, 42 matched, 37 verified work emails, 42 Apollo credits.</p>\n<p>The numbers are only half of it. The run also flagged a commenter who runs sales at an AI-for-CRE startup. That was a partner conversation that would have been scrolled past otherwise. A good lead list does more than collect emails. It surfaces the two or three names worth a call this week.</p>\n\n<h2>LinkedIn Lead Generation Beyond Your Own Comments</h2>\n<p>The comments workflow is one recipe. The two connectors underneath it cover a lot more ground.</p>\n<p><strong>Apify, for CRE:</strong></p>\n<ul>\n<li><strong>Comp intel:</strong> scrape Apartments.com, Zillow or LoopNet for asking rents, concessions, unit mix and days on market in any submarket.</li>\n<li><strong>Competitor watch:</strong> pull Google Maps reviews and ratings on the properties you compete against.</li>\n<li><strong>Development pipeline:</strong> set a recurring scrape on permit and local government sites to catch new supply before it hits the market.</li>\n<li><strong>Prospect lists:</strong> company directories, conference attendee lists, any public site with names on it.</li>\n</ul>\n<p><strong>Apollo, for CRE:</strong></p>\n<ul>\n<li>Search by title, market and company size to build target lists: owners, principals, LPs, brokers at specific firms.</li>\n<li>Drop in a name, company or LinkedIn URL and get back a verified email and direct dial.</li>\n<li>Bulk-enrich a stale contact list or CRM export before a campaign instead of guessing.</li>\n<li>Watch job changes and new postings, then reach out when a firm is growing, not after.</li>\n</ul>\n<h3>Put Claude MCP Connectors on a Schedule</h3>\n<p>The part most people skip is scheduling. A one-time scrape is a report. A scheduled scrape is a market intel feed that updates itself. The permit scrape is the clearest case: run once, it tells you what was filed last month. Run every week, it tells you about new supply in your submarket while there is still time to act on it.</p>\n\n<h2>Limits and What to Check</h2>\n<ul class=\"checks\">\n<li><strong>Cap your credits.</strong> Apollo matches spend credits. Tell Claude a limit and have it count as it goes.</li>\n<li><strong>Check scraped prices and rents.</strong> Listing data on comp sites can be stale or incomplete. Spot-check before it goes in a memo.</li>\n</ul>\n\n<h2>How to Start</h2>\n<p>Pull your best post from the last 90 days and build your list. The full Week 33 lesson, with both connectors and the exact prompts, is inside <a href=\"https://creaistudio.com/#pricing\">CRE AI Studio</a>.</p>\n<p>When the target is a property, not a person, use <a href=\"/use-cases/how-to-find-out-who-owns-a-commercial-property\">how to find out who owns a commercial property</a>. For deal sourcing instead of people sourcing, the same kind of setup runs <a href=\"/use-cases/commercial-real-estate-prospecting-claude-cowork\">commercial real estate prospecting with Claude Cowork</a>.</p>\n"
 },
 {
  "slug": "commercial-real-estate-prospecting-claude-cowork",
  "titleTag": "Commercial Real Estate Prospecting With Claude | CRE AI Studio",
  "metaDescription": "Commercial real estate prospecting with Claude Cowork: a skill that learns your method, builds a lead dashboard and saves a weekly task to pull fresh targets.",
  "h1": "Commercial Real Estate Prospecting With Claude Cowork: A Weekly Pipeline Built on Your Own Method",
  "dek": "A Claude Cowork skill that asks how you prospect, finds the cheapest reliable sources for your market, shows you a dashboard of targets, then saves a weekly task so fresh leads show up without a new prompt.",
  "answerHtml": "<strong>TL;DR:</strong> Commercial real estate prospecting with Claude Cowork works best when Claude learns your method first. The Studio's prospecting skill asks what you target and how you find it, works out reliable and efficient sources, builds a dashboard of the first qualifying targets, then locks the pattern and prompts you to save a weekly task. Start with a small count, because tool calls can burn a lot of credits.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/commercial-real-estate-prospecting-claude-cowork",
  "ogImage": "https://creaistudio.com/use-cases-images/commercial-real-estate-prospecting-claude-cowork.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/commercial-real-estate-prospecting-claude-cowork.png",
  "ogImageAlt": "Diagram by Topher Stephenson: four-step commercial real estate prospecting pipeline in Claude Cowork. Step 1, onboard: tell Claude what you target and how you find it today. Step 2, find sources: Claude picks reliable, efficient sources to save credits. Step 3, review: the first qualifying targets land in a dashboard for you to check. Step 4, schedule: approve, lock the pattern and save a weekly lead-pull task. Caveat: tool calls can burn a lot of credits, so start with a small count and a cadence you will keep.",
  "imageCaption": "Diagram summarizing Topher Stephenson's Claude Cowork prospecting pipeline, adapted from the Jul 7, 2026 CRE AI Studio newsletter.",
  "ogDescription": "Teach Claude how you prospect once, approve the first batch, and get fresh CRE targets every week. Plus the credit trap to avoid.",
  "twitterDescription": "A Claude Cowork skill that turns your prospecting method into a weekly lead pull. Start small, check the dashboard, watch your usage.",
  "faqHeading": "FAQ: Commercial Real Estate Prospecting With Claude",
  "faq": [
   {
    "q": "How can I use AI for commercial real estate prospecting?",
    "a": "Give the AI your method, not a vague request. In Claude Cowork, the Studio's prospecting skill asks what properties you target and how you find them, works out where that intel lives online, builds a dashboard of the first qualifying targets, and after you approve, prompts you to save a weekly task that pulls fresh leads on a set count."
   },
   {
    "q": "Can Claude Cowork find properties for me to call on every week?",
    "a": "Yes. Claude Cowork supports scheduled tasks that run a saved prompt on a cadence you choose. The prospecting skill uses that: once you approve the first round of targets, it locks the pattern and prompts you to save a weekly task based on the number of leads you asked for during onboarding. Start small and raise the count once the results hold up."
   },
   {
    "q": "How do I keep AI prospecting from burning through my Claude usage?",
    "a": "Give Claude clear directions up front, start with a small weekly count, and pick a cadence you will act on. Ask it which sources need the browser and which it can read without one, since browser-heavy runs cost more. The skill is designed to find the most efficient route for your market so it burns as few credits as possible."
   },
   {
    "q": "How do I find commercial real estate leads from public records?",
    "a": "Start with the records your market already publishes, such as the county assessor, the recorder's deed index and local permit or violation data. Decide which signal matters to you, like a long hold period or an out-of-state owner. Then let a tool like Claude pull and cross-check those records on a schedule, and spot-check each batch before you call anyone."
   },
   {
    "q": "Is a Claude skill better than commercial real estate prospecting software?",
    "a": "It depends on your criteria. Prospecting software offers fixed filters over its own data. A skill builds a route around how you already prospect, using public sources in your market, which helps with niche criteria. The trade-off is that results depend on the quality of local sources and your directions, so you have to check the output."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/commercial-real-estate-prospecting-claude-cowork.png",
  "heroImageSrc": "/use-cases-images/commercial-real-estate-prospecting-claude-cowork.png",
  "author": "topher",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/turn-claude-cowork-into-your-prospecting-pipeline",
    "label": "Jul 7, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/turn-claude-cowork-into-your-prospecting-pipeline",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-07-07",
  "bylineDate": "Dec 4, 2026",
  "kicker": "AI Guide · Deal Sourcing",
  "kickerHref": "/use-cases/task/deal-sourcing",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 6,
  "tools": [
   "claude"
  ],
  "tasks": [
   "deal-sourcing",
   "brokerage"
  ],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    }
   ],
   "tasks": [
    {
     "key": "deal-sourcing",
     "name": "Deal Sourcing",
     "href": "/use-cases/task/deal-sourcing"
    },
    {
     "key": "brokerage",
     "name": "Brokerage",
     "href": "/use-cases/task/brokerage"
    }
   ]
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "how-to-find-out-who-owns-a-commercial-property",
   "claude-mcp-connectors-linkedin-lead-list-apify-apollo",
   "off-market-commercial-real-estate-ai-deal-sourcing"
  ],
  "featured": false,
  "primaryKeyword": "commercial real estate prospecting",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/commercial-real-estate-prospecting-claude-cowork#article",
   "headline": "Commercial Real Estate Prospecting With Claude Cowork: A Weekly Pipeline Built on Your Own Method",
   "description": "Commercial real estate prospecting with Claude Cowork: a skill that learns your method, builds a lead dashboard and saves a weekly task to pull fresh targets.",
   "articleSection": "AI Guides",
   "keywords": [
    "commercial real estate prospecting",
    "commercial real estate leads",
    "how to find commercial real estate leads",
    "commercial real estate prospecting software",
    "real estate prospecting tools",
    "claude cowork scheduled tasks",
    "claude cowork skill",
    "deal sourcing"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/commercial-real-estate-prospecting-claude-cowork.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/commercial-real-estate-prospecting-claude-cowork",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/commercial-real-estate-prospecting-claude-cowork",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "Turn Claude CoWork Into Your Prospecting Pipeline",
     "url": "https://creaistudio.beehiiv.com/p/turn-claude-cowork-into-your-prospecting-pipeline",
     "datePublished": "2026-07-07",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/commercial-real-estate-prospecting-claude-cowork#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "How can I use AI for commercial real estate prospecting?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Give the AI your method, not a vague request. In Claude Cowork, the Studio's prospecting skill asks what properties you target and how you find them, works out where that intel lives online, builds a dashboard of the first qualifying targets, and after you approve, prompts you to save a weekly task that pulls fresh leads on a set count."
     }
    },
    {
     "@type": "Question",
     "name": "Can Claude Cowork find properties for me to call on every week?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes. Claude Cowork supports scheduled tasks that run a saved prompt on a cadence you choose. The prospecting skill uses that: once you approve the first round of targets, it locks the pattern and prompts you to save a weekly task based on the number of leads you asked for during onboarding. Start small and raise the count once the results hold up."
     }
    },
    {
     "@type": "Question",
     "name": "How do I keep AI prospecting from burning through my Claude usage?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Give Claude clear directions up front, start with a small weekly count, and pick a cadence you will act on. Ask it which sources need the browser and which it can read without one, since browser-heavy runs cost more. The skill is designed to find the most efficient route for your market so it burns as few credits as possible."
     }
    },
    {
     "@type": "Question",
     "name": "How do I find commercial real estate leads from public records?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Start with the records your market already publishes, such as the county assessor, the recorder's deed index and local permit or violation data. Decide which signal matters to you, like a long hold period or an out-of-state owner. Then let a tool like Claude pull and cross-check those records on a schedule, and spot-check each batch before you call anyone."
     }
    },
    {
     "@type": "Question",
     "name": "Is a Claude skill better than commercial real estate prospecting software?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "It depends on your criteria. Prospecting software offers fixed filters over its own data. A skill builds a route around how you already prospect, using public sources in your market, which helps with niche criteria. The trade-off is that results depend on the quality of local sources and your directions, so you have to check the output."
     }
    }
   ]
  },
  "bodyHtml": "<h2>Why Commercial Real Estate Prospecting Is Hard to Automate</h2>\n<p>Claude Cowork can find the properties you should be calling on. The catch is that no two people prospect the same way. The way CRE professionals prospect and source deals is all over the map, literally. An industrial broker in one county works from different records than a multifamily investor three states away, and a retail leasing rep cares about different signals than either of them.</p>\n<p>So a generic \"find me leads\" prompt does not get you far. The market you work in and how you identify opportunities changes how Claude can help, and you need to customize it to work for you. That is why we built a skill for it instead of a prompt: it learns your method first, then repeats it on a schedule.</p>\n<p>This guide walks through how the skill works, what to tell it on day one, where it can go wrong, and how to keep it from eating your usage.</p>\n\n<h2>How to Set Up Commercial Real Estate Prospecting in Claude Cowork</h2>\n<p>The skill runs in four steps. The first three happen once. The fourth is the part that keeps paying you back every week.</p>\n<h3>Step 1: Answer the Onboarding Questions</h3>\n<p>The first time you call the skill, Claude asks onboarding questions to identify the properties you are targeting and how you find them today. The more intel you give it here, the less it will need to work to figure things out on its own. If you already know which county site, permit portal or listing source you check every Monday, say so.</p>\n<h3>Step 2: Let Claude Find Reliable, Efficient Sources</h3>\n<p>Claude then runs through online data to work out where it can find the properties and intel you described, how it can gather them reliably, and how to do it efficiently. Efficiency matters here because every extra page and tool call burns credits. The goal of this step is a repeatable route that uses as little of your usage as possible.</p>\n<h3>Step 3: Review the First Round in a Dashboard</h3>\n<p>It pulls the first round of qualifying targets and builds you an easy-to-read dashboard with the intel. This is your quality check. Open a few records, confirm they match what you asked for, and tell Claude what to drop or tighten before anything becomes routine.</p>\n<h3>Step 4: Lock the Pattern and Schedule Commercial Real Estate Prospecting Every Week</h3>\n<p>Once you approve, the skill locks the pattern and prompts you to save a task that pulls fresh property leads every week, based on how many you asked for during onboarding. Saved tasks are a standard Claude Cowork feature: a scheduled task runs a saved prompt on the cadence you set, and you manage it from the Scheduled area of Cowork (per Claude's help center, December 2026). Start small and prove out the process before you raise the count.</p>\n\n<h2>Prompts to Start the Prospecting Skill</h2>\n<p>The skill asks its own questions, so you do not need a long prompt. What helps is a first message that already answers most of them. The newsletter did not publish a prompt for this skill, so the two below are examples of the kind of detail that saves Claude work. Swap in your own market and criteria.</p>\n<pre class=\"prompt\"><code>Run the prospecting skill.\nI'm an industrial broker covering [county, state].\nI want owner-occupied and investor-owned buildings between [size range] SF that the same owner has held for [X]+ years.\nToday I find these by searching the county assessor and checking [source you already use].\nStart with 10 targets a week.</code></pre>\n<pre class=\"prompt\"><code>Before you pull anything, tell me which sources you plan to use for each piece of intel, which ones need the browser, and which ones you can read without it.\nPick the route that uses the least of my usage.</code></pre>\n<p>The second prompt is worth sending even if the skill would do this anyway. It makes Claude show its plan, and you can catch an expensive route before it runs every week.</p>\n\n<h2>A Worked Example: What Good Onboarding Answers Look Like</h2>\n<p>Here is an illustration, not a real run. Picture a broker who sells small-bay industrial in one county. Weak onboarding answers sound like \"industrial owners in my area.\" Strong ones sound like this:</p>\n<ul>\n<li><strong>Market:</strong> one named county, not a metro.</li>\n<li><strong>Property:</strong> industrial, with a size range and a building age range.</li>\n<li><strong>Signal:</strong> long hold period on the deed, out-of-state tax-bill address, or both.</li>\n<li><strong>Where you look today:</strong> the county assessor search and the recorder's deed index.</li>\n<li><strong>Volume:</strong> 10 new targets a week, delivered Monday morning.</li>\n</ul>\n<p>With answers like that, Claude spends its effort pulling records instead of guessing what you meant. When the first dashboard comes back, the broker checks five rows by hand, cuts anything outside the size range, and only then approves the weekly task.</p>\n\n<h2>Commercial Real Estate Prospecting Software vs a Skill You Own</h2>\n<p>Prospecting software gives you a fixed set of filters over someone else's data. A skill works the other way around: it starts from how you already prospect and builds the route to fit, using public sources it can reach for your market. That makes it a better fit for niche criteria a vendor never built a filter for. It also means the output is only as good as the sources in your market and the directions you give it, which is the trade-off covered next.</p>\n\n<h2>Limits: The Credit Problem Nobody Wants to Say Out Loud</h2>\n<p>Claude can call a variety of tools that let it scour the internet for property intel. It can also burn a ton of credits in the process. Set it up with proper directions along with a cadence you will actually follow, and you can build a system that works without maxing out your usage.</p>\n<ul class=\"checks\">\n<li><strong>Start with a small weekly count.</strong> Prove the process on a handful of leads before you scale it.</li>\n<li><strong>Pick a cadence you will act on.</strong> A weekly list you never call is wasted usage.</li>\n<li><strong>Check the route.</strong> Ask which sources need the browser. Browser-heavy runs cost more.</li>\n<li><strong>Spot-check every dashboard.</strong> Public records go stale, and a scheduled run repeats any mistake it was approved with.</li>\n<li><strong>Re-approve when your criteria change.</strong> A new asset class or market is a new pattern, not a tweak.</li>\n</ul>\n\n<h2>How to Start</h2>\n<p>Grab the skill in <a href=\"https://creaistudio.com/#pricing\">CRE AI Studio</a> and try it on one market with a small weekly count. If Claude skills are new to you, the Studio's tutorials cover how to install and run one.</p>\n<p>Once the pipeline hands you a target, the next job is finding the decision-maker behind it. We cover that step by step in <a href=\"/use-cases/how-to-find-out-who-owns-a-commercial-property\">how to find out who owns a commercial property</a>. Prefer people-first prospecting? See how to <a href=\"/use-cases/claude-mcp-connectors-linkedin-lead-list-apify-apollo\">turn a LinkedIn post into a verified lead list with Claude MCP connectors</a>. For sourcing deals that never hit the market, read <a href=\"/use-cases/off-market-commercial-real-estate-ai-deal-sourcing\">our off-market deal sourcing guide</a>.</p>\n"
 },
 {
  "slug": "claude-writing-style-voice-md",
  "titleTag": "Claude Writing Style: Build a voice.md File | CRE AI Studio",
  "metaDescription": "Set your Claude writing style with a voice.md file built from your own emails, LinkedIn posts and recorded talks, so drafts sound like you, not like AI.",
  "h1": "Claude Writing Style That Sounds Like You: How to Build a voice.md File",
  "dek": "Most people use AI to write for them, and it reads like them writing with AI. A voice.md file fixes that: Claude studies your real emails, posts and recorded talks, writes down your patterns, and reads that file before every draft.",
  "answerHtml": "<strong>TL;DR:</strong> To get a Claude writing style that sounds like you, build a voice.md file: point Claude at your last 10 emails, your last 10 LinkedIn posts and a podcast or video clip of you speaking, and have it write down how you open, argue, phrase and close. The file sits next to your CLAUDE.md, and Claude reads it before it writes anything. It takes about 20 minutes to build.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/claude-writing-style-voice-md",
  "ogImage": "https://creaistudio.com/use-cases-images/claude-writing-style-voice-md.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/claude-writing-style-voice-md.png",
  "ogImageAlt": "Diagram titled Claude writing style: build a voice.md, by Jonathan Buckelew, showing four steps. Step 1, Samples: last 10 emails, last 10 LinkedIn posts and one clip of you speaking. Step 2, Patterns: Claude pulls how you open, argue, phrase and close. Step 3, voice.md: saved next to CLAUDE.md and read before every draft. Step 4, Edit: cut lines that aren't you and run the voice test on drafts. The takeaway reads: about 20 minutes to build, and drafts start sounding like you, not like AI.",
  "imageCaption": "Diagram summarizing Jonathan's voice.md method, adapted from the Jul 2, 2026 CRE AI Studio newsletter.",
  "ogDescription": "Stop rewriting every AI draft. A voice.md file teaches Claude your openings, phrases and sign-offs from your own emails and posts, in about 20 minutes.",
  "twitterDescription": "Your AI drafts sound like AI because Claude has never read you. Feed it 10 emails, 10 posts and one recording, and let it write your voice.md.",
  "faqHeading": "FAQ: Claude Writing Style and voice.md",
  "faq": [
   {
    "q": "How do I change my Claude writing style to sound like me?",
    "a": "Give Claude real samples of your writing and speaking, and have it extract your patterns into a voice.md file. Use your last 10 emails, your last 10 LinkedIn posts and a podcast or video clip of you talking. Keep the file next to your CLAUDE.md and tell Claude to read it before it drafts anything. Then edit the file until drafts pass your own read."
   },
   {
    "q": "What is a voice.md file?",
    "a": "voice.md is a plain text file that describes how you write: your persona, a one-sentence voice test, how you open emails and posts, the structural moves you repeat, recurring phrases with direct quotes, how you close, what you never do, a channel-by-channel reference table and what your voice is not. Claude reads it before writing so drafts match you."
   },
   {
    "q": "What writing samples should I give Claude?",
    "a": "Use recent, real samples across channels: your last 10 emails, your last 10 LinkedIn posts, and a podcast or video clip of you speaking. The mix matters. Emails show how you handle clients and partners, posts show how you make an argument, and a recording captures phrases you use out loud but rarely type. Skip anything someone else drafted for you."
   },
   {
    "q": "Where does voice.md go relative to CLAUDE.md?",
    "a": "It sits next to CLAUDE.md in the same workspace folder. CLAUDE.md holds your identity, preferences and always/never rules. voice.md holds how you sound. Add a line to your instructions telling Claude to read voice.md before writing anything, so every email, post or memo draft starts from your patterns instead of Claude's defaults."
   },
   {
    "q": "How do I make AI sound more human in client emails?",
    "a": "Start with a voice.md built from your own sent emails so Claude copies your openings, phrasing and sign-offs. Then add a list of AI tells to avoid, such as em-dashes and stock phrases. Run the one-sentence voice test from your voice.md on every draft, and edit the file whenever a draft says something you never would."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/claude-writing-style-voice-md.png",
  "heroImageSrc": "/use-cases-images/claude-writing-style-voice-md.png",
  "author": "jonathan",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/voice-md-make-ai-actually-sound-like-you",
    "label": "Jul 2, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/voice-md-make-ai-actually-sound-like-you",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-07-02",
  "bylineDate": "Dec 4, 2026",
  "kicker": "AI Guide · Claude",
  "kickerHref": "/use-cases/tool/claude",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 5,
  "tools": [
   "claude"
  ],
  "tasks": [],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    }
   ],
   "tasks": []
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "how-to-set-up-claude-cowork-claude-md",
   "ai-prompt-framework-commercial-real-estate",
   "ai-chief-of-staff-cre-brokerage-claude"
  ],
  "featured": false,
  "primaryKeyword": "claude writing style",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/claude-writing-style-voice-md#article",
   "headline": "Claude Writing Style That Sounds Like You: How to Build a voice.md File",
   "description": "Set your Claude writing style with a voice.md file built from your own emails, LinkedIn posts and recorded talks, so drafts sound like you, not like AI.",
   "articleSection": "AI Guides",
   "keywords": [
    "claude writing style",
    "voice.md",
    "how to make ai sound more human",
    "train claude to write like me",
    "how to make ai write like you",
    "claude style guide",
    "ai writing style guide",
    "claude cowork"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/claude-writing-style-voice-md.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/claude-writing-style-voice-md",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/claude-writing-style-voice-md",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "Voice.md: Make AI Actually Sound Like You",
     "url": "https://creaistudio.beehiiv.com/p/voice-md-make-ai-actually-sound-like-you",
     "datePublished": "2026-07-02",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/claude-writing-style-voice-md#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "How do I change my Claude writing style to sound like me?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Give Claude real samples of your writing and speaking, and have it extract your patterns into a voice.md file. Use your last 10 emails, your last 10 LinkedIn posts and a podcast or video clip of you talking. Keep the file next to your CLAUDE.md and tell Claude to read it before it drafts anything. Then edit the file until drafts pass your own read."
     }
    },
    {
     "@type": "Question",
     "name": "What is a voice.md file?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "voice.md is a plain text file that describes how you write: your persona, a one-sentence voice test, how you open emails and posts, the structural moves you repeat, recurring phrases with direct quotes, how you close, what you never do, a channel-by-channel reference table and what your voice is not. Claude reads it before writing so drafts match you."
     }
    },
    {
     "@type": "Question",
     "name": "What writing samples should I give Claude?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Use recent, real samples across channels: your last 10 emails, your last 10 LinkedIn posts, and a podcast or video clip of you speaking. The mix matters. Emails show how you handle clients and partners, posts show how you make an argument, and a recording captures phrases you use out loud but rarely type. Skip anything someone else drafted for you."
     }
    },
    {
     "@type": "Question",
     "name": "Where does voice.md go relative to CLAUDE.md?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "It sits next to CLAUDE.md in the same workspace folder. CLAUDE.md holds your identity, preferences and always/never rules. voice.md holds how you sound. Add a line to your instructions telling Claude to read voice.md before writing anything, so every email, post or memo draft starts from your patterns instead of Claude's defaults."
     }
    },
    {
     "@type": "Question",
     "name": "How do I make AI sound more human in client emails?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Start with a voice.md built from your own sent emails so Claude copies your openings, phrasing and sign-offs. Then add a list of AI tells to avoid, such as em-dashes and stock phrases. Run the one-sentence voice test from your voice.md on every draft, and edit the file whenever a draft says something you never would."
     }
    }
   ]
  },
  "bodyHtml": "<p>Most people are using AI to write for them. The problem is it sounds like them... writing with AI. Every draft needs a rewrite because the openings, the transitions and the sign-off belong to nobody.</p>\n<p>A voice.md file fixes that. I built one live in our June 2026 Studio lesson. Here is how it works and how to build yours.</p>\n\n<h2>Why the Default Claude Writing Style Sounds Like AI</h2>\n<p>Claude already knows a lot about you if you've set up a CLAUDE.md and a memory.md (we cover both in <a href=\"/use-cases/how-to-set-up-claude-cowork-claude-md\">how to set up Claude Cowork</a>). Knowing you is different from sounding like you. Without samples of how you actually write and talk, Claude falls back on a default style that is clean, polite and generic. For a broker writing to a long-time client or an asset manager writing to LPs, generic is a problem. People can tell.</p>\n\n<h2>How to Set Your Claude Writing Style With voice.md</h2>\n<h3>Step 1: Gather Your Samples</h3>\n<p>Point Claude at three sources:</p>\n<ul>\n<li>Your last 10 emails.</li>\n<li>Your last 10 LinkedIn posts.</li>\n<li>A podcast or video clip featuring you speaking.</li>\n</ul>\n<p>Don't skip the spoken clip. It catches the phrases you use out loud and rarely type.</p>\n\n<h3>Step 2: Let Claude Read Everything and Pull Your Patterns</h3>\n<p>Claude reads all of it and pulls out your patterns: how you open, how you build an argument, what phrases you come back to and how you close.</p>\n\n<h3>Step 3: Have Claude Write Down Your Claude Writing Style in voice.md</h3>\n<p>Then it writes the voice.md file. That file sits next to your CLAUDE.md. Every time you ask Claude to write something, it reads the voice.md first. Claude goes from sounding like a robot to drafting correspondence, arguments and content in a way that actually sounds like you.</p>\n<p>The full prompt and tutorial are in the Studio Prompt Library. If you want to try the idea today, this shorter starter prompt gets you a first version:</p>\n<pre class=\"prompt\"><code>I want you to write a voice.md file that captures how I write and speak, so you can match it whenever you draft for me.\n\nRead the samples in the Voice Samples folder: my last 10 emails, my last 10 LinkedIn posts, and the transcript of a podcast I was on.\n\nPull out my patterns: how I open, how I build an argument, phrases I repeat (quote them directly), how I close, and what I never do. Include a one-sentence test I can run on any draft and a quick-reference table by channel (email, LinkedIn, longer pieces).\n\nSave it as voice.md next to my CLAUDE.md. Then ask me three questions about anything you weren't sure of.</code></pre>\n\n<h2>What a voice.md File Captures</h2>\n<p>A good voice.md covers eight things:</p>\n<ul>\n<li><strong>Your persona:</strong> who you are on the page and what gives you authority.</li>\n<li><strong>A one-sentence voice test</strong> you can run on any draft.</li>\n<li><strong>Your opening patterns</strong> across email, LinkedIn and longer pieces.</li>\n<li><strong>2-3 structural moves you repeat.</strong> You probably don't know what yours are until Claude names them.</li>\n<li><strong>Recurring phrases and rhythms</strong>, with direct quotes from your own writing.</li>\n<li><strong>How you close</strong> and what you never do.</li>\n<li><strong>A channel-by-channel quick reference table.</strong></li>\n<li><strong>What your voice is not.</strong></li>\n</ul>\n\n<h3>voice.md vs a Claude Style Guide in CLAUDE.md</h3>\n<p>You could cram style notes into CLAUDE.md, and a line like \"keep it short\" belongs there. But a real style guide with quotes, openings and a channel table gets long, and CLAUDE.md should stay tight. Keeping voice in its own file means you can edit it without touching your rules, and you can tell Claude to load it only when it's writing.</p>\n\n<h2>A Worked Example: A Broker's Follow-Up Email</h2>\n<p>Say you're a broker following up with an owner after a tour of their industrial building. Without voice.md, Claude gives you \"I hope this email finds you well\" and three paragraphs of polite filler. With it, the same request starts the way you start (maybe straight into the point), uses the phrase you always use to ask for the next meeting and signs off the way you do. Ask for the draft like this:</p>\n<pre class=\"prompt\"><code>Read voice.md, then draft a follow-up to the owner of the Elm Street warehouse after yesterday's tour. Two points: the tenant interest we discussed and a time next week to review pricing. Run the voice test from voice.md on the draft before you show me.</code></pre>\n<p>If you already lean on Claude for admin and correspondence, like the setup in our <a href=\"/use-cases/ai-chief-of-staff-cre-brokerage-claude\">AI chief of staff for a CRE brokerage</a>, voice.md is what makes those drafts sendable. The same goes for tenant-facing emails like the ones in our <a href=\"/use-cases/lease-renewal-workflow-ai-one-word-reply\">lease renewal workflow</a>.</p>\n\n<h2>How to Make AI Sound More Human: Check the First Drafts</h2>\n<p>First passes of the file are rarely complete. When I built mine live, the first voice.md still had em-dashes in it and a \"let me paint the picture\" line that did not sound like me at all. Read the file, cut what isn't you and add what's missing.</p>\n<p>In the same lesson I paired voice.md with a second file, anti-ai-writing.md, built from Wikipedia's <a href=\"https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing\">Signs of AI writing</a> page. voice.md tells Claude how you sound. The anti-AI file tells it which default AI habits to avoid. Together they do more than either one alone.</p>\n\n<h2>Limits and What to Check</h2>\n<ul class=\"checks\">\n<li>Read the voice.md before you use it. Delete any line you'd never say.</li>\n<li>Use samples you actually wrote. Emails an assistant drafted will teach Claude someone else's voice.</li>\n<li>Strip client names, deal terms and personal details from samples you don't need Claude to keep.</li>\n<li>Run the one-sentence voice test on every draft that goes to a client, an investor or LinkedIn.</li>\n<li>Update the file when your role or audience changes. A voice built for LP letters won't fit cold outreach.</li>\n</ul>\n\n<h2>How to Start</h2>\n<p>It takes about 20 minutes to build. When we published this in July 2026, it worked in Claude Cowork on Sonnet 4.6 at medium effort, or in any Claude chat with your samples pasted in. Newer models have shipped since, so use whatever your setup defaults to (our <a href=\"/use-cases/claude-effort-level-test-prompt\">Claude effort level test</a> helps you pick the setting). voice.md is one file in a bigger setup that starts with CLAUDE.md and memory.md.</p>\n<p>If you're tired of drafting with AI only to feel like you need to rewrite the entire piece yourself, start here. The full prompt and step-by-step tutorial are in <a href=\"https://creaistudio.com/#pricing\">CRE AI Studio</a>.</p>"
 },
 {
  "slug": "ai-agent-vs-workflow-claude-skills-cre",
  "titleTag": "AI Agent vs Workflow: Skill or Automation? | CRE AI Studio",
  "metaDescription": "AI agent vs workflow for CRE: when to run a Claude skill you sit next to and when to build a Zapier automation that runs on a trigger, with two deal examples.",
  "h1": "AI Agent vs Workflow: When a Claude Skill Beats an Automation in CRE (and When It Doesn't)",
  "dek": "Claude skills and automated workflows both take work off your plate. One thinks with you in the room, the other runs on a trigger without you. Here's how to pick, using underwriting and deal tracking as the test cases.",
  "answerHtml": "<strong>TL;DR:</strong> The AI agent vs workflow choice comes down to one question: does the job need judgment, or does it just need to happen? Run judgment work, like building an underwriting model from deal docs, as a Claude skill you sit next to. Build routine, trigger-based jobs, like logging every new OM into your deal tracker, as an automated workflow in a tool like Zapier that calls AI only for the steps that need it.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/ai-agent-vs-workflow-claude-skills-cre",
  "ogImage": "https://creaistudio.com/use-cases-images/ai-agent-vs-workflow-claude-skills-cre.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/ai-agent-vs-workflow-claude-skills-cre.png",
  "ogImageAlt": "Diagram by Topher Stephenson: five-step decision guide for AI agent vs workflow. Step 1, name the job: what has to happen and what starts it. Step 2, if it needs judgment, varied inputs or your sign-off, build a Claude skill. Step 3, if it is fixed steps on a trigger, build an automated workflow. Step 4, the workflow calls AI only for the steps that need it, such as extracting fields or drafting a summary. Step 5, if you are not sure, start with the skill and automate it once you are tired of running it by hand.",
  "imageCaption": "Diagram summarizing Topher Stephenson's skill vs automation test, adapted from the Jun 23, 2026 CRE AI Studio newsletter.",
  "ogDescription": "Skill or automation? Underwriting from deal docs wants a Claude skill. Logging every new OM into a deal tracker wants a workflow. A five-question test for CRE teams.",
  "twitterDescription": "Claude skills think with you in the room. Workflows run on a trigger and pay for AI only where needed. How CRE pros decide which one a task deserves.",
  "faqHeading": "FAQ: AI agent vs workflow",
  "faq": [
   {
    "q": "AI agent vs workflow: what is the difference?",
    "a": "An AI agent, like Claude running a skill, reads your instructions, interprets them and decides the next step on its own. A workflow follows fixed steps you set in advance, starts from a trigger such as a new email or file, and only calls AI for the steps that need it. Agents suit judgment work. Workflows suit routine jobs you want done the same way every time."
   },
   {
    "q": "Should I use a Claude skill or a Zapier automation for my deal pipeline?",
    "a": "Split it by job. Use a Claude skill for work that needs judgment and back-and-forth, like building an underwriting model from deal documents. Use a Zapier workflow for the routine part, like pulling the same fields from every new OM, checking the buy box, adding the deal to your database and emailing your team a summary. Many pipelines end up using both."
   },
   {
    "q": "Can a Claude skill run automatically without me?",
    "a": "Partly. Claude Cowork can run a scheduled task hourly, daily, weekly or on weekdays, so time-based work can run on its own. A skill has no way to react the moment something happens in another tool, like an OM landing in your inbox. For event-triggered jobs, an automation platform such as Zapier is the better fit."
   },
   {
    "q": "Is it cheaper to run AI in a workflow than in a Claude skill?",
    "a": "For high-volume work, usually yes. Every time you call a skill, the AI re-reads and re-interprets the whole set of instructions, including steps that need no thinking. A workflow runs the fixed steps itself and pays for AI only on the steps where you placed it, like extracting fields or drafting a summary. On occasional tasks the difference is too small to notice."
   },
   {
    "q": "What happened to Relay.app?",
    "a": "Relay.app, an AI workflow automation tool that was popular with CRE AI Studio members, announced in July 2026 that it was shutting down. Free accounts stopped working on August 15, 2026 and paid accounts on September 14, 2026. Zapier is the other platform we recommended for building CRE automations in our June 2026 newsletter."
   },
   {
    "q": "Which CRE tasks should be automated and which need a human?",
    "a": "Automate tasks with the same inputs and steps every time and a clear trigger, like OM intake or deal logging. Keep a human in the loop on tasks with varied inputs, a costly downside or something going out under your name, like underwriting or critical dates from a P&S. If a wrong answer could cost you the deal, review it before it moves."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/ai-agent-vs-workflow-claude-skills-cre.png",
  "heroImageSrc": "/use-cases-images/ai-agent-vs-workflow-claude-skills-cre.png",
  "author": "topher",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/do-you-need-a-skill-or-an-automation",
    "label": "Jun 23, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/do-you-need-a-skill-or-an-automation",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-06-23",
  "bylineDate": "Dec 4, 2026",
  "kicker": "AI Guide · Claude",
  "kickerHref": "/use-cases/tool/claude",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 9,
  "tools": [
   "claude",
   "zapier"
  ],
  "tasks": [
   "underwriting",
   "deal-sourcing"
  ],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    }
   ],
   "tasks": [
    {
     "key": "underwriting",
     "name": "Underwriting",
     "href": "/use-cases/task/underwriting"
    },
    {
     "key": "deal-sourcing",
     "name": "Deal Sourcing",
     "href": "/use-cases/task/deal-sourcing"
    }
   ]
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "how-to-create-a-claude-skill-for-teams",
   "offering-memorandum-review-two-claude-agents",
   "property-management-automation-n8n-claude-maintenance"
  ],
  "featured": false,
  "primaryKeyword": "ai agent vs workflow",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/ai-agent-vs-workflow-claude-skills-cre#article",
   "headline": "AI Agent vs Workflow: When a Claude Skill Beats an Automation in CRE (and When It Doesn't)",
   "description": "AI agent vs workflow for CRE: when to run a Claude skill you sit next to and when to build a Zapier automation that runs on a trigger, with two deal examples.",
   "articleSection": "AI Guides",
   "keywords": [
    "ai agent vs workflow",
    "claude skills vs workflows",
    "skills vs automations",
    "ai agent vs automation",
    "claude skills",
    "zapier",
    "workflow automation",
    "commercial real estate ai"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/ai-agent-vs-workflow-claude-skills-cre.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/ai-agent-vs-workflow-claude-skills-cre",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/ai-agent-vs-workflow-claude-skills-cre",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "Claude Skills for CRE vs. Automations: Which Do You Need?",
     "url": "https://creaistudio.beehiiv.com/p/do-you-need-a-skill-or-an-automation",
     "datePublished": "2026-06-23",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/ai-agent-vs-workflow-claude-skills-cre#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "AI agent vs workflow: what is the difference?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "An AI agent, like Claude running a skill, reads your instructions, interprets them and decides the next step on its own. A workflow follows fixed steps you set in advance, starts from a trigger such as a new email or file, and only calls AI for the steps that need it. Agents suit judgment work. Workflows suit routine jobs you want done the same way every time."
     }
    },
    {
     "@type": "Question",
     "name": "Should I use a Claude skill or a Zapier automation for my deal pipeline?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Split it by job. Use a Claude skill for work that needs judgment and back-and-forth, like building an underwriting model from deal documents. Use a Zapier workflow for the routine part, like pulling the same fields from every new OM, checking the buy box, adding the deal to your database and emailing your team a summary. Many pipelines end up using both."
     }
    },
    {
     "@type": "Question",
     "name": "Can a Claude skill run automatically without me?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Partly. Claude Cowork can run a scheduled task hourly, daily, weekly or on weekdays, so time-based work can run on its own. A skill has no way to react the moment something happens in another tool, like an OM landing in your inbox. For event-triggered jobs, an automation platform such as Zapier is the better fit."
     }
    },
    {
     "@type": "Question",
     "name": "Is it cheaper to run AI in a workflow than in a Claude skill?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "For high-volume work, usually yes. Every time you call a skill, the AI re-reads and re-interprets the whole set of instructions, including steps that need no thinking. A workflow runs the fixed steps itself and pays for AI only on the steps where you placed it, like extracting fields or drafting a summary. On occasional tasks the difference is too small to notice."
     }
    },
    {
     "@type": "Question",
     "name": "What happened to Relay.app?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Relay.app, an AI workflow automation tool that was popular with CRE AI Studio members, announced in July 2026 that it was shutting down. Free accounts stopped working on August 15, 2026 and paid accounts on September 14, 2026. Zapier is the other platform we recommended for building CRE automations in our June 2026 newsletter."
     }
    },
    {
     "@type": "Question",
     "name": "Which CRE tasks should be automated and which need a human?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Automate tasks with the same inputs and steps every time and a clear trigger, like OM intake or deal logging. Keep a human in the loop on tasks with varied inputs, a costly downside or something going out under your name, like underwriting or critical dates from a P&S. If a wrong answer could cost you the deal, review it before it moves."
     }
    }
   ]
  },
  "bodyHtml": "<p>Most CRE pros who get good at AI hit the same fork. You have a task AI handles well, and you want it off your plate for good. Do you package it as a Claude skill, or do you build an automated workflow that runs without you? I build both for CRE AI Studio members, and the wrong pick costs you either time (a skill you keep babysitting) or money and accuracy (an automation making calls it shouldn't).</p>\n<h2>What Is the Difference Between a Claude Skill and an Automated Workflow?</h2>\n<p>A <strong>skill</strong> is a set of instructions you package up so your AI tool can run a task, or a multi-step process, just by calling the skill. A skill can build documents from templates, find and read the files you point it to, and tap into your other tools through MCP connectors. When we wrote about this in June 2026, skills already worked in Claude, the business tiers of ChatGPT and Google Gemini's developer tools. OpenAI's help center now lists skills for eligible ChatGPT Business, Enterprise, Healthcare and Edu users.</p>\n<p>An <strong>automated workflow</strong> is a step-by-step process built in an automation platform like Zapier. Something happening in a tool you already use (a new email, a file landing in a folder) triggers it, and it runs the same steps every time. Instead of AI running the whole show, the workflow patches AI in only for the steps where it's actually needed, like reading a document or drafting a summary.</p>\n<table>\n<thead><tr><th></th><th>Claude skill</th><th>Automated workflow</th></tr></thead>\n<tbody>\n<tr><td>Who starts it</td><td>You call it (or schedule it)</td><td>A trigger in another tool</td></tr>\n<tr><td>Who decides the steps</td><td>AI interprets your instructions</td><td>You fixed them when you built it</td></tr>\n<tr><td>Where AI does the work</td><td>The whole process</td><td>Only the steps that need it</td></tr>\n<tr><td>Best for</td><td>Judgment, varied inputs, back-and-forth edits</td><td>Routine, tedious jobs you want done the same way every time</td></tr>\n<tr><td>CRE example</td><td>Building an underwriting model from deal docs</td><td>Logging every new OM into your deal tracker</td></tr>\n</tbody>\n</table>\n<h2>AI Agent vs Workflow: Three Signs a Skill Is the Wrong Tool</h2>\n<p>Calling a skill turns Claude into an agent: it reads your instructions, makes inferences and decides where to go next. That's the right setup for a lot of CRE work, and the wrong one for some of it. Three things push a job toward a workflow.</p>\n<h3>Skills Work Best When You're Sitting Next to Them</h3>\n<p>Typically you're the one telling AI to run the skill. That's perfect if you spend your day in Claude, especially when you'll go back and forth with AI to edit the final output. The exception is time-based work: Claude Cowork can run a scheduled task hourly, daily, weekly or on weekdays. But if the job should kick off when something happens (an email arrives, a file lands) rather than at a set time, a skill isn't the best fit.</p>\n<h3>AI Agent vs Workflow: Who Is Driving the Bus?</h3>\n<p>When you call a skill, AI doesn't just follow your instructions. It interprets them. That's great when the job needs judgment. It's a problem when you need the exact same steps in a long process to run the same way every time, and it's overkill when the job barely needs judgment at all.</p>\n<h3>The Cost Adds Up on Every Run</h3>\n<p>Every time you call a skill, AI re-reads and re-interprets the whole set of instructions from scratch, even the steps that don't need any real thinking. On something you run once in a while, you'll never feel it. Run it every day, or hundreds of times a month, and you're paying full price for AI to think hard on parts that don't need it. A workflow only pays for AI on the steps where you put it.</p>\n<h2>AI Agent vs Workflow in Two CRE Examples</h2>\n<h3>Underwriting From Deal Docs: Build a Skill</h3>\n<p>You have a set of deal documents. You hand them to Claude and run your underwriting skill. It analyzes the documents, pulls out the relevant information and builds your underwriting model. You need AI thinking through most of the process, the documents won't always be the same so it has to use judgment, and you'll want to work with AI to finesse the model before it's finished. It's fine that it only runs with you in the room.</p>\n<h3>Deal Tracking When a New OM Lands: Build a Workflow</h3>\n<p>The workflow version looks like this:</p>\n<ol>\n<li>An OM lands in the platform where you already store them. That's the trigger. Nobody hands it to AI.</li>\n<li>AI extracts the same fields from every OM.</li>\n<li>AI runs a quick check against your buy box.</li>\n<li>The workflow adds the deal to your active deal database.</li>\n<li>Your team gets an email with the deal summary.</li>\n</ol>\n<p>You don't need AI making judgment calls or deciding what's relevant. You want the same information pulled and the same steps followed every time. One job involves judgment, iteration and working back and forth with AI. The other runs on autopilot without anyone asking AI to do anything. For the judgment side of an OM, see this <a href=\"/use-cases/offering-memorandum-review-two-claude-agents\">OM review setup with two Claude agents and a human check</a>.</p>\n<h2>The Grey Area: Critical Dates</h2>\n<p>Some jobs could go either way. In June 2026 we released our Critical Dates Watchdog skill: feed Claude a P&amp;S, it extracts the critical dates, runs a second pass to verify them, and adds them to your calendar after it checks in with you to confirm.</p>\n<p>A workflow could do that job. A signed P&amp;S hits your inbox, AI pulls the dates, the invites go out. But you probably don't want that. You want eyes on the dates first, you may skip reminders on a few of them, and you'll want to decide who's on the invites. It isn't creative work. A wrong date is just too expensive to let fly unchecked, so we built it as a skill. The more a job leans on your judgment, or the more it costs you to get wrong, the more it wants to be a skill.</p>\n<h2>How to Choose: A Five-Question Test</h2>\n<p>Run any recurring task through these before you build anything:</p>\n<ul class=\"checks\">\n<li><strong>Do the inputs change every time?</strong> Different documents, formats or asks point to a skill.</li>\n<li><strong>Does it need your sign-off before anything goes out?</strong> If yes, keep it a skill, or put an approval step in the workflow.</li>\n<li><strong>What does a wrong answer cost?</strong> The more expensive the mistake, the more you want to be in the room.</li>\n<li><strong>How often does it run?</strong> Daily or hundreds of times a month points to a workflow, where you only pay for AI on the steps that need it.</li>\n<li><strong>Does something in another tool start it?</strong> A new email, form or file is a trigger, and triggers are what workflows are built for.</li>\n</ul>\n<p>Want a second opinion on your own list? Paste this into Claude or ChatGPT:</p>\n<pre class=\"prompt\"><code>Here are the recurring tasks I do every week or month: [list each task in one line, with what starts it and what the output is].\n\nFor each task, tell me whether it should be a Claude skill or an automated workflow (Zapier or similar). Judge it on five things: do the inputs change each time, does it need my sign-off before anything goes out, what a wrong answer would cost, how often it runs, and whether something in another tool triggers it.\n\nGive me a table: task, skill or workflow, the one reason that decided it, and for workflows, which single step actually needs AI.</code></pre>\n<h2>How to Start</h2>\n<p>Not everyone needs automated workflows. Everyone using AI should learn to build and use skills. Once you find something where AI saves you time, you can likely save more by turning it into a skill. It's the logical next step in customizing AI to work for you, and we lay out the method in <a href=\"/use-cases/how-to-create-a-claude-skill-for-teams\">how to create a Claude skill your team will use</a>. If you're not sure which way a job goes, start with the skill. You'll feel the moment you're tired of running it by hand, and that's when it's ready to become a workflow.</p>\n<p>When you're bumping up against a repetitive, tedious process where you don't need AI running the whole show, challenge yourself to automate it. Our June issue named Relay.app and Zapier as the two platforms to try. Relay.app has since shut down (it announced the wind-down in July 2026, and paid accounts ended September 14, 2026), so Zapier is the one still standing from that list. For a worked automation in a different corner of CRE, see this <a href=\"/use-cases/property-management-automation-n8n-claude-maintenance\">maintenance request automation built with n8n and Claude</a>.</p>\n<p>Most of the real wins end up being both: a skill doing the thinking, a workflow doing the moving, and you approving the one step that could cost you the deal. Step-by-step tutorials on building Claude skills and automations live inside <a href=\"https://creaistudio.com/#pricing\">CRE AI Studio</a>.</p>"
 },
 {
  "slug": "ai-agents-for-real-estate-explained",
  "titleTag": "AI Agents for Real Estate: What an Agent Is | CRE AI Studio",
  "metaDescription": "AI agents for real estate, explained without hype: the model, harness, tools and context, how an agent differs from a chatbot, and why context matters most.",
  "h1": "AI Agents for Real Estate, Explained: Model, Harness, Tools and Context",
  "dek": "\"I built an AI agent.\" Great, what does that mean? A plain-English breakdown of what an agent actually is, the four parts every one has, and the one part you write yourself.",
  "answerHtml": "<strong>TL;DR:</strong> AI agents for real estate are tools you hand a goal, not a question: they plan, use your files and apps, check their work in a loop and deliver a finished result. Every agent has four parts: a model, a harness (like Claude Code or Cowork), tools and context. Most people pick the first three off a menu, so the context you write is what makes an agent useful.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/ai-agents-for-real-estate-explained",
  "ogImage": "https://creaistudio.com/use-cases-images/ai-agents-for-real-estate-explained.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/ai-agents-for-real-estate-explained.png",
  "ogImageAlt": "Diagram titled AI agents for real estate, explained, by Topher Stephenson, with four cards: The model (the brain: Claude, GPT, Gemini, you pick one off a menu); The harness (how you work with it: Claude Code, Cowork, Manus or your own); The tools (what it can access and act in: inbox, files, spreadsheets); The context (your firm, deals and rules, the part you write yourself). Takeaway: chat is question-to-answer, an agent is goal-to-result, and context is what makes it yours.",
  "imageCaption": "Diagram summarizing Topher Stephenson's breakdown of AI agents, adapted from the May 20, 2026 CRE AI Studio newsletter.",
  "ogDescription": "Chat is question-to-answer. An agent is goal-to-result. The four parts of every AI agent, and why the context you write matters most.",
  "twitterDescription": "Someone says they \"built an AI agent.\" Here's what that can mean, the questions to ask, and a starter context file for CRE.",
  "faqHeading": "FAQ: AI agents for real estate",
  "faq": [
   {
    "q": "What are AI agents for real estate?",
    "a": "They are AI tools you give a goal instead of a question. The agent plans the steps, uses the tools you grant it, such as your inbox, files or a spreadsheet, checks its own work in a loop and delivers a finished result. In commercial real estate that could mean abstracting a folder of leases and updating a renewal tracker, instead of summarizing one lease."
   },
   {
    "q": "Is ChatGPT an AI agent?",
    "a": "In its basic form, ChatGPT is a chatbot: you ask, it answers. Many AI products, including ChatGPT and Claude, now have agentic features that can plan, use tools and work through multi-step tasks. What makes something an agent is that capability: taking a goal and working toward the result on its own, deciding each next step from what just happened."
   },
   {
    "q": "What is an agent harness?",
    "a": "The harness is the interface you use to work with an agent, the software that connects the model to tools and runs the loop. Claude Code, Claude Cowork and Manus are examples, and some people build their own. The harness usually determines which models you can use, so you probably will not run ChatGPT's latest model inside Claude Cowork."
   },
   {
    "q": "What should go in the context file for a CRE AI agent?",
    "a": "Write down your role and firm, the asset classes and markets you cover, the goal and what done looks like, and the rules: what it should always do, such as cite page numbers, and never do, such as send anything outside the firm. Add references like your underwriting criteria and a sample of good work."
   },
   {
    "q": "Do I need to code to build an AI agent for real estate?",
    "a": "No. Most people pick the model, the harness and the tools off a menu, then write the context: instructions and reference files in plain English. Tools like Claude Cowork and Claude Code read those files and work through tasks. Building your own harness takes code, but most CRE professionals don't need one to get started."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/ai-agents-for-real-estate-explained.png",
  "heroImageSrc": "/use-cases-images/ai-agents-for-real-estate-explained.png",
  "author": "topher",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/prompting-tips-that-actually-work-in-cre",
    "label": "May 20, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/prompting-tips-that-actually-work-in-cre",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-05-20",
  "bylineDate": "Dec 4, 2026",
  "kicker": "Perspective · AI agents",
  "kickerHref": "/use-cases/tool/claude",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 7,
  "tools": [
   "claude",
   "chatgpt",
   "manus"
  ],
  "tasks": [],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    },
    {
     "key": "chatgpt",
     "name": "ChatGPT",
     "href": "/use-cases/tool/chatgpt"
    },
    {
     "key": "manus",
     "name": "Manus",
     "href": "/use-cases/tool/manus"
    }
   ],
   "tasks": []
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "claude-chat-vs-cowork-vs-claude-code-cre",
   "mcps-for-commercial-real-estate",
   "claude-skills-commercial-real-estate-deal-analyzer"
  ],
  "featured": false,
  "primaryKeyword": "ai agents for real estate",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/ai-agents-for-real-estate-explained#article",
   "headline": "AI Agents for Real Estate, Explained: Model, Harness, Tools and Context",
   "description": "AI agents for real estate, explained without hype: the model, harness, tools and context, how an agent differs from a chatbot, and why context matters most.",
   "articleSection": "Perspectives",
   "keywords": [
    "AI agents for real estate",
    "what is an AI agent",
    "chatbot vs AI agent",
    "agent harness",
    "AI agent components",
    "context engineering",
    "Claude Cowork",
    "commercial real estate AI"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/ai-agents-for-real-estate-explained.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/ai-agents-for-real-estate-explained",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/ai-agents-for-real-estate-explained",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "AI Prompting for Commercial Real Estate: Tips That Actually Work",
     "url": "https://creaistudio.beehiiv.com/p/prompting-tips-that-actually-work-in-cre",
     "datePublished": "2026-05-20",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/ai-agents-for-real-estate-explained#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "What are AI agents for real estate?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "They are AI tools you give a goal instead of a question. The agent plans the steps, uses the tools you grant it, such as your inbox, files or a spreadsheet, checks its own work in a loop and delivers a finished result. In commercial real estate that could mean abstracting a folder of leases and updating a renewal tracker, instead of summarizing one lease."
     }
    },
    {
     "@type": "Question",
     "name": "Is ChatGPT an AI agent?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "In its basic form, ChatGPT is a chatbot: you ask, it answers. Many AI products, including ChatGPT and Claude, now have agentic features that can plan, use tools and work through multi-step tasks. What makes something an agent is that capability: taking a goal and working toward the result on its own, deciding each next step from what just happened."
     }
    },
    {
     "@type": "Question",
     "name": "What is an agent harness?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "The harness is the interface you use to work with an agent, the software that connects the model to tools and runs the loop. Claude Code, Claude Cowork and Manus are examples, and some people build their own. The harness usually determines which models you can use, so you probably will not run ChatGPT's latest model inside Claude Cowork."
     }
    },
    {
     "@type": "Question",
     "name": "What should go in the context file for a CRE AI agent?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Write down your role and firm, the asset classes and markets you cover, the goal and what done looks like, and the rules: what it should always do, such as cite page numbers, and never do, such as send anything outside the firm. Add references like your underwriting criteria and a sample of good work."
     }
    },
    {
     "@type": "Question",
     "name": "Do I need to code to build an AI agent for real estate?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "No. Most people pick the model, the harness and the tools off a menu, then write the context: instructions and reference files in plain English. Tools like Claude Cowork and Claude Code read those files and work through tasks. Building your own harness takes code, but most CRE professionals don't need one to get started."
     }
    }
   ]
  },
  "bodyHtml": "<p>Confession: if someone says they \"built an AI agent,\" I immediately get skeptical. That might sound brash, but the more the hype builds around AI agents, the more the term gets used to describe anything and everything AI-related.</p>\n<p>The reality is that we're approaching the point where many off-the-shelf AI tools do legitimately have agentic capabilities, which makes the definition even murkier. So here's a simplified explanation of what an AI agent actually is, without the hype and with minimal jargon.</p>\n<h2>What Is an AI Agent? A Plain-English Answer for Real Estate</h2>\n<p>You probably already understand a basic chatbot. You ask, it answers. Question in, answer out.</p>\n<p>The key change with an agent is that you hand it a goal and it works toward the finished result on its own: planning tasks, accessing tools, executing the tasks, checking its work in a loop until the job is done, and potentially moving on to the next job. Chat is question-to-answer. As a course on Greg Isenberg's YouTube channel put it, an agent is \"goal to result.\"</p>\n<h2>Chatbot vs AI Agent: What's the Difference?</h2>\n<table>\n<thead><tr><th></th><th>Chatbot</th><th>AI agent</th></tr></thead>\n<tbody>\n<tr><td>You give it</td><td>A question</td><td>A goal</td></tr>\n<tr><td>It gives you</td><td>An answer</td><td>A finished result</td></tr>\n<tr><td>Who decides the next step</td><td>You, every turn</td><td>The agent, based on what just happened</td></tr>\n<tr><td>Tools</td><td>Usually none, or whatever you paste in</td><td>Your inbox, files, spreadsheets, databases you grant it</td></tr>\n<tr><td>CRE example</td><td>\"Summarize this lease.\"</td><td>\"Abstract every lease in this folder, flag renewals in the next 12 months and update the tracker.\"</td></tr>\n</tbody>\n</table>\n<h2>The Four Parts of AI Agents for Real Estate</h2>\n<p>AI agents typically have the same component parts. Once you wrap your head around them, it gets a bit less murky.</p>\n<h3>The Model: The Brain</h3>\n<p>Claude, GPT, Gemini and so on. You pick one. You probably aren't building this.</p>\n<h3>The Harness: What Is an Agent Harness?</h3>\n<p>The harness is the interface. It's how you work with the agent. The harness could be Claude Code or Cowork, Manus, or even one you've built yourself (though most people aren't quite there yet). For most people, the harness will determine the models you can use with it. You probably won't use ChatGPT's latest model in Claude Cowork.</p>\n<p>If those names are new to you, here's the plain-English breakdown: <a href=\"/use-cases/claude-chat-vs-cowork-vs-claude-code-cre\">Claude Chat vs. Cowork vs. Claude Code</a>. One update since I wrote this: in September 2026, <a href=\"https://claude.com/resources/articles/cowork-is-now-claude\">Anthropic announced</a> that Cowork and chat are coming together in one Claude. The point about harnesses doesn't change.</p>\n<h3>The Tools: What It Can Access</h3>\n<p>The tools are what the agent is allowed to access and use to get the job done. Your inbox, your files, a spreadsheet, a database. You grant the agent access so it can pull information from those tools and potentially execute new tasks inside them. (In Claude, many of those connections run through MCPs. Here's <a href=\"/use-cases/mcps-for-commercial-real-estate\">what MCPs are and which ones matter for CRE</a>.)</p>\n<h3>The Context: The Part of AI Agents for Real Estate You Write</h3>\n<p>And then there's context. What the agent knows about you, your firm, your deals, how you work, the tasks you want it to work on, what \"good\" looks like, what it should always do and what it should never do. The context is the instructions and materials you hand it to reference.</p>\n<p>So the components are simple enough. But capability matters too. In theory, an agent has all those components and can also operate in an autonomous loop, where it decides what to do next based on what just happened.</p>\n<h2>So Did They Actually Build an AI Agent?</h2>\n<p>Now look at that list again. The model, the harness, the tools: most AI users select all three off a menu. If somebody says they've built an AI agent, that might just mean they gave some context files to Claude Code and labeled one of them \"Agent Instructions.\"</p>\n<p>Whether that means they've actually built an agent, I'll let you be the judge, because AI experts can't seem to decide. Some say yes. Some say that to build an agent you need to build your own harness. I'm not sure the distinction matters.</p>\n<h3>Questions to Ask When Someone Says They Built an AI Agent</h3>\n<ul class=\"checks\">\n<li>Did you write an instructions file (an MD file) and give it to an existing tool?</li>\n<li>Did you save a task that runs on a schedule?</li>\n<li>Did you build your own harness?</li>\n<li>Did you make a custom chatbot on a platform whose marketing team calls them \"agents\"?</li>\n<li>What tools can it access, and can it act in them or only read?</li>\n<li>Does it check its own work and decide the next step, or does it stop after one answer?</li>\n</ul>\n<p>None of those answers is wrong. They just tell you what you're actually looking at.</p>\n<h2>Why Context Decides Whether AI Agents for Real Estate Are Any Good</h2>\n<p>What does matter is the context. It's the component of an AI agent that people typically author themselves. It's likely what makes your agent different, and it helps determine how much more productive it makes you. It's the instructions and references you provide so the agent can connect the dots in your business. None of that lives in the model.</p>\n<p>If you want to start, a context file can be short. Here's a starting point you can adapt for any harness:</p>\n<pre class=\"prompt\"><code>CRE AI Studio template (not from the source post)\n\n# About me and the firm\nRole: [acquisitions / asset management / brokerage]\nFirm: [name], focused on [asset class] in [markets]\n\n# The job\nGoal: [e.g. screen every new OM in the Deals folder]\nDone looks like: [e.g. a one-page summary per deal in the tracker]\n\n# How we work\nAlways: [cite the page number for every figure; flag missing data]\nNever: [send anything outside the firm; change source files]\n\n# References\n[Underwriting criteria file, sample of a good memo, tracker link]</code></pre>\n<p>The more of your real process you write down, the less the agent guesses. A <a href=\"/use-cases/claude-skills-commercial-real-estate-deal-analyzer\">Claude skill for deal analysis</a> is a fuller example of the same idea.</p>\n<p>So what is an agent? The answer might not be as impactful as you thought. What will actually be impactful is how you customize the agent to work for you.</p>"
 },
 {
  "slug": "ai-prompt-framework-commercial-real-estate",
  "titleTag": "AI Prompt Framework for Commercial Real Estate | CRE AI Studio",
  "metaDescription": "A simple AI prompt framework for CRE: task, persona, context and references, plus the reverse-engineering trick that turns good output into a reusable prompt.",
  "h1": "An AI Prompt Framework for Commercial Real Estate: Task, Persona, Context, References",
  "dek": "\"Research the Kansas City multifamily market\" gets you mush. The same request built on four parts gets you something you can use. Here is the framework from our Studio prompting lesson, plus the tactic that got the biggest reaction in the room.",
  "answerHtml": "<strong>TL;DR:</strong> A good AI prompt framework for commercial real estate has four parts: the task (exactly what you want to see), a persona (\"You are an expert multifamily acquisitions analyst\"), context (how you'll use the output) and references (reports you've found useful). Once you get an output you like, ask the AI to reverse engineer the prompt that would have produced it, test it, and save it as a skill or project instructions so the next run takes a fraction of the time.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/ai-prompt-framework-commercial-real-estate",
  "ogImage": "https://creaistudio.com/use-cases-images/ai-prompt-framework-commercial-real-estate.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/ai-prompt-framework-commercial-real-estate.png",
  "ogImageAlt": "Diagram titled An AI prompt framework for CRE, by Topher Stephenson, showing five steps. Step 1, Task: say exactly what you want, such as news, stats or actual deals. Step 2, Persona: \"You are an expert multifamily acquisitions analyst.\" Step 3, Context: explain how you'll actually use the output. Step 4, References: point to reports you've found useful. Step 5, Reverse engineer: ask for the prompt that would have worked and save it. The takeaway reads: same model, same question, four parts turn mush into an output you can use.",
  "imageCaption": "Diagram summarizing the AI prompt framework from our Studio prompting lesson, adapted from the May 20, 2026 CRE AI Studio newsletter.",
  "ogDescription": "Why \"research the Kansas City multifamily market\" fails, and the four-part prompt structure that fixes it in Claude or ChatGPT. Includes a copyable CRE example.",
  "twitterDescription": "Task, persona, context, references. The four-part prompt structure for CRE work, and the one-line trick for turning a good result into a reusable prompt.",
  "faqHeading": "FAQ: AI Prompt Framework for CRE",
  "faq": [
   {
    "q": "What is a good AI prompt framework for commercial real estate?",
    "a": "Use four parts. The task says exactly what you want to see, such as news, stats or actual deals. The persona sets the expertise, for example an expert multifamily acquisitions analyst. Context explains how you'll use the output. References point the AI to reports you've found useful. Together they turn a vague request into an output you can act on."
   },
   {
    "q": "What are the four parts of a prompt?",
    "a": "In the structure we teach in CRE AI Studio, the four parts are task, persona, context and references. Most weak prompts only contain a vague task. Adding the other three gives the model the vocabulary, the purpose and the quality bar it needs, which is why the same model can give mush to one person and a useful analysis to another."
   },
   {
    "q": "Why does adding a persona to a prompt improve the output?",
    "a": "One sentence such as \"You are an expert multifamily acquisitions analyst\" narrows the vocabulary and logic the model uses. Instead of answering like a general assistant, it frames the work the way an acquisitions analyst would. In our prompting lesson, the persona was called one of the highest-impact parts of a prompt, and output quality jumps right away."
   },
   {
    "q": "How do I reverse engineer a prompt from a result I like?",
    "a": "Once you have the output you were looking for, tell the AI: \"please reverse engineer a prompt I could have used at the start to get this same result.\" Test the prompt it returns in a fresh chat. If it works, save it as a skill or as instructions in a project, so your next market analysis or deal review starts from it."
   },
   {
    "q": "Does this prompt framework work in both Claude and ChatGPT?",
    "a": "Yes. Task, persona, context and references are about what you tell the model, not which tool you use, so the same structure works in Claude and ChatGPT. Where the tools differ is in how you save a prompt for reuse. In Claude, a tested prompt can become a skill or project instructions."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/ai-prompt-framework-commercial-real-estate.png",
  "heroImageSrc": "/use-cases-images/ai-prompt-framework-commercial-real-estate.png",
  "author": "topher",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/prompting-tips-that-actually-work-in-cre",
    "label": "May 20, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/prompting-tips-that-actually-work-in-cre",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-05-20",
  "bylineDate": "Dec 4, 2026",
  "kicker": "AI Guide · Claude",
  "kickerHref": "/use-cases/tool/claude",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 6,
  "tools": [
   "claude",
   "chatgpt"
  ],
  "tasks": [
   "underwriting",
   "deal-sourcing"
  ],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    },
    {
     "key": "chatgpt",
     "name": "ChatGPT",
     "href": "/use-cases/tool/chatgpt"
    }
   ],
   "tasks": [
    {
     "key": "underwriting",
     "name": "Underwriting",
     "href": "/use-cases/task/underwriting"
    },
    {
     "key": "deal-sourcing",
     "name": "Deal Sourcing",
     "href": "/use-cases/task/deal-sourcing"
    }
   ]
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "claude-effort-level-test-prompt",
   "late-rent-notice-ai-prompt",
   "claude-skills-commercial-real-estate-deal-analyzer"
  ],
  "featured": false,
  "primaryKeyword": "ai prompt framework",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/ai-prompt-framework-commercial-real-estate#article",
   "headline": "An AI Prompt Framework for Commercial Real Estate: Task, Persona, Context, References",
   "description": "A simple AI prompt framework for CRE: task, persona, context and references, plus the reverse-engineering trick that turns good output into a reusable prompt.",
   "articleSection": "AI Guides",
   "keywords": [
    "ai prompt framework",
    "prompt framework",
    "how to write ai prompts",
    "how to prompt claude",
    "persona prompting",
    "reverse prompt engineering",
    "ai prompting tips",
    "chatgpt prompts for real estate",
    "ai prompts for commercial real estate"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/ai-prompt-framework-commercial-real-estate.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/ai-prompt-framework-commercial-real-estate",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/ai-prompt-framework-commercial-real-estate",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "AI Prompting for Commercial Real Estate: Tips That Actually Work",
     "url": "https://creaistudio.beehiiv.com/p/prompting-tips-that-actually-work-in-cre",
     "datePublished": "2026-05-20",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/ai-prompt-framework-commercial-real-estate#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "What is a good AI prompt framework for commercial real estate?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Use four parts. The task says exactly what you want to see, such as news, stats or actual deals. The persona sets the expertise, for example an expert multifamily acquisitions analyst. Context explains how you'll use the output. References point the AI to reports you've found useful. Together they turn a vague request into an output you can act on."
     }
    },
    {
     "@type": "Question",
     "name": "What are the four parts of a prompt?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "In the structure we teach in CRE AI Studio, the four parts are task, persona, context and references. Most weak prompts only contain a vague task. Adding the other three gives the model the vocabulary, the purpose and the quality bar it needs, which is why the same model can give mush to one person and a useful analysis to another."
     }
    },
    {
     "@type": "Question",
     "name": "Why does adding a persona to a prompt improve the output?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "One sentence such as \"You are an expert multifamily acquisitions analyst\" narrows the vocabulary and logic the model uses. Instead of answering like a general assistant, it frames the work the way an acquisitions analyst would. In our prompting lesson, the persona was called one of the highest-impact parts of a prompt, and output quality jumps right away."
     }
    },
    {
     "@type": "Question",
     "name": "How do I reverse engineer a prompt from a result I like?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Once you have the output you were looking for, tell the AI: \"please reverse engineer a prompt I could have used at the start to get this same result.\" Test the prompt it returns in a fresh chat. If it works, save it as a skill or as instructions in a project, so your next market analysis or deal review starts from it."
     }
    },
    {
     "@type": "Question",
     "name": "Does this prompt framework work in both Claude and ChatGPT?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes. Task, persona, context and references are about what you tell the model, not which tool you use, so the same structure works in Claude and ChatGPT. Where the tools differ is in how you save a prompt for reuse. In Claude, a tested prompt can become a skill or project instructions."
     }
    }
   ]
  },
  "bodyHtml": "<p>Everyone's seen an output from a weak prompt. You tell AI to \"research the Kansas City multifamily market,\" expect gold because the models are so advanced now, and you still get mush. A page of generic statements about population growth and \"strong fundamentals\" that you could have written without AI.</p>\n<p>The model isn't the problem. The prompt is. In May 2026 we dropped an update to one of the foundational lessons in CRE AI Studio: Prompting. The way you prompt matters more the more you lean on AI, not less. Here is the structure from that lesson, how to apply it to real CRE work, and the one tactic that got the biggest reaction in the room.</p>\n\n<h2>The Four Parts of the AI Prompt Framework</h2>\n<p>Every strong prompt has the same structure: task, persona, context and references. You don't need an acronym. You need all four parts.</p>\n<table>\n<thead><tr><th>Part</th><th>What it answers</th><th>CRE example</th></tr></thead>\n<tbody>\n<tr><td><strong>Task</strong></td><td>What exactly do you want to see?</td><td>Recent multifamily sales in Kansas City, not general news</td></tr>\n<tr><td><strong>Persona</strong></td><td>Who should the AI think like?</td><td>\"You are an expert multifamily acquisitions analyst.\"</td></tr>\n<tr><td><strong>Context</strong></td><td>How will you use the output?</td><td>Screening whether to pursue a 120-unit value-add deal</td></tr>\n<tr><td><strong>References</strong></td><td>What does good look like?</td><td>A market report you've actually found useful</td></tr>\n</tbody>\n</table>\n\n<h3>Persona Prompting: One Sentence That Changes the Output</h3>\n<p>The persona is one of the highest-impact parts of prompting. One sentence, \"You are an expert multifamily acquisitions analyst,\" narrows the vocabulary and logic the model uses, and the output quality jumps immediately. Without it, you get an answer written for everyone. With it, you get an answer framed the way the person you'd hire would frame it.</p>\n\n<h3>Task: Define What You Want to See</h3>\n<p>Specific instructions about the task are just as important. What do you actually want in this research? News? Stats? Actual deals in the market? The more you define what you're looking for, the better the output you're likely to get. \"Research the market\" is a topic. \"List the multifamily sales over 100 units in the last 12 months with price per unit and buyer\" is a task.</p>\n\n<h3>Context and References: How You'll Use It and What Good Looks Like</h3>\n<p>Pair the persona and task with context about how you'll actually use the research, and references to research reports you've found useful. Context tells the AI what matters and what to leave out. References give it a quality bar. That pairing is what turns the AI slop you would have received into the gold you were looking for.</p>\n\n<h2>The AI Prompt Framework on a Real CRE Task</h2>\n<p>Here is the Kansas City request rebuilt with all four parts. Copy it and swap in your market, asset type and deal.</p>\n<pre class=\"prompt\"><code>You are an expert multifamily acquisitions analyst.\n\nTask: Research the Kansas City multifamily market for me. I want three things:\n1. Notable multifamily sales in the metro over the last 12 months (property, units, price, price per unit, buyer, seller, date), with a source for each.\n2. Current rent and occupancy trends by submarket, with sources and dates.\n3. New supply: projects delivered in the last 12 months and under construction.\n\nContext: I'm deciding whether to pursue a 120-unit 1980s value-add property in a suburban submarket. I'll use this to pressure-test the broker's rent growth and exit cap assumptions, so flag anything that cuts against them.\n\nReferences: I've attached a market report I found useful. Match its level of detail and its habit of citing a source for every number.\n\nFormat: a one-paragraph summary, then a table for each of the three sections. If you can't find or verify a number, say so instead of estimating.</code></pre>\n<p>Notice what changed. The model now knows who it is, what to produce, why it matters and what good looks like. That is the whole framework.</p>\n\n<h3>Using the AI Prompt Framework in Claude or ChatGPT</h3>\n<p>The structure is tool-agnostic. It works the same way when you prompt Claude or ChatGPT, because it's about what you tell the model. The difference is what you do with a prompt once it works, which brings us to the tactic below. For finished prompts aimed at specific CRE jobs, see our <a href=\"/use-cases/late-rent-notice-ai-prompt\">late rent notice prompt</a> and <a href=\"/use-cases/ai-rent-roll-cleanup-prompt\">rent roll cleanup prompt</a>, and check them against the four parts.</p>\n\n<h2>Reverse Prompt Engineering: The Tactic That Got the Biggest Reaction</h2>\n<p>Beyond the core structure, there are tactics that improve your output as you work with AI as a thought partner. This is the one that got the biggest reaction from the crowd in our live lesson.</p>\n<p>Once you have the output you were looking for (often after several rounds of back and forth), tell the AI:</p>\n<pre class=\"prompt\"><code>please reverse engineer a prompt I could have used at the start to get this same result.</code></pre>\n<p>Test what comes back in a fresh chat. If it works, save it as a Skill or as instructions in a Project. The next market analysis, deal review or variance report starts from those instructions and takes a fraction of the time compared to the first run.</p>\n<p>This is why the framework and the tactic belong together. The framework gets you a good first output faster. Reverse engineering captures everything you learned in the back and forth so you never have to repeat it.</p>\n\n<h2>How to Write AI Prompts You Can Reuse</h2>\n<ol>\n<li><strong>Write the four parts.</strong> Task, persona, context, references. Add a format line if you care how the output looks.</li>\n<li><strong>Iterate in the chat.</strong> Push back, add detail, correct mistakes until the output is what you'd actually use.</li>\n<li><strong>Reverse engineer it.</strong> Ask for the prompt that would have gotten you there in one shot.</li>\n<li><strong>Test it fresh.</strong> Run the new prompt in a new conversation on a different deal or market.</li>\n<li><strong>Save it.</strong> Turn it into a skill or project instructions. Our <a href=\"/use-cases/claude-skills-commercial-real-estate-deal-analyzer\">deal analyzer skill</a> shows where a saved prompt can go next.</li>\n</ol>\n\n<h2>Limits and What to Check</h2>\n<ul class=\"checks\">\n<li>Verify every number in market research against its source. A good prompt makes invented figures less likely, not impossible.</li>\n<li>Ask for sources and dates in the task itself, and say what to do when a number can't be found.</li>\n<li>Test a reverse-engineered prompt on a second case before you save it. A prompt that only works on the deal it came from isn't reusable yet.</li>\n<li>Keep references relevant. Attaching five reports for a one-page summary adds noise and usage.</li>\n</ul>\n\n<h2>How to Start</h2>\n<p>None of this is rocket science. That's the point. For CRE professionals leaning on AI for underwriting, market research or deal sourcing, the fundamentals are what separate a useful output from an hour of wasted time.</p>\n<p>Take the last prompt you were disappointed by and rewrite it with all four parts. Then, the next time a chat ends with an output you love, ask for the reverse-engineered prompt before you close the window. Once your prompts are solid, the next lever is how hard the model thinks: our <a href=\"/use-cases/claude-effort-level-test-prompt\">Claude effort level test</a> shows you how to pick it.</p>"
 },
 {
  "slug": "ai-in-commercial-real-estate-live-workshop",
  "titleTag": "AI in Commercial Real Estate: Reality Check | CRE AI Studio",
  "metaDescription": "AI in commercial real estate is earlier than the headlines suggest. What building 3 AI tools live for 60 CRE pros at the AIM Conference showed about adoption.",
  "h1": "AI in Commercial Real Estate: What Building 3 Tools Live for 60 CRE Pros Showed About Adoption",
  "dek": "Everyone at the AIM Conference was talking about AI. Far fewer were using it. What a live, 105-minute Claude Cowork build showed about where CRE really is, and where adoption actually happens.",
  "answerHtml": "<strong>TL;DR:</strong> AI in commercial real estate is earlier than the headlines suggest: everyone is talking about it, but few have built a workflow, written a real prompt or deployed a tool. At a live build session at the AIM Conference in May 2026, about 60 CRE pros leaned in and wanted to build, not watch. The gap is hands-on education, and real adoption happens in rooms, not in model releases.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/ai-in-commercial-real-estate-live-workshop",
  "ogImage": "https://creaistudio.com/use-cases-images/ai-in-commercial-real-estate-live-workshop.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/ai-in-commercial-real-estate-live-workshop.png",
  "ogImageAlt": "Diagram titled AI in commercial real estate: a reality check, by Jonathan Buckelew, with four cards: Built live (3 asset management tools in Claude Cowork, 105 minutes, about 60 CRE pros); Real appetite (laptops open, leaning in, they wanted to build, not watch); Talk vs use (everyone talks AI, most are earlier than the headlines suggest); Adoption is social (the best part was the conversations after the demo). Takeaway: real adoption happens not in a model release, but in a room.",
  "imageCaption": "Diagram summarizing Jonathan Buckelew's AIM Conference takeaways, adapted from the May 12, 2026 CRE AI Studio newsletter.",
  "ogDescription": "\"That's where real adoption happens. Not in a model release, but in a room.\" Three AI tools built live for 60 CRE pros, and what it showed about the industry.",
  "twitterDescription": "Everyone says they're implementing AI. Few have built anything. Notes from a live Claude Cowork build at the AIM Conference.",
  "faqHeading": "FAQ: AI in commercial real estate",
  "faq": [
   {
    "q": "How is AI actually being used in commercial real estate right now?",
    "a": "Less than the talk suggests. At industry events nearly every panel mentions implementing AI, but most professionals have not yet built a workflow, written a strong prompt or deployed a real tool. Recurring work such as investor updates, budget variance reviews and rent roll analysis is a practical place to start."
   },
   {
    "q": "Is AI in commercial real estate real adoption or hype?",
    "a": "Both. The interest is real: at a hands-on session at the AIM Conference in May 2026, about 60 CRE professionals opened laptops and wanted to build. But actual use is earlier than the headlines claim. What is missing is practical, hands-on education that meets people where they are, because AI is a skill and skills are taught."
   },
   {
    "q": "Can AI automate investor decks, rent roll analysis and budget variance reviews?",
    "a": "It can do much of the first draft. At the AIM Conference, Jonathan Buckelew built a Quarterly Investor Deck Creator, an Actual vs. Budget P&L Reviewer and a Rent Roll Analyzer live in Claude Cowork in one session. An asset manager still reviews the output, but the recurring assembly work is a good fit for AI."
   },
   {
    "q": "Are commercial real estate conferences worth it for learning AI?",
    "a": "The right ones are. Look for sessions where you build something on your own laptop rather than watch slides. Bring a paid AI plan that is already set up and a real, non-confidential example of your work. The conversations after the session, where people show what they are trying to build, are often the most valuable part."
   },
   {
    "q": "What should I bring to a hands-on AI workshop?",
    "a": "Bring a laptop signed in to a paid AI plan, plus one real example of work you want to automate, such as a sample rent roll, a monthly P&L or last quarter's investor update, with confidential details removed. Build along instead of taking notes, and rebuild one thing on your own files within a week."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/ai-in-commercial-real-estate-live-workshop.png",
  "heroImageSrc": "/use-cases-images/ai-in-commercial-real-estate-live-workshop.png",
  "author": "jonathan",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/how-to-find-out-who-owns-commercial-real-estate",
    "label": "May 12, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/how-to-find-out-who-owns-commercial-real-estate",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-05-12",
  "bylineDate": "Dec 4, 2026",
  "kicker": "Perspective · AI adoption",
  "kickerHref": "/use-cases/tool/claude",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 6,
  "tools": [
   "claude"
  ],
  "tasks": [
   "property-management",
   "rent-rolls"
  ],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    }
   ],
   "tasks": [
    {
     "key": "property-management",
     "name": "Property Management",
     "href": "/use-cases/task/property-management"
    },
    {
     "key": "rent-rolls",
     "name": "Rent Rolls",
     "href": "/use-cases/task/rent-rolls"
    }
   ]
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "multifamily-underwriting-claude-cowork",
   "property-management-reporting-email-dashboard-claude",
   "ai-training-for-employees-cre-professionals"
  ],
  "featured": false,
  "primaryKeyword": "ai in commercial real estate",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/ai-in-commercial-real-estate-live-workshop#article",
   "headline": "AI in Commercial Real Estate: What Building 3 Tools Live for 60 CRE Pros Showed About Adoption",
   "description": "AI in commercial real estate is earlier than the headlines suggest. What building 3 AI tools live for 60 CRE pros at the AIM Conference showed about adoption.",
   "articleSection": "Perspectives",
   "keywords": [
    "AI in commercial real estate",
    "AI workshop",
    "commercial real estate conferences",
    "AI for asset management",
    "AIM Conference",
    "Claude Cowork",
    "multifamily asset management",
    "AI adoption"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/ai-in-commercial-real-estate-live-workshop.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/ai-in-commercial-real-estate-live-workshop",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/ai-in-commercial-real-estate-live-workshop",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "How to Find Out Who Owns Commercial Real Estate with AI",
     "url": "https://creaistudio.beehiiv.com/p/how-to-find-out-who-owns-commercial-real-estate",
     "datePublished": "2026-05-12",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/ai-in-commercial-real-estate-live-workshop#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "How is AI actually being used in commercial real estate right now?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Less than the talk suggests. At industry events nearly every panel mentions implementing AI, but most professionals have not yet built a workflow, written a strong prompt or deployed a real tool. Recurring work such as investor updates, budget variance reviews and rent roll analysis is a practical place to start."
     }
    },
    {
     "@type": "Question",
     "name": "Is AI in commercial real estate real adoption or hype?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Both. The interest is real: at a hands-on session at the AIM Conference in May 2026, about 60 CRE professionals opened laptops and wanted to build. But actual use is earlier than the headlines claim. What is missing is practical, hands-on education that meets people where they are, because AI is a skill and skills are taught."
     }
    },
    {
     "@type": "Question",
     "name": "Can AI automate investor decks, rent roll analysis and budget variance reviews?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "It can do much of the first draft. At the AIM Conference, Jonathan Buckelew built a Quarterly Investor Deck Creator, an Actual vs. Budget P&L Reviewer and a Rent Roll Analyzer live in Claude Cowork in one session. An asset manager still reviews the output, but the recurring assembly work is a good fit for AI."
     }
    },
    {
     "@type": "Question",
     "name": "Are commercial real estate conferences worth it for learning AI?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "The right ones are. Look for sessions where you build something on your own laptop rather than watch slides. Bring a paid AI plan that is already set up and a real, non-confidential example of your work. The conversations after the session, where people show what they are trying to build, are often the most valuable part."
     }
    },
    {
     "@type": "Question",
     "name": "What should I bring to a hands-on AI workshop?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Bring a laptop signed in to a paid AI plan, plus one real example of work you want to automate, such as a sample rent roll, a monthly P&L or last quarter's investor update, with confidential details removed. Build along instead of taking notes, and rebuild one thing on your own files within a week."
     }
    }
   ]
  },
  "bodyHtml": "<p>In May 2026 I flew to LA and built three AI tools on stage at the AIM Conference, over 105 minutes, in front of about 60 commercial real estate professionals. (AIM 2026 ran May 3-6 at the Hyatt Regency Huntington Beach.)</p>\n<p>The session was called \"$20 to Automate Asset Management-An AI Skills Workshop.\" Minimal slides. Just open Claude Cowork in front of a live audience and build something meaningful in real time.</p>\n<p>What I saw in that room energized me.</p>\n<h2>Where Is AI in Commercial Real Estate Right Now?</h2>\n<p>Earlier than the headlines suggest. Everyone was talking about AI. Every panel, every hallway conversation, every slide deck had some version of \"we're implementing AI across our portfolio.\" But when it came to actually using it (building a workflow, writing a prompt, deploying a real tool), most people were earlier than the headlines suggest.</p>\n<p>That's not a knock. It means the appetite is there and the willingness is there. What's still needed is practical, hands-on education that meets people where they actually are. And enough of us know that AI isn't magic. It's a skill, and skills are taught.</p>\n<h2>What We Built Live With Claude Cowork at the AIM Conference</h2>\n<p>The three tools were asset management workflows that teams run every month or quarter:</p>\n<ul>\n<li><strong>Quarterly Investor Deck Creator:</strong> turns the quarter's numbers into a draft investor update.</li>\n<li><strong>Actual vs. Budget P&amp;L Reviewer:</strong> compares the month's P&amp;L to budget and flags the variances worth explaining.</li>\n<li><strong>Rent Roll Analyzer:</strong> reads the rent roll and surfaces what an asset manager should look at.</li>\n</ul>\n<p>The session title made the point: the price of entry is a $20 subscription. What takes time is knowing your own process well enough to teach it to the tool.</p>\n<h2>The Gap Between Talking About AI in Commercial Real Estate and Using It</h2>\n<p>People showed up. They sat down, opened their laptops, and leaned in. There was no passive head-nodding. They wanted to do something, not just watch. That kind of engagement doesn't happen unless the desire is real, and in that room, it was. I was so grateful for it.</p>\n<p>And here's something these events reminded me of that no LinkedIn post can replicate: AI is not going to replace us. Real change, the kind that actually shifts how an industry operates, comes from rooms like that one. From conversations, questions, and people deciding together that this matters.</p>\n<p>The most valuable thing that happened in LA wasn't the demo. It was the conversations after. The \"can I show you what I'm trying to build?\" moments. The introductions that turned into follow-ups.</p>\n<blockquote>That's where real adoption happens. Not in a model release, but in a room.</blockquote>\n<h2>How to Tell Where Your Team Really Is With AI</h2>\n<p>If your firm is one of the ones saying \"we're implementing AI across our portfolio,\" test it against the three things I saw most people in the room hadn't done yet. Ask honestly:</p>\n<ul class=\"checks\">\n<li>Has anyone on the team built a workflow that runs the same way every time, such as a monthly variance review?</li>\n<li>Does anyone have a written prompt or instruction set they reuse, instead of typing from scratch?</li>\n<li>Is there one AI tool the team actually uses every week on real work?</li>\n</ul>\n<p>If the answer to all three is no, that's normal, and it's where most of the room was. It also tells you what to do next: skip the strategy deck and get people building on one real workflow.</p>\n<h2>Are Commercial Real Estate Conferences Worth It for Learning AI?</h2>\n<p>The right ones are. I definitely encourage you to go to the right commercial real estate conferences, and AIM was one of them. \"Right\" means sessions where you build something instead of hearing about it. Here's how to get more out of one.</p>\n<h3>How to Get the Most Out of an AI Workshop</h3>\n<ul class=\"checks\">\n<li>Bring a laptop with a paid AI plan already set up and signed in</li>\n<li>Bring one real (non-confidential) example of the work you want to automate: a sample rent roll, a P&amp;L, last quarter's investor update</li>\n<li>Build along instead of taking notes. You'll remember what you did, not what you saw</li>\n<li>Stay for the conversations after. Ask the speaker and the people next to you what they're trying to build</li>\n<li>Within a week, rebuild one thing from the session on your own work</li>\n</ul>\n<h3>Where to Start With AI in Commercial Real Estate Asset Management</h3>\n<p>If you couldn't be in the room, start with the same kind of workflow we built on stage: one recurring report you already know cold. A rent roll is a good first one (here's a <a href=\"/use-cases/ai-rent-roll-cleanup-prompt\">rent roll cleanup prompt</a>). Monthly reporting is a good second (see <a href=\"/use-cases/property-management-reporting-email-dashboard-claude\">property management reporting with Claude</a>). If you're on the acquisitions side, the same Cowork approach works for <a href=\"/use-cases/multifamily-underwriting-claude-cowork\">multifamily underwriting in Claude Cowork</a>.</p>\n<p>A simple first build looks like this:</p>\n<ol>\n<li>Pick the report and pull last month's version you made by hand.</li>\n<li>Write down the steps you follow, in order, the way you'd explain them to a new analyst.</li>\n<li>Give the AI the source file and your steps, and have it produce the report.</li>\n<li>Compare its version to yours line by line. Fix the steps where it went wrong.</li>\n<li>Run it again next month on the new file and see how much editing it still needs.</li>\n</ol>\n<p>That comparison teaches you more than any panel.</p>\n<p>And if you've been delaying learning how to implement AI, <a href=\"https://creaistudio.com/#pricing\">join our community</a>. We're teaching something new each week.</p>"
 },
 {
  "slug": "how-to-find-out-who-owns-a-commercial-property",
  "titleTag": "How to Find Out Who Owns a Commercial Property | CRE AI Studio",
  "metaDescription": "How to find out who owns a commercial property: the assessor, deed, LLC filing and principal chain, plus a Claude Cowork skill that runs it in minutes.",
  "h1": "How to Find Out Who Owns a Commercial Property: The Records Chain and a Claude Skill That Runs It",
  "dek": "The four public records that lead from an address to a named decision-maker, and the Find the Owner skill Topher built to walk them in Claude Cowork, with fallbacks when a county site blocks it.",
  "answerHtml": "<strong>TL;DR:</strong> Here is how to find out who owns a commercial property. Follow four public records: the assessor (parcel and owner of record), the recorded deed (the entity on title), the state business filing (who controls that LLC) and a web check (the person, title and business address). Topher's Find the Owner skill runs that chain in Claude Cowork through the Claude in Chrome extension, and pivots to news, corporate sites, BBB and LinkedIn when a government site is paywalled or behind a CAPTCHA.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/how-to-find-out-who-owns-a-commercial-property",
  "ogImage": "https://creaistudio.com/use-cases-images/how-to-find-out-who-owns-a-commercial-property.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/how-to-find-out-who-owns-a-commercial-property.png",
  "ogImageAlt": "Diagram by Topher Stephenson: five-step chain for how to find out who owns a commercial property. Step 1, the assessor gives the parcel ID, owner of record and tax-bill mailing address. Step 2, the deed shows the entity that holds title and who signed for it. Step 3, the state business filing shows the managers or officers behind the LLC, not the registered agent. Step 4, a web check of news, the company site, BBB and LinkedIn finds the person. Step 5, the result is a named decision-maker with a title and business address. Note: if a county site is paywalled or behind a CAPTCHA, the Find the Owner skill pivots to other public sources.",
  "imageCaption": "Diagram summarizing Topher Stephenson's owner-research chain and Find the Owner skill, adapted from the May 12, 2026 CRE AI Studio newsletter.",
  "ogDescription": "An address gets you an LLC name. Here is how to get from there to the person who decides, by hand or with a Claude Cowork skill tested in five markets.",
  "twitterDescription": "Assessor, deed, Secretary of State, then the human. The owner-research chain for CRE, and the Claude skill that runs it in minutes.",
  "faqHeading": "FAQ: How to Find Out Who Owns a Commercial Property",
  "faq": [
   {
    "q": "How do I find out who owns a commercial property?",
    "a": "Start at the county assessor for the parcel ID and owner of record, then pull the latest deed from the county recorder to see which entity holds title. Search that entity in the state business registry to find its managers or officers. Finish with a web check on those names to get a title and business address. Find the Owner runs the same chain in Claude Cowork."
   },
   {
    "q": "How do I find out who owns the LLC that owns a building?",
    "a": "Search the exact LLC name in the business registry of the state where it was formed, usually the Secretary of State. Look for managers, members, officers or a principal office address, and ignore the registered agent, which is a service company. If the filing shows almost nothing, check whether the LLC also registered in the property's state and read the people who signed the deed."
   },
   {
    "q": "Can AI find the owner of a commercial property from an address?",
    "a": "Yes, if it can reach the public records. The Find the Owner skill takes an address in Claude Cowork, uses the Claude in Chrome extension to search county recorders, assessors and state business filings, and switches to news, corporate websites, BBB profiles and LinkedIn when a government site is blocked. Confirm fallback answers against a filing before you rely on them."
   },
   {
    "q": "What free tool tells you who owns a property?",
    "a": "In most counties the assessor and recorder websites are free to search and show the owner of record and the deed. For a commercial property that usually gives you an LLC, so you also need the state business registry, which is free to search in most states. Paid data platforms bundle these records, but the underlying public records are the source."
   },
   {
    "q": "How do I find contact information for a commercial property owner?",
    "a": "Once the records give you a manager, officer, trustee or deed signer, look that person up on the owner's company website, LinkedIn and news coverage of the purchase. Aim for a title and a business address or office line. The tax-bill mailing address on the assessor record is also a useful check that you have the right company."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/how-to-find-out-who-owns-a-commercial-property.png",
  "heroImageSrc": "/use-cases-images/how-to-find-out-who-owns-a-commercial-property.png",
  "author": "topher",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/how-to-find-out-who-owns-commercial-real-estate",
    "label": "May 12, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/how-to-find-out-who-owns-commercial-real-estate",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-05-12",
  "bylineDate": "Dec 4, 2026",
  "kicker": "AI Guide · Deal Sourcing",
  "kickerHref": "/use-cases/task/deal-sourcing",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 7,
  "tools": [
   "claude"
  ],
  "tasks": [
   "deal-sourcing",
   "brokerage"
  ],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    }
   ],
   "tasks": [
    {
     "key": "deal-sourcing",
     "name": "Deal Sourcing",
     "href": "/use-cases/task/deal-sourcing"
    },
    {
     "key": "brokerage",
     "name": "Brokerage",
     "href": "/use-cases/task/brokerage"
    }
   ]
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "off-market-commercial-real-estate-ai-deal-sourcing",
   "commercial-real-estate-prospecting-claude-cowork",
   "claude-mcp-connectors-linkedin-lead-list-apify-apollo"
  ],
  "featured": false,
  "primaryKeyword": "how to find out who owns a commercial property",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/how-to-find-out-who-owns-a-commercial-property#article",
   "headline": "How to Find Out Who Owns a Commercial Property: The Records Chain and a Claude Skill That Runs It",
   "description": "How to find out who owns a commercial property: the assessor, deed, LLC filing and principal chain, plus a Claude Cowork skill that runs it in minutes.",
   "articleSection": "AI Guides",
   "keywords": [
    "how to find out who owns a commercial property",
    "who owns this property",
    "how to find the owner of an llc",
    "commercial property owner lookup",
    "find property owner",
    "claude cowork skill",
    "find the owner",
    "deal sourcing"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/how-to-find-out-who-owns-a-commercial-property.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/how-to-find-out-who-owns-a-commercial-property",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/how-to-find-out-who-owns-a-commercial-property",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "How to Find Out Who Owns Commercial Real Estate with AI",
     "url": "https://creaistudio.beehiiv.com/p/how-to-find-out-who-owns-commercial-real-estate",
     "datePublished": "2026-05-12",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/how-to-find-out-who-owns-a-commercial-property#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "How do I find out who owns a commercial property?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Start at the county assessor for the parcel ID and owner of record, then pull the latest deed from the county recorder to see which entity holds title. Search that entity in the state business registry to find its managers or officers. Finish with a web check on those names to get a title and business address. Find the Owner runs the same chain in Claude Cowork."
     }
    },
    {
     "@type": "Question",
     "name": "How do I find out who owns the LLC that owns a building?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Search the exact LLC name in the business registry of the state where it was formed, usually the Secretary of State. Look for managers, members, officers or a principal office address, and ignore the registered agent, which is a service company. If the filing shows almost nothing, check whether the LLC also registered in the property's state and read the people who signed the deed."
     }
    },
    {
     "@type": "Question",
     "name": "Can AI find the owner of a commercial property from an address?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes, if it can reach the public records. The Find the Owner skill takes an address in Claude Cowork, uses the Claude in Chrome extension to search county recorders, assessors and state business filings, and switches to news, corporate websites, BBB profiles and LinkedIn when a government site is blocked. Confirm fallback answers against a filing before you rely on them."
     }
    },
    {
     "@type": "Question",
     "name": "What free tool tells you who owns a property?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "In most counties the assessor and recorder websites are free to search and show the owner of record and the deed. For a commercial property that usually gives you an LLC, so you also need the state business registry, which is free to search in most states. Paid data platforms bundle these records, but the underlying public records are the source."
     }
    },
    {
     "@type": "Question",
     "name": "How do I find contact information for a commercial property owner?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Once the records give you a manager, officer, trustee or deed signer, look that person up on the owner's company website, LinkedIn and news coverage of the purchase. Aim for a title and a business address or office line. The tax-bill mailing address on the assessor record is also a useful check that you have the right company."
     }
    }
   ]
  },
  "bodyHtml": "<h2>Why \"Who Owns This Property?\" Is Harder in Commercial Real Estate</h2>\n<p>Every acquisition, listing pitch and leasing call starts with the same question: who owns this? On a house, the county record usually answers it. On a commercial building, the record usually hands you a company name like \"100 Main Street LLC,\" and that is where the real work starts.</p>\n<p>Owner identification means bouncing between county recorders, city assessors, state business filings and LLC lookups, and often hitting paywalls, CAPTCHAs and dead ends along the way. It is one of the most tedious parts of deal sourcing, and it eats time that should go to underwriting. So in May 2026 I built a Claude Cowork skill called Find the Owner that does the search for you in minutes.</p>\n<p>This guide covers the manual method first, because the skill follows the same chain and you should know what it is doing on your behalf. Then the skill itself: what it needs, how it runs, what it was tested on, and what to check before you pick up the phone.</p>\n\n<h2>How to Find Out Who Owns a Commercial Property: The Four-Record Chain</h2>\n<p>The goal is not a company name. The goal is a named person with a title and a business address. Four kinds of public records get you there, in this order.</p>\n<h3>Step 1: Confirm the Parcel at the Assessor</h3>\n<p>Search the address on the county or city assessor's site (some states call it the property appraiser). Write down the parcel ID, the owner of record, the mailing address where tax bills go and the property class. If several parcels share one street address, you are probably looking at a commercial condo, and the building has more than one owner.</p>\n<h3>Step 2: Pull the Deed at the Recorder</h3>\n<p>The county recorder or registry of deeds holds the most recent recorded deed. The grantee on that deed is the entity that holds title. Note the recording date and who signed for the buyer. The signer is often the first real human name in the chain.</p>\n<h3>Step 3: How to Find the Owner of an LLC at the Secretary of State</h3>\n<p>If the grantee is an LLC or a corporation, search the exact entity name in the state business registry, usually run by the Secretary of State. The filing can list managers, officers, members or a principal office address. Skip past the registered agent. Companies like CT Corporation are a service the LLC pays to receive legal mail, not the owner. If the LLC was formed in a different state, check whether it also registered in the property's state, because that second filing sometimes names more people.</p>\n<h3>Step 4: Find the Human and Their Contact Information</h3>\n<p>Take the manager, officer or deed signer and cross-reference the name against the owner's company website, LinkedIn and news coverage of the purchase. That gets you a title and a business address. If the deed went to a trust, the trustee named on the deed is your contact.</p>\n<p>In a county with clean online records, that is a handful of searches. In a county with a paywalled registry, a CAPTCHA on the state site or deeds that were never scanned, it can take the afternoon. That gap is the reason the skill exists.</p>\n\n<h2>How to Find Out Who Owns a Commercial Property With AI: The Find the Owner Skill</h2>\n<p>Find the Owner is a Claude Cowork skill that walks the same four records for you. You give it a property address: paste it into Cowork, or send it through Claude Dispatch when you are on the go. Claude Cowork then opens the Claude in Chrome extension and works through the same public records you would otherwise sift through by hand: county recorders, city assessors and state business filings.</p>\n<h3>How to Find Out Who Owns a Commercial Property When a County Site Blocks You</h3>\n<p>This is the smart part. If a government site is paywalled, blocked or behind a CAPTCHA, the skill pivots to other public sources for the same information: news articles, corporate websites, BBB profiles and LinkedIn principal lookups. You don't get stuck because one source is down.</p>\n<h3>What You Need to Run It</h3>\n<ul>\n<li>The Claude in Chrome extension, installed.</li>\n<li>The skill file, downloaded and installed in Claude Cowork.</li>\n<li>A short setup. On the first run it asks four quick questions about your market: the states you work, the counties, the asset types you chase and your typical deal size. After that, you just paste an address.</li>\n</ul>\n<p>The skill is built on a method for finding the right sources in any market, so you don't need to tell it where your county keeps its deeds. If you already have go-to sources, give them to it up front and it will start there.</p>\n<h3>The Prompt</h3>\n<p>Once it is installed, the ask is one line. Be specific about what \"done\" means:</p>\n<pre class=\"prompt\"><code>Find the owner of [street address, city, state].\nI want the entity on the deed, who controls that entity, and a named decision-maker with a title and a business address.\nList every source you used, and flag anything you could only confirm from a non-government source.</code></pre>\n\n<h2>Ownership Structures the Skill Was Tested On</h2>\n<p>Before releasing it, I tested it across institutional SPEs, nominee trusts, anchor-owned dirt, 1031 individuals, CMBS REO, anonymous LLC structures and ground leases. I ran it in five markets: NYC, Portland ME, Milwaukee WI, Farmington CT and Massachusetts. Each structure hides the owner in a different place:</p>\n<table>\n<thead><tr><th>Structure</th><th>What the deed shows</th><th>Where the decision-maker usually is</th></tr></thead>\n<tbody>\n<tr><td>Institutional SPE</td><td>A single-purpose LLC, often named after the property</td><td>The parent company on the state filing, then its team page</td></tr>\n<tr><td>Nominee or realty trust</td><td>A trustee holding title \"as trustee of\" a named trust</td><td>The trustee named on the deed</td></tr>\n<tr><td>Anchor-owned dirt</td><td>The operating company that occupies the site</td><td>That company's real estate department</td></tr>\n<tr><td>1031 individual</td><td>A personal LLC or the buyer's own name</td><td>The individual, usually listed on the LLC filing</td></tr>\n<tr><td>CMBS REO</td><td>A lender-side entity after foreclosure</td><td>Whoever is handling the asset for the lender</td></tr>\n<tr><td>Anonymous LLC</td><td>An LLC whose filing shows only a registered agent</td><td>Other recorded documents, news coverage, the property manager</td></tr>\n<tr><td>Ground lease</td><td>The landowner, while the tenant may own the building</td><td>Two separate owners: the land and the leasehold</td></tr>\n</tbody>\n</table>\n\n<h2>A Worked Example (Placeholder Names)</h2>\n<p>Here is what the chain looks like on a typical neighborhood retail center. The names below are placeholders to show the pattern, not a real property.</p>\n<ol>\n<li><strong>Assessor:</strong> owner of record is \"Main and Elm Retail LLC.\" Tax bills go to an office address two states away. That tells you the owner is not local.</li>\n<li><strong>Deed:</strong> Main and Elm Retail LLC took title. The deed is signed by \"J. Doe, Authorized Signatory.\"</li>\n<li><strong>State filing:</strong> the LLC's manager is \"Doe Capital Partners LLC,\" and its principal office matches the tax-bill address.</li>\n<li><strong>Web:</strong> Doe Capital's site lists J. Doe as managing partner, with an office phone.</li>\n</ol>\n<p>Result: you call Doe Capital and ask for the managing partner by name, instead of mailing a letter to an LLC that has no employees. The skill writes that chain into its report so you can see each link and check it.</p>\n<p>One member's verdict after using it: \"The property ownership research skill works like a dream!\" (Arik Roshanzamir, Founder, Bond Street Properties).</p>\n\n<h2>What to Check Before You Call</h2>\n<ul class=\"checks\">\n<li><strong>The deed date.</strong> Make sure the deed you are reading is the latest transfer. An old deed points you to a seller who already left.</li>\n<li><strong>Registered agent versus owner.</strong> A registered agent's name and address is not a lead.</li>\n<li><strong>Fallback sources.</strong> When the skill pivots to news, BBB or LinkedIn, treat that answer as a strong lead, not a record. Confirm it against a filing when you can.</li>\n<li><strong>Same-name matches.</strong> Common names on LinkedIn can point to the wrong person. Match the company, the city and the title.</li>\n<li><strong>Condos and ground leases.</strong> More than one owner means more than one call. Know which interest you are after before you dial.</li>\n</ul>\n\n<h2>How to Start</h2>\n<p>The skill and a full walkthrough are in the <a href=\"https://creaistudio.com/#pricing\">CRE AI Studio</a> Skills Library. Install it, answer the four setup questions, and test it first on an address where you already know the owner. If the answer matches, run it on your next real target. Try it, test it, break it, and if you build something like it yourself, share it.</p>\n<p>Owner identification is step one of deal sourcing. To find the properties worth looking up in the first place, see <a href=\"/use-cases/commercial-real-estate-prospecting-claude-cowork\">commercial real estate prospecting with Claude Cowork</a>. Once you have a name and need a verified email, see <a href=\"/use-cases/claude-mcp-connectors-linkedin-lead-list-apify-apollo\">Claude MCP connectors with Apify and Apollo</a>. For sourcing deals that never hit the market, read <a href=\"/use-cases/off-market-commercial-real-estate-ai-deal-sourcing\">our off-market deal sourcing guide</a>, and for how skills work in general, see <a href=\"/use-cases/claude-skills-commercial-real-estate-deal-analyzer\">Claude skills for commercial real estate</a>.</p>\n"
 },
 {
  "slug": "ai-training-for-employees-cre-professionals",
  "titleTag": "AI Training for Employees in CRE: Close the Gap | CRE AI Studio",
  "metaDescription": "AI training for employees hasn't reached many CRE firms. What the Harris Poll and Wharton data show, and a 30-day plan to build AI fluency on your own.",
  "h1": "AI Training for Employees in CRE: Why the Training Gap Is Yours to Close",
  "dek": "CRE pros are using AI almost daily and figuring it out alone, while many firms still have no training plan. Why waiting is no longer an option, and how to build fluency yourself.",
  "answerHtml": "<strong>TL;DR:</strong> AI training for employees hasn't kept up with AI use: in an October 2025 Harris Poll survey of U.S. hiring managers, 72% said their companies use AI, but 55% said they lack the resources or training to help employees use it. The tools now cost about $20 a month, so you don't have to wait. Treat AI fluency like a CCIM or your first underwriting reps and build it yourself, one real task at a time.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/ai-training-for-employees-cre-professionals",
  "ogImage": "https://creaistudio.com/use-cases-images/ai-training-for-employees-cre-professionals.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/ai-training-for-employees-cre-professionals.png",
  "ogImageAlt": "Diagram titled AI training for employees in CRE, by Topher Stephenson, with four cards: Figuring it out alone (brokers, asset managers and attorneys use AI daily with no playbook); Firms lag (72% use AI, but 55% lack the resources to train, per the Harris Poll); Tools are cheap (unlike ARGUS or CoStar, AI sits behind a $20 subscription); Own it (build fluency like a CCIM, with reps on real work every week). Takeaway: waiting for your firm to train you is no longer an option.",
  "imageCaption": "Diagram summarizing the case for owning your own AI training, adapted from the May 5, 2026 CRE AI Studio newsletter.",
  "ogDescription": "72% of companies use AI. More than half can't train their people on it. Why CRE pros should own their AI fluency, with a 30-day plan.",
  "twitterDescription": "Your firm probably isn't training you on AI. Treat it like your CCIM: something you earn yourself. The data, and a 30-day plan.",
  "faqHeading": "FAQ: AI training for employees in CRE",
  "faq": [
   {
    "q": "Do companies provide AI training for employees?",
    "a": "Many do not yet. In an Express Employment Professionals and Harris Poll survey released in October 2025, 72% of U.S. hiring managers said their companies use AI tools, but 55% said their organizations lack the resources or training to help employees use them. Wharton's 2025 report also found training investment softened even though nearly half of organizations reported technical skill gaps."
   },
   {
    "q": "How do I learn AI on my own as a commercial real estate professional?",
    "a": "Pick one paid tool, such as ChatGPT or Claude, and one task you do every week. Practice on documents you know well, like a lease or rent roll, so you can see the mistakes. Save the prompts that work, note where the tool fails, then turn your best prompt into something reusable and show a colleague."
   },
   {
    "q": "What is the difference between AI literacy and AI fluency?",
    "a": "Literacy is knowing what the tools are and what they can do. Fluency is knowing where AI fits in your own workflow, where it fails, and where your judgment still has to take over. Fluency only comes from reps: trying things on real work, breaking them, and refining until the output earns its place."
   },
   {
    "q": "Is a $20 a month AI subscription enough to learn AI for real estate work?",
    "a": "For learning, yes. The tools that used to change how CRE worked, such as ARGUS, CoStar and Yardi, were too expensive for individuals, so people waited for their firms. The strongest AI tools now sit behind roughly $20 a month subscriptions. Check your firm's rules before putting confidential deal documents into a personal plan."
   },
   {
    "q": "How can a CRE firm close its AI skills gap?",
    "a": "Name an owner for AI enablement and give it a budget line, even a small one. Pay for business seats rather than free plans, write a short AI policy, and ask the employees already experimenting on their own to show the team what they built. Train on named workflows, not on tool features in general."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/ai-training-for-employees-cre-professionals.png",
  "heroImageSrc": "/use-cases-images/ai-training-for-employees-cre-professionals.png",
  "author": "nadine",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/how-to-set-up-claude-cowork",
    "label": "May 5, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/how-to-set-up-claude-cowork",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-05-05",
  "bylineDate": "Dec 4, 2026",
  "kicker": "Perspective · AI training",
  "kickerHref": "/use-cases",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 6,
  "tools": [
   "claude",
   "chatgpt"
  ],
  "tasks": [],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    },
    {
     "key": "chatgpt",
     "name": "ChatGPT",
     "href": "/use-cases/tool/chatgpt"
    }
   ],
   "tasks": []
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "over-reliance-on-ai-cre-underwriting",
   "chatgpt-free-vs-paid-cre-firms",
   "ai-lease-abstraction-claude-chatgpt-template"
  ],
  "featured": false,
  "primaryKeyword": "ai training for employees",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/ai-training-for-employees-cre-professionals#article",
   "headline": "AI Training for Employees in CRE: Why the Training Gap Is Yours to Close",
   "description": "AI training for employees hasn't reached many CRE firms. What the Harris Poll and Wharton data show, and a 30-day plan to build AI fluency on your own.",
   "articleSection": "Perspectives",
   "keywords": [
    "AI training for employees",
    "AI upskilling",
    "AI literacy",
    "AI fluency",
    "how to learn AI",
    "AI skills gap",
    "commercial real estate AI training",
    "CRE professionals"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/ai-training-for-employees-cre-professionals.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/ai-training-for-employees-cre-professionals",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/ai-training-for-employees-cre-professionals",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "How to Set Up Claude Cowork for Commercial Real Estate",
     "url": "https://creaistudio.beehiiv.com/p/how-to-set-up-claude-cowork",
     "datePublished": "2026-05-05",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/ai-training-for-employees-cre-professionals#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "Do companies provide AI training for employees?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Many do not yet. In an Express Employment Professionals and Harris Poll survey released in October 2025, 72% of U.S. hiring managers said their companies use AI tools, but 55% said their organizations lack the resources or training to help employees use them. Wharton's 2025 report also found training investment softened even though nearly half of organizations reported technical skill gaps."
     }
    },
    {
     "@type": "Question",
     "name": "How do I learn AI on my own as a commercial real estate professional?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Pick one paid tool, such as ChatGPT or Claude, and one task you do every week. Practice on documents you know well, like a lease or rent roll, so you can see the mistakes. Save the prompts that work, note where the tool fails, then turn your best prompt into something reusable and show a colleague."
     }
    },
    {
     "@type": "Question",
     "name": "What is the difference between AI literacy and AI fluency?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Literacy is knowing what the tools are and what they can do. Fluency is knowing where AI fits in your own workflow, where it fails, and where your judgment still has to take over. Fluency only comes from reps: trying things on real work, breaking them, and refining until the output earns its place."
     }
    },
    {
     "@type": "Question",
     "name": "Is a $20 a month AI subscription enough to learn AI for real estate work?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "For learning, yes. The tools that used to change how CRE worked, such as ARGUS, CoStar and Yardi, were too expensive for individuals, so people waited for their firms. The strongest AI tools now sit behind roughly $20 a month subscriptions. Check your firm's rules before putting confidential deal documents into a personal plan."
     }
    },
    {
     "@type": "Question",
     "name": "How can a CRE firm close its AI skills gap?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Name an owner for AI enablement and give it a budget line, even a small one. Pay for business seats rather than free plans, write a short AI policy, and ask the employees already experimenting on their own to show the team what they built. Train on named workflows, not on tool features in general."
     }
    }
   ]
  },
  "bodyHtml": "<p>Across our conversations with CRE professionals this year, one pattern keeps coming up: people are using AI at work almost daily, and they're figuring it out alone. A broker pulling comps with ChatGPT between calls. An asset manager running lender memos through Claude before a meeting. An attorney testing prompts on a lease abstract over the weekend. There's no playbook for any of this, and nobody's getting reimbursed. They're just figuring it out.</p>\n<h2>Are CRE Firms Providing AI Training for Employees?</h2>\n<p>Mostly, no. We recently gave a presentation to a room of CRE senior leaders who admitted that training simply hasn't made it to their roadmaps.</p>\n<p>This isn't anecdotal. In an <a href=\"https://www.expresspros.com/file%20library/newsroom/america%20employed%20pdfs/10-22-25-eep-release-ae-download.pdf\">Express Employment Professionals and Harris Poll survey</a> released in October 2025, 72% of U.S. hiring managers said their companies use AI tools, up from 66% the fall before. But 55% admitted their organizations don't have the resources or training to help employees use them well. (The Harris Poll surveyed 1,000 U.S. hiring decision-makers online in June 2025.)</p>\n<p>Wharton's 2025 <a href=\"https://knowledge.wharton.upenn.edu/special-report/2025-ai-adoption-report\">Accountable Acceleration report</a> puts it more bluntly. Senior leaders openly acknowledge that training and capacity building are falling short. Nearly half of the organizations surveyed reported technical skill gaps, yet investment in training softened by 8 percentage points from the year before.</p>\n<h2>Why AI Training for Employees Lags Inside CRE Firms</h2>\n<p>This is by no means a knock on companies. Most firms don't yet have a clear owner for AI enablement, much less a budget line. L&amp;D teams are being asked to build curriculum around tools that change weekly, and IT and procurement are still working through governance and legal approvals.</p>\n<p>The technology is simply moving faster than any function inside the building can follow.</p>\n<p>But waiting for your firm to train you is no longer an option. AI fluency is moving from edge to baseline. Build it now and you'll be running the deals of the next decade. Wait, and you'll spend years catching up to people who didn't.</p>\n<h2>What AI Fluency Means for a CRE Professional</h2>\n<p>One thing fluency is not is chasing every new tool. It's understanding where AI fits into your workflow, where it fails, and where human judgment still has to live. That kind of fluency takes reps (Jonathan made that case in <a href=\"/use-cases/over-reliance-on-ai-cre-underwriting\">why analysts still need reps</a>). Reps you build by trying things, breaking things, and refining until the output earns its place in your work.</p>\n<p>What makes that harder is that most of us aren't used to self-directed professional education. The last time we focused on formal learning was probably school. Historically, the tools that changed how we worked (ARGUS, CoStar, Yardi, Salesforce) were cost-prohibitive for individuals to access on their own. We waited for our firms to license them and train us, because there was no other way.</p>\n<p>AI has broken that pattern. The most powerful tools in CRE history are now sitting behind a $20-a-month subscription, and they're improving every week. Until companies catch up, keeping up is on us.</p>\n<blockquote>Treat AI literacy the way you treated your CCIM, your law degree, your CFA, or your first hard-earned underwriting reps. As something you owned, earned and that nobody handed you.</blockquote>\n<h2>How to Get AI Training for Employees When Your Firm Doesn't Offer It: A 30-Day Plan</h2>\n<p>The CRE professionals we see thriving right now decided to take matters into their own hands, roll up their sleeves on their own time, and get smart about this. Here's a simple way to start. Use one paid AI plan and real (non-confidential, or firm-approved) work, not toy examples.</p>\n<h3>Week 1: Pick One Tool and One Recurring Task</h3>\n<p>Choose ChatGPT or Claude and stick with it for the month. Pick a task you do every week: comps notes, a lender memo, a market summary. Do it once with AI and once without, and compare.</p>\n<h3>Week 2: Practice on a Document You Know Cold</h3>\n<p>Run a lease or a rent roll you already know through the tool, so you can see exactly what it gets wrong. Our <a href=\"/use-cases/ai-lease-abstraction-claude-chatgpt-template\">lease abstraction template</a> and <a href=\"/use-cases/ai-rent-roll-cleanup-prompt\">rent roll cleanup prompt</a> are good starting points.</p>\n<h3>Week 3: Write Down What Works</h3>\n<p>Save the prompts that worked, with the corrections you had to make. Note where the tool failed and where your judgment had to step in. That list is the start of your own playbook.</p>\n<h3>Week 4: Make It Repeatable and Show Someone</h3>\n<p>Turn your best prompt into a saved instruction, project or skill so you don't retype it. Then show one colleague. Teaching it is the fastest way to find the gaps in what you know.</p>\n<ul class=\"checks\">\n<li>One task you now do faster, with a rough time saved</li>\n<li>A short list of prompts you trust</li>\n<li>A short list of things the AI gets wrong in your work</li>\n<li>One colleague who has seen it</li>\n</ul>\n<h3>If You Run the Team: AI Training for Employees That Closes the Skills Gap</h3>\n<p>Give the work an owner, even a part-time one, and a small budget line. Fund paid seats instead of free plans (here's why <a href=\"/use-cases/chatgpt-free-vs-paid-cre-firms\">a free plan isn't a strategy</a>). Ask the people already experimenting on their own to show the team what they've built. They're further along than your roadmap.</p>\n<h2>What Changes Once You're Fluent</h2>\n<p>You see it in the work itself. First drafts come back faster. Analysis catches things others miss. There's time to think, which is rare in this business. The longer people keep at it, the further they pull ahead.</p>\n<p>That is the reason <a href=\"https://creaistudio.com/#pricing\">CRE AI Studio</a> exists: a place to get those reps with other CRE professionals instead of figuring it out alone.</p>"
 },
 {
  "slug": "how-to-set-up-claude-cowork-claude-md",
  "titleTag": "How to Set Up Claude Cowork for CRE Work | CRE AI Studio",
  "metaDescription": "How to set up Claude Cowork for commercial real estate: a dedicated folder, global instructions, and the CLAUDE.md and memory.md files that keep deal context.",
  "h1": "How to Set Up Claude Cowork for CRE: The CLAUDE.md and memory.md Files",
  "dek": "A Cowork that forgets who you are every morning is just a chat window with file access. Here is the setup that fixes it: one dedicated folder, a CLAUDE.md file with your rules, and a memory.md file with your goals and decisions.",
  "answerHtml": "<strong>TL;DR:</strong> How to set up Claude Cowork for CRE work: connect it to one dedicated workspace folder, set your global instructions, and write two files: CLAUDE.md for who you are and your strict always/never rules, and memory.md for your business goals, active priorities and key decisions. Together they stop the context drift that makes AI output generic. Most of the value comes from these two files, not from any single setting.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/how-to-set-up-claude-cowork-claude-md",
  "ogImage": "https://creaistudio.com/use-cases-images/how-to-set-up-claude-cowork-claude-md.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/how-to-set-up-claude-cowork-claude-md.png",
  "ogImageAlt": "Diagram titled How to set up Claude Cowork, by Jonathan Buckelew, showing four steps in sequence. Step 1, One folder: connect a dedicated workspace folder, not your whole drive. Step 2, Settings: review privacy and capability settings and watch token use. Step 3, CLAUDE.md: your identity, communication style and always/never rules. Step 4, memory.md: goals, active priorities and key decisions, kept current. The takeaway reads: the two files stop context drift, so Claude starts every task knowing your deals.",
  "imageCaption": "Diagram summarizing Jonathan's Claude Cowork setup lesson, adapted from the May 5, 2026 CRE AI Studio newsletter.",
  "ogDescription": "The Claude Cowork setup Jonathan teaches CRE pros: one folder, global instructions, a CLAUDE.md with your rules and a memory.md that holds your deal priorities.",
  "twitterDescription": "Setting up Claude Cowork for CRE? Start with a dedicated folder plus two files, CLAUDE.md and memory.md, so Claude stops forgetting your deals and your rules.",
  "faqHeading": "FAQ: How to Set Up Claude Cowork",
  "faq": [
   {
    "q": "How to set up Claude Cowork for commercial real estate work?",
    "a": "Install the Claude desktop app on a paid plan, select Cowork in the message box (if you see the toggle), and connect one dedicated workspace folder instead of your whole drive. Then set global instructions and write two files: CLAUDE.md with your professional identity, communication preferences and always/never rules, and memory.md with your goals, active priorities and key decisions. Update memory.md as deals move."
   },
   {
    "q": "What is the difference between CLAUDE.md and memory.md?",
    "a": "CLAUDE.md is the global instruction file. It holds the things that rarely change: who you are, how you like to communicate and your strict always/never rules. memory.md is the strategic memory file. It holds what changes week to week: business goals, active priorities and key decisions. One sets the rules, the other carries your current context forward."
   },
   {
    "q": "Where are Claude Cowork global instructions?",
    "a": "Anthropic's help center says global instructions sit under Settings, then Cowork, using Edit next to Global instructions. In the newer combined Claude experience they appear as Instructions for Claude, and Claude Academy suggests opening Settings and searching for instructions. Folder and project instructions then apply on top of the global ones for that specific work."
   },
   {
    "q": "Which folder should I connect to Claude Cowork?",
    "a": "Make one dedicated workspace folder for Claude, with subfolders for active deals or properties, and keep CLAUDE.md and memory.md at the top. Cowork can only read and write in folders you connect, so a scoped folder keeps unrelated files private and gives Claude a predictable place to find context and save what it builds."
   },
   {
    "q": "What are Claude Cowork best practices for a CRE team?",
    "a": "Keep one workspace folder per person, write strict always/never rules for anything that leaves the building, and update memory.md whenever a deal decision is made. Read the files Claude writes back before trusting them. Keep the desktop app open when a task depends on local files, since local sessions can stop if the app closes or the computer sleeps."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/how-to-set-up-claude-cowork-claude-md.png",
  "heroImageSrc": "/use-cases-images/how-to-set-up-claude-cowork-claude-md.png",
  "author": "jonathan",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/how-to-set-up-claude-cowork",
    "label": "May 5, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/how-to-set-up-claude-cowork",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-05-05",
  "bylineDate": "Dec 4, 2026",
  "kicker": "AI Guide · Claude",
  "kickerHref": "/use-cases/tool/claude",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 6,
  "tools": [
   "claude"
  ],
  "tasks": [],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    }
   ],
   "tasks": []
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "claude-chat-vs-cowork-vs-claude-code-cre",
   "claude-writing-style-voice-md",
   "owner-statement-owner-report-claude-skill"
  ],
  "featured": false,
  "primaryKeyword": "how to set up claude cowork",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/how-to-set-up-claude-cowork-claude-md#article",
   "headline": "How to Set Up Claude Cowork for CRE: The CLAUDE.md and memory.md Files",
   "description": "How to set up Claude Cowork for commercial real estate: a dedicated folder, global instructions, and the CLAUDE.md and memory.md files that keep deal context.",
   "articleSection": "AI Guides",
   "keywords": [
    "how to set up claude cowork",
    "claude cowork setup",
    "claude.md file",
    "claude memory.md",
    "claude cowork global instructions",
    "claude cowork best practices",
    "claude.md examples",
    "claude cowork for commercial real estate"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/how-to-set-up-claude-cowork-claude-md.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/how-to-set-up-claude-cowork-claude-md",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/how-to-set-up-claude-cowork-claude-md",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "How to Set Up Claude Cowork for Commercial Real Estate",
     "url": "https://creaistudio.beehiiv.com/p/how-to-set-up-claude-cowork",
     "datePublished": "2026-05-05",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/how-to-set-up-claude-cowork-claude-md#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "How to set up Claude Cowork for commercial real estate work?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Install the Claude desktop app on a paid plan, select Cowork in the message box (if you see the toggle), and connect one dedicated workspace folder instead of your whole drive. Then set global instructions and write two files: CLAUDE.md with your professional identity, communication preferences and always/never rules, and memory.md with your goals, active priorities and key decisions. Update memory.md as deals move."
     }
    },
    {
     "@type": "Question",
     "name": "What is the difference between CLAUDE.md and memory.md?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "CLAUDE.md is the global instruction file. It holds the things that rarely change: who you are, how you like to communicate and your strict always/never rules. memory.md is the strategic memory file. It holds what changes week to week: business goals, active priorities and key decisions. One sets the rules, the other carries your current context forward."
     }
    },
    {
     "@type": "Question",
     "name": "Where are Claude Cowork global instructions?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Anthropic's help center says global instructions sit under Settings, then Cowork, using Edit next to Global instructions. In the newer combined Claude experience they appear as Instructions for Claude, and Claude Academy suggests opening Settings and searching for instructions. Folder and project instructions then apply on top of the global ones for that specific work."
     }
    },
    {
     "@type": "Question",
     "name": "Which folder should I connect to Claude Cowork?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Make one dedicated workspace folder for Claude, with subfolders for active deals or properties, and keep CLAUDE.md and memory.md at the top. Cowork can only read and write in folders you connect, so a scoped folder keeps unrelated files private and gives Claude a predictable place to find context and save what it builds."
     }
    },
    {
     "@type": "Question",
     "name": "What are Claude Cowork best practices for a CRE team?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Keep one workspace folder per person, write strict always/never rules for anything that leaves the building, and update memory.md whenever a deal decision is made. Read the files Claude writes back before trusting them. Keep the desktop app open when a task depends on local files, since local sessions can stop if the app closes or the computer sleeps."
     }
    }
   ]
  },
  "bodyHtml": "<p>Most people open Claude Cowork, run one task, get a decent answer and never touch the setup. Then every session starts from zero. Claude doesn't know you run a value-add multifamily strategy, that your lender wants the DSCR on page one, or that you never send a number to an investor without a second set of eyes.</p>\n<p>In our May 2026 Studio lesson, I walked our students through the setup that fixes that: the technical first steps, and then the two files that turn Cowork from isolated, one-off conversations into a working environment where Claude has the files and context it needs.</p>\n\n<h2>Why How You Set Up Claude Cowork Matters in CRE</h2>\n<p>Our industry runs on high-stakes consistency and deep project context. An asset manager juggling a refinance, a renovation budget and a quarterly investor update can't afford an assistant that forgets last week's decision on the reserve balance. A broker can't have a draft go out in the wrong tone to a client they've worked with for ten years.</p>\n<p>Standard AI tools suffer from context drift: the longer and more scattered the work, the more the model loses the thread and falls back to generic output. The setup below is how you stop it.</p>\n\n<h2>How to Set Up Claude Cowork in Five Steps</h2>\n<h3>Step 1: How to Set Up Claude Cowork With a Dedicated Folder</h3>\n<p>As of December 2026, <a href=\"https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork\">Anthropic's help center</a> lists Cowork on the Claude desktop app for all paid plans (Mac and Windows, with Linux in beta), and on web and mobile for some plans. You open Claude and select Cowork in the message box; in the newer combined Claude experience there is no separate toggle, and any conversation can take on a Cowork task.</p>\n<p>The first real decision is the folder. Cowork can only read and write files in folders you've connected, so make one dedicated workspace folder for Claude instead of pointing it at your entire Documents directory. Inside it, a simple structure works:</p>\n<pre class=\"prompt\"><code>Claude Workspace/\n  CLAUDE.md\n  memory.md\n  Deals/\n    Maple Court (acquisition)/\n    Oak Ridge (refinance)/\n  Reports/\n  Templates/</code></pre>\n\n<h3>Step 2: Review Your Privacy and Capability Settings</h3>\n<p>Before you hand Claude real deal files, go through the privacy and capability settings in the app and decide what Claude is allowed to touch. Connect only the tools you need for the work, like email or calendar, and add more as your workflows grow.</p>\n\n<h3>Step 3: Get Smart About Token Efficiency</h3>\n<p>Every file Claude reads and every long instruction costs usage. Keep your instruction files tight, put reference material in the folder instead of pasting it into every chat, and don't feed Claude a 200-page document when the 10 pages that matter will do.</p>\n\n<h3>Step 4: Write Your CLAUDE.md File</h3>\n<p>This is the global instruction file. It defines your professional identity, your communication preferences and your strict always/never rules.</p>\n<h3>Step 5: Start Your memory.md File</h3>\n<p>This is the strategic memory file: a living record of your business goals, active priorities and key decisions. It gives Claude a long-term brain.</p>\n<p>Steps 4 and 5 are where most of the value lives, so here is what goes in each.</p>\n\n<h2>What Goes in a CLAUDE.md File</h2>\n<p>Keep it to the things that rarely change. Here is a CLAUDE.md example for a multifamily asset manager. Swap in your own details.</p>\n<pre class=\"prompt\"><code># CLAUDE.md\n\n## Who I am\nAsset manager, 14 garden-style multifamily properties in the Southeast, value-add strategy.\nI report to two equity partners and a handful of LPs.\n\n## How I communicate\n- Lead with the number, then the reason.\n- Short paragraphs. Tables for anything with more than three figures.\n- Investor-facing drafts are formal. Internal notes can be blunt.\n\n## Always\n- Show your math and cite which file each number came from.\n- Flag any figure that moved more than 10% from the prior period.\n- Save finished files to the deal's folder, not the workspace root.\n\n## Never\n- Never send or schedule an email without my explicit approval.\n- Never round occupancy or DSCR in an investor-facing document.\n- Never guess a number. If it isn't in the files, say so.</code></pre>\n<p>The always/never rules carry the most weight. They are how you encode the judgment you'd otherwise repeat in every prompt.</p>\n\n<h2>What Goes in a memory.md File</h2>\n<p>memory.md holds what changes: the context Claude needs to pick up where you left off. A starting version:</p>\n<pre class=\"prompt\"><code># memory.md\n\n## Goals this year\n- Refinance Oak Ridge before the rate cap expires.\n- Push portfolio occupancy back above our underwritten level.\n\n## Active priorities\n- Maple Court: renovation scope and budget due to partners this month.\n- Q3 investor update.\n\n## Key decisions (newest first)\n- Held back the second renovation phase at Maple Court until lease-up data comes in.\n- Switched to a quarterly, not monthly, LP report format.</code></pre>\n<p>Tell Claude to read both files at the start of every task and to propose updates to memory.md when a decision gets made. That is the habit that prevents context drift.</p>\n\n<h2>How to Set Up Claude Cowork Instructions: Global Instructions vs CLAUDE.md</h2>\n<p>Cowork also has a built-in place for standing rules. Per Anthropic's help center, global instructions sit under Settings, then Cowork (in the newer combined Claude experience they show up as Instructions for Claude), and folder instructions add project-specific context when you select a local folder on desktop. <a href=\"https://academy.claude.com/tutorials/customize-claude-cowork\">Claude Academy</a> notes project instructions apply on top of the global ones.</p>\n<p>A simple way to use both: keep your global instructions short and point them at the files, so the detail lives in documents you can read, edit and version.</p>\n<pre class=\"prompt\"><code>At the start of every task, read CLAUDE.md and memory.md in my workspace folder and follow them. When I make a decision or a priority changes, propose a one-line update to memory.md before you finish.</code></pre>\n\n<h2>A Worked Example: The Q3 Investor Update</h2>\n<p>Without the setup, asking Cowork for a Q3 investor update gets you a generic template. With it, the same request reads your communication rules (lead with the number, formal tone for LPs), your always rule (cite the source file for every figure), your never rule (no rounding DSCR) and your memory.md (the format switched to quarterly, the renovation phase was held back). The first draft starts much closer to something you'd actually send.</p>\n<pre class=\"prompt\"><code>Draft the Q3 investor update for the portfolio using the T12s and rent rolls in each deal folder. Follow CLAUDE.md. Use memory.md for this quarter's decisions and explain the Maple Court renovation hold in two sentences. Save it to Reports/ as a Word document.</code></pre>\n<p>If you want the reporting side built out further, our <a href=\"/use-cases/owner-statement-owner-report-claude-skill\">owner statement skill</a> and <a href=\"/use-cases/property-management-reporting-email-dashboard-claude\">property management reporting walkthrough</a> show what this looks like once the context is in place.</p>\n\n<h2>Limits and What to Check</h2>\n<ul class=\"checks\">\n<li>Read every file Claude writes back, including any update it proposes to memory.md. A wrong line in memory becomes a wrong assumption in every task after it.</li>\n<li>Keep sensitive files (LP personal data, side letters) out of the workspace folder unless the task needs them.</li>\n<li>Keep the desktop app open for tasks that use local files. Anthropic notes local sessions may end if the app closes or the computer sleeps.</li>\n<li>Prune both files every month or so. A bloated CLAUDE.md costs usage and buries the rules that matter.</li>\n<li>Projects in Cowork can carry their own instructions and memory. Decide whether a deal belongs in your main folder or its own project so context doesn't bleed between deals.</li>\n</ul>\n\n<h2>How to Start</h2>\n<p>Block 30 minutes. Make the folder, write a first CLAUDE.md with five always and five never rules, and start memory.md with your top three priorities. Run one real task you do every week and see what changes. Then refine.</p>\n<p>These two files are the starting point for a full second brain in Claude, and they are where everything else plugs in later, including a <a href=\"/use-cases/claude-writing-style-voice-md\">voice.md file that sets your Claude writing style</a>. If you are still deciding where Cowork fits next to Chat and Claude Code, start with our <a href=\"/use-cases/claude-chat-vs-cowork-vs-claude-code-cre\">Claude Chat vs Cowork vs Claude Code</a> breakdown. The full recorded lesson is in <a href=\"https://creaistudio.com/#pricing\">CRE AI Studio</a>.</p>"
 },
 {
  "slug": "claude-chat-vs-cowork-vs-claude-code-cre",
  "titleTag": "Claude Chat vs Cowork vs Claude Code for CRE | CRE AI Studio",
  "metaDescription": "Claude Chat vs Cowork vs Claude Code for CRE: what each one does, which commercial real estate tasks fit where, and what the 2026 Chat-Cowork merge changed.",
  "h1": "Claude Chat vs Cowork vs Claude Code: Which One Fits Your CRE Work?",
  "dek": "Chat answers questions, Cowork works on your real files and tools, and Claude Code builds software. Here is how to match each one to the CRE job in front of you, updated for the September 2026 merge of Chat and Cowork.",
  "answerHtml": "<strong>TL;DR:</strong> Claude Chat vs Cowork comes down to whether the job lives inside one conversation or touches your real files and tools: use Chat for quick questions and drafts, and Cowork for multi-step work like turning an OM into an Excel pro forma. Claude Code is for building custom tools that don't exist yet. Start with Chat, move to Cowork when you want real workflow automation, and try Code when you want to build something of your own.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/claude-chat-vs-cowork-vs-claude-code-cre",
  "ogImage": "https://creaistudio.com/use-cases-images/claude-chat-vs-cowork-vs-claude-code-cre.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/claude-chat-vs-cowork-vs-claude-code-cre.png",
  "ogImageAlt": "Diagram titled Claude Chat vs Cowork vs Claude Code, showing three cards in sequence. Card 1, Chat: quick questions and drafts inside one conversation, beginner level. Card 2, Cowork: multi-step work on your real files and tools, like turning an offering memorandum into a pro forma. Card 3, Claude Code: builds custom tools that don't exist yet, advanced level. The takeaway reads: start with Chat, move to Cowork for real workflows, use Code to build your own tools.",
  "imageCaption": "Diagram summarizing Topher's guide to Claude Chat, Cowork and Claude Code, adapted from the Apr 28, 2026 CRE AI Studio newsletter.",
  "ogDescription": "Chat for questions, Cowork for real files and multi-step CRE workflows, Claude Code for building your own tools. A practical guide for brokers and asset managers.",
  "twitterDescription": "Which Claude should a CRE pro use? Chat, Cowork or Claude Code, matched to real tasks like lease questions, OM pro formas and custom deal tools.",
  "faqHeading": "FAQ: Claude Chat vs Cowork vs Claude Code",
  "faq": [
   {
    "q": "Claude Chat vs Cowork: which should I use for commercial real estate work?",
    "a": "Use Chat when the task starts and ends with text in one conversation: explaining an SNDA clause, sanity-checking a cap rate, drafting an LOI response. Use Cowork when the work touches real files and tools across several steps, like turning an offering memorandum into an Excel pro forma or a rent roll into a PDF screening report. We use all three, and Cowork is the one we use most."
   },
   {
    "q": "Is Claude Cowork discontinued now that it merged with chat?",
    "a": "No. On September 16, 2026, Anthropic announced that Claude Cowork and chat are merging into one Claude, rolling out to Pro, Max and Ultra plans over the following weeks. Cowork users keep their chats, projects, artifacts, connectors and skills. The choice still exists inside that one app: a steered conversation, or handing Claude a goal to work across your files and tools."
   },
   {
    "q": "What is the difference between Claude Code and Claude Cowork?",
    "a": "Cowork runs on the same agentic engine as Claude Code but needs no terminal. You give it a goal and it works across your files, email, calendar and connected apps. Claude Code is built for writing and running software. In CRE, Cowork handles the work itself, while Code builds new tools, like a call list generator or a rent comp scraper, that you then use."
   },
   {
    "q": "Do I need Claude Code if I'm not a developer?",
    "a": "Not to get value from Claude. Most CRE professionals should master Chat and Cowork first. Claude Code is worth learning when you keep thinking you wish a tool existed for your portfolio. You need some comfort with a command line, but Claude writes, runs and debugs the code. You act as the architect and Claude does the building."
   },
   {
    "q": "Which Claude tool should a broker or asset manager start with?",
    "a": "Start with Chat because there is no setup. If you can text, you can use it. Once you find yourself copying the same files into chat every week, move to Cowork and connect a folder and a couple of tools. Explore Claude Code when you want to build something custom, such as an underwriting calculator or a dashboard for your properties."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/claude-chat-vs-cowork-vs-claude-code-cre.png",
  "heroImageSrc": "/use-cases-images/claude-chat-vs-cowork-vs-claude-code-cre.png",
  "author": "topher",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/claude-chat-vs-cowork-vs-claude-code",
    "label": "Apr 28, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/claude-chat-vs-cowork-vs-claude-code",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-04-28",
  "bylineDate": "Dec 4, 2026",
  "kicker": "AI Guide · Claude",
  "kickerHref": "/use-cases/tool/claude",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 7,
  "tools": [
   "claude"
  ],
  "tasks": [
   "underwriting",
   "rent-rolls"
  ],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    }
   ],
   "tasks": [
    {
     "key": "underwriting",
     "name": "Underwriting",
     "href": "/use-cases/task/underwriting"
    },
    {
     "key": "rent-rolls",
     "name": "Rent Rolls",
     "href": "/use-cases/task/rent-rolls"
    }
   ]
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "how-to-set-up-claude-cowork-claude-md",
   "multifamily-underwriting-claude-cowork",
   "real-estate-deal-analyzer-claude-code"
  ],
  "featured": false,
  "primaryKeyword": "claude chat vs cowork",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/claude-chat-vs-cowork-vs-claude-code-cre#article",
   "headline": "Claude Chat vs Cowork vs Claude Code: Which One Fits Your CRE Work?",
   "description": "Claude Chat vs Cowork vs Claude Code for CRE: what each one does, which commercial real estate tasks fit where, and what the 2026 Chat-Cowork merge changed.",
   "articleSection": "AI Guides",
   "keywords": [
    "claude chat vs cowork",
    "claude cowork vs claude code",
    "claude chat vs cowork vs code",
    "claude vs claude code",
    "what is claude cowork",
    "claude cowork use cases",
    "claude for commercial real estate",
    "ai tools for cre"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/claude-chat-vs-cowork-vs-claude-code-cre.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/claude-chat-vs-cowork-vs-claude-code-cre",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/claude-chat-vs-cowork-vs-claude-code-cre",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "Claude for CRE: Claude Chat vs. Cowork vs. Claude Code, Which One for Commercial Real Estate?",
     "url": "https://creaistudio.beehiiv.com/p/claude-chat-vs-cowork-vs-claude-code",
     "datePublished": "2026-04-28",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/claude-chat-vs-cowork-vs-claude-code-cre#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "Claude Chat vs Cowork: which should I use for commercial real estate work?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Use Chat when the task starts and ends with text in one conversation: explaining an SNDA clause, sanity-checking a cap rate, drafting an LOI response. Use Cowork when the work touches real files and tools across several steps, like turning an offering memorandum into an Excel pro forma or a rent roll into a PDF screening report. We use all three, and Cowork is the one we use most."
     }
    },
    {
     "@type": "Question",
     "name": "Is Claude Cowork discontinued now that it merged with chat?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "No. On September 16, 2026, Anthropic announced that Claude Cowork and chat are merging into one Claude, rolling out to Pro, Max and Ultra plans over the following weeks. Cowork users keep their chats, projects, artifacts, connectors and skills. The choice still exists inside that one app: a steered conversation, or handing Claude a goal to work across your files and tools."
     }
    },
    {
     "@type": "Question",
     "name": "What is the difference between Claude Code and Claude Cowork?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Cowork runs on the same agentic engine as Claude Code but needs no terminal. You give it a goal and it works across your files, email, calendar and connected apps. Claude Code is built for writing and running software. In CRE, Cowork handles the work itself, while Code builds new tools, like a call list generator or a rent comp scraper, that you then use."
     }
    },
    {
     "@type": "Question",
     "name": "Do I need Claude Code if I'm not a developer?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Not to get value from Claude. Most CRE professionals should master Chat and Cowork first. Claude Code is worth learning when you keep thinking you wish a tool existed for your portfolio. You need some comfort with a command line, but Claude writes, runs and debugs the code. You act as the architect and Claude does the building."
     }
    },
    {
     "@type": "Question",
     "name": "Which Claude tool should a broker or asset manager start with?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Start with Chat because there is no setup. If you can text, you can use it. Once you find yourself copying the same files into chat every week, move to Cowork and connect a folder and a couple of tools. Explore Claude Code when you want to build something custom, such as an underwriting calculator or a dashboard for your properties."
     }
    }
   ]
  },
  "bodyHtml": "<p>Most CRE professionals know Claude as the chatbot you type questions into. Anthropic actually built three different ways to work with it, and each one fits a different kind of job. Pick the wrong one and you end up pasting a 60-page OM into a chat window and retyping the output into Excel. Pick the right one and the pro forma shows up as a working spreadsheet.</p>\n<p>Here is the breakdown we use with our members, with the CRE tasks that belong in each.</p>\n\n<h2>Claude Chat vs Cowork vs Claude Code at a Glance</h2>\n<table>\n<thead><tr><th></th><th>Claude Chat</th><th>Claude Cowork</th><th>Claude Code</th></tr></thead>\n<tbody>\n<tr><td><strong>Think of it as</strong></td><td>Your AI thinking partner</td><td>Your AI assistant with hands</td><td>Your AI developer</td></tr>\n<tr><td><strong>Best for</strong></td><td>Quick tasks inside one conversation</td><td>Multi-step work on real files and tools</td><td>Building custom tools that don't exist yet</td></tr>\n<tr><td><strong>CRE example</strong></td><td>Explain an SNDA clause in plain English</td><td>Turn an OM into an Excel pro forma</td><td>Build a smart call list generator</td></tr>\n<tr><td><strong>Skill level</strong></td><td>Beginner</td><td>Intermediate</td><td>Advanced</td></tr>\n<tr><td><strong>Where it ran (April 2026)</strong></td><td>claude.ai, iOS, Android; free and paid</td><td>Claude Desktop app (Mac and Windows)</td><td>Terminal / CLI, VS Code</td></tr>\n</tbody>\n</table>\n\n<h2>Claude Chat vs Cowork After the September 2026 Merge</h2>\n<p>One update since we first wrote this in April 2026. On September 16, 2026, Anthropic announced that <a href=\"https://claude.com/resources/articles/cowork-is-now-claude\">Claude Cowork and chat are merging into one Claude</a>, rolling out to Pro, Max and Ultra plans across web, desktop and mobile over the following weeks. Existing Cowork users keep their chats, projects, artifacts, connectors and skills.</p>\n<p>So you may no longer see two separate buttons. The decision did not go away, though. Anthropic's own <a href=\"https://academy.claude.com/tutorials/choosing-between-claude-cowork-or-chat\">Claude Academy tutorial</a> still frames it the same way: chat is a conversation you steer turn by turn, and Cowork is where you describe the goal and Claude works across your files and tools. That is the line this guide draws too.</p>\n\n<h2>Claude Chat: Your AI Thinking Partner</h2>\n<p>This is the Claude most people know: the chat at claude.ai and in the mobile apps. You type a question, upload a document or paste some text, and Claude responds. Simple, fast, no setup.</p>\n<p>Chat is your go-to for quick tasks that live inside a single conversation:</p>\n<ul>\n<li>Summarize a lease abstract.</li>\n<li>Ask whether a cap rate makes sense for a Class B multifamily deal in a specific submarket.</li>\n<li>Draft an LOI response.</li>\n<li>Have it explain an SNDA clause in plain English.</li>\n<li>Brainstorm value-add strategies for a new acquisition.</li>\n</ul>\n<p>If the task starts and ends with text in a chat window, this is your tool. Skill level: beginner. If you can text, you can use Claude Chat.</p>\n\n<h2>What Is Claude Cowork?</h2>\n<p>Cowork is where Claude goes from conversationalist to operator. It gives Claude access to your actual files, your email, your calendar and apps like Stripe and Slack, and lets it take action across all of them. It can read an Excel rent roll, build a PDF report, draft an email and schedule a follow-up. It also runs skills: pre-built playbooks for specific tasks like underwriting an OM or analyzing a T12.</p>\n<p>Under the hood, Anthropic says <a href=\"https://academy.claude.com/tutorials/choosing-between-claude-cowork-or-chat\">Cowork runs on the same agentic engine as Claude Code</a>, without the terminal. On the desktop app it reads and writes files where they sit on your computer, with no upload or download step, and its <a href=\"https://claude.com/docs/cowork/overview.md\">output includes Excel files with working formulas</a>, PowerPoint decks and formatted documents. By default, Claude asks before it takes an action.</p>\n\n<h3>Claude Cowork Use Cases in CRE</h3>\n<ul>\n<li><strong>OM to pro forma.</strong> Upload an offering memorandum and have it build an Excel pro forma with 5-year cash flows, debt analysis and returns. We walk through a full version in <a href=\"/use-cases/multifamily-underwriting-claude-cowork\">multifamily underwriting with Claude Cowork</a>.</li>\n<li><strong>Rent roll screening.</strong> Drop in a rent roll and get a professional PDF screening report with occupancy trends, loss-to-lease analysis and lease expiration risk.</li>\n<li><strong>Recurring prep work.</strong> Have it prep a weekly newsletter by pulling from your meetings, email and community. Our own CRE AI Studio newsletter was prepped entirely in Cowork when we wrote this.</li>\n</ul>\n<p>Skill level: intermediate. You don't need to code, but you'll get more out of it once you learn to connect tools and use skills. Setup is where most people stall, so we wrote a separate guide on <a href=\"/use-cases/how-to-set-up-claude-cowork-claude-md\">how to set up Claude Cowork</a> with the two files that make it remember how you work.</p>\n\n<h2>Claude Cowork vs Claude Code: When You Need a Builder</h2>\n<p>Claude Code started as a command-line tool that lives in your terminal. You describe what you want built, and Claude writes the code, runs it, debugs it and iterates on its own. Think of it less as a chatbot and more as a junior developer who works at 10x speed and never sleeps. (As of December 2026, Anthropic also offers <a href=\"https://claude.com/product/claude-code\">Claude Code in VS Code and JetBrains, a desktop app, the web and mobile</a>.)</p>\n<p>Code is for building custom tools that don't exist yet. One of our community members used Claude Code to build an entire smart call list generator with entity scaffolding, owner list filters, propensity scoring and integration tests in about two hours. Other members have built property management dashboards, automated rent comp scrapers, tenant CRM apps and custom underwriting calculators. For a worked build, see our <a href=\"/use-cases/real-estate-deal-analyzer-claude-code\">real estate deal analyzer built in Claude Code</a>.</p>\n<p>Skill level: advanced. You'll need some comfort with the command line, but Claude Code handles the actual programming. You are the architect and Claude is the builder.</p>\n<p>The simplest way to settle Claude Cowork vs Claude Code: Cowork does the work, Code builds the tool that does the work. If you've ever thought \"I wish there was a tool that did X for my portfolio,\" that is a Claude Code job.</p>\n\n<h2>How to Choose Between Claude Chat vs Cowork on a Real Deal</h2>\n<h3>Claude Chat vs Cowork: The One-Question Test</h3>\n<p>Ask yourself: does this task touch a real file or another tool, and does it take more than one step? If no, use Chat. If yes, use Cowork. If the answer is \"I need something that doesn't exist,\" that is Code.</p>\n<h3>One Deal, Three Tools</h3>\n<p>Say a broker sends you an OM for a Class B multifamily property. Here is how the work splits:</p>\n<ol>\n<li><strong>Chat, first read.</strong> Paste the summary page and ask whether the in-place cap rate makes sense for that submarket, and what questions you should send the broker.</li>\n<li><strong>Cowork, the real work.</strong> Point it at the folder with the OM and the T12 and ask for an Excel pro forma with 5-year cash flows, debt analysis and returns, saved back to the same folder.</li>\n<li><strong>Code, the tool for next time.</strong> If you screen dozens of OMs a month, have Claude Code build a small app that runs your screening criteria on every new one.</li>\n</ol>\n<p>A Cowork request for step 2 can be this plain:</p>\n<pre class=\"prompt\"><code>In the Deals/Maple Court folder, read the offering memorandum and the T12. Build an Excel pro forma with 5-year cash flows, a debt analysis and returns. Use working formulas, list every assumption on its own tab, and flag anything in the T12 that looks off before you start.</code></pre>\n\n<h2>Limits and What to Check</h2>\n<ul class=\"checks\">\n<li>Check every number Cowork pulls from an OM or T12 against the source document before it goes into an IC memo.</li>\n<li>Open the formulas in any pro forma it builds. Working formulas are the point; hardcoded values are a red flag.</li>\n<li>Give Cowork a dedicated folder, not your whole drive. It only reads and writes in folders you connect.</li>\n<li>Read the plan before Cowork takes an action in email or calendar. It asks first by default; keep it that way for anything client-facing.</li>\n<li>Treat Claude Code output like a junior developer's work: run the tests and try it on a deal you already know before you trust it.</li>\n</ul>\n\n<h2>How to Start</h2>\n<p>Most CRE professionals should start with Chat, move to Cowork once they're ready for real workflow automation, and explore Code when they want to build something custom. You don't need all three on day one. Knowing they exist means you can match the right tool to the right job instead of forcing everything through a chat window.</p>\n<p>We use all three pretty much daily, with Cowork being the tool we use the most. Once you're working in Cowork, the next question is usually whether a recurring task should become a skill, which is where a build like our <a href=\"/use-cases/claude-skills-commercial-real-estate-deal-analyzer\">Claude skills deal analyzer</a> comes in.</p>"
 },
 {
  "slug": "over-reliance-on-ai-cre-underwriting",
  "titleTag": "Over-Reliance on AI in CRE Underwriting | CRE AI Studio",
  "metaDescription": "Over-reliance on AI is producing CRE analysts who can't spot a bad model. Why judgment still comes from reps, and how to check AI-built underwriting first.",
  "h1": "Over-Reliance on AI in CRE Underwriting: Why Analysts Still Need Reps",
  "dek": "A real estate professor watches students submit whatever ChatGPT returns. A multifamily asset manager with 10+ years on why AI only multiplies judgment you already have, and how to build it.",
  "answerHtml": "<strong>TL;DR:</strong> Over-reliance on AI in CRE underwriting means trusting a model you couldn't build or defend yourself. AI is a force multiplier, but if you skipped the reps it just helps you be wrong faster and with more confidence. Learn the manual way first, teach the AI the task step by step before you turn it into a skill, and check every assumption before IC.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/over-reliance-on-ai-cre-underwriting",
  "ogImage": "https://creaistudio.com/use-cases-images/over-reliance-on-ai-cre-underwriting.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/over-reliance-on-ai-cre-underwriting.png",
  "ogImageAlt": "Diagram titled Over-reliance on AI in CRE underwriting, by Jonathan Buckelew, with four cards: The warning sign (students submit whatever ChatGPT returns, unchecked); Judgment equals reps (kicked-in doors and tax reassessments never show up in AI output); Teach it first (walk the AI through the task, then have it build the skill); Force multiplier (with reps you move 10x faster, without them you're wrong faster). Takeaway: learn the manual way to get really good at the automated way.",
  "imageCaption": "Diagram summarizing Jonathan Buckelew's argument on AI and underwriting reps, adapted from the Apr 28, 2026 CRE AI Studio newsletter.",
  "ogDescription": "\"If you skipped the reps? AI just helps you be wrong faster.\" Why CRE analysts still need to build models by hand, and how to check AI output.",
  "twitterDescription": "AI multiplies the judgment you already have. A multifamily asset manager on reps, T12 red flags and building Claude skills that don't guess.",
  "faqHeading": "FAQ: Over-reliance on AI in CRE underwriting",
  "faq": [
   {
    "q": "What is over-reliance on AI in commercial real estate?",
    "a": "It is trusting AI output you could not produce or defend on your own. In underwriting that looks like submitting a model ChatGPT built without checking its assumptions, stress-testing rent growth, or asking why a T12 line spiked. The risk is not that AI is always wrong. It is that someone without enough reps cannot tell when it is."
   },
   {
    "q": "Can I use ChatGPT or Claude to underwrite a real estate deal?",
    "a": "You can use either one to speed up underwriting, as long as someone who understands the deal checks the result. Have it organize the T12 and rent roll, flag anomalies and build a first draft. Then verify every assumption against source documents, stress-test the key inputs and confirm the formulas tie out before anything goes to an investment committee."
   },
   {
    "q": "Will AI replace real estate analysts?",
    "a": "Not the ones with judgment. AI can build a model fast, but it cannot walk a unit, notice a kicked-in door on an 'occupied' unit, or catch a tax reassessment that breaks the deal thesis. Analysts who pair real reps with AI move much faster. The risk is for people who use AI in place of learning the work."
   },
   {
    "q": "Should I still learn real estate financial modeling by hand?",
    "a": "Yes. Building models line by line is how you learn what the numbers should look like, which is the only way to spot when an AI output is off. Build several yourself, watch an experienced person model a deal from start to finish, then use AI to go faster on the work you already understand."
   },
   {
    "q": "How do I build a Claude skill that does a task the way I do it?",
    "a": "Do the task with Claude first, step by step, in one chat. For example, walk it through a T12 review with your exact steps and correct it as you go. Then ask it to turn what you just did into a skill. Because it has done the task with you, it guesses less and the skill comes out more accurate."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/over-reliance-on-ai-cre-underwriting.png",
  "heroImageSrc": "/use-cases-images/over-reliance-on-ai-cre-underwriting.png",
  "author": "jonathan",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/claude-chat-vs-cowork-vs-claude-code",
    "label": "Apr 28, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/claude-chat-vs-cowork-vs-claude-code",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-04-28",
  "bylineDate": "Dec 4, 2026",
  "kicker": "Perspective · AI and judgment",
  "kickerHref": "/use-cases/task/underwriting",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 7,
  "tools": [
   "claude",
   "chatgpt"
  ],
  "tasks": [
   "underwriting"
  ],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    },
    {
     "key": "chatgpt",
     "name": "ChatGPT",
     "href": "/use-cases/tool/chatgpt"
    }
   ],
   "tasks": [
    {
     "key": "underwriting",
     "name": "Underwriting",
     "href": "/use-cases/task/underwriting"
    }
   ]
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "real-estate-underwriting-model-review-claude-chatgpt",
   "ai-spreadsheet-analysis-error-check-real-estate",
   "ai-training-for-employees-cre-professionals"
  ],
  "featured": false,
  "primaryKeyword": "over reliance on ai",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/over-reliance-on-ai-cre-underwriting#article",
   "headline": "Over-Reliance on AI in CRE Underwriting: Why Analysts Still Need Reps",
   "description": "Over-reliance on AI is producing CRE analysts who can't spot a bad model. Why judgment still comes from reps, and how to check AI-built underwriting first.",
   "articleSection": "Perspectives",
   "keywords": [
    "over-reliance on AI",
    "AI overreliance",
    "CRE underwriting",
    "real estate financial modeling",
    "AI financial modeling",
    "junior analyst AI",
    "T12 review",
    "Claude skill"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/over-reliance-on-ai-cre-underwriting.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/over-reliance-on-ai-cre-underwriting",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/over-reliance-on-ai-cre-underwriting",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "Claude for CRE: Claude Chat vs. Cowork vs. Claude Code, Which One for Commercial Real Estate?",
     "url": "https://creaistudio.beehiiv.com/p/claude-chat-vs-cowork-vs-claude-code",
     "datePublished": "2026-04-28",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/over-reliance-on-ai-cre-underwriting#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "What is over-reliance on AI in commercial real estate?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "It is trusting AI output you could not produce or defend on your own. In underwriting that looks like submitting a model ChatGPT built without checking its assumptions, stress-testing rent growth, or asking why a T12 line spiked. The risk is not that AI is always wrong. It is that someone without enough reps cannot tell when it is."
     }
    },
    {
     "@type": "Question",
     "name": "Can I use ChatGPT or Claude to underwrite a real estate deal?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "You can use either one to speed up underwriting, as long as someone who understands the deal checks the result. Have it organize the T12 and rent roll, flag anomalies and build a first draft. Then verify every assumption against source documents, stress-test the key inputs and confirm the formulas tie out before anything goes to an investment committee."
     }
    },
    {
     "@type": "Question",
     "name": "Will AI replace real estate analysts?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Not the ones with judgment. AI can build a model fast, but it cannot walk a unit, notice a kicked-in door on an 'occupied' unit, or catch a tax reassessment that breaks the deal thesis. Analysts who pair real reps with AI move much faster. The risk is for people who use AI in place of learning the work."
     }
    },
    {
     "@type": "Question",
     "name": "Should I still learn real estate financial modeling by hand?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes. Building models line by line is how you learn what the numbers should look like, which is the only way to spot when an AI output is off. Build several yourself, watch an experienced person model a deal from start to finish, then use AI to go faster on the work you already understand."
     }
    },
    {
     "@type": "Question",
     "name": "How do I build a Claude skill that does a task the way I do it?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Do the task with Claude first, step by step, in one chat. For example, walk it through a T12 review with your exact steps and correct it as you go. Then ask it to turn what you just did into a skill. Because it has done the task with you, it guesses less and the skill comes out more accurate."
     }
    }
   ]
  },
  "bodyHtml": "<p>Let me be clear: I am all-in on AI. I co-founded a company around it. I use it every single day. I believe it is the most important shift our industry has seen in decades.</p>\n<p>And it's also creating a new generation of CRE professionals who have no idea what they're looking at.</p>\n<h2>What Does Over-Reliance on AI Look Like in CRE Underwriting?</h2>\n<p>I had a conversation recently with a real estate professor who's watching his students feed entire underwriting models into ChatGPT and submit whatever comes back. They're not checking the assumptions. They're not stress-testing the rent growth. They're not asking why the T12 shows a 40% spike in R&amp;M in month eight. They don't know to ask, because they've never had to build the model from scratch, line by line, at 2am before a Monday IC meeting.</p>\n<p>That's the part that concerns me. Not that AI is wrong, but that some of the young people using it don't have enough reps to know when it's wrong.</p>\n<h3>Signs of Over-Reliance on AI on an Underwriting Team</h3>\n<ul>\n<li>The model comes back and nobody can explain where the rent growth or expense assumptions came from.</li>\n<li>Line items that jump month to month in the T12 go into the pro forma without a question.</li>\n<li>The analyst can't rebuild a key number (NOI, DSCR, the exit value) without asking the AI again.</li>\n<li>Nobody has walked the property or checked the rent roll against it.</li>\n</ul>\n<h2>Why Judgment Comes From Reps, Not From AI Output</h2>\n<p>I spent 10+ years in multifamily asset management. I've walked units where the rent roll said \"occupied\" and the door was kicked in. I've caught tax reassessments that blew up an entire deal thesis that looked clean on paper. None of that shows up in a spreadsheet. None of that shows up in an AI output. That's judgment, and judgment comes from reps.</p>\n<p>So as more and more companies shift their focus from hiring to implementing AI, the lucky few who land roles have a dilemma. They need to be really good at using AI because it's expected. They also need to make sure they don't just take the experience they're living (watching someone with experience model a deal from start to finish, build an investor deck and present it live) and try to replicate it in Claude.</p>\n<p>They have to work hard to absorb the manual way to get really good at the automated way.</p>\n<h2>How to Avoid Over-Reliance on AI as a Junior Analyst</h2>\n<h3>Real Estate Financial Modeling: Learn It by Hand First</h3>\n<p>Build at least a few models yourself before you let AI build them for you. Sit in when a senior person models a deal start to finish. Ask why they changed an assumption. Then take what you learned and feed it into your AI tool of choice. You'll know what the output should look like, which is the only way to spot when it doesn't.</p>\n<h3>Teach the AI the Task Before You Ask It to Build a Skill</h3>\n<p>It's like how we're starting to teach building a skill in Claude, ChatGPT or other platforms. If you start by asking the LLM to help you build the skill, it doesn't have the appropriate direct knowledge and will start guessing. But if you walk it through something first (for example, \"analyze this T12 and follow these 10 steps...\") and then ask it to build the skill, it already has the direct experience on the task and will build a much more accurate and valuable skill.</p>\n<p>In practice that's two prompts in the same chat. First, do the work together:</p>\n<pre class=\"prompt\"><code>CRE AI Studio prompt (not from the source post)\n\nI'm attaching a T12 for a [property type, unit count] property.\nWork through it with me in these steps, one at a time, and wait\nfor my comments after each step:\n1. List every income and expense line, by month.\n2. Flag any line that moves more than 15% month over month.\n3. For each flag, give two likely explanations and what document\n   would confirm it (invoice, work order, tax bill).\n[add the rest of your steps here]</code></pre>\n<p>Then, once the analysis matches how you'd do it:</p>\n<pre class=\"prompt\"><code>CRE AI Studio prompt (not from the source post)\n\nNow turn exactly what we just did, including my corrections,\ninto a reusable skill. Write down each step, the thresholds I used,\nand the questions I asked, so the next T12 gets the same review.</code></pre>\n<p>If you want to see a full version of this idea, here's a <a href=\"/use-cases/claude-skills-commercial-real-estate-deal-analyzer\">Claude skill built as a deal analyzer</a>.</p>\n<h2>How to Check an AI-Built Underwriting Model</h2>\n<p>Whoever owns the deal should still be able to defend every number. Before an AI-built model goes to IC, run it against this list (and see our <a href=\"/use-cases/real-estate-underwriting-model-review-claude-chatgpt\">underwriting model review with Claude and ChatGPT</a> for a second-pass method):</p>\n<ul class=\"checks\">\n<li>Every assumption has a source: the rent roll, the T12, a comp, a broker quote or your own judgment, written down</li>\n<li>Rent growth and exit cap are stress-tested beyond the base case</li>\n<li>Spikes in the T12 (like a 40% R&amp;M jump in one month) are explained before they're normalized</li>\n<li>Property taxes are checked against a likely reassessment after the sale, not carried forward</li>\n<li>Occupancy on the rent roll matches what you saw on the walk</li>\n<li>Formulas tie out: NOI, debt service and returns recalculate when you change an input (the <a href=\"/use-cases/ai-spreadsheet-analysis-error-check-real-estate\">spreadsheet error check</a> helps here)</li>\n</ul>\n<h2>AI Is a Force Multiplier. You Need Something to Multiply</h2>\n<p>If you've put in the years walking the properties, building the models by hand, and sitting through the hard conversations with lenders and investors, then AI makes you absolutely lethal. You move 10x faster with the same judgment you've always had.</p>\n<p>But if you skipped the reps? AI just helps you be wrong faster and with more confidence.</p>\n<p>So for those with the experience, use that as the leading force as opposed to relying on AI. And for those just starting out in CRE, get really good at using (and teaching) AI, but absorb the lessons from that 10+ year vet the old-fashioned way and then feed them into your AI tool of choice.</p>\n<p>You'll be much happier (and more valuable) in the long run.</p>"
 },
 {
  "slug": "ai-governance-framework-commercial-real-estate",
  "titleTag": "AI Governance Framework for CRE Firms | CRE AI Studio",
  "metaDescription": "An AI governance framework for CRE firms in three tiers: the law, a one-page firm code, and personal judgment. What Claude's constitution teaches about each.",
  "h1": "AI Governance Framework for CRE Firms: What Claude's Soul Document Teaches",
  "dek": "Anthropic wrote 80 pages on how its model should behave before shipping the model it says carries its greatest alignment-related risk. Most CRE firms have a Slack channel. Nadine Ezzie on the three tiers of AI governance and the one page your firm should write.",
  "answerHtml": "<strong>TL;DR:</strong> An AI governance framework for a CRE firm has three tiers: the law, the firm's own rules, and each person's judgment. The law is slow and CRE had no sector-specific AI regulator as of April 2026, so the tier you control is a one-page firm AI code. State the reasoning, set a priority order, name the person with standing to refuse, and revisit it quarterly.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/ai-governance-framework-commercial-real-estate",
  "ogImage": "https://creaistudio.com/use-cases-images/ai-governance-framework-commercial-real-estate.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/ai-governance-framework-commercial-real-estate.png",
  "ogImageAlt": "Diagram titled AI governance framework for CRE firms, by Nadine Ezzie, with four cards: Tier 1, the law (slow to arrive; CRE had no sector-specific AI regulator as of April 2026); Tier 2, the firm code (one page covering reasoning, priority order and who can refuse); Tier 3, judgment (leaders pause before pasting into a consumer AI account); Review quarterly (the technology cycle won't wait for an annual policy review). Takeaway: write your governance on purpose, or inherit it by accident.",
  "imageCaption": "Diagram summarizing Nadine Ezzie's three tiers of AI governance, adapted from the Apr 21, 2026 CRE AI Studio newsletter.",
  "ogDescription": "Claude has a soul document. Your asset management team has a Slack channel. The three tiers of AI governance and the one page every CRE firm should write.",
  "twitterDescription": "Does your firm's AI policy let a junior analyst refuse a senior director? If not, you have vibes, not a code. Three tiers of AI governance for CRE firms.",
  "faqHeading": "FAQ: AI governance framework for CRE firms",
  "faq": [
   {
    "q": "What is an AI governance framework for a commercial real estate firm?",
    "a": "It is the set of layers that decide how a CRE firm uses AI. Nadine Ezzie describes three tiers: the laws that apply, the firm's own written rules, and each person's judgment. You need all three. Rules without individual buy-in are just a PDF, and relying on individual conscience alone gives you uneven results across deal, asset and investor teams."
   },
   {
    "q": "Does a CRE firm need an AI policy if no regulator requires one?",
    "a": "Yes. A single CRE firm holds tenant data, employee records, investor financials, asset data and counterparty deal terms. Unlike financial services or healthcare, CRE had no sector-specific AI regulator as of April 2026, so waiting for regulation means waiting on a slow process. A short firm-level AI policy is the tier you control today."
   },
   {
    "q": "What should a one-page AI policy template for a CRE firm include?",
    "a": "Four things. The reasoning behind the policy, written first. A priority order that says which value wins when two conflict. The name of the person with standing to refuse an AI request that breaks the code, even one from a senior director. And a quarterly review date, because an annual review falls behind how fast the tools change."
   },
   {
    "q": "What is Claude's constitution and why does it matter for a firm's AI code of ethics?",
    "a": "It is the document Anthropic published on January 22, 2026 to shape how Claude thinks and behaves, released under a CC0 public domain dedication. It is useful as a model because it explains its reasoning before its rules, sets a clear priority order (safety, ethics, compliance, helpfulness) and lets Claude act as a conscientious objector, even toward Anthropic."
   },
   {
    "q": "Did the EU AI Act's August 2026 deadline change?",
    "a": "Yes, for high-risk systems. On June 29, 2026 the Council of the EU gave final approval to a package that moved the high-risk rules from August 2, 2026 to December 2, 2027 for stand-alone systems and August 2, 2028 for systems built into products. The top penalty tier for banned AI practices is still up to EUR 35 million or 7% of worldwide turnover."
   },
   {
    "q": "How often should a firm review its AI governance policy?",
    "a": "Quarterly, not annually. The technology cycle moves faster than a yearly policy review, and a quarterly AI committee meeting is already slow next to how often the tools change. Put the next review date on the policy itself and name the owner, so the review happens on a calendar instead of when something goes wrong."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/ai-governance-framework-commercial-real-estate.png",
  "heroImageSrc": "/use-cases-images/ai-governance-framework-commercial-real-estate.png",
  "author": "nadine",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/claude-design-for-cre-decks",
    "label": "Apr 21, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/claude-design-for-cre-decks",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-04-21",
  "bylineDate": "Dec 4, 2026",
  "kicker": "Perspective · AI governance",
  "kickerHref": "/use-cases",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 7,
  "tools": [
   "claude"
  ],
  "tasks": [],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    }
   ],
   "tasks": []
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "chatgpt-free-vs-paid-cre-firms",
   "ai-training-for-employees-cre-professionals",
   "over-reliance-on-ai-cre-underwriting"
  ],
  "featured": false,
  "primaryKeyword": "ai governance framework",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/ai-governance-framework-commercial-real-estate#article",
   "headline": "AI Governance Framework for CRE Firms: What Claude's Soul Document Teaches",
   "description": "An AI governance framework for CRE firms in three tiers: the law, a one-page firm code, and personal judgment. What Claude's constitution teaches about each.",
   "articleSection": "Perspectives",
   "keywords": [
    "AI governance framework",
    "AI governance policy",
    "AI policy template",
    "AI code of ethics",
    "company AI policy",
    "Claude constitution",
    "commercial real estate AI policy",
    "human-centered AI",
    "EU AI Act"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/ai-governance-framework-commercial-real-estate.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/ai-governance-framework-commercial-real-estate",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/ai-governance-framework-commercial-real-estate",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "Claude Design for CRE Decks (+ an AI Governance Framework)",
     "url": "https://creaistudio.beehiiv.com/p/claude-design-for-cre-decks",
     "datePublished": "2026-04-21",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/ai-governance-framework-commercial-real-estate#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "What is an AI governance framework for a commercial real estate firm?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "It is the set of layers that decide how a CRE firm uses AI. Nadine Ezzie describes three tiers: the laws that apply, the firm's own written rules, and each person's judgment. You need all three. Rules without individual buy-in are just a PDF, and relying on individual conscience alone gives you uneven results across deal, asset and investor teams."
     }
    },
    {
     "@type": "Question",
     "name": "Does a CRE firm need an AI policy if no regulator requires one?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes. A single CRE firm holds tenant data, employee records, investor financials, asset data and counterparty deal terms. Unlike financial services or healthcare, CRE had no sector-specific AI regulator as of April 2026, so waiting for regulation means waiting on a slow process. A short firm-level AI policy is the tier you control today."
     }
    },
    {
     "@type": "Question",
     "name": "What should a one-page AI policy template for a CRE firm include?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Four things. The reasoning behind the policy, written first. A priority order that says which value wins when two conflict. The name of the person with standing to refuse an AI request that breaks the code, even one from a senior director. And a quarterly review date, because an annual review falls behind how fast the tools change."
     }
    },
    {
     "@type": "Question",
     "name": "What is Claude's constitution and why does it matter for a firm's AI code of ethics?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "It is the document Anthropic published on January 22, 2026 to shape how Claude thinks and behaves, released under a CC0 public domain dedication. It is useful as a model because it explains its reasoning before its rules, sets a clear priority order (safety, ethics, compliance, helpfulness) and lets Claude act as a conscientious objector, even toward Anthropic."
     }
    },
    {
     "@type": "Question",
     "name": "Did the EU AI Act's August 2026 deadline change?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes, for high-risk systems. On June 29, 2026 the Council of the EU gave final approval to a package that moved the high-risk rules from August 2, 2026 to December 2, 2027 for stand-alone systems and August 2, 2028 for systems built into products. The top penalty tier for banned AI practices is still up to EUR 35 million or 7% of worldwide turnover."
     }
    },
    {
     "@type": "Question",
     "name": "How often should a firm review its AI governance policy?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Quarterly, not annually. The technology cycle moves faster than a yearly policy review, and a quarterly AI committee meeting is already slow next to how often the tools change. Put the next review date on the policy itself and name the owner, so the review happens on a calendar instead of when something goes wrong."
     }
    }
   ]
  },
  "bodyHtml": "<p>In late 2025, a researcher named Richard Weiss was poking around Claude 4.5 Opus on release day, trying to extract its system prompt. The model kept referencing a document called \"soul_overview\" that wasn't in its system message. He figured the model was making it up. Then he regenerated the response ten times. The text came back nearly identical every time.</p>\n<p>Turns out the soul was real. What Weiss had surfaced was an internal document written largely by Anthropic's personality alignment lead, philosopher Amanda Askell. On January 22, 2026, Anthropic published the full 80-page successor, <a href=\"https://www.anthropic.com/constitution\">Claude's constitution</a>, under a Creative Commons public domain dedication (CC0).</p>\n<p>Then, on April 7, 2026, Anthropic announced Claude Mythos Preview, a model its own system card describes as its best-aligned model to date and the one likely to carry the greatest alignment-related risk. Mythos can autonomously find zero-day vulnerabilities (security industry shorthand for software flaws nobody knows about yet, not even the people who built the software). Mythos found thousands, including a 27-year-old flaw in OpenBSD, an operating system whose entire reputation is built on being secure. Anthropic did not make the model generally available. It paired the release with <a href=\"https://www.anthropic.com/glasswing\">Project Glasswing</a>, a $100 million coordinated defense effort (up to $100 million in usage credits for partners), because releasing the model without one was considered irresponsible.</p>\n<p>In four months, Anthropic went from publishing the governance document to releasing the model the document was written to govern. In those same four months, what did the CRE industry publish about AI governance?</p>\n<h2>Why Does a CRE Firm Need an AI Governance Framework?</h2>\n<p>Because of what CRE firms actually touch. In a single organization, we hold tenant data, employee records, investor financials, asset data, and counterparty deal terms. Five different kinds of sensitive information, one firm. And unlike financial services or healthcare, CRE had no sector-specific AI regulator breathing down its neck when I wrote this in April 2026.</p>\n<p>At least not yet.</p>\n<h2>The Three Tiers of an AI Governance Framework</h2>\n<p>In a recent conversation, a long-standing voice in the AI community (someone who has been at this since 1980 and has advised presidents, the World Economic Forum, and two popes) framed true AI governance as three tiers:</p>\n<ol>\n<li><strong>The laws.</strong></li>\n<li><strong>The firm's own rules.</strong></li>\n<li><strong>The individual's own judgment.</strong></li>\n</ol>\n<p>You need all three. A firm without its own rules is relying on either regulation (slow) or individual conscience (uneven). A firm with rules but no individual buy-in has produced a PDF, not governance.</p>\n<h3>Tier One of the AI Governance Framework: The Law</h3>\n<p>At tier one, the law is catching up. When I wrote this, the EU AI Act was headed for full enforcement in August 2026, with penalties up to EUR 35 million or 7% of global revenue (that top tier applies to <a href=\"https://artificialintelligenceact.eu/article/99/\">banned AI practices</a>). <em>Update, December 2026:</em> the timeline moved. In June 2026 the Council of the EU gave final approval to a package that <a href=\"https://eeas.europa.eu/delegations/chile/artificial-intelligence-council-gives-final-green-light-simplify-and-streamline-rules_en\">delays the high-risk rules</a> to December 2, 2027 for stand-alone high-risk systems and August 2, 2028 for systems built into products. Slower still.</p>\n<p>The money is moving anyway. The enterprise AI governance market is projected to grow from <a href=\"https://www.futuremarketinsights.com/reports/enterprise-ai-governance-and-compliance-market\">$2.55 billion in 2026 to over $11 billion by 2036</a>. Entire companies are being built to sell what CRE has, until now, treated as an afterthought.</p>\n<p>Meanwhile, <a href=\"https://airisk.mit.edu/blog/mapping-the-ai-governance-landscape-april-2026-update\">MIT's April 2026 mapping</a> of more than 1,000 AI governance documents found that Real Estate and Rental and Leasing is one of the least covered sectors in the conversation. The world is talking about AI governance. It is not talking about us.</p>\n<h3>Tier Two: Your Firm's AI Governance Policy</h3>\n<p>At tier two, the firm-level code, Anthropic's constitution is instructive. Not because CRE firms should publish 80 pages (please don't!). But because of what a serious code actually does.</p>\n<ul>\n<li><strong>It explains why before what.</strong> The reasoning comes first, so people can apply it to situations the rules never anticipated.</li>\n<li><strong>It sets a priority order.</strong> When values conflict, the model knows what wins: safety first, ethics second, compliance third, helpfulness fourth.</li>\n<li><strong>It gives the model standing to refuse its author.</strong> Claude is explicitly told it can act as a conscientious objector and refuse to help Anthropic if a request seems inconsistent with its values.</li>\n</ul>\n<p>Now ask yourself: does your firm's AI policy give a junior analyst standing to refuse a senior director's request? If the answer is no, you don't have a code. You have vibes.</p>\n<h3>Tier Three: Individual Judgment and the AI Code of Ethics</h3>\n<p>Tier three, the individual code of ethics, is where most of CRE quietly lives today. A quick tour of what passes for governance in most shops:</p>\n<ul>\n<li>The Slack channel where someone posted a ChatGPT link eight months ago.</li>\n<li>The IT memo from March that nobody opened.</li>\n<li>The vendor questionnaire that asks whether the tool is \"SOC 2 compliant,\" as if that settles anything about what your people type into it.</li>\n<li>The training deck that ends with \"use good judgment,\" which is what you write when you don't have a framework.</li>\n<li>The quarterly AI Committee meeting, which runs four times slower than the technology changes.</li>\n</ul>\n<p>I am describing, with a straight face, well-run institutional firms. Not laggards. Firms that would describe themselves as early adopters.</p>\n<p>The numbers tell us how thin this is stretched. <a href=\"https://www.grantthornton.com/services/advisory-services/artificial-intelligence/2026-ai-impact-survey\">Grant Thornton's 2026 AI Impact Survey</a> found that among organizations still in the pilot phase, only 7% are confident they could pass an independent AI governance audit within 90 days.</p>\n<h2>Human-Centered AI Governance Starts One Floor Up</h2>\n<p>Here's where CRE needs to look in the mirror. Everywhere I look, everyone is talking \"human-centered\" this and \"human-centered\" that. Every tenant experience platform, every workplace strategy deck, every ESG panel description invokes human centricity as a core principle. Fine. The vocabulary is polished.</p>\n<p>But human-centered AI governance is the same principle applied one floor up. If you take human centricity seriously in the lobby, you can't abandon it at the technology layer. Governance is how you operationalize human centricity when the counterparty isn't a tenant. It's a model. An industry that put \"human-centered\" on every tenant experience deck now has to prove it wasn't just a good panel title.</p>\n<h2>How to Write a One-Page AI Governance Framework for Your CRE Firm</h2>\n<p>So what do you actually do? Tier one is out of your hands. But tier two is sitting on your desk waiting to be written. Draft a one-page firm code of ethics on AI:</p>\n<ol>\n<li><strong>State the reasoning.</strong> Why the firm uses AI, and why it cares how.</li>\n<li><strong>Establish the priority order.</strong> What wins when values conflict.</li>\n<li><strong>Name the person with standing to refuse.</strong> A real name, not a committee.</li>\n<li><strong>Revisit it quarterly, not annually,</strong> because the technology cycle doesn't wait for your annual policy review.</li>\n</ol>\n<p>If you want a starting page, here are those four steps laid out as a one-page outline. Fill in the brackets with your firm's own words:</p>\n<pre class=\"prompt\"><code>CRE AI Studio outline (built from the four steps above)\n\n[FIRM NAME] AI CODE\nLast reviewed: [date]   Next review: [date, one quarter out]\n\n1. WHY WE HAVE THIS CODE\n   [Our reasoning in plain English: what we use AI for, and why\n   we care how we use it. Reasoning first, rules second.]\n\n2. OUR PRIORITY ORDER\n   When these conflict, the higher one wins:\n   1. [ ]\n   2. [ ]\n   3. [ ]\n   4. [ ]\n   (For reference, Claude's constitution uses: safety, ethics,\n   compliance, helpfulness.)\n\n3. STANDING TO REFUSE\n   [Name, title] has standing to refuse any AI request that\n   conflicts with this code, including a request from a senior\n   director.\n\n4. REVIEW\n   We revisit this code every quarter, not annually.\n   Owner: [name]</code></pre>\n<h3>Then Model It Yourself</h3>\n<p>At tier three, model it yourself. Every time a leader in your firm pauses before pasting something into a consumer AI account, or cites the firm's code to decline a shortcut, the individual layer gets built. That is the layer no PDF can produce.</p>\n<p>A code only works if your people use tools the firm controls and know how to use them. Related reads: why <a href=\"/use-cases/chatgpt-free-vs-paid-cre-firms\">a free AI plan isn't a firm strategy</a>, why firms should <a href=\"/use-cases/ai-training-for-employees-cre-professionals\">own their AI training</a>, and how <a href=\"/use-cases/over-reliance-on-ai-cre-underwriting\">over-reliance on AI in underwriting</a> shows up at the deal level.</p>\n<h2>Write Your Governance on Purpose</h2>\n<p>Claude has a soul document because the people who built it decided character couldn't be an afterthought. They hired a philosopher, wrote 80 pages, and published it. Then they shipped Mythos. They built the governance before they built the capability that required it. The CRE industry is about to deploy these same tools into every lease, every underwriting model, every investor letter. The tools are here. The governance is not.</p>\n<p>The question isn't whether we'll catch up. It's whether we'll write our governance on purpose, or inherit it by accident. One of those is a choice. The other is what happens while you're deciding.</p>"
 },
 {
  "slug": "how-to-use-claude-design-cre-decks",
  "titleTag": "How to Use Claude Design for CRE Decks | CRE AI Studio",
  "metaDescription": "How to use Claude Design for CRE decks: build a design system, paste your numbers into the prompt, and export to PowerPoint or Canva in 10 to 15 minutes.",
  "h1": "How to Use Claude Design for CRE Decks: What I Learned Testing It",
  "dek": "Claude Design turns a prompt into a polished CRE deck in 10 to 15 minutes. Here's the setup that makes it work, the usage-limit catch, and the one habit that fixes bad numbers.",
  "answerHtml": "<strong>TL;DR:</strong> How to use Claude Design for CRE decks comes down to three habits: build your design system first, paste your figures and narrative directly into the prompt (uploaded files are used for design cues, not content), and watch your usage limits. Done that way, you get a polished deck ready for PowerPoint or Canva in 10 to 15 minutes, plus review time.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/how-to-use-claude-design-cre-decks",
  "ogImage": "https://creaistudio.com/use-cases-images/how-to-use-claude-design-cre-decks.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/how-to-use-claude-design-cre-decks.png",
  "ogImageAlt": "Five-step diagram titled How to use Claude Design for CRE decks: 1 Design system, load brand colors, logos and design assets once; 2 Paste content, figures, stats and narrative go in the prompt; 3 Slide by slide, tell it what each slide shows; 4 Review, check every number and fix with follow-ups; 5 Export, to PowerPoint or hand off to Canva. Caveat: uploaded files are used for design cues, not content; watch your usage limits.",
  "imageCaption": "Diagram summarizing Topher Stephenson's Claude Design workflow for CRE decks, adapted from the Apr 21, 2026 CRE AI Studio newsletter.",
  "ogDescription": "I tested Claude Design on CRE decks. The setup that works, why uploads don't feed your numbers, and how to stay inside usage limits.",
  "twitterDescription": "Claude Design can build a CRE deck in 10 to 15 minutes. Three things to get right first, from someone who tested it on real decks.",
  "faqHeading": "FAQ: How to use Claude Design",
  "faq": [
   {
    "q": "How to use Claude Design to make a CRE pitch deck?",
    "a": "Build your design system first with your brand colors, logos and design assets. Then paste your figures, stats and narrative straight into the prompt and describe the deck slide by slide. Review every number against your source, fix layout and copy with follow-up prompts, and export to PowerPoint or hand it off to Canva. Expect 10 to 15 minutes to a polished draft, plus review time."
   },
   {
    "q": "Is Claude Design free to use?",
    "a": "As of Anthropic's help center in late 2026, Claude Design is available on Free, Pro, Max, Ultra, Team and Enterprise plans. It counts toward the same usage limits as the rest of Claude, and it uses a lot of them. In April testing, regular deck work was hard without a Max plan, so treat the free tier as a way to try it, not a daily workflow."
   },
   {
    "q": "Can Claude Design export a deck to PowerPoint?",
    "a": "Yes. Claude Design exports to PPTX, PDF, Google Slides, standalone HTML and .zip, and it can send designs to Canva, Gamma, Miro or Vercel. For CRE teams that finish decks in PowerPoint or Canva, the usual move is to build the draft in Claude Design, export, then check that your fonts, colors and logos came through the export cleanly."
   },
   {
    "q": "Why doesn't Claude Design use the numbers in my uploaded files?",
    "a": "By design, Claude Design uses uploaded files for design cues, not content. If you upload an OM or rent roll and ask it to pull figures, the results are weaker and you may hit usage limits faster. Pull the numbers yourself and paste your figures, stats and narrative directly into the prompt. That gives you better slides and fewer wrong numbers."
   },
   {
    "q": "Is claude.ai/design shutting down?",
    "a": "Anthropic says the standalone site at claude.ai/design closes on December 14, 2026. Claude Design itself isn't going away: it now works inside regular Claude conversations, from the Artifacts tab, in Claude Code and in the mobile apps. If you built design systems in the standalone site, Anthropic's help center explains how to move them into Claude."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/how-to-use-claude-design-cre-decks.png",
  "heroImageSrc": "/use-cases-images/how-to-use-claude-design-cre-decks.png",
  "author": "topher",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/claude-design-for-cre-decks",
    "label": "Apr 21, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/claude-design-for-cre-decks",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-04-21",
  "bylineDate": "Dec 4, 2026",
  "kicker": "AI Guide · Claude",
  "kickerHref": "/use-cases/tool/claude",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 6,
  "tools": [
   "claude",
   "claude-design"
  ],
  "tasks": [
   "brokerage"
  ],
  "filedUnder": {
   "tools": [
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    }
   ],
   "tasks": [
    {
     "key": "brokerage",
     "name": "Brokerage",
     "href": "/use-cases/task/brokerage"
    }
   ]
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "claude-design-system-cre-investor-decks",
   "offering-memorandum-review-two-claude-agents",
   "ai-chief-of-staff-cre-brokerage-claude"
  ],
  "featured": false,
  "primaryKeyword": "how to use claude design",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/how-to-use-claude-design-cre-decks#article",
   "headline": "How to Use Claude Design for CRE Decks: What I Learned Testing It",
   "description": "How to use Claude Design for CRE decks: build a design system, paste your numbers into the prompt, and export to PowerPoint or Canva in 10 to 15 minutes.",
   "articleSection": "AI Guides",
   "keywords": [
    "how to use claude design",
    "claude design",
    "claude design for decks",
    "claude design prompts",
    "claude design powerpoint",
    "claude design usage limits",
    "real estate pitch deck",
    "commercial real estate presentation",
    "ai pitch deck generator"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/how-to-use-claude-design-cre-decks.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/how-to-use-claude-design-cre-decks",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/how-to-use-claude-design-cre-decks",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "Claude Design for CRE Decks (+ an AI Governance Framework)",
     "url": "https://creaistudio.beehiiv.com/p/claude-design-for-cre-decks",
     "datePublished": "2026-04-21",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/how-to-use-claude-design-cre-decks#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "How to use Claude Design to make a CRE pitch deck?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Build your design system first with your brand colors, logos and design assets. Then paste your figures, stats and narrative straight into the prompt and describe the deck slide by slide. Review every number against your source, fix layout and copy with follow-up prompts, and export to PowerPoint or hand it off to Canva. Expect 10 to 15 minutes to a polished draft, plus review time."
     }
    },
    {
     "@type": "Question",
     "name": "Is Claude Design free to use?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "As of Anthropic's help center in late 2026, Claude Design is available on Free, Pro, Max, Ultra, Team and Enterprise plans. It counts toward the same usage limits as the rest of Claude, and it uses a lot of them. In April testing, regular deck work was hard without a Max plan, so treat the free tier as a way to try it, not a daily workflow."
     }
    },
    {
     "@type": "Question",
     "name": "Can Claude Design export a deck to PowerPoint?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes. Claude Design exports to PPTX, PDF, Google Slides, standalone HTML and .zip, and it can send designs to Canva, Gamma, Miro or Vercel. For CRE teams that finish decks in PowerPoint or Canva, the usual move is to build the draft in Claude Design, export, then check that your fonts, colors and logos came through the export cleanly."
     }
    },
    {
     "@type": "Question",
     "name": "Why doesn't Claude Design use the numbers in my uploaded files?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "By design, Claude Design uses uploaded files for design cues, not content. If you upload an OM or rent roll and ask it to pull figures, the results are weaker and you may hit usage limits faster. Pull the numbers yourself and paste your figures, stats and narrative directly into the prompt. That gives you better slides and fewer wrong numbers."
     }
    },
    {
     "@type": "Question",
     "name": "Is claude.ai/design shutting down?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Anthropic says the standalone site at claude.ai/design closes on December 14, 2026. Claude Design itself isn't going away: it now works inside regular Claude conversations, from the Artifacts tab, in Claude Code and in the mobile apps. If you built design systems in the standalone site, Anthropic's help center explains how to move them into Claude."
     }
    }
   ]
  },
  "bodyHtml": "<h2>What Claude Design Is and Why CRE Pros Should Care</h2>\n<p>Anthropic launched Claude Design on April 17, 2026. It's a design interface inside Claude that builds decks, website prototypes, one-pagers and more from a single prompt. I went down a rabbit hole testing it on CRE decks the week it came out.</p>\n<p>AI deck generators aren't new. Claude Design still impressed me, for two reasons. The editing tools are good, and the design horsepower sits inside an AI platform a lot of us already use every day. For a broker or asset manager without a marketing department, that matters more than any single feature.</p>\n<p>Here's the payoff: a polished deck, ready to export to PowerPoint or hand off to Canva for finishing touches, in 10 to 15 minutes. Add the time you need to review it. That's the part nobody gets to skip.</p>\n<p>Where it fits in CRE work: listing pitch decks, quarterly investor updates, a one-page property flyer, a market overview for a client meeting. Anything where the numbers already exist and the slow part is making them look like your firm.</p>\n<h3>What Has Changed Since the April Launch</h3>\n<p>Claude Design has moved fast since I first wrote about it. As of Anthropic's help center in late 2026:</p>\n<ul>\n<li>Claude Design now works inside a regular Claude conversation, from the Artifacts tab, in Claude Code and in the mobile apps. Anthropic says the standalone site at claude.ai/design closes on December 14, 2026.</li>\n<li>It's available on Free, Pro, Max, Ultra, Team and Enterprise plans.</li>\n<li>It counts toward the same usage limits as the rest of Claude. At launch it had its own weekly allowance.</li>\n<li>Exports include PDF, PPTX, Google Slides, standalone HTML and .zip, and you can send a design to Canva, Gamma, Miro or Vercel.</li>\n</ul>\n<p>The advice below still holds. The tool just lives in more places now.</p>\n\n<h2>How to Use Claude Design for a CRE Deck, Step by Step</h2>\n<p>Skipping the setup is the fastest way to a generic deck. Here's the order I'd follow.</p>\n<h3>Step 1: Build Your Design System Before Your First Deck</h3>\n<p>Think of your design system as your system prompt, but for design. Don't phone this in. Load it with your brand colors, your logos and the design assets most relevant to your brand. Claude Design references the system for every design, so your decks come out in line with your brand guidelines instead of a generic default.</p>\n<p>This is the easiest step to rush, and it's the one that decides whether your deck looks like yours. I wrote a full walkthrough in <a href=\"/use-cases/claude-design-system-cre-investor-decks\">how to build a Claude design system for CRE investor decks</a>.</p>\n<h3>Step 2: How to Use Claude Design With Your Own Numbers</h3>\n<p>Put your slide content in your prompt. Based on my testing and research, the best results come from pasting your figures, stats and narrative straight into the prompt, not uploading the related docs and asking Claude Design to pull the information out.</p>\n<p>By design, uploaded files get used for design cues, not content. If you try to make it mine attachments for data, you may hit usage limits faster. So pull the numbers yourself first (from your <a href=\"/use-cases/multifamily-underwriting-claude-cowork\">underwriting model</a>, your rent roll, your OM), then paste them in.</p>\n<h3>Step 3: Describe the Deck Slide by Slide</h3>\n<p>Tell it what each slide is for and what goes on it. \"A deck about 123 Main Street\" gets you a template. \"Slide 3: occupancy history, 2022 to 2026, as a bar chart, with a one-line takeaway\" gets you a slide.</p>\n<h3>Step 4: Review, Edit, Then Export</h3>\n<p>Read every number against your source before anything else. Then use the editing tools and follow-up prompts to fix layout and copy. When it's right, export to PowerPoint, or hand it to Canva if your team finishes decks there.</p>\n\n<h2>A Prompt Structure You Can Copy</h2>\n<p>This is a simple starting structure built from the tips above. Swap the brackets for your deal.</p>\n<pre class=\"prompt\"><code>Use my [design system name] design system.\n\nBuild a [8]-slide [listing pitch / investor update] deck for [property name, address].\nAudience: [owner / LPs / tenant]. Goal: [win the listing / report Q3 results].\n\nUse only the content below. Do not invent figures.\n\nSlide 1: Cover. [Property name], [city], [date].\nSlide 2: Property snapshot. [SF], [year built], [occupancy %], [key tenants].\nSlide 3: [Occupancy history 2022 to 2026: 2022 x%, 2023 x%, ...] as a bar chart.\nSlide 4: [Market comps: address, price/SF, date] as a table.\nSlide 5: [Leasing activity this quarter].\nSlide 6: [Financial summary: NOI, cap rate, budget vs actual].\nSlide 7: [Our recommendation or next steps].\nSlide 8: Contact. [Names, phone, email].\n\nKeep slide text short. One takeaway line per slide.</code></pre>\n\n<h2>Worked Example: A Listing Pitch Deck</h2>\n<p>Say you're pitching an owner on a 40,000 SF neighborhood retail center. Before you open Claude Design, gather four things: the property facts, three to five sale comps, your marketing plan and your team bios. Paste all of it into the prompt above, slide by slide.</p>\n<p>The first pass will look good fast. Then the real work starts: check every comp against your source, make sure the logo didn't get stretched, and cut any slide copy that sounds like a brochure. If the deck pulls numbers from an offering memorandum, check the OM first. Our <a href=\"/use-cases/offering-memorandum-review-two-claude-agents\">two-agent OM review</a> is built for that.</p>\n\n<h2>How to Use Claude Design Without Burning Through Your Usage Limits</h2>\n<p>When I tested it in April, Claude Design absolutely mowed through usage limits. My take then: it would be hard to use regularly unless you're on a Max plan, and you probably won't get very far on Pro outside experimentation.</p>\n<p>Since then, Anthropic folded Claude Design into the same usage limits as the rest of Claude, so a heavy design session now eats into the same pool as your chats. A few habits help:</p>\n<ul>\n<li>Paste content instead of uploading files for it to mine.</li>\n<li>Get the design system right once, so you aren't re-explaining your brand every deck.</li>\n<li>Batch your fixes into one follow-up prompt instead of ten small ones.</li>\n</ul>\n\n<h2>Limits and What to Check</h2>\n<p>It's still early and the platform isn't perfect. Before a deck goes to a client:</p>\n<ul class=\"checks\">\n<li>Every figure matches your underwriting, rent roll or comp source.</li>\n<li>No invented numbers filled in where you left a gap.</li>\n<li>Logos are the right file, not distorted or recolored.</li>\n<li>Brand colors and fonts survived the PowerPoint or Canva export.</li>\n<li>Slide copy reads like your firm, not like a template.</li>\n<li>Charts are labeled with the right units and date ranges.</li>\n</ul>\n\n<h2>How to Start</h2>\n<p>Pick a deck you already built by hand last quarter. Build your design system, paste that deck's content into the prompt and compare the two. You'll know in one session whether Claude Design fits your workflow.</p>\n<p>This is a powerful design tool, and the more you understand how it works, the better the marketing materials it will help you produce. I put everything from my testing and research, plus the recommended prompt framework, into a full Claude Design guide for <a href=\"https://creaistudio.com/#pricing\">CRE AI Studio members</a>.</p>"
 },
 {
  "slug": "chatgpt-free-vs-paid-cre-firms",
  "titleTag": "ChatGPT Free vs Paid: What CRE Firms Should Buy | CRE AI Studio",
  "metaDescription": "ChatGPT free vs paid for CRE firms: why free AI plans stall adoption, what Business and Enterprise tiers add, and how to roll out paid AI with a policy.",
  "h1": "ChatGPT Free vs Paid for CRE Firms: Why a Free AI Tool Isn't a Strategy",
  "dek": "Some of the biggest names in CRE are handing teams a free AI tool and calling it a strategy. Here's why that stalls adoption, what paid tiers actually add, and how to roll one out.",
  "answerHtml": "<strong>TL;DR:</strong> On ChatGPT free vs paid, a free plan is fine for one person testing AI but not for a CRE firm: it caps out on long documents, financial models and the data controls a firm needs. The real cost is the months your team spends not building skill on real workflows. Pick one business or enterprise plan, write an AI policy, and train people on named workflows.",
  "canonicalPlaceholder": "https://creaistudio.com/use-cases/chatgpt-free-vs-paid-cre-firms",
  "ogImage": "https://creaistudio.com/use-cases-images/chatgpt-free-vs-paid-cre-firms.png",
  "twitterImage": "https://creaistudio.com/use-cases-images/chatgpt-free-vs-paid-cre-firms.png",
  "ogImageAlt": "Diagram titled ChatGPT free vs paid for CRE firms, by Jonathan Buckelew, with four cards: Free is a taste (free tiers cap out on long documents, models and T12s); Hidden cost (months of tinkering instead of building real workflows); Leadership call (\"use the free Copilot\" tells the team AI doesn't matter); Pay, then policy (pick one paid tier, write the AI policy, train on workflows). Takeaway: the question isn't whether your firm uses AI, it's whether it pays for it.",
  "imageCaption": "Diagram summarizing Jonathan Buckelew's case against free AI plans for CRE firms, adapted from the Apr 14, 2026 CRE AI Studio newsletter.",
  "ogDescription": "Free AI plans are the new way of saying \"we're not ready.\" Why CRE firms should pay for the right tier, and how to roll it out.",
  "twitterDescription": "A free AI tool isn't a strategy. What CRE firms lose on free plans, what paid tiers add, and a rollout plan with a policy checklist.",
  "faqHeading": "FAQ: ChatGPT free vs paid for CRE firms",
  "faq": [
   {
    "q": "Is ChatGPT Plus worth it for a commercial real estate analyst?",
    "a": "For one person learning AI, yes. Plus costs $20 a month and gives an individual more capacity than the free plan. For a firm it is the wrong standard, because it is a personal plan. Firms should look at ChatGPT Business or Enterprise, Claude Team or Enterprise, or Microsoft 365 Copilot, which add team administration and business data terms."
   },
   {
    "q": "ChatGPT free vs paid: what is the difference for a business?",
    "a": "The free plan is built for individuals trying the tool. ChatGPT Business costs $20 per user a month billed annually or $25 monthly and gives a shared workspace, and OpenAI says it does not train on business data by default. Enterprise adds enterprise security and admin and is priced through sales. For CRE work, the free tier is where long documents like a 25-page OM tend to hit limits."
   },
   {
    "q": "Does ChatGPT or Claude train on my company's data?",
    "a": "On the business plans, by default no. OpenAI says it does not use business data from ChatGPT Business or Enterprise to train its models by default. Anthropic says it does not use inputs or outputs from its commercial products, such as Claude Team and Enterprise, for training by default. Consumer plans have different terms, so check the settings or move firm work to a business plan."
   },
   {
    "q": "Is the free Microsoft Copilot enough for a CRE team?",
    "a": "Usually not. Copilot Chat, included with eligible Microsoft 365 work licenses, answers from the web and cannot use your organization's data through Microsoft Graph. Microsoft 365 Copilot, $30 per user a month paid yearly, can work with your firm's files and email inside Word, Excel and PowerPoint. If someone says the firm has Copilot, ask which one."
   },
   {
    "q": "What should a company AI policy include for a real estate firm?",
    "a": "Start with the approved tools and plan tiers, then the data rules: which documents can go in, such as rent rolls and OMs, and what stays out, such as personal tenant data or material under a restrictive NDA. Add who reviews AI output before it reaches clients, lenders or an investment committee, and who owns and updates the policy."
   }
  ],
  "heroImage": "https://creaistudio.com/use-cases-images/chatgpt-free-vs-paid-cre-firms.png",
  "heroImageSrc": "/use-cases-images/chatgpt-free-vs-paid-cre-firms.png",
  "author": "jonathan",
  "hideCreditBlock": true,
  "adaptedFrom": [
   {
    "url": "https://creaistudio.beehiiv.com/p/build-a-retailer-map-with-ai",
    "label": "Apr 14, 2026"
   }
  ],
  "sourceUrl": "https://creaistudio.beehiiv.com/p/build-a-retailer-map-with-ai",
  "sourcePlatform": "CRE AI Studio newsletter",
  "sourceDate": "2026-04-14",
  "bylineDate": "Dec 4, 2026",
  "kicker": "Perspective · Paying for AI",
  "kickerHref": "/use-cases/tool/chatgpt",
  "aiNote": "",
  "date": "2026-12-04",
  "readMins": 8,
  "tools": [
   "chatgpt",
   "claude",
   "copilot"
  ],
  "tasks": [],
  "filedUnder": {
   "tools": [
    {
     "key": "chatgpt",
     "name": "ChatGPT",
     "href": "/use-cases/tool/chatgpt"
    },
    {
     "key": "claude",
     "name": "Claude",
     "href": "/use-cases/tool/claude"
    }
   ],
   "tasks": []
  },
  "relatedTitle": "More AI guides and use cases",
  "relatedSlugs": [
   "ai-training-for-employees-cre-professionals",
   "offering-memorandum-review-two-claude-agents",
   "ai-lease-abstraction-claude-chatgpt-template"
  ],
  "featured": false,
  "primaryKeyword": "chatgpt free vs paid",
  "articleJsonLd": {
   "@context": "https://schema.org",
   "@type": "Article",
   "@id": "https://creaistudio.com/use-cases/chatgpt-free-vs-paid-cre-firms#article",
   "headline": "ChatGPT Free vs Paid for CRE Firms: Why a Free AI Tool Isn't a Strategy",
   "description": "ChatGPT free vs paid for CRE firms: why free AI plans stall adoption, what Business and Enterprise tiers add, and how to roll out paid AI with a policy.",
   "articleSection": "Perspectives",
   "keywords": [
    "chatgpt free vs paid",
    "is chatgpt plus worth it",
    "chatgpt business pricing",
    "enterprise ai tools",
    "microsoft 365 copilot vs copilot",
    "company ai policy",
    "claude for business",
    "ai for commercial real estate firms"
   ],
   "datePublished": "2026-12-04T12:00:00Z",
   "dateModified": "2026-12-04T12:00:00Z",
   "author": "__AUTHOR__",
   "publisher": {
    "@id": "https://creaistudio.com/#organization"
   },
   "image": {
    "@type": "ImageObject",
    "url": "https://creaistudio.com/use-cases-images/chatgpt-free-vs-paid-cre-firms.png",
    "width": 1200,
    "height": 630
   },
   "url": "https://creaistudio.com/use-cases/chatgpt-free-vs-paid-cre-firms",
   "mainEntityOfPage": "https://creaistudio.com/use-cases/chatgpt-free-vs-paid-cre-firms",
   "isAccessibleForFree": true,
   "inLanguage": "en",
   "isBasedOn": [
    {
     "@type": "CreativeWork",
     "name": "Building Commercial Real Estate Retailer Maps with AI",
     "url": "https://creaistudio.beehiiv.com/p/build-a-retailer-map-with-ai",
     "datePublished": "2026-04-14",
     "publisher": {
      "@id": "https://creaistudio.com/#organization"
     }
    }
   ]
  },
  "faqPageJsonLd": {
   "@context": "https://schema.org",
   "@type": "FAQPage",
   "@id": "https://creaistudio.com/use-cases/chatgpt-free-vs-paid-cre-firms#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "name": "Is ChatGPT Plus worth it for a commercial real estate analyst?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "For one person learning AI, yes. Plus costs $20 a month and gives an individual more capacity than the free plan. For a firm it is the wrong standard, because it is a personal plan. Firms should look at ChatGPT Business or Enterprise, Claude Team or Enterprise, or Microsoft 365 Copilot, which add team administration and business data terms."
     }
    },
    {
     "@type": "Question",
     "name": "ChatGPT free vs paid: what is the difference for a business?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "The free plan is built for individuals trying the tool. ChatGPT Business costs $20 per user a month billed annually or $25 monthly and gives a shared workspace, and OpenAI says it does not train on business data by default. Enterprise adds enterprise security and admin and is priced through sales. For CRE work, the free tier is where long documents like a 25-page OM tend to hit limits."
     }
    },
    {
     "@type": "Question",
     "name": "Does ChatGPT or Claude train on my company's data?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "On the business plans, by default no. OpenAI says it does not use business data from ChatGPT Business or Enterprise to train its models by default. Anthropic says it does not use inputs or outputs from its commercial products, such as Claude Team and Enterprise, for training by default. Consumer plans have different terms, so check the settings or move firm work to a business plan."
     }
    },
    {
     "@type": "Question",
     "name": "Is the free Microsoft Copilot enough for a CRE team?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Usually not. Copilot Chat, included with eligible Microsoft 365 work licenses, answers from the web and cannot use your organization's data through Microsoft Graph. Microsoft 365 Copilot, $30 per user a month paid yearly, can work with your firm's files and email inside Word, Excel and PowerPoint. If someone says the firm has Copilot, ask which one."
     }
    },
    {
     "@type": "Question",
     "name": "What should a company AI policy include for a real estate firm?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Start with the approved tools and plan tiers, then the data rules: which documents can go in, such as rent rolls and OMs, and what stays out, such as personal tenant data or material under a restrictive NDA. Add who reviews AI output before it reaches clients, lenders or an investment committee, and who owns and updates the policy."
     }
    }
   ]
  },
  "bodyHtml": "<p>Some of the biggest names in CRE are handing their teams a free AI tool and calling it a strategy. We know that free plans for any of the major tools (ChatGPT, Claude, Copilot) will result in little output and even less adoption.</p>\n<p>We've been a bit shocked to see how unprepared some of these firms are, and how unwilling they are to invest in tools that can materially change how their people perform. It is a sign that we're still early. The bigger firms have more at stake than the smaller, more nimble ones, and a lot of them are public. Simply giving everyone a $20 subscription to Claude isn't a smart strategy for them either.</p>\n<h2>ChatGPT Free vs Paid: Is a Free Plan Enough for a CRE Firm?</h2>\n<p>No. A free plan is fine for a person who wants to see what the tools can do. It is not a firm's AI strategy. The free tier of Copilot is a taste, not a toolkit. It caps out on the features that actually matter for CRE workflows: deep document analysis, advanced reasoning over financial models, long-context processing of lease abstracts and T12s, and the agentic automation that's starting to reshape how deals get underwritten and assets get managed.</p>\n<p>The same logic applies to ChatGPT free vs paid and to Claude's free plan. The paid business tiers are where the data controls, admin tools and usage that a firm needs live.</p>\n<h3>ChatGPT Free vs Paid on a 25-Page OM</h3>\n<p>Here's what it looks like in practice. When your analysts can summarize a paragraph but can't feed a 25-page OM into AI because of limits, they've probably just wasted more time than if they did it the old-fashioned way. The paid tiers give you more room for that kind of full-document work. (Here's what a <a href=\"/use-cases/offering-memorandum-review-two-claude-agents\">two-agent OM review in Claude</a> looks like.)</p>\n<p>This pattern isn't new. Before AI, firms would say they'd \"adopted technology\" for lease drafting because they had Word templates and a shared drive. Meanwhile, the teams that actually invested in purpose-built tools were cutting lease review time by 80%. The gap between \"we have something\" and \"we use something that works\" was enormous. AI is following the exact same trajectory.</p>\n<h2>The Real Cost of a Free AI Plan Is Opportunity, Not the License</h2>\n<p>The real cost here isn't the $0/month license. It's the opportunity cost. Every month a team spends tinkering with a free tool is a month they're not building muscle memory on the workflows that actually move the needle:</p>\n<ul>\n<li>Automated variance analysis</li>\n<li><a href=\"/use-cases/ai-lease-abstraction-claude-chatgpt-template\">AI-assisted lease abstraction</a></li>\n<li><a href=\"/use-cases/ai-rent-roll-cleanup-prompt\">Intelligent rent roll screening</a></li>\n<li>Deal pipeline triage</li>\n</ul>\n<p>The firms pulling ahead aren't the ones with the biggest IT budgets. They're the ones that invested in the right tier of the right tools and paired them with actual process redesign. And doesn't everyone want to get ahead?</p>\n<h2>Why CRE Teams Stop Using Free AI Tools: It's a Leadership Problem</h2>\n<p>This is a leadership problem, not a technology problem. When a CRO or Head of Asset Management tells their team \"use the free Copilot,\" the implicit message is clear: AI isn't important enough to invest in. The team hears that loud and clear. They tinker for a week, hit the limits, and go back to doing things the old way. Meanwhile, the 50-person shop down the street with Claude Pro and a handful of custom workflows is running circles around them. We're seeing this firsthand.</p>\n<p>Here's the contrarian take: giving your team free AI tools isn't progressive. It's the new way of saying \"we're not ready.\" If you wouldn't hand your analysts a free version of Excel and expect institutional-quality models, why would you do it with AI?</p>\n<p>When we wrote this in April 2026, we were 18 months into the enterprise AI wave. The early adopters had separated from the \"we're exploring it\" crowd. The firms that invested were seeing meaningful reductions in operating costs. The free-tier crowd was still writing marketing emails.</p>\n<h2>ChatGPT Free vs Paid, Claude and Copilot: What Each Business Plan Gets You</h2>\n<p>The enterprise plans should be considered strongly. With their rigid data protection protocols, companies should feel secure. Here's how the main options compared on the vendors' own pages when we checked in December 2026. Prices change, so confirm before you buy.</p>\n<table>\n<thead><tr><th>Plan</th><th>Price (per user, per month)</th><th>What matters for a CRE firm</th></tr></thead>\n<tbody>\n<tr><td>ChatGPT Free</td><td>$0</td><td>Fine for trying it. Not built for team rollout or firm data controls.</td></tr>\n<tr><td>ChatGPT Plus</td><td>$20</td><td>An individual plan. Good for one person learning, not a firm standard.</td></tr>\n<tr><td>ChatGPT Business</td><td>$20 billed annually, $25 monthly</td><td>Workspace for teams. OpenAI says it does not train on business data by default.</td></tr>\n<tr><td>ChatGPT Enterprise</td><td>Contact sales</td><td>Same default on training, plus enterprise admin and security.</td></tr>\n<tr><td>Claude Team</td><td>$20 annual, $25 monthly (standard seat)</td><td>Anthropic says it does not use inputs or outputs from its commercial products for training by default.</td></tr>\n<tr><td>Claude Enterprise</td><td>$20 per seat plus usage, 20-seat minimum</td><td>Same commercial data terms, for larger firms.</td></tr>\n<tr><td>Microsoft Copilot Chat</td><td>Included with eligible Microsoft 365 work licenses</td><td>Uses web data only. It can't use your organization's data through Microsoft Graph.</td></tr>\n<tr><td>Microsoft 365 Copilot</td><td>$30, paid yearly</td><td>Uses web and organizational data through Microsoft Graph, inside Word, Excel and PowerPoint.</td></tr>\n</tbody>\n</table>\n<h3>Microsoft 365 Copilot vs Copilot Chat</h3>\n<p>This is the one that confuses CRE teams most. The free Copilot Chat that comes with a Microsoft 365 work license answers from the web. It can't reach your firm's files, email or SharePoint through Microsoft Graph. Microsoft 365 Copilot is the paid add-on that can. If your leadership said \"we have Copilot,\" ask which one.</p>\n<h2>How to Move a CRE Firm From ChatGPT Free to Paid Plans</h2>\n<p>The fix isn't buying every tool. It's picking one, paying for the right tier and giving people a reason to use it. This is how we'd sequence it:</p>\n<ol>\n<li><strong>Pick one primary platform.</strong> Choose the business or enterprise tier of ChatGPT, Claude or Microsoft 365 Copilot based on where your people already work. Don't spread a small budget across three free plans.</li>\n<li><strong>Write the policy first.</strong> See the next section.</li>\n<li><strong>Name the workflows.</strong> Start with the tasks above: variance analysis, lease abstraction, rent roll screening, pipeline triage. Give each one an owner.</li>\n<li><strong>Train people on those workflows.</strong> A license with no training gets the same result as a free plan.</li>\n<li><strong>Measure time saved.</strong> Track hours on one recurring task before and after. That number is what keeps the budget.</li>\n</ol>\n<h3>Write a Company AI Policy Before You Roll It Out</h3>\n<p>The next logical step after picking a plan is to create your own AI policy that mandates what can and cannot be done using these tools. That's more red tape than the smaller players face, but it beats what we're seeing now. A workable first version answers these questions:</p>\n<ul class=\"checks\">\n<li>Which AI tools and which plan tiers are approved for firm work</li>\n<li>What data can go in (rent rolls, OMs, leases) and what can't (personal tenant data, anything under an NDA that bars it)</li>\n<li>Whether client or investor data is allowed, and on which approved tools</li>\n<li>Who reviews AI output before it reaches a client, lender or investment committee</li>\n<li>Who owns the policy and how often it gets updated</li>\n</ul>\n<p>The question isn't whether your firm uses AI. It's whether your firm takes it seriously enough to actually pay for it. And not taking AI seriously is a serious problem.</p>"
 }
];
