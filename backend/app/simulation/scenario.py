"""Simulation module — scenario script for 'Junior Operations Associate — Launch Rescue'.

This is the single MVP scenario. It is data, not logic: the engine walks these events.
"""

BRIEFING = {
    "role": "Junior Operations Associate",
    "scenario": "Launch Rescue",
    "manager": "Priya Nair, Head of Operations",
    "company": "Northbeam Software (SaaS)",
    "product": "Atlas — a customer data platform release",
    "text": (
        "Hi! Priya here, Head of Operations. Welcome to your first big week as our "
        "Junior Operations Associate.\n\n"
        "In 10 days we launch Atlas, our biggest customer-data-platform release this year. "
        "This morning QA found a data-migration blocker: for some accounts, legacy records "
        "duplicate after import. Our marquee client, Halvorsen Retail, has already scheduled "
        "their switch-over around our launch date.\n\n"
        "I'm putting you on the launch-support rotation. Over the next hour you'll hear from "
        "me, from Dev (our QA engineer), and from Marc at Halvorsen. Respond to each message "
        "as you would at work — what you say is what we'll review at the end.\n\n"
        "Once the conversations settle, you'll submit a structured launch recovery plan, "
        "it will be validated in a sandbox, and you'll get a performance report. Good luck!"
    ),
}

# Events in order. `prompt` is what the user must answer; `expect` hints are used ONLY by the
# evaluator as dimension signals (keywords), never surfaced to the user.
EVENTS = [
    {
        "id": "e1",
        "speaker": "Priya Nair (Manager)",
        "channel": "Slack — #atlas-launch",
        "text": (
            "So, the duplicate-records blocker. I can only spare one of you two (you or Dev) "
            "full-time on this before launch, and leadership is asking me hourly for a status. "
            "How would you approach owning this problem in your first week?"
        ),
        "prompt": "Reply to Priya — how do you approach owning this problem?",
        "signals": {
            "ownership": ["i'll take", "i will take", "i can own", "i'd like to own", "my responsibility", "i'll own", "i will own", "count me in", "i can lead", "i'll coordinate"],
            "communication": ["status", "update", "leadership", "report", "inform", "keep you posted", "summary"],
        },
    },
    {
        "id": "e2",
        "speaker": "Dev Kapoor (QA Engineer, teammate)",
        "channel": "Slack — DM",
        "text": (
            "Hey, it's Dev. Reproduced the bug: the migration script re-imports soft-deleted "
            "legacy rows. Fix is maybe 3 days of my time, or 1 day if we drop migration of "
            "the archived accounts and handle them after launch. Which way do we go, and what "
            "do you need from me?"
        ),
        "prompt": "Reply to Dev — which option do you choose and what do you need from him?",
        "signals": {
            "prioritisation": ["blocker", "first", "priority", "critical path", "riskiest", "before launch", "sequence", "priority 1", "p1"],
            "collaboration": ["dev", "together", "with you", "need from you", "help", "pair", "review", "support", "thanks", "appreciate"],
            "adaptability": ["after launch", "phase", "compromise", "instead", "option b", "adjust", "fallback"],
        },
    },
    {
        "id": "e3",
        "speaker": "Marc Oliveira (Client — Halvorsen Retail)",
        "channel": "Email",
        "text": (
            "Hi — Marc from Halvorsen. We've booked staff training and a marketing push around "
            "your launch date. If Atlas slips even three days, our campaign collapses. Can you "
            "commit to the date, and if not, what exactly are we getting and when?"
        ),
        "prompt": "Reply to Marc — what do you commit to, and what do you tell him?",
        "signals": {
            "communication": ["by [date]", "i will update", "let me confirm", "honest", "transparent", "i'll get back", "timeline", "commit", "update you"],
            "adaptability": ["if we", "contingency", "in case", "fallback", "however", "adjust", "worst case", "scenario"],
        },
    },
    {
        "id": "e4",
        "speaker": "Priya Nair (Manager)",
        "channel": "Slack — #atlas-launch",
        "text": (
            "Heads up: leadership just asked whether we should delay the full launch to "
            "re-run all QA (adds 5 days) or launch on time with a partial migration. "
            "They want our recommendation today. What's your call and why?"
        ),
        "prompt": "Reply to Priya — what's your recommendation and reasoning?",
        "signals": {
            "prioritisation": ["recommend", "on time", "partial", "delay", "trade-off", "impact", "first", "blocker"],
            "ownership": ["i recommend", "my call", "i'd own", "i will drive", "accountable", "i'll take"],
            "communication": ["stakeholders", "inform", "explain", "why", "recommendation"],
        },
    },
    {
        "id": "e5",
        "speaker": "Dev Kapoor (QA Engineer, teammate)",
        "channel": "Slack — DM",
        "text": (
            "Quick one — I can start the fix tomorrow, but only if we decide NOW whether the "
            "archived accounts are in or out of scope, and someone confirms the client is "
            "briefed. What are we telling people?"
        ),
        "prompt": "Reply to Dev — settle scope and who briefs whom.",
        "signals": {
            "collaboration": ["you", "i'll brief", "let's", "we", "client", "priya", "align", "confirm"],
            "communication": ["tell", "brief", "update", "message", "confirm", "announce"],
            "ownership": ["i'll", "i will", "i can"],
        },
    },
]

LAUNCH_DATE = "2026-12-23"  # T+10 days from the briefing, used in schedule validation
