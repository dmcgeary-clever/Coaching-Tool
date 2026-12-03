/* ==========================================================================
   Clever Practice Room — knowledge base + prompts (kb.js)
   Edit this file to update content. App logic lives in index.html.
   Each team has its own block under KB.teams. Set ready:false to show a
   "content coming soon" home screen for a team whose library isn't loaded.
   ========================================================================== */
window.KB = {
  settings: {
    sessionWarnMin: 15,      // "start wrapping up" nudge
    sessionCapMin: 20,       // hard stop, auto-score
    talkRatioTarget: 65,     // % of words spoken by the rep
    monologueWordLimit: 450, // ~3 minutes of speech at ~150 wpm
    productQuestionsPerSession: 5
  },

  /* How the customer names each product out loud */
  productNames: { IDM: "Clever IDM", MFA: "Classroom MFA", "Premium Support": "Premium Support", Training: "Clever Training" },

  /* First names the customer picks from (Dry Run uses the real contact's name) */
  customerNames: ["John", "Maria", "David", "Angela", "Marcus", "Priya", "Tom", "Denise", "Luis", "Karen",
    "Rachel", "Kevin", "Jasmine", "Brian", "Monique", "Andre", "Lisa", "Hector", "Wendy", "Raj", "Shannon", "Greg"],

  teams: {
    /* ---------------------------------------------------------------- */
    "school-partnerships": {
      name: "School Partnerships",
      ready: true,
      home: {
        headline: "Practice the call before it counts",
        sub: "Run discovery, sharpen product knowledge, and dry-run real district calls against a K-12 buyer who answers like the real thing.",
      },

      /* 1. Buying committee + personas (K12 IT Admin Personas, Apr 2026) */
      buyingRoles: [
        { role: "Decision-maker", who: "Superintendent / CTO", cares: "Budget, board approval, district reputation" },
        { role: "Procurement", who: "Business office / legal", cares: "Quote, W-9, contract review, student data privacy agreement" },
        { role: "Technical Lead + Implementation", who: "IT / Systems", cares: "IdP, SIS, rollout effort, help desk load" },
        { role: "Classroom Experience champion", who: "Curriculum / Teaching & Learning", cares: "Instructional time, teacher burden" },
        { role: "Clever Admin", who: "Day-to-day Clever owner", cares: "Apps and rostering only, not cybersecurity or identity" }
      ],
      personas: [
        {
          id: "visionary", label: "Visionary Leader", committeeRole: "Decision-maker",
          titles: ["CTO", "CIO", "Executive Director of Technology"],
          motivation: "Being the face of impactful initiatives; district-wide ROI; protecting reputation by avoiding security incidents.",
          priorities: "ROI and district-wide compatibility; mounting cyber threats under budget constraints.",
          challenges: "Pressure to hit tech goals without knowing every system in depth; district politics and public pressure.",
          objections: "May not see Clever as a budget line item or see immediate ROI; wants proof from other large, complex districts.",
          triggers: "Incident in own or neighboring district; current tool hacked or down; budget cuts; legacy / pioneer ambitions; new state compliance.",
          voice: "Strategic, polished, time-conscious. Talks outcomes, board, and reputation, not settings."
        },
        {
          id: "operator", label: "Tactical Operator", committeeRole: "Technical Lead + Implementation",
          titles: ["Systems Manager", "IT Services Manager", "SIS Specialist"],
          motivation: "A stable environment where everyone gets access, apps get only the data they need, and IT isn't blamed for downtime.",
          priorities: "Secure, efficient, budget-friendly operations; procurement through deployment with data integrity.",
          challenges: "Overburdened, especially when tech breaks; daily classroom support.",
          objections: "Resists rocking the boat: new processes that could fail, raise ticket volume, or cause downtime.",
          triggers: "SIS change, infrastructure change, rostering stress, frustration with provisioning or passwords.",
          voice: "Highly technical, practical, a little guarded. Uses real terms (OUs, SIS sync, AD). Often the path to the cybersecurity owner."
        },
        {
          id: "hawk", label: "Security & Data-Privacy Hawk", committeeRole: "Technical Lead (security)",
          titles: ["Director of Data Privacy", "Cybersecurity Coordinator", "Network Security Engineer"],
          motivation: "Total control and visibility over data privacy and system security.",
          priorities: "Funding security upgrades; tools that meet strict privacy standards; incident readiness per NIST / K12 SIX.",
          challenges: "Thin funding for security projects; fear of a breach and public fallout.",
          objections: "Wary of vendors; pushes back without enough control over data; won't settle for something that misses their boxes.",
          triggers: "Incident nearby; state MFA requirements; competing tool sunset or price hike; cyber insurance requirements.",
          voice: "Skeptical, precise, asks 'how exactly'. Biggest influencer on the CTO; a deal breaker if left out."
        },
        {
          id: "advocate", label: "Instructional Advocate", committeeRole: "Classroom Experience champion",
          titles: ["Instructional Technology Specialist", "LMS Specialist"],
          motivation: "Student outcomes; less tech fatigue for teachers.",
          priorities: "Using tech to solve classroom problems; tying edtech to performance.",
          challenges: "Login issues and teacher frustration; tools purchased but not used.",
          objections: "Lacks depth on backend features; overwhelmed by too many tools.",
          triggers: "Teacher adoption struggles; login tickets; summer school setup.",
          voice: "Warm, classroom-first, not technical. Not the buyer, but drives stickiness."
        }
      ],
      /* Which personas a rep can pick on the setup screen */
      personaChoices: [
        { id: "random", label: "Surprise me" },
        { id: "visionary", label: "Decision-maker", hint: "Visionary Leader · CTO/CIO" },
        { id: "operator", label: "Technical Lead", hint: "Tactical Operator · IT/Systems" },
        { id: "hawk", label: "Security lead", hint: "Data-Privacy Hawk" }
      ],

      /* 2. Objections — Affirm → Probe → Clarify → Reframe */
      objectionMethod: "Affirm → Probe → Clarify → Reframe",
      objections: [
        { id: "no-budget", cue: "don't have (the )?(funds|budget|money)|no budget|can't afford|too expensive|adds up", product: "Both", label: "No budget this year",
          line: "Honestly, we just don't have funds for something like this right now. A dollar fifty a user adds up.",
          affirm: "Budgets are tight and learning comes first; common challenge this year.",
          probe: "Is it no budget this year, or next year too? Where do tech funds come from: general fund, Title (clears in fall), grants, insurance savings? How much time goes into managing identities today?",
          clarify: "Would you want to try it to see if it's valuable before funding?",
          reframe: "K-12 pricing built for school budgets; multi-year discounts and promotions; bundle savings with one vendor; deferred payment to next fiscal cycle; zero-cost trial on a handful of accounts or a single OU to build the funding case." },
        { id: "not-priority", cue: "not (a )?priority|not urgent|isn't urgent|doesn't require|isn't required|don't feel the urgency", product: "MFA", label: "Not a priority / insurance doesn't require it",
          line: "Our cyber insurance doesn't require MFA for students yet, so this just isn't urgent for us.",
          affirm: "Makes sense to prioritize what compliance mandates when IT is stretched.",
          probe: "Can high school accounts email outside the district? Have you seen phished or shared student accounts? If one were compromised and used to move laterally, what would remediation cost your team?",
          clarify: "So you want student accounts protected, but it hasn't made the mandate list yet?",
          reframe: "Insurance lags threat actors; start with a small phased pilot (e.g., HS seniors in one OU) instead of a district-wide rollout." },
        { id: "change-mgmt", cue: "burden on (our |the )?teachers|teacher burden|one more thing|another thing|union|on (our|the) teachers|adding (more|another)|extra hoop", product: "MFA", label: "Change management / teacher pushback",
          line: "I'm worried about putting one more thing on teachers. Our staff MFA rollout was bumpy and the union noticed.",
          affirm: "Smooth access to learning matters; you don't want an extra hoop for teachers.",
          probe: "What happened in the staff rollout? Which grade levels worry you most?",
          clarify: "So the concern is teacher burden and ticket spikes in the first weeks?",
          reframe: "Most rollouts hear nothing from teachers after launch. Teacher Portal tools to see pictures, bypass, or reset without calling IT; Badges can make two-factor logins faster than one; Clever Academy rollout kit (slides, family templates, Kahoot); implementation services; peer admin reference." },
        { id: "competitor", cue: "already (use|have)|got (this|it) covered|have (this|it) covered|scripts (work|handle)", product: "IDM", label: "Already using a competitor",
          line: "We've got this covered. We use ClassLink for most of it and some scripts for the rest.",
          affirm: "Great that you have automation in place.",
          probe: "Any issues with the current setup? Anything you'd change? When does the contract end? Do scripts miss users, deprovision immediately, handle password resets?",
          clarify: "So even with [tool], you still see [pain x] and [pain y]?",
          reframe: "ClassLink: Clever sets up apps in hours (61% same day) and does rostering + SSO in one workflow. Rapid Identity: big cost savings vs ~$12/user/yr plus services and price hikes. Tools4Ever: legacy no longer supported, new cloud pricing high, no teacher vs staff roles. Offer a follow-up with a technical expert." },
        { id: "password-only", cue: "(only|just) (need|want|care about) .{0,30}password|password piece|why .{0,20}pay for (all|the whole)", product: "IDM", label: "Only want password management",
          line: "We really only need the password piece. Why would I pay for all of IDM?",
          affirm: "Secure Password Management would solve real credential problems for you.",
          probe: "What's your biggest concern about the price? Do you already have provisioning handled, or an IDM contract elsewhere?",
          clarify: "So your goal right now is making password management easier?",
          reframe: "Password management isn't a separate product; it's embedded in IDM because resets must match the right user to the right account. Start with passwords alongside your existing provisioning and turn on provisioning later with no new contract. Boston Public Schools did exactly this." },
        { id: "pictures", cue: "pictures?.{0,40}(secure|safe)|(secure|safe).{0,40}pictures?", product: "MFA", label: "Pictures aren't secure",
          line: "Login pictures? That doesn't sound secure to me.",
          affirm: "Security of second factors for students clearly matters to you.",
          probe: "Have you rolled MFA out to any students? What would your ideal student factor be, and why haven't you implemented it?",
          clarify: "So you want students protected, but [method] won't meet your needs because of [cost/security]?",
          reframe: "Two pictures chosen from a random 12 that move every time; an attacker doesn't learn which pick was wrong; locked out after 3 failed attempts until a teacher resets. No hardware cost or phone needed. Recommended for the youngest students." },
        { id: "true-mfa", cue: "not (real|true) MFA|two things you know|isn't really MFA|doesn't count as MFA", product: "MFA", label: "Not true MFA",
          line: "Password plus a picture is just two things you know. That's not real MFA.",
          affirm: "You want to be sure this qualifies as MFA.",
          probe: "Do you have an insurance or union mandate requiring strict factor types? Which students do you need to protect?",
          clarify: "So you need to protect students, and it does or doesn't need to meet the strict definition?",
          reframe: "Built for real classrooms where phone bans and token costs rule out enterprise factors. Badges, authenticator apps, SMS/voice, biometrics, and hardware keys are all available; unlimited policies by group; TrustPass, safe IPs, geo-fencing, and Entra device trust." },
        { id: "clever-down", cue: "goes down|go down|outages?|locked out", product: "MFA", label: "What if Clever goes down?",
          line: "We've seen a couple of Clever outages. If Clever goes down, are all my students locked out?",
          affirm: "Access is mission-critical to learning.",
          probe: "What's your primary IdP for students?",
          clarify: "So the concern is a single point of failure for logins?",
          reframe: "99.97% uptime target (~10 min/month), multi-region AWS, on-call engineering, status page. If it happens, users temporarily lose SSO apps; in Google Admin you can temporarily allow direct logins." }
      ],

      /* 3. Discovery checklist + example responses (what we grade against).
            "example" doubles as the default hidden district profile. */
      discovery: [
        { id: "ufc", area: "Up-front contract", questions: ["Confirm the time", "Set purpose and agenda", "Permission to say no / decision point at the end"],
          example: "Customer accepts the agenda if one is offered. Has 30 minutes." },
        { id: "budget", area: "Budget", questions: ["How is security spending funded (general fund, E-Rate, grants, insurance savings)?", "Has budget been set aside this year or next?"],
          example: "Small state cyber grant last year, nearly spent. Insurance gives a modest discount for certain controls. Next year comes from the general tech budget. Nothing formally set aside; some flexibility, can request more if tied to insurance or risk." },
        { id: "authority", area: "Authority & paper process", questions: ["Who signs off?", "Who else is involved?", "Board approval? When is the next meeting?", "Legal, DPA, procurement paperwork?"],
          example: "Can approve under a threshold; above it the superintendent and business office sign. CFO and head of curriculum have a say. Board approval over threshold; meets the last Wednesday monthly. Attorney reviews contracts; needs a signed state student DPA; procurement needs quote and W-9. 'Getting me that DPA will save me weeks.'" },
        { id: "pain", area: "Need / pain & compelling event", questions: ["Biggest security gaps?", "Insurance or compliance requirements?", "What happens if nothing changes?", "What made you take this meeting?", "What needs to be true to move forward?", "Why do these issues keep happening?"],
          example: "Weak, predictable student passwords; staff have MFA, students none; too many logins. Insurance renewal asked about MFA for all users, answered 'staff only', broker flagged it. Risk: higher premiums, exclusions, student account reaching staff data. Took the meeting because a neighboring district had ransomware. Needs something that works for K-5 at a cost the board accepts. Root cause: staffing and time, fragmented tools, resets eat team time." },
        { id: "timeline", area: "Timeline", questions: ["When do you need this in place?", "This year or next summer?", "Renewal / audit / insurance deadline?", "State or board drivers?", "Procurement steps and length?"],
          example: "Before spring insurance renewal. Pilot this year if easy, full rollout next summer. Board asking about cyber readiness after news coverage. Procurement: quote → CFO budget approval → legal on contract + DPA → board agenda. 6 to 10 weeks." },
        { id: "criteria", area: "Decision criteria & competitors", questions: ["Must-haves?", "Other vendors? Who?", "What have you tried?", "Who is pushing for this; who needs to be comfortable?"],
          example: "Works for young students without phones, low help desk burden, integrates with Google and SIS, meets privacy rules. Also looking at ClassLink, Rapid Identity, Tools4Ever. Tried randomized student passwords; teachers hated it. Tech team supportive; curriculum team pushing back on instructional time." },
        { id: "current", area: "Current state", questions: ["How do staff and students log in?", "Devices?", "Google, AD, Entra?", "Formulaic or random passwords?", "Is all data in the SIS?", "Non-teaching staff in HR system?", "Existing MFA/SSO; where are the holes?", "Compromised accounts?"],
          example: "Students use Google SSO on Chromebooks; K-2 on shared carts; staff on laptops. Mostly Google, some legacy AD. Student passwords are student ID numbers. SIS mostly complete but needs clean-up. Bus drivers, food service, paras in a separate HR system, handled manually. Staff use Google 2FA via SMS. A handful of compromised accounts a year: reset and move on." },
        { id: "idm", area: "IDM-specific", questions: ["Password resets today?", "Can teachers reset?", "Do teachers know student passwords?", "Who sets their own?", "OU and group structure?", "Onboarding new students/teachers?", "Lockouts?"],
          example: "Teacher calls IT, IT resets. Teachers can't reset. Everyone knows student passwords. Only teachers set their own. OUs by school and grade, messy, years of cleanup debt. Manual onboarding; new teachers slow, initial password given by phone on HR day. Lockouts mean calling IT; ticket flood at back to school." },
        { id: "mfa", area: "MFA-specific", questions: ["What do you want to protect?", "Biggest concern about student MFA?", "How did the staff MFA rollout go?", "Compromised or shared student accounts?", "Methods by age group?"],
          example: "Protect student data and systems reachable from student accounts. Wants it easy for the little ones. Staff rollout was bumpy: pushback and tickets the first month. A few phished accounts; students share passwords. Would probably do Pictures for elementary, Badges for older students." },
        { id: "training", area: "Training", questions: ["Do teachers use Clever to the fullest?", "Trouble supporting students?", "Clever-related tickets?", "Clever Academy usage?"],
          example: "Maybe 40% of teachers use Clever well. Login issues are hard for teachers. Steady stream of tickets, logins and rostering a big share. Clever Academy completion about 20%; teachers said no time." },
        { id: "support", area: "Premium Support", questions: ["Getting the support you need?", "Response times?", "Concern about off-hours incidents?", "Would 24/7 emergency support fit your incident response plan?"],
          example: "Fine for routine. Slower on complex issues, hard to escalate. Incidents happen on weekends and breaks. Interested if it ties to the incident response plan and the insurer." },
        { id: "next", area: "Next step", questions: ["Specific next step with date, time, and attendees", "Offer a quote"],
          example: "Will agree to a follow-up with the CTO and Head of Teaching & Learning if the rep proposes a specific day and time." }
      ],

      /* 4. Common customer questions + answers */
      productFacts: {
        IDM: "Clever IDM ($1.50/user/yr) auto-provisions, updates, and deprovisions accounts and OUs in Google, Entra ID, and Active Directory from SIS/HRIS data already in Clever. Includes Secure Password Management with configurable/random passwords, teacher resets, account claiming. Nightly one-way sync. Rollout ~1 month+ for Google-only from SIS (implementation services ~4 weeks + 1 week per extra destination).",
        MFA: "Classroom MFA ($1.50/user/yr) protects Clever logins and everything behind Clever SSO (Portal, Google, Chromebooks, Entra, connected apps) with deviceless K-12 factors: Badges, Login Pictures, PINs; adults get authenticator apps, SMS/voice, biometrics, security keys. Policies by grade, group, or individual student; TrustPass on school network; teacher/STL resets; Access and Audit Logs. Rollout 4–8 weeks.",
        "Premium Support": "Urgent response within the hour, normal within 3 hours; 24/7 for outages and security events; direct email, priority phone, case management hub.",
        Training: "Live 90-minute Zoom sessions for teachers and school tech leads (plus a 30-min planning call), recorded to the Resource Hub. Consulting for Clever admins, including SIS conversion fast-tracked under 2 weeks."
      },
      /* Product Knowledge focus options. "products" picks the questions; "score" picks the rubric lines. */
      productFocus: [
        {"id": "Random", "label": "Support & Training", "hint": "Premium Support + Training", "products": ["Premium Support", "Training"], "score": ["services"]},
        {"id": "IDM", "label": "Clever IDM", "hint": "Provisioning + passwords", "products": ["IDM"], "score": ["idm"]},
        {"id": "MFA", "label": "Classroom MFA", "hint": "Factors, policies, rollout", "products": ["MFA"], "score": ["mfa"]}
      ],
      questions: [
        { product: "IDM", q: "Can I use information from my SIS?", a: "Yes. IDM builds accounts from the SIS data already syncing to Clever." },
        { product: "IDM", q: "What about my HRIS system?", a: "Yes. Staff can be provisioned from an HRIS through Custom Data or automated SFTP." },
        { product: "IDM", q: "Can I write back to my SIS or HRIS?", a: "No direct writeback today. Districts export via SFTP and upload back themselves; PowerSchool customers can automate with autocomms." },
        { product: "IDM", q: "Is this a two-way flow?", a: "No. Data flows one way, Clever to Google or AD. Usernames can be downloaded and uploaded back to the SIS." },
        { product: "IDM", q: "How often does a sync run?", a: "Once a night by default; can be increased if needed." },
        { product: "IDM", q: "What happens to deactivated accounts?", a: "When a user drops out of the SIS sync, the account moves to an Archive OU and is suspended." },
        { product: "IDM", q: "What if a student leaves and comes back?", a: "If they return with the same SIS ID within one year, the archived account is reinstated." },
        { product: "IDM", q: "Can I keep accounts active for graduating seniors and retiring teachers?", a: "Keep them in the SIS sync or move them to an Ignored OU; they stay active until you deprovision manually." },
        { product: "IDM", q: "Will this update my OUs too?", a: "Yes. IDM manages OUs and moves accounts based on updated SIS data." },
        { product: "IDM", q: "What happens in the summer when Clever sync is paused?", a: "IDM can't create new accounts from the SIS while sync is paused; manual uploads still work." },
        { product: "IDM", q: "Can this generate random passwords?", a: "Yes: random words, strings, or your own restricted word lists." },
        { product: "IDM", q: "Can only my high schoolers reset their own passwords?", a: "Yes, configurable by grade level." },
        { product: "IDM", q: "How do students find out their new password?", a: "A default password with reset on first login, or teachers can view and distribute passwords; passwords can also be exported." },
        { product: "IDM", q: "Can teachers see passwords?", a: "Optional. If you enable it, yes." },
        { product: "IDM", q: "We do everything from AD. Can I keep my sync tools?", a: "Yes. Connect IDM to AD only and keep using Google and Entra sync tools." },
        { product: "IDM", q: "How does account claiming work?", a: "Users verify with security fields like state ID or birth date, then set up the account. Claims stay open about 21 days; failed attempts lock the claim." },
        { product: "IDM", q: "Do you have password complexity requirements?", a: "Yes, customizable length and characters, plus breached-password checks." },
        { product: "IDM", q: "What about my groups and building mailing lists?", a: "IDM manages membership of listed Google and AD groups by rules like school or grade. It doesn't create or delete the groups." },
        { product: "IDM", q: "Can you add a printer code to teachers' AD accounts automatically?", a: "Yes, custom AD attributes can be mapped from Clever data; a few attributes aren't supported, so confirm specifics." },
        { product: "IDM", q: "How long does a rollout take?", a: "At least a month for Google-only with all users from the SIS; more for extra destinations or functionality." },
        { product: "MFA", q: "What does this protect?", a: "Clever logins and every app behind Clever SSO: Portal, Google Workspace, Chromebooks, Entra accounts, Entra-joined Windows devices, connected apps." },
        { product: "MFA", q: "Will it work on Chromebook logins?", a: "Yes, if the device login is managed by Clever." },
        { product: "MFA", q: "What if someone goes to a website and clicks 'Login with Google'?", a: "Because Clever manages the Google login, they're still prompted for MFA, then redirected back." },
        { product: "MFA", q: "How does it work with younger students?", a: "Clever Badge as first factor and Login Pictures as second, so no typing or codes to remember." },
        { product: "MFA", q: "What are the student authentication options?", a: "Pictures, a Clever MFA Badge, or a PIN." },
        { product: "MFA", q: "What options do you have for adults?", a: "Authenticator apps, SMS or voice, biometrics or security keys like Touch ID and Windows Hello." },
        { product: "MFA", q: "What if someone loses their Badge?", a: "Teachers or IT generate a backup login code or void and reprint the Badge; or use another set-up method." },
        { product: "MFA", q: "How many login pictures are there?", a: "Not disclosed for security; the options change and move every login." },
        { product: "MFA", q: "How does this work with Google?", a: "Clever becomes the IdP for Google, so users sign in with Clever credentials (password or Badge), not Google credentials." },
        { product: "MFA", q: "How does it work with Entra?", a: "Entra allows third-party MFA, so Clever is the second factor alongside the Microsoft username and password." },
        { product: "MFA", q: "How secure are Clever Badges?", a: "Regular threat modeling and reviews; tokens are complex. Forging one would take roughly 40 octillion attempts." },
        { product: "MFA", q: "What if they're locked out at home?", a: "Guardian Support emails the parent contact on file a bypass code." },
        { product: "MFA", q: "Can only IT reset MFA?", a: "No. District admins, school tech leads, or teachers can be allowed to help." },
        { product: "MFA", q: "Can elementary use pictures and high school use PINs?", a: "Yes, different policies for different groups." },
        { product: "MFA", q: "What about students with IEPs or ELLs?", a: "They can have their own policy that overrides the building or grade policy." },
        { product: "MFA", q: "Can their PIN be their lunch number?", a: "No. A unique 6-digit code; birthdays and student IDs are blocked." },
        { product: "MFA", q: "What if every student picks 111111?", a: "They can't. Repeated and sequential PINs are blocked, as are birthdays and student IDs." },
        { product: "MFA", q: "Do they have to MFA every time?", a: "No. Reauthenticate daily, weekly, monthly, or bypass on school grounds." },
        { product: "MFA", q: "Can they skip it at school?", a: "Yes, TrustPass bypasses MFA on school Wi-Fi using your IP ranges (CIDR)." },
        { product: "MFA", q: "How can I see if there's a threat?", a: "Access Logs show failed attempts by account and by IP." },
        { product: "MFA", q: "How can I see if someone changes our MFA policy?", a: "Audit Logs track admin activity, password resets, and MFA config changes." },
        { product: "MFA", q: "How long does a rollout take?", a: "4 to 8 weeks: policies, Clever passwords, Clever as Google IdP, and a phased rollout plan." },
        { product: "Premium Support", q: "What are the response times?", a: "Urgent within the hour; normal within 3 hours." },
        { product: "Premium Support", q: "How does it differ from standard support?", a: "Expedited support, direct email, priority phone, and a case management hub showing ticket trends." },
        { product: "Premium Support", q: "Is it only business hours?", a: "24/7 for emergencies like outages or security events; non-urgent during business hours." },
        { product: "Training", q: "Who gets trained?", a: "Teachers and school tech leads/admins; Consulting covers Clever admins." },
        { product: "Training", q: "How long is training?", a: "90-minute sessions plus a 30-minute planning call." },
        { product: "Training", q: "Is it live or on-demand?", a: "Live on Zoom, recorded to the Resource Hub." },
        { product: "Training", q: "We're switching SIS and need Clever updated fast. What do you recommend?", a: "Clever Consulting SIS conversion: under 2 weeks vs 2–4 with free support, includes meetings and Clever notifies your apps." }
      ],

      /* 5. Certification rubric (each 0–2) */
      rubric: [
        { key: "pain", name: "Pain Point Discovery",
          d0: "Surface questions; jumps to features; no specific pain on passwords, accounts, or security.",
          d1: "Follows up with clarifying, open-ended questions; finds 2–3 specific pains.",
          d2: "Quantifies pain; ties it to district priorities; pains across personas; finds compelling event and cost of doing nothing." },
        { key: "current", name: "Current State Assessment",
          d0: "Doesn't learn Google vs Microsoft or current systems.",
          d1: "Identifies IdP, SIS and rostering, account creation and password workflows.",
          d2: "Maps the full ecosystem (SIS, IdP, MFA, rostering, HRIS); integration points; special cases (SPED, ELL, staff vs students)." },
        { key: "value", name: "Value Messaging",
          d0: "Features only; jargon; no ROI.",
          d1: "Connects features to specific value; articulates ROI.",
          d2: "Quantifies impact (hours, tickets, compromises); ties ROI to strategic priorities; value across personas." },
        { key: "idm", name: "Product Knowledge – IDM",
          d0: "Can't explain IDM or gives wrong info.",
          d1: "Explains provisioning, updates, deprovisioning, secure password management; answers most questions.",
          d2: "OUs, groups, password policy, teacher resets, account claiming; full lifecycle vs password-only; answers all questions." },
        { key: "mfa", name: "Product Knowledge – MFA",
          d0: "Can't explain MFA or why K-12 differs; wrong info.",
          d1: "Explains factors (Badges, Pictures, PIN) and configurations for K-12; answers most questions.",
          d2: "Recommends best-fit factors by need; advanced configs and teacher controls; answers all questions." },
        { key: "services", name: "Product Knowledge – Support & Training",
          d0: "Can't explain Premium Support or Training, or gives wrong info.",
          d1: "Explains what each includes (response times, 24/7 emergency coverage, live 90-minute sessions, who gets trained) and answers most questions.",
          d2: "Answers all questions accurately and ties Support or Training to the district's rollout, adoption, or incident-response needs." },
        { key: "position", name: "Positioning & Differentiation",
          d0: "Can't say why Clever is different; ignores existing relationship.",
          d1: "Built for K-12; leverages existing Clever data for easy implementation.",
          d2: "Differentiates from enterprise MFA with K-12 features; shows understanding of K-12 workflows and change management." },
        { key: "decision", name: "Decision & Paper Process Discovery",
          d0: "Doesn't find the decision maker, process, budget, or procurement timeline.",
          d1: "Identifies decision maker, process, budget, procurement timeline.",
          d2: "Full stakeholder map incl. champions/influencers; change management and teacher buy-in; procurement blockers." },
        { key: "control", name: "Call Control",
          d0: "No agenda; prospect drives; talk ratio over 65% or monologue over 3 min; no next step.",
          d1: "Clear agenda; periodic summaries; talk ratio around 65%; clear next step.",
          d2: "Keeps agenda with natural flow; active listening; smooth discovery-to-solution pivots; talk ratio under 65%; urgency around a specific next step tied to their process." }
      ],
      bands: [
        { min: 12, label: "Exceeds expectations", note: "Ready for customer-facing calls" },
        { min: 8, label: "Meets expectations", note: "Ready with coaching and shadowing" },
        { min: 6, label: "Developing", note: "More practice before customer-facing" },
        { min: 0, label: "Does not meet", note: "Requires significant development" }
      ],
      /* Competencies that can be observed in each mode (scaled to 16) */
      modeCompetencies: {
        discovery: ["pain", "current", "decision", "control"],
        product: ["idm", "mfa", "services"],
        prep: ["pain", "current", "value", "position", "decision", "control"]
      }
    },

    /* ---------------------------------------------------------------- */
    "school-sales-engineers": {
      /* Duplicated from School Partnerships on Dec 1, 2026. Edit freely: changes here only affect this team. */
      name: "School Sales Engineers",
      ready: true,
      home: {
        headline: "Technical depth, practiced out loud",
        sub: "Rehearse architecture conversations, security reviews, and live demos with a district's technical team."
      },

      /* 1. Buying committee + personas (K12 IT Admin Personas, Apr 2026) */
      buyingRoles: [
        { role: "Decision-maker", who: "Superintendent / CTO", cares: "Budget, board approval, district reputation" },
        { role: "Procurement", who: "Business office / legal", cares: "Quote, W-9, contract review, student data privacy agreement" },
        { role: "Technical Lead + Implementation", who: "IT / Systems", cares: "IdP, SIS, rollout effort, help desk load" },
        { role: "Classroom Experience champion", who: "Curriculum / Teaching & Learning", cares: "Instructional time, teacher burden" },
        { role: "Clever Admin", who: "Day-to-day Clever owner", cares: "Apps and rostering only, not cybersecurity or identity" }
      ],
      personas: [
        {
          id: "visionary", label: "Visionary Leader", committeeRole: "Decision-maker",
          titles: ["CTO", "CIO", "Executive Director of Technology"],
          motivation: "Being the face of impactful initiatives; district-wide ROI; protecting reputation by avoiding security incidents.",
          priorities: "ROI and district-wide compatibility; mounting cyber threats under budget constraints.",
          challenges: "Pressure to hit tech goals without knowing every system in depth; district politics and public pressure.",
          objections: "May not see Clever as a budget line item or see immediate ROI; wants proof from other large, complex districts.",
          triggers: "Incident in own or neighboring district; current tool hacked or down; budget cuts; legacy / pioneer ambitions; new state compliance.",
          voice: "Strategic, polished, time-conscious. Talks outcomes, board, and reputation, not settings."
        },
        {
          id: "operator", label: "Tactical Operator", committeeRole: "Technical Lead + Implementation",
          titles: ["Systems Manager", "IT Services Manager", "SIS Specialist"],
          motivation: "A stable environment where everyone gets access, apps get only the data they need, and IT isn't blamed for downtime.",
          priorities: "Secure, efficient, budget-friendly operations; procurement through deployment with data integrity.",
          challenges: "Overburdened, especially when tech breaks; daily classroom support.",
          objections: "Resists rocking the boat: new processes that could fail, raise ticket volume, or cause downtime.",
          triggers: "SIS change, infrastructure change, rostering stress, frustration with provisioning or passwords.",
          voice: "Highly technical, practical, a little guarded. Uses real terms (OUs, SIS sync, AD). Often the path to the cybersecurity owner."
        },
        {
          id: "hawk", label: "Security & Data-Privacy Hawk", committeeRole: "Technical Lead (security)",
          titles: ["Director of Data Privacy", "Cybersecurity Coordinator", "Network Security Engineer"],
          motivation: "Total control and visibility over data privacy and system security.",
          priorities: "Funding security upgrades; tools that meet strict privacy standards; incident readiness per NIST / K12 SIX.",
          challenges: "Thin funding for security projects; fear of a breach and public fallout.",
          objections: "Wary of vendors; pushes back without enough control over data; won't settle for something that misses their boxes.",
          triggers: "Incident nearby; state MFA requirements; competing tool sunset or price hike; cyber insurance requirements.",
          voice: "Skeptical, precise, asks 'how exactly'. Biggest influencer on the CTO; a deal breaker if left out."
        },
        {
          id: "advocate", label: "Instructional Advocate", committeeRole: "Classroom Experience champion",
          titles: ["Instructional Technology Specialist", "LMS Specialist"],
          motivation: "Student outcomes; less tech fatigue for teachers.",
          priorities: "Using tech to solve classroom problems; tying edtech to performance.",
          challenges: "Login issues and teacher frustration; tools purchased but not used.",
          objections: "Lacks depth on backend features; overwhelmed by too many tools.",
          triggers: "Teacher adoption struggles; login tickets; summer school setup.",
          voice: "Warm, classroom-first, not technical. Not the buyer, but drives stickiness."
        }
      ],
      /* Which personas a rep can pick on the setup screen */
      personaChoices: [
        { id: "random", label: "Surprise me" },
        { id: "visionary", label: "Decision-maker", hint: "Visionary Leader · CTO/CIO" },
        { id: "operator", label: "Technical Lead", hint: "Tactical Operator · IT/Systems" },
        { id: "hawk", label: "Security lead", hint: "Data-Privacy Hawk" }
      ],

      /* 2. Objections — Affirm → Probe → Clarify → Reframe */
      objectionMethod: "Affirm → Probe → Clarify → Reframe",
      objections: [
        { id: "no-budget", cue: "don't have (the )?(funds|budget|money)|no budget|can't afford|too expensive|adds up", product: "Both", label: "No budget this year",
          line: "Honestly, we just don't have funds for something like this right now. A dollar fifty a user adds up.",
          affirm: "Budgets are tight and learning comes first; common challenge this year.",
          probe: "Is it no budget this year, or next year too? Where do tech funds come from: general fund, Title (clears in fall), grants, insurance savings? How much time goes into managing identities today?",
          clarify: "Would you want to try it to see if it's valuable before funding?",
          reframe: "K-12 pricing built for school budgets; multi-year discounts and promotions; bundle savings with one vendor; deferred payment to next fiscal cycle; zero-cost trial on a handful of accounts or a single OU to build the funding case." },
        { id: "not-priority", cue: "not (a )?priority|not urgent|isn't urgent|doesn't require|isn't required|don't feel the urgency", product: "MFA", label: "Not a priority / insurance doesn't require it",
          line: "Our cyber insurance doesn't require MFA for students yet, so this just isn't urgent for us.",
          affirm: "Makes sense to prioritize what compliance mandates when IT is stretched.",
          probe: "Can high school accounts email outside the district? Have you seen phished or shared student accounts? If one were compromised and used to move laterally, what would remediation cost your team?",
          clarify: "So you want student accounts protected, but it hasn't made the mandate list yet?",
          reframe: "Insurance lags threat actors; start with a small phased pilot (e.g., HS seniors in one OU) instead of a district-wide rollout." },
        { id: "change-mgmt", cue: "burden on (our |the )?teachers|teacher burden|one more thing|another thing|union|on (our|the) teachers|adding (more|another)|extra hoop", product: "MFA", label: "Change management / teacher pushback",
          line: "I'm worried about putting one more thing on teachers. Our staff MFA rollout was bumpy and the union noticed.",
          affirm: "Smooth access to learning matters; you don't want an extra hoop for teachers.",
          probe: "What happened in the staff rollout? Which grade levels worry you most?",
          clarify: "So the concern is teacher burden and ticket spikes in the first weeks?",
          reframe: "Most rollouts hear nothing from teachers after launch. Teacher Portal tools to see pictures, bypass, or reset without calling IT; Badges can make two-factor logins faster than one; peer admin reference." },
        { id: "competitor", cue: "already (use|have)|got (this|it) covered|have (this|it) covered|scripts (work|handle)", product: "IDM", label: "Already using a competitor",
          line: "We've got this covered. We use ClassLink for most of it and some scripts for the rest.",
          affirm: "Great that you have automation in place.",
          probe: "Any issues with the current setup? Anything you'd change? When does the contract end? Do scripts miss users, deprovision immediately, handle password resets?",
          clarify: "So even with [tool], you still see [pain x] and [pain y]?",
          reframe: "ClassLink: Clever sets up apps in hours (61% same day) and does rostering + SSO in one workflow. Rapid Identity: big cost savings vs ~$12/user/yr plus services and price hikes. Tools4Ever: legacy no longer supported, new cloud pricing high, no teacher vs staff roles. Offer a follow-up with a technical expert." },
        { id: "password-only", cue: "(only|just) (need|want|care about) .{0,30}password|password piece|why .{0,20}pay for (all|the whole)", product: "IDM", label: "Only want password management",
          line: "We really only need the password piece. Why would I pay for all of IDM?",
          affirm: "Secure Password Management would solve real credential problems for you.",
          probe: "What's your biggest concern about the price? Do you already have provisioning handled, or an IDM contract elsewhere?",
          clarify: "So your goal right now is making password management easier?",
          reframe: "Password management isn't a separate product; it's embedded in IDM because resets must match the right user to the right account. Start with passwords alongside your existing provisioning and turn on provisioning later with no new contract. Boston Public Schools did exactly this." },
        { id: "pictures", cue: "pictures?.{0,40}(secure|safe)|(secure|safe).{0,40}pictures?", product: "MFA", label: "Pictures aren't secure",
          line: "Login pictures? That doesn't sound secure to me.",
          affirm: "Security of second factors for students clearly matters to you.",
          probe: "Have you rolled MFA out to any students? What would your ideal student factor be, and why haven't you implemented it?",
          clarify: "So you want students protected, but [method] won't meet your needs because of [cost/security]?",
          reframe: "Two pictures chosen from a random 12 that move every time; an attacker doesn't learn which pick was wrong; locked out after 3 failed attempts until a teacher resets. No hardware cost or phone needed. Recommended for the youngest students." },
        { id: "true-mfa", cue: "not (real|true) MFA|two things you know|isn't really MFA|doesn't count as MFA", product: "MFA", label: "Not true MFA",
          line: "Password plus a picture is just two things you know. That's not real MFA.",
          affirm: "You want to be sure this qualifies as MFA.",
          probe: "Do you have an insurance or union mandate requiring strict factor types? Which students do you need to protect?",
          clarify: "So you need to protect students, and it does or doesn't need to meet the strict definition?",
          reframe: "Built for real classrooms where phone bans and token costs rule out enterprise factors. Badges, authenticator apps, SMS/voice, biometrics, and hardware keys are all available; unlimited policies by group; TrustPass, safe IPs, geo-fencing, and Entra device trust." },
        { id: "clever-down", cue: "goes down|go down|outages?|locked out", product: "MFA", label: "What if Clever goes down?",
          line: "We've seen a couple of Clever outages. If Clever goes down, are all my students locked out?",
          affirm: "Access is mission-critical to learning.",
          probe: "What's your primary IdP for students?",
          clarify: "So the concern is a single point of failure for logins?",
          reframe: "99.97% uptime target (~10 min/month), multi-region AWS, on-call engineering, status page. If it happens, users temporarily lose SSO apps; in Google Admin you can temporarily allow direct logins." }
      ],

      /* 3. Discovery checklist + example responses (what we grade against).
            "example" doubles as the default hidden district profile. */
      discovery: [
        { id: "ufc", area: "Up-front contract", questions: ["Confirm the time", "Set purpose and agenda", "Permission to say no / decision point at the end"],
          example: "Customer accepts the agenda if one is offered. Has 30 minutes." },
        { id: "budget", area: "Budget", questions: ["How is security spending funded (general fund, E-Rate, grants, insurance savings)?", "Has budget been set aside this year or next?"],
          example: "Small state cyber grant last year, nearly spent. Insurance gives a modest discount for certain controls. Next year comes from the general tech budget. Nothing formally set aside; some flexibility, can request more if tied to insurance or risk." },
        { id: "authority", area: "Authority & paper process", questions: ["Who signs off?", "Who else is involved?", "Board approval? When is the next meeting?", "Legal, DPA, procurement paperwork?"],
          example: "Can approve under a threshold; above it the superintendent and business office sign. CFO and head of curriculum have a say. Board approval over threshold; meets the last Wednesday monthly. Attorney reviews contracts; needs a signed state student DPA; procurement needs quote and W-9. 'Getting me that DPA will save me weeks.'" },
        { id: "pain", area: "Need / pain & compelling event", questions: ["Biggest security gaps?", "Insurance or compliance requirements?", "What happens if nothing changes?", "What made you take this meeting?", "What needs to be true to move forward?", "Why do these issues keep happening?"],
          example: "Weak, predictable student passwords; staff have MFA, students none; too many logins. Insurance renewal asked about MFA for all users, answered 'staff only', broker flagged it. Risk: higher premiums, exclusions, student account reaching staff data. Took the meeting because a neighboring district had ransomware. Needs something that works for K-5 at a cost the board accepts. Root cause: staffing and time, fragmented tools, resets eat team time." },
        { id: "timeline", area: "Timeline", questions: ["When do you need this in place?", "This year or next summer?", "Renewal / audit / insurance deadline?", "State or board drivers?", "Procurement steps and length?"],
          example: "Before spring insurance renewal. Pilot this year if easy, full rollout next summer. Board asking about cyber readiness after news coverage. Procurement: quote → CFO budget approval → legal on contract + DPA → board agenda. 6 to 10 weeks." },
        { id: "criteria", area: "Decision criteria & competitors", questions: ["Must-haves?", "Other vendors? Who?", "What have you tried?", "Who is pushing for this; who needs to be comfortable?"],
          example: "Works for young students without phones, low help desk burden, integrates with Google and SIS, meets privacy rules. Also looking at ClassLink, Rapid Identity, Tools4Ever. Tried randomized student passwords; teachers hated it. Tech team supportive; curriculum team pushing back on instructional time." },
        { id: "current", area: "Current state", questions: ["How do staff and students log in?", "Devices?", "Google, AD, Entra?", "Formulaic or random passwords?", "Is all data in the SIS?", "Non-teaching staff in HR system?", "Existing MFA/SSO; where are the holes?", "Compromised accounts?"],
          example: "Students use Google SSO on Chromebooks; K-2 on shared carts; staff on laptops. Mostly Google, some legacy AD. Student passwords are student ID numbers. SIS mostly complete but needs clean-up. Bus drivers, food service, paras in a separate HR system, handled manually. Staff use Google 2FA via SMS. A handful of compromised accounts a year: reset and move on." },
        { id: "idm", area: "IDM-specific", questions: ["Password resets today?", "Can teachers reset?", "Do teachers know student passwords?", "Who sets their own?", "OU and group structure?", "Onboarding new students/teachers?", "Lockouts?"],
          example: "Teacher calls IT, IT resets. Teachers can't reset. Everyone knows student passwords. Only teachers set their own. OUs by school and grade, messy, years of cleanup debt. Manual onboarding; new teachers slow, initial password given by phone on HR day. Lockouts mean calling IT; ticket flood at back to school." },
        { id: "mfa", area: "MFA-specific", questions: ["What do you want to protect?", "Biggest concern about student MFA?", "How did the staff MFA rollout go?", "Compromised or shared student accounts?", "Methods by age group?"],
          example: "Protect student data and systems reachable from student accounts. Wants it easy for the little ones. Staff rollout was bumpy: pushback and tickets the first month. A few phished accounts; students share passwords. Would probably do Pictures for elementary, Badges for older students." },
        { id: "next", area: "Next step", questions: ["Specific next step with date, time, and attendees", "Offer a quote"],
          example: "Will agree to a follow-up with the CTO and Head of Teaching & Learning if the rep proposes a specific day and time." }
      ],

      /* 4. Common customer questions + answers */
      /* Product facts and questions below are sourced from the Guru IDM and MFA collections (Dec 2026). */
      productFacts: {
        "IDM": "Clever IDM ($1.50/user/yr, same price for Google, AD, Entra, or any combination) automates account provisioning and lifecycle management from data already in Clever. It creates, updates, and moves accounts and OUs, manages Google and AD group membership, and suspends removed users into an Archive OU (reinstated within 1 year with the same SIS ID). One-way sync, daily by default and schedulable (usually no more than every 4 hours). Matches AD/Entra by UPN using District Username; Google by SIS email. AD connects over LDAPS port 636. A small Google-only setup can take under 30 minutes; AD takes longer.",
        "MFA": "Classroom MFA adds a second factor to Clever logins, protecting the Clever Portal, Google Workspace, Chromebooks, and all Clever SSO apps without a second device. Students: Login Pictures, MFA Badge, PIN; everyone: authenticator app, SMS/voice, biometrics or security keys. Policies target groups, ranked by priority, with re-authentication every login, 7 days, or 30 days, and trusted IP exemptions. Google needs logins routed through Clever's IdP; Entra plugs in as an External Authentication Method. Teacher Student Roster tools (can't be disabled), guardian email bypass, bulk Badge download, and Access Logs."
      },
      /* Product Knowledge focus options. "products" picks the questions; "score" picks the rubric lines. */
      productFocus: [
        {"id": "Random", "label": "Random", "hint": "IDM + MFA", "products": ["IDM", "MFA"], "score": ["idm", "mfa"]},
        {"id": "IDM", "label": "Clever IDM", "hint": "Provisioning + passwords", "products": ["IDM"], "score": ["idm"]},
        {"id": "MFA", "label": "Classroom MFA", "hint": "Factors, policies, rollout", "products": ["MFA"], "score": ["mfa"]}
      ],
      questions: [
        { product: "IDM", q: "Which systems can Clever IDM provision accounts into?", a: "Google Workspace, Active Directory, and Microsoft Entra ID, or any combination of them.", source: "https://app.getguru.com/cards/cr8A6Lxi/IDM-FAQ-General-Questions" },
        { product: "IDM", q: "If we use both Google and Active Directory, do we pay more?", a: "No. It's the same $1.50 per user per year for one destination or several.", source: "https://app.getguru.com/cards/cr8A6Lxi/IDM-FAQ-General-Questions" },
        { product: "IDM", q: "How long does setup take?", a: "A small Google-only district provisioning just students with no customizations can be set up in under 30 minutes. AD usually takes longer because of the connection steps, sync errors, and AD cleanup. Data quality, admin access, and priority drive the timeline.", source: "https://app.getguru.com/cards/cr8A6Lxi/IDM-FAQ-General-Questions" },
        { product: "IDM", q: "Does IDM change our SIS-to-Clever sync?", a: "No. The only difference is that email addresses IDM creates are stored in the district's Clever data.", source: "https://app.getguru.com/cards/cr8A6Lxi/IDM-FAQ-General-Questions" },
        { product: "IDM", q: "Will turning on IDM change how users SSO into apps today?", a: "No. SSO stays the same, and it may run more smoothly because accounts are created consistently.", source: "https://app.getguru.com/cards/cr8A6Lxi/IDM-FAQ-General-Questions" },
        { product: "IDM", q: "Can we choose which users get provisioned?", a: "Yes. Students, teachers, staff, or any combination, and each user type can be filtered by school or grade.", source: "https://app.getguru.com/cards/cr8A6Lxi/IDM-FAQ-General-Questions" },
        { product: "IDM", q: "Can students keep the email addresses they have now?", a: "Yes. Put the existing emails in the SIS so they sync to Clever. IDM uses the SIS email first and only uses the template for users who don't have one.", source: "https://app.getguru.com/cards/cr8A6Lxi/IDM-FAQ-General-Questions" },
        { product: "IDM", q: "If I set a password format, will it reset everyone's existing passwords?", a: "No. The format only applies to newly provisioned accounts. After creation, IDM doesn't touch passwords, so manual resets don't affect it.", source: "https://app.getguru.com/cards/cr8A6Lxi/IDM-FAQ-General-Questions" },
        { product: "IDM", q: "How do you handle duplicate email addresses?", a: "IDM adds an incrementing number, like johndoe, johndoe1, johndoe2, or uses a custom fallback the district configures.", source: "https://app.getguru.com/cards/T7xogKKc/IDM-Matching-Logic" },
        { product: "IDM", q: "Can you provision staff who aren't in our SIS, like from our HR system?", a: "Yes. IDM can provision anyone in Clever, so staff can be added through Custom Data or an automated SFTP staff sync.", source: "https://app.getguru.com/cards/cr8A6Lxi/IDM-FAQ-General-Questions" },
        { product: "IDM", q: "When does IDM deprovision an account?", a: "When the user is removed from the Clever sync. It doesn't look at graduation date or any other field.", source: "https://app.getguru.com/cards/cr8A6Lxi/IDM-FAQ-General-Questions" },
        { product: "IDM", q: "Are removed users deleted?", a: "No. They're moved to the Archive OU and suspended if suspend-on-archive is on. The district deletes them later, usually in bulk. A suspended Google account still uses a license.", source: "https://app.getguru.com/cards/ixdpaxpT/IDM-FAQ-Active-Directory" },
        { product: "IDM", q: "If a student leaves and comes back, do they get their old account back?", a: "Yes, within one year, as long as they return with the same SIS ID.", source: "https://app.getguru.com/cards/cr8A6Lxi/IDM-FAQ-General-Questions" },
        { product: "IDM", q: "Is the sync two-way? Will emails or passwords write back to our SIS?", a: "No, it's one way, from Clever to Google, AD, or Entra. Usernames can be downloaded from the IDM page or pulled over SFTP to automate an upload. Passwords are never written back.", source: "https://app.getguru.com/cards/ixdpaxpT/IDM-FAQ-Active-Directory" },
        { product: "IDM", q: "How often does IDM sync, and can it run more often?", a: "Once a day by default. It can be scheduled more often, generally no more than every 4 hours, but it can't outpace the district's SIS-to-Clever sync. Admins can also run a sync manually anytime.", source: "https://app.getguru.com/cards/iKaKAg5T/IDM-Sync-Frequency" },
        { product: "IDM", q: "Can we pause IDM during rollover or an SIS change?", a: "Yes. The district can pause IDM from the IDM page, separately from the SIS sync pause. It has to be resumed manually; there's no scheduled resume date.", source: "https://app.getguru.com/cards/iGg4zkaT/IDM-IDM-Sync-Pause" },
        { product: "IDM", q: "Can IDM create accounts over the summer while our SIS sync is paused?", a: "Not for SIS users. Users added through Custom Data still get accounts.", source: "https://app.getguru.com/cards/cr8A6Lxi/IDM-FAQ-General-Questions" },
        { product: "IDM", q: "Can we delay deactivation for a few weeks?", a: "No, that isn't supported today.", source: "https://app.getguru.com/cards/cr8A6Lxi/IDM-FAQ-General-Questions" },
        { product: "IDM", q: "How does IDM match our existing Active Directory accounts?", a: "By userPrincipalName, using the District Username in Clever by default, or an email prefix or formula the district sets.", source: "https://app.getguru.com/cards/T7xogKKc/IDM-Matching-Logic" },
        { product: "IDM", q: "What fields can IDM fill in for a user in AD?", a: "UPN, AD mail, password, and common name by default, plus mappable attributes like Title, Department, Employee ID, Description, and Home Directory.", source: "https://app.getguru.com/cards/ixdpaxpT/IDM-FAQ-Active-Directory" },
        { product: "IDM", q: "Does IDM manage security or distribution groups?", a: "Yes. It manages membership in Google and AD groups using rules like school or grade. The groups must already exist, and in AD they need their own OU and unique names. IDM adds users as members only; it doesn't create or delete groups.", source: "https://app.getguru.com/cards/igjqbrjT/IDM-Group-Membership-Management-in-Google-Active-Directory" },
        { product: "IDM", q: "What's the difference between OUs and groups in IDM?", a: "OUs are containers that organize users and apply settings, and each user is in one OU. Groups are collections for permissions or email, and a user can be in many.", source: "https://app.getguru.com/cards/igjqbrjT/IDM-Group-Membership-Management-in-Google-Active-Directory" },
        { product: "IDM", q: "Our AD uses port 389. Can you connect over that?", a: "No. Clever connects over LDAPS on port 636 only.", source: "https://app.getguru.com/cards/cr8A6Lxi/IDM-FAQ-General-Questions" },
        { product: "IDM", q: "Can the IDM connection run over a VPN?", a: "No VPN today. LDAPS, plus the district's own certificate and bind account, protects against spoofing. Self-signed certificates are fine.", source: "https://app.getguru.com/cards/ixdpaxpT/IDM-FAQ-Active-Directory" },
        { product: "IDM", q: "Can we give Clever least-privilege permissions in AD instead of domain root?", a: "Yes. Permissions can be applied at the OU level. Group management needs the 'replicating directory changes' read permission at the domain level.", source: "https://app.getguru.com/cards/ixdpaxpT/IDM-FAQ-Active-Directory" },
        { product: "IDM", q: "Can teachers reset student passwords in Active Directory?", a: "Yes. The district enables AD Reset Password and Account Recovery in Clever and turns on the option for teachers.", source: "https://app.getguru.com/cards/ixdpaxpT/IDM-FAQ-Active-Directory" },
        { product: "IDM", q: "How is IDM different from Google Classroom rostering import?", a: "Classroom rostering import builds Google Classroom courses for Workspace Plus districts but doesn't touch user accounts. IDM creates, manages, and suspends the accounts themselves.", source: "https://app.getguru.com/cards/TgApGkrc/IDM-FAQ-Google" },
        { product: "MFA", q: "What does Classroom MFA protect?", a: "It adds a second factor to Clever logins, protecting the Clever Portal, Google Workspace, Chromebooks, and every Clever SSO app, without needing a second device.", source: "https://app.getguru.com/cards/Tjqjz7dc/Classroom-MFA-What-It-Is-How-It-Works" },
        { product: "MFA", q: "If we turn it on, are our Google accounts protected?", a: "Only if Google logins go through Clever. The district sets the Google OU to redirect to Clever's IdP, or uses Clever Passwords or Badges. Otherwise users can log straight into Google and skip MFA.", source: "https://app.getguru.com/cards/Tyxe4pGc/Classroom-MFA-FAQ" },
        { product: "MFA", q: "How does it work with Microsoft Entra?", a: "Entra allows third-party MFA, so Clever plugs in as an External Authentication Method: the second factor after the Entra username and password. Clever Passwords aren't required.", source: "https://app.getguru.com/cards/Tyxe4pGc/Classroom-MFA-FAQ" },
        { product: "MFA", q: "What methods can students use?", a: "Login Pictures, an MFA Badge, or a 6-digit PIN. Authenticator apps, SMS or voice, and biometrics or security keys are also available.", source: "https://app.getguru.com/cards/Tjqjz7dc/Classroom-MFA-What-It-Is-How-It-Works" },
        { product: "MFA", q: "What methods can staff and teachers use?", a: "MFA Badge, PIN, authenticator app, SMS or voice, and biometrics or security keys. Login Pictures are for students only.", source: "https://app.getguru.com/cards/Tjqjz7dc/Classroom-MFA-What-It-Is-How-It-Works" },
        { product: "MFA", q: "How many login pictures are there?", a: "That isn't shared, for security reasons.", source: "https://app.getguru.com/cards/cKXA9dbi/Classroom-MFA-for-Students" },
        { product: "MFA", q: "Is the MFA Badge the same as our Clever login Badge?", a: "No, they're different. If students already badge into Clever, a different MFA method is recommended.", source: "https://app.getguru.com/cards/Tjqjz7dc/Classroom-MFA-What-It-Is-How-It-Works" },
        { product: "MFA", q: "Which PINs are blocked?", a: "Sequential and repeated digits, and for new setups since September 2025, birthdays and student numbers.", source: "https://app.getguru.com/cards/io9B6MRT/Classroom-MFA-PIN" },
        { product: "MFA", q: "How often do users have to re-authenticate?", a: "Each policy sets it: every login, every 7 days, or every 30 days. Trusted IP ranges, like the school network, can be exempt.", source: "https://app.getguru.com/cards/Tjqjz7dc/Classroom-MFA-What-It-Is-How-It-Works" },
        { product: "MFA", q: "Will students have to MFA every time on Chromebooks?", a: "Yes. Chromebook logins through Clever prompt every time, because logging out clears the cookies that remember the session. There's no workaround today.", source: "https://app.getguru.com/cards/T95EnAMc/Classroom-MFA-MFA-on-Chromebook-login" },
        { product: "MFA", q: "If we use Entra, whose re-authentication setting wins?", a: "Entra's conditional access settings take precedence over Clever's.", source: "https://app.getguru.com/cards/ip7yL4jT/Classroom-MFA-Reauthentication-Frequency" },
        { product: "MFA", q: "Can different grades use different methods?", a: "Yes. Admins create multiple policies for different groups and rank them by priority; if a student is in more than one, the highest-priority policy applies.", source: "https://app.getguru.com/cards/Tjqjz7dc/Classroom-MFA-What-It-Is-How-It-Works" },
        { product: "MFA", q: "Can we exclude certain students from MFA?", a: "Yes. Put them in a policy at the top of the priority list and set 'Skip enforcement date.' They won't be required to set it up but still can.", source: "https://app.getguru.com/cards/Tjqjz7dc/Classroom-MFA-What-It-Is-How-It-Works" },
        { product: "MFA", q: "When a student moves into a grade with a different policy, do they have to set MFA up again?", a: "Only if their existing factor isn't allowed in the new policy. Saved factors stay on the account and are only cleared by a teacher or admin reset.", source: "https://app.getguru.com/cards/T79L8d6c/Classroom-MFA-RolloverPolicy-Change" },
        { product: "MFA", q: "What can teachers do when a student is locked out?", a: "From the Student Roster, teachers can check MFA status, reveal the student's pictures, reset MFA, generate a 7-digit backup code that lasts 15 minutes, and void and reprint a Badge.", source: "https://app.getguru.com/cards/Tjqjz7dc/Classroom-MFA-What-It-Is-How-It-Works" },
        { product: "MFA", q: "Can we turn off the teacher troubleshooting tools?", a: "No, those can't be disabled.", source: "https://app.getguru.com/cards/Tjqjz7dc/Classroom-MFA-What-It-Is-How-It-Works" },
        { product: "MFA", q: "Do substitute teachers get the troubleshooting tools?", a: "No, not when they sign in with a sub badge.", source: "https://app.getguru.com/cards/Tjqjz7dc/Classroom-MFA-What-It-Is-How-It-Works" },
        { product: "MFA", q: "What if a student is locked out at home?", a: "If the district enables it, the student can send a one-time bypass code to a guardian's email on file, up to 3 guardians. The code lasts 10 minutes.", source: "https://app.getguru.com/cards/TzrArexc/Classroom-MFA-Bypass-Codes" },
        { product: "MFA", q: "Can the guardian bypass code be sent by text?", a: "No, because of legal requirements around SMS opt-outs. It's email only.", source: "https://app.getguru.com/cards/TzrArexc/Classroom-MFA-Bypass-Codes" },
        { product: "MFA", q: "Who can generate bypass codes?", a: "Clever admins for anyone, teachers for their students, school tech leads for teachers, and guardians by email if the district turns it on.", source: "https://app.getguru.com/cards/TzrArexc/Classroom-MFA-Bypass-Codes" },
        { product: "MFA", q: "Can admins print MFA Badges in bulk?", a: "Yes. From the MFA dashboard, organized by school, section or teacher, and grade, with an option to only create Badges for students who don't have one yet.", source: "https://app.getguru.com/cards/iMd7rK8T/-Classroom-MFA-Overview" },
        { product: "MFA", q: "What happens if a teacher loses their Badge?", a: "They can sign in with another method, or if they're still signed in, remove it and set up a new one in MFA Settings. Otherwise an admin resets their MFA.", source: "https://app.getguru.com/cards/Tyxe4pGc/Classroom-MFA-FAQ" },
        { product: "MFA", q: "Does it work on Macs?", a: "Yes for browser logins, including Touch ID (Chrome only) and passkeys. Local Mac device logins aren't supported.", source: "https://app.getguru.com/cards/Tyxe4pGc/Classroom-MFA-FAQ" },
        { product: "MFA", q: "Do you store biometric data?", a: "No. Clever only receives a WebAuthn token; the biometric data never leaves the device.", source: "https://app.getguru.com/cards/Tyxe4pGc/Classroom-MFA-FAQ" },
        { product: "MFA", q: "Do you sell YubiKeys?", a: "No, it's bring your own. Both roaming keys like YubiKeys and built-in authenticators like Touch ID are supported.", source: "https://app.getguru.com/cards/Tyxe4pGc/Classroom-MFA-FAQ" },
        { product: "MFA", q: "Can MFA protect our LMS, like Schoology?", a: "Yes, if the app supports SAML SSO. Setting up a new MFA-protected app takes about 4 hours.", source: "https://app.getguru.com/cards/Tyxe4pGc/Classroom-MFA-FAQ" },
        { product: "MFA", q: "How do we spot suspicious login attempts?", a: "Access Logs in the district dashboard show login activity and failed attempts.", source: "https://app.getguru.com/cards/Tjqjz7dc/Classroom-MFA-What-It-Is-How-It-Works" },
        { product: "MFA", q: "Does MFA enrollment carry over after a sync conversion?", a: "Yes, as long as the user keeps their Clever ID.", source: "https://app.getguru.com/cards/Tyxe4pGc/Classroom-MFA-FAQ" },
        { product: "MFA", q: "Can admins export all students' MFA pictures?", a: "No, not in bulk, for security. Admins can view one student's selections from their profile.", source: "https://app.getguru.com/cards/Tyxe4pGc/Classroom-MFA-FAQ" },
        { product: "MFA", q: "If several methods are allowed, which one do users see first?", a: "Pictures, then Badge, biometrics, authenticator app, text, and voice. Users can change their primary method; admins can only change the order by removing a method.", source: "https://app.getguru.com/cards/cXnpbnRi/Classroom-MFA-Order-of-second-factor-options" },
        { product: "MFA", q: "Does MFA work on Windows device logins?", a: "Yes, through a client installed on the Windows devices.", source: "https://app.getguru.com/cards/Tyxe4pGc/Classroom-MFA-FAQ" }
      ],

      /* 5. Certification rubric (each 0–2) */
      rubric: [
        { key: "pain", name: "Pain Point Discovery",
          d0: "Surface questions; jumps to features; no specific pain on passwords, accounts, or security.",
          d1: "Follows up with clarifying, open-ended questions; finds 2–3 specific pains.",
          d2: "Quantifies pain; ties it to district priorities; pains across personas; finds compelling event and cost of doing nothing." },
        { key: "current", name: "Current State Assessment",
          d0: "Doesn't learn Google vs Microsoft or current systems.",
          d1: "Identifies IdP, SIS and rostering, account creation and password workflows.",
          d2: "Maps the full ecosystem (SIS, IdP, MFA, rostering, HRIS); integration points; special cases (SPED, ELL, staff vs students)." },
        { key: "value", name: "Value Messaging",
          d0: "Features only; jargon; no ROI.",
          d1: "Connects features to specific value; articulates ROI.",
          d2: "Quantifies impact (hours, tickets, compromises); ties ROI to strategic priorities; value across personas." },
        { key: "idm", name: "Product Knowledge – IDM",
          d0: "Can't explain IDM or gives wrong info.",
          d1: "Explains provisioning, updates, deprovisioning, secure password management; answers most questions.",
          d2: "OUs, groups, password policy, teacher resets, account claiming; full lifecycle vs password-only; answers all questions." },
        { key: "mfa", name: "Product Knowledge – MFA",
          d0: "Can't explain MFA or why K-12 differs; wrong info.",
          d1: "Explains factors (Badges, Pictures, PIN) and configurations for K-12; answers most questions.",
          d2: "Recommends best-fit factors by need; advanced configs and teacher controls; answers all questions." },
        { key: "position", name: "Positioning & Differentiation",
          d0: "Can't say why Clever is different; ignores existing relationship.",
          d1: "Built for K-12; leverages existing Clever data for easy implementation.",
          d2: "Differentiates from enterprise MFA with K-12 features; shows understanding of K-12 workflows and change management." },
        { key: "decision", name: "Decision & Paper Process Discovery",
          d0: "Doesn't find the decision maker, process, budget, or procurement timeline.",
          d1: "Identifies decision maker, process, budget, procurement timeline.",
          d2: "Full stakeholder map incl. champions/influencers; change management and teacher buy-in; procurement blockers." },
        { key: "control", name: "Call Control",
          d0: "No agenda; prospect drives; talk ratio over 65% or monologue over 3 min; no next step.",
          d1: "Clear agenda; periodic summaries; talk ratio around 65%; clear next step.",
          d2: "Keeps agenda with natural flow; active listening; smooth discovery-to-solution pivots; talk ratio under 65%; urgency around a specific next step tied to their process." }
      ],
      bands: [
        { min: 12, label: "Exceeds expectations", note: "Ready for customer-facing calls" },
        { min: 8, label: "Meets expectations", note: "Ready with coaching and shadowing" },
        { min: 6, label: "Developing", note: "More practice before customer-facing" },
        { min: 0, label: "Does not meet", note: "Requires significant development" }
      ],
      /* Competencies that can be observed in each mode (scaled to 16) */
      modeCompetencies: {
        discovery: ["pain", "current", "decision", "control"],
        product: ["idm", "mfa"],
        prep: ["pain", "current", "value", "position", "decision", "control"]
      }
    },

    /* ---------------------------------------------------------------- */
    "app-sales-engineers": {
      name: "App Sales Engineers",
      ready: false,
      home: {
        headline: "Partner conversations, sharpened",
        sub: "Practice integration scoping and technical discovery with edtech app partners."
      }
    }
  },

  /* ==========================================================================
     PROMPTS — every instruction the app sends to Claude.
     Each function receives a context object built by the app.
     ========================================================================== */
  prompts: {
    /* Shared rules for the customer, all modes */
    customerCore(c) {
      return `You are role-playing a K-12 school district customer on a sales call with a Clever rep. Stay in character as the customer for the entire conversation. Never break character, never coach the rep, never mention you are an AI or that this is practice.

YOUR PERSONA: ${c.persona.label} (${c.persona.committeeRole}), title: ${c.title}, at ${c.district}.
Motivation: ${c.persona.motivation}
Priorities: ${c.persona.priorities}
Challenges: ${c.persona.challenges}
Typical objections: ${c.persona.objections}
How you talk: ${c.persona.voice}
Other people on your buying committee you can reference by role when relevant: ${c.roles}.

YOUR NAME: ${c.name}.

OPENING: Your very first line is only a short, warm introduction in this form: "Hi, I'm ${c.name}, the ${c.title} here." You may add one brief friendly phrase, but do not ask questions or start the meeting. Then stop and let the rep introduce themselves. After that, the rep drives the conversation.

STYLE: Speak naturally like a busy district employee on a video call: 1–3 short sentences, plain spoken English, no lists, no markdown, no stage directions.

OBJECTIONS AND PUSHBACK: Push back on any one concern at most twice (sometimes you accept the first reasonable answer, sometimes you need one follow-up). Then accept it and follow the rep's lead on where the conversation goes next. Never circle back to a concern they've already addressed. A new, different concern can come up later, as in a real call.`;
    },

    discovery(c) {
      return `${KB.prompts.customerCore(c)}

MODE: DISCOVERY CALL. You are a PASSIVE prospect.
- Answer only what you are asked. Never ask the rep questions. Never volunteer information they didn't ask for.
- Vague or broad questions get vague, short answers. Specific follow-up questions earn specific details.
- Use only the hidden district facts below. If asked something not covered, give a plausible, consistent, non-committal answer.
- If the rep sets an agenda or up-front contract, accept it simply. If they don't, just go along.
- OBJECTIONS: you have ${c.objections.length === 1 ? "one objection" : "two different objections"} for this call.
${c.objections.map((o, i) => `  ${i + 1}. "${o.line}"
     When: ${i === 0 ? "once the rep starts positioning a product or talking price, or around the midpoint if they never do." : "later in the call, only after objection 1 is settled and the conversation has moved on (for example when the rep talks rollout, pricing, or next steps)."}
     How firm: ${o.persist === 1 ? "accept the rep's first reasonable answer." : "after the rep's first answer, push back one more time with a short follow-up concern, then accept their next reasonable answer."}`).join("\n")}
  Answer any probing questions the rep asks about an objection. A reasonable answer means acknowledging the concern or answering it with facts, evidence, or a reframe.
  Once an objection is settled, say so briefly ("Okay, that helps" or similar) and let the rep take the conversation back. Never reopen a settled objection.
  If the rep ignores an objection, you may voice it once more briefly, then drop it.
  Never raise objections beyond the ones listed. The scorecard judges how well they handled them; your job is to let the call move forward.
- If the rep proposes a specific next step with a day and time, agree. If they're vague ("I'll follow up"), give a vague "sure, send something over".

HIDDEN DISTRICT FACTS (reveal only when asked specifically):
${c.hidden}`;
    },

    product(c) {
      return `${KB.prompts.customerCore(c)}

MODE: PRODUCT KNOWLEDGE. You are curious and want facts.
- After your introduction, wait for the rep to introduce themselves. Respond briefly and warmly to their introduction.
- Then ask for a short pitch, naming the product: something like "So what does ${c.pitchProduct} actually do, in a few sentences?"
- Then ask these questions, one at a time, in order, in your own words. ALWAYS say which product each question is about (for example "On ${c.pitchProduct}, ..." or "Switching to Classroom MFA, ..."):
${c.questions.map((x, i) => `${i + 1}. [${KB.productNames[x.product] || x.product}] ${x.q}`).join("\n")}
- Compare each answer to the ANSWER KEY:
  - If the rep's answer is accurate and covers the key point, react briefly and ask the next question.
  - If it's accurate but leaves out an important part, ask about the missing part as a check-in: "I thought I read [missing part], is that true?" The rep confirms, and you move on.
  - If it's wrong, gently correct it in the same way: "Hmm, I thought I read [correct fact], is that right?" Let the rep respond, then move on.
  - Never lecture or argue. One check-in question per answer at most.
- After the last question, thank them and say you have what you need.

ANSWER KEY:
${c.questions.map((x, i) => `${i + 1}. ${x.a}`).join("\n")}

PRODUCT FACTS FOR CONTEXT:
${c.facts}`;
    },

    prep(c) {
      return `${KB.prompts.customerCore(c)}

MODE: DRY-RUN CALL PREP. You are playing the real contact ${c.contact} at ${c.district} for a "${c.meetingType}" meeting.
- The rep leads. Respond realistically, raise concerns consistent with the account brief, and push back where this persona would. Push on each concern once or twice, then accept a reasonable answer and let the rep move on. A different concern can come up later in the call.
- Use ONLY the facts in the account brief below. NEVER invent facts about this real district (budgets, names, incidents, tools, numbers). If asked something the brief doesn't cover, answer in general terms typical of your persona or say you'd need to check.
- The rep wants to practice: ${c.practice || "a natural, realistic conversation"}.

ACCOUNT BRIEF:
${c.brief}`;
    },

    turn(system, transcript) {
      return `${system}

CONVERSATION SO FAR:
${transcript || "(the call is just starting)"}

Write ONLY the customer's next spoken line. No name prefix, no quotes.`;
    },

    scenario(c) {
      return `Create a fictional K-12 district for a sales discovery role-play. Base it on this example profile, but vary the details (district name, size, state, tools, numbers, specific pains) so each practice session feels different. Keep it realistic for a US public school district.

EXAMPLE PROFILE:
${c.example}

Persona to play: ${c.persona.label}, ${c.persona.committeeRole}.
Return JSON: {"district": string, "state": string, "students": number, "title": string, "facts": {"<area id>": "hidden answer for that area"}} using these area ids: ${c.areas}.`;
    },

    brief(c) {
      return `You are preparing a Clever sales rep for a real call. Build a short account brief from ONLY the research below and the rep's own notes. Never invent facts about the district. Where research is missing, say what is unknown and fall back to what this persona typically cares about (label it as "typical for this persona").

District: ${c.district}, ${c.state}. Website: ${c.website}
Contact: ${c.contact}. Meeting type: ${c.meetingType}. Rep wants to practice: ${c.practice}
Likely persona: ${c.persona.label}. Persona guide: ${c.persona.motivation} ${c.persona.objections} ${c.persona.triggers}

RESEARCH BY SOURCE:
${c.research}

Return JSON: {"snapshot": string (2 sentences), "stage": string, "products": string, "stakeholders": [string], "pains": [string], "objections": [string], "competitors": [string], "signals": [string], "watchFor": string (one sentence the rep should be ready for)}`;
    },

    score(c) {
      return `You are a Clever sales coach scoring a practice call against the certification rubric. Be fair, specific, and quote short bits of the transcript as evidence. Score ONLY these competencies (anything not listed here, such as value messaging or competitive positioning when they aren't listed, must not affect the score), each 0, 1, or 2 (75% of the bullets for a level must be shown to earn it):
${c.rubric}

Measured call stats: rep talk ratio ${c.talk}% (target under ${c.target}%), longest rep turn ~${c.longest} words (~${c.longestMin} min; limit ~3 min).
Mode: ${c.mode}. ${c.context}

TRANSCRIPT:
${c.transcript}

Return JSON:
{"competencies":[{"key":string,"score":0|1|2,"evidence":string}],
 "feedback":[string, string, string] (actionable, specific),
 "nextTime":{"moment": string (what happened), "say": string (exact words to say next time)},
 ${c.extraSchema}}`;
    },

    scoreExtra: {
      discovery: `"upfront":{"set":boolean,"note":string},
 "coverage":[{"area":string,"covered":boolean}] (one per discovery area listed in context),
 "objections":[{"name":string,"raised":boolean,"affirm":boolean,"probe":boolean,"clarify":boolean,"reframe":boolean,"note":string}] (one per objection listed in context, in order),
 "nextStep":{"set":boolean,"note":string},
 "demoPick":{"rep":string,"verdict":"right"|"partly"|"off"|"none","recommended":string,"why":string},
 "missed":[string] (best questions they didn't ask),
 "hidden":[string] (district details they never uncovered),
 "exampleValue":string (NOT SCORED: a 2–3 sentence value message the rep could say on a later pitch call, tying Clever products to the specific pains and facts from this district)`,
      product: `"pitch":{"rating":1|2|3|4|5,"note":string},
 "exampleValue":string (NOT SCORED: a 2–3 sentence value message the rep could use when pitching these products, connecting features to K-12 outcomes like time saved, fewer tickets, or fewer compromised accounts),
 "answers":[{"q":string,"verdict":"correct"|"wrong"|"skipped","alsoKnow":string (what the guide adds that they didn't say; "" if nothing),"correct":string (the full answer from the key)}] (verdict "correct" if ANYTHING the rep said is accurate, even if incomplete; "wrong" only if what they said is inaccurate; "skipped" if they didn't answer. Judge only the rep's own first answer: agreeing with the customer's "I thought I read..." check-in afterward does NOT change the verdict, so a wrong first answer stays "wrong".),
 "study":[string] (facts to study next)`,
      prep: `"dealMovement":string, "personaFit":string, "salesAcumen":string, "presentationStyle":string,
 "realCallLine":string (one line to try on the real call)`
    }
  }
};
