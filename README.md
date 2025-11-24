## ChatPT Atlas

Curated catalog of operational GPT prompt blueprints with persona targeting, guardrails, and measurable success signals. Browse, filter, and compose ready-to-run prompts without leaving the browser.

### Highlights

- Atlas explorer with smart search, tag filters, and complexity toggles.
- Detailed blueprint panel featuring objectives, guardrails, success metrics, and variation playbooks.
- Prompt composer that detects placeholders and assembles copy-paste ready prompts.
- Responsive Tailwind UI with gradient theming designed for Vercel deployment.

### Development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to explore the atlas locally.

Run quality checks before shipping:

```bash
npm run lint
npm run build
```

### Deployment

Deploy to Vercel with:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-786a7ec0
```
