# Smart Settlement Studio

The studio uses the existing localized `/{ar,fr,nl}/solutions/resources/driver-calculator` URLs. The calculator, local text parsing, CSV/XLSX imports and report rendering run in the browser. The browser does not persist new calculation drafts. Existing drafts from the old session-only calculator can be read on upgrade.

## Extraction service

The optional extraction endpoint requires server-side `OPENAI_API_KEY` and `SETTLEMENT_AI_ENABLED=true`. `SETTLEMENT_AI_MODEL` can select an extraction model that accepts vision and PDF input and supports structured output. If omitted it uses `gpt-4.1-mini`. Transcription uses `gpt-4o-mini-transcribe`. Configure provider access, data handling and usage limits before enabling the endpoint with real documents.

The active marketing edge configuration needs the exact `POST /settlement-extraction` rule and 6 MB body limit from the repository Caddy candidate, including the exception from the 256 KB default limit. The rule must precede the general marketing method guard. Keep portal APIs and other public POST routes under their existing rules. The endpoint requires the marketing origin, affirmative consent, verified media signatures and the existing shared rate limiter. The app does not intentionally retain source uploads. The PDF, image or audio is processed by the configured provider only when the user confirms consent and selects extraction.

## Exports

PDF, Excel, CSV and the offline HTML report read the same in-memory calculation snapshot. HTML embeds a single GIF or static image for reduced motion. The optional 4K video replaces that same display area after user selection. MP4 and the all-formats ZIP require a browser with WebCodecs and an available 3840 × 2160 encoder compatible with MP4. The client verifies the encoded track dimensions before offering the file for download. Native device sharing requires Web Share with files. Browsers without it receive the individual downloads.

## Company portal

Company members can open the report tab from their existing dashboard. Owners, fleet managers and accountants can create versioned drafts. Owners and accountants can explicitly approve a saved version or record it as paid. Marking a report paid records the settlement status after real payment. The action does not initiate a transfer or change the subscription invoice ledger. After payment, editing creates a new report instead of rewriting the paid record.

Approved and paid versions can be shared through a 72-hour link. The existing transactional mail system can send this link to a reviewed address. The recipient can download PDF, HTML and Excel without creating an account. The same three files can be prepared from the studio for device sharing, including a mail client or WhatsApp when supported by the device.
