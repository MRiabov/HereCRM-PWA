# Improvements: Professional Invoices

1.  **Draft Mode**: Explicitly support a "Draft" status. In Web UI, allow saving as draft, previewing, and then "Publishing/Sending". In Chat, "Draft invoice for John" vs "Send invoice to John".
2.  **Custom Branding**: Allow uploading a Logo in `SettingsScreen` which is then rendered on the PDF and in the `InvoiceScreen`.
3.  **Payment Status Sync**: If a manual payment link is used (e.g. Stripe Payment Link), consider how to mark the invoice as PAID automatically via webhook (already hinted in Spec 018, but worth mentioning here).
4.  **Multi-Language Support**: Allow selecting the language for the PDF (e.g., English, Spanish) in `NewInvoiceScreen`.
5.  **Recurring Invoices**: Add a feature in Web UI to make an invoice "Recurring" (e.g., monthly subscription).
