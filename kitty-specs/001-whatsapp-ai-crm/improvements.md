# Improvements: Hybrid AI CRM

1.  **Unified Notification Center**: The Web UI (`DashboardScreen`) should have a notification center that mirrors the "System Replies" from the Chat. Currently, web users might miss confirmations of actions taken via Chat.
2.  **Offline Mode for PWA**: Since the spec mentions "lightning-fast" and "busy individuals", the PWA should support offline creation of jobs (synced when online), similar to how WhatsApp queues messages.
3.  **Chat History in Web**: The `ChatScreen.jsx` should ideally show the history of the _business bot_ interactions, or at least a log of "Command -> Result" for audit purposes.
4.  **Deep Linking**: Chat responses (e.g., "Job created") should include a deep link to open the specific record in the PWA (`/jobs/123`).
5.  **Voice Input in PWA**: Add a microphone button to `NewJobScreen` to allow the same "Natural Language" input used in WhatsApp, but directly in the web UI (using the same LLM parser).
