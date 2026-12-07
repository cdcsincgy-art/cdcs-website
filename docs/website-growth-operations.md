# CDCS website growth operating guide
Public repository: do not put client records, commercial figures, unpublished evidence, credentials, or secrets here.

## Release checklist
- Review the two public PDF summaries after certificate renewal or changes to operating standards; regenerate and replace the reviewed assets in scripts/publish-public-resources.mjs. They are public summaries, never signed policies.
- Run npm ci, npm run lint, npm run build, and npx tsc --noEmit.
- Review the Vercel preview on desktop and mobile; test navigation, anchors, forms, privacy text, and keyboard accessibility.
- Confirm a real authorized test enquiry reaches the company inbox; a successful HTTP response is not proof of inbox delivery.
- Verify canonical domain, sitemap, robots and Search Console indexing. Review PageSpeed Insights and Core Web Vitals on mobile and desktop.
- Verify GA4 key events in DebugView / realtime on the canonical domain. Keep PII out of analytics.
- Publish only evidence and client details cleared by the company and client; use published project registry as the evidence source.
- Record the release commit and preserve rollback capability.

## Campaign and sales workflow
Use the sector landing pages and procurement centre in business development. For each email, social campaign or supplier outreach link use non-personal UTM source, medium and campaign values (example: utm_source=linkedin&utm_medium=organic&utm_campaign=corporate_facilities). Never use a recipient name, email, phone number, company-sensitive reference or other PII in tracking URLs.
Track visits and procurement CTA clicks, backend-accepted form submissions, qualified corporate opportunities, assessments, proposals, wins, and attributable revenue separately. Contact clicks are signals, not confirmed enquiries. Email fallback is not a submitted lead.
Keep actual lead records in a private CRM or authorized business workspace: source, organization, contact, requested service, opportunity stage, owner, next action, proposal date, outcome, contract revenue. Do not commit them here.
Review weekly: qualified leads, proposals, win rate, contract value, and acquisition cost. Set numeric targets after measuring a baseline.
Paid ads require an actual budget, ad account access, and conversion verification; no campaign is activated by this source change.
