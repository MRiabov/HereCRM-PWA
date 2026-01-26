# Improvements: Quotations

1.  **Kanban View**: `QuotesScreen` should use a Kanban board (Draft -> Sent -> Accepted) for better visual management of the sales pipeline.
2.  **Expiry Reminders**: System should auto-notify the Owner 24h before a quote expires so they can follow up.
3.  **PDF Preview**: Show a live preview of the PDF in `NewQuoteScreen` as items are added.
4.  **Deposits**: Allow defining a "Required Deposit" amount on the quote, which must be paid (via Stripe) upon acceptance.
5.  **Versions**: Support quote versions (v1, v2) if negotiations happen, keeping history.
