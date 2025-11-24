export type ComplexityLevel = "Foundation" | "Tactical" | "Advanced";

export type EntryPersona =
  | "Product Strategist"
  | "Support Lead"
  | "Growth Marketer"
  | "Operations Analyst"
  | "Researcher"
  | "Founder";

export interface AtlasEntry {
  id: string;
  title: string;
  description: string;
  objective: string;
  deliverable: string;
  category: string;
  complexity: ComplexityLevel;
  persona: EntryPersona;
  tags: string[];
  prompt: string;
  guardrails: string[];
  metrics: { label: string; value: string }[];
  variations: { label: string; instructions: string }[];
}

export const atlasEntries: AtlasEntry[] = [
  {
    id: "journey-map",
    title: "Customer Journey Mapper",
    description:
      "Map high-friction touchpoints across the end-to-end customer journey with tailored messaging ideas.",
    objective:
      "Surface the five moments where users get confused and propose interventions that reinforce product value.",
    deliverable: "Structured journey report with friction scores and messaging drafts.",
    category: "Product Insight",
    complexity: "Foundation",
    persona: "Product Strategist",
    tags: ["journey", "messaging", "retention", "insight"],
    prompt: `You are a product strategist equipped with qualitative research notes.
Analyze the transcript and output:
1. A stage-based journey map
2. Primary friction point per stage (labelled High/Medium/Low)
3. One clarity-focused message concept that reframes value
4. A metric to watch if the intervention is launched

Transcript:
{{transcript}}`,
    guardrails: [
      "Ground all recommendations in stated user perceptions.",
      "Avoid inventing data not present in the transcript.",
      "Keep the message concept under 280 characters.",
    ],
    metrics: [
      { label: "Journey Stages", value: "4-6" },
      { label: "Friction Detection Confidence", value: "High" },
      { label: "Expected Retention Impact", value: "+6%" },
    ],
    variations: [
      {
        label: "Funnel specific",
        instructions: "Constrain the analysis to the Activation funnel and compare to industry benchmarks.",
      },
      {
        label: "Persona split",
        instructions: "Run two passes segmented by persona archetype to expose diverging frictions.",
      },
    ],
  },
  {
    id: "support-swarm",
    title: "Support Team Swarm Brief",
    description:
      "Generate a situational briefing that accelerates how support teams respond to trending issues.",
    objective: "Synthesize tickets into one tactical swarm brief that routes work and highlights urgency.",
    deliverable: "Briefing with prioritized issue clusters and response templates.",
    category: "Customer Support",
    complexity: "Tactical",
    persona: "Support Lead",
    tags: ["support", "ops", "prioritization", "templates"],
    prompt: `You are orchestrating a 30-minute response swarm.
Cluster the incoming tickets and return:
- A severity-ranked issue list with % of ticket volume
- The exact trigger phrases to identify the issue
- Recommended response template snippets
- An owner routing suggestion (Team, Role)
- A 3-step mitigation checklist

Tickets:
{{ticket_dump}}`,
    guardrails: [
      "Do not generalize beyond the provided ticket content.",
      "Keep checklists to three steps to ensure quick execution.",
      "Highlight when a mitigation requires product or engineering help.",
    ],
    metrics: [
      { label: "Time-to-Resolution Reduction", value: "35%" },
      { label: "Support Load Absorbed", value: "180 tickets" },
      { label: "Confidence Interval", value: "±8%" },
    ],
    variations: [
      {
        label: "Escalation ready",
        instructions: "Add a section that legal and compliance can copy directly for escalations.",
      },
      {
        label: "Macro generator",
        instructions: "Transform the snippets into Zendesk macros with tone guidance.",
      },
    ],
  },
  {
    id: "growth-activation",
    title: "Activation Experiment Planner",
    description:
      "Design experiment hypotheses that improve activation using observed behavioral hurdles.",
    objective:
      "Translate activation telemetry into two A/B experiment briefs aligned to a north star metric.",
    deliverable: "Dual experiment briefs with messaging, success signals, and guardrails.",
    category: "Growth",
    complexity: "Advanced",
    persona: "Growth Marketer",
    tags: ["activation", "experimentation", "copywriting", "analysis"],
    prompt: `You are a growth PM designing experiments for the activation funnel.
Using the telemetry summary, produce exactly two experiment briefs:
- Hypothesis framed as "If we..., users will..."
- Primary lever (Messaging, UX, Incentive, Education)
- Target cohort
- Variant description (bullet list)
- Success and guardrail metrics
- Launch risks and mitigations

Telemetry summary:
{{activation_findings}}`,
    guardrails: [
      "Always include a guardrail metric related to long-term retention.",
      "Avoid experiments that require major engineering lift.",
      "Keep each variant description under 80 words.",
    ],
    metrics: [
      { label: "Activation Lift Goal", value: "+8%" },
      { label: "Sample Size", value: "15k signups" },
      { label: "Decision Horizon", value: "14 days" },
    ],
    variations: [
      {
        label: "Messaging-first",
        instructions: "Bias toward experiments where copy changes do most of the work.",
      },
      {
        label: "Lifecycle sync",
        instructions: "Include follow-up lifecycle touchpoints that reinforce the experiment.",
      },
    ],
  },
  {
    id: "ops-playbook",
    title: "Operational Playbook Synthesizer",
    description:
      "Convert raw SOP fragments into a cohesive operational playbook with KPIs and ownership.",
    objective:
      "Build a playbook that turns repeating fires into well-orchestrated responses across teams.",
    deliverable: "Playbook document with orchestrated steps, SLA, and tooling requirements.",
    category: "Operations",
    complexity: "Tactical",
    persona: "Operations Analyst",
    tags: ["playbook", "documentation", "ops", "process"],
    prompt: `You are codifying an operational playbook.
Given the SOP fragments, return:
1. A one-sentence mission
2. Roles table (Owner, DRI, Support, Escalation)
3. Trigger scenarios with detection signals
4. Runbook steps grouped into Stabilize, Resolve, Learn
5. SLA table with response windows
6. Tooling stack requirements

SOP fragments:
{{sop_fragments}}`,
    guardrails: [
      "Merge redundant steps while preserving intent.",
      "Mark any missing roles or tools that the fragments imply.",
      "Ensure the SLA windows are realistic and actionable.",
    ],
    metrics: [
      { label: "Runbook Completeness", value: "92%" },
      { label: "Average SLA", value: "45 minutes" },
      { label: "Adoption Confidence", value: "Medium" },
    ],
    variations: [
      {
        label: "Incident simulation",
        instructions: "Add a table for tabletop exercises with success criteria.",
      },
      {
        label: "Automation hook",
        instructions: "Highlight steps that lend themselves to automation triggers.",
      },
    ],
  },
  {
    id: "research-cue",
    title: "Insight Compression Brief",
    description:
      "Distill long-form research studies into snackable insights that stakeholders can champion.",
    objective:
      "Translate dense research reports into a narrative with stakes, signal, and recommended bets.",
    deliverable: "Narrative brief with supporting evidence and stakeholder callouts.",
    category: "Research",
    complexity: "Foundation",
    persona: "Researcher",
    tags: ["research", "synthesis", "storytelling", "insight"],
    prompt: `You are compressing research into a stakeholder brief.
Return:
- A narrative arc with Setup → Signal → Stakes → Bet
- Three insights with evidence quotes or stats
- Stakeholders who must act (name the function and why)
- Recommendation ladder (Do Now, Watch, Archive)

Research notes:
{{research_notes}}`,
    guardrails: [
      "Never fabricate evidence—quote or summarize exactly.",
      "Keep the narrative under 180 words.",
      "Make each recommendation outcome-oriented.",
    ],
    metrics: [
      { label: "Insight Count", value: "3" },
      { label: "Stakeholder Alignment", value: "High" },
      { label: "Time Saved", value: "6 hrs" },
    ],
    variations: [
      {
        label: "Exec ready",
        instructions: "Compress into a single slide outline with speaker notes.",
      },
      {
        label: "Comparative",
        instructions: "Add a column contrasting the previous study's findings.",
      },
    ],
  },
  {
    id: "founder-brief",
    title: "Investor Narrative Builder",
    description:
      "Shape a compelling investor update that balances momentum with clear asks.",
    objective:
      "Help founders communicate traction, learnings, and capital allocation needs crisply.",
    deliverable: "Investor-ready narrative with metrics, stories, and explicit asks.",
    category: "Leadership",
    complexity: "Advanced",
    persona: "Founder",
    tags: ["fundraising", "storytelling", "metrics", "leadership"],
    prompt: `You are crafting a founder-to-investor narrative.
Using the raw metric dump and anecdotes, produce:
- Momentum headline (max 12 words)
- Metrics dashboard (MRR, Growth, Burn, Runway, NPS)
- Two proof stories anchored in customer outcomes
- Learning section with decisive next bets
- Explicit asks with funding utilization view

Inputs:
{{founder_notes}}`,
    guardrails: [
      "Validate that the numbers provided reconcile (call out if they do not).",
      "Make the asks specific, time-bound, and resource-linked.",
      "Avoid generic adjectives; prefer quantified statements.",
    ],
    metrics: [
      { label: "Update Cadence", value: "Monthly" },
      { label: "Investor Confidence", value: "↗︎" },
      { label: "Focused Asks", value: "3" },
    ],
    variations: [
      {
        label: "Board deck",
        instructions: "Translate sections into slide titles with key bullets and chart suggestions.",
      },
      {
        label: "Audio brief",
        instructions: "Provide a 90-second script version for Loom updates.",
      },
    ],
  },
  {
    id: "atlas-router",
    title: "Prompt Routing Matrix",
    description:
      "Quickly route incoming prompt requests to the best-fit archetype within the Atlas.",
    objective:
      "Detect intent from short-form user inputs and suggest three atlas entries ranked by fit.",
    deliverable: "Routing matrix with fit scores and reasoning.",
    category: "Enablement",
    complexity: "Foundation",
    persona: "Operations Analyst",
    tags: ["classification", "routing", "enablement"],
    prompt: `You are the ChatPT Atlas router.
Given a prompt request, respond with:
1. Top 3 atlas entries with fit scores (0-100)
2. The detection signals that justified the match
3. Suggested prompt tweaks to better align with the top match

Prompt request:
{{prompt_request}}`,
    guardrails: [
      "Always justify the fit score numerically and with evidence.",
      "Surface at least one alternative with a different persona or category.",
      "Do not exceed 120 words per recommendation.",
    ],
    metrics: [
      { label: "Routing Accuracy", value: "88%" },
      { label: "Avg Response Time", value: "2.1s" },
      { label: "Coverage", value: "Atlas-wide" },
    ],
    variations: [
      {
        label: "API ready",
        instructions: "Return the response as JSON with the same structure.",
      },
      {
        label: "Confidence narrative",
        instructions: "Add a short paragraph about when to escalate to a human.",
      },
    ],
  },
  {
    id: "persona-enti",
    title: "Persona Entity Generator",
    description:
      "Translate raw qualitative snippets into living persona entities with activation hooks.",
    objective:
      "Extract persona archetypes, their goals, anxieties, and messaging triggers for use in playbooks.",
    deliverable: "Persona profiles with hooks and anti-patterns.",
    category: "Product Insight",
    complexity: "Tactical",
    persona: "Product Strategist",
    tags: ["persona", "qualitative", "segmentation"],
    prompt: `You are drafting living personas.
Return 2-3 personas with:
- Core job-to-be-done
- Progress signal they track
- Primary anxiety or blocker
- Activation hook messaging
- Anti-pattern (what we must not do)

Qualitative snippets:
{{persona_snippets}}`,
    guardrails: [
      "Avoid demographic stereotyping—anchor on goals and anxieties.",
      "Ensure hooks resolve the stated anxiety directly.",
      "Keep anti-patterns in imperative tone (e.g., \"Don't overwhelm with dashboard views\").",
    ],
    metrics: [
      { label: "Persona Count", value: "3" },
      { label: "Validation Status", value: "Needs Field Review" },
      { label: "Usage", value: "Product & GTM" },
    ],
    variations: [
      {
        label: "Lifecycle ready",
        instructions: "Add lifecycle stage mapping (Aware, Consider, Adopt, Expand).",
      },
      {
        label: "Narrative mode",
        instructions: "Produce a first-person vignette for each persona.",
      },
    ],
  },
  {
    id: "ops-digest",
    title: "Daily Ops Digest",
    description:
      "Condense operational dashboards into an executive digest with focus areas and asks.",
    objective:
      "Scan metrics, incidents, and staffing notes to highlight what leaders must act on within 24 hours.",
    deliverable: "Digest email with highlights, risks, and aligned asks.",
    category: "Operations",
    complexity: "Foundation",
    persona: "Operations Analyst",
    tags: ["dashboard", "communication", "ops"],
    prompt: `You are summarizing daily operations for leadership.
Return:
- Three headline metrics with daily deltas
- What changed (good/bad) with plain-language callouts
- Risks that need decisions, with owner suggestions
- Team morale pulse (from notes) and intervention ideas
- TL;DR sentence for the email subject line

Operational inputs:
{{ops_inputs}}`,
    guardrails: [
      "Flag if any metric is missing or stale.",
      "Keep the TL;DR under 90 characters.",
      "Surface morale insights without naming individuals.",
    ],
    metrics: [
      { label: "Leaders Time Saved", value: "45 min/day" },
      { label: "Risk Detection", value: "High" },
      { label: "Digest Length", value: "<220 words" },
    ],
    variations: [
      {
        label: "Slack mode",
        instructions: "Reformat into a Slack message with bold headings and bullet points.",
      },
      {
        label: "Drilldown alerts",
        instructions: "Include quick links to dashboards and incident docs.",
      },
    ],
  },
];
