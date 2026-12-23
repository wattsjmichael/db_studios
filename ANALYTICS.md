# Analytics and release verification

Default: the website uses GA4 measurement ID G-P255PGESBV, after the visitor opts in. Analytics is intentionally disabled on localhost and Vercel preview domains. Itch.io must use the GA4 measurement ID, not the GTM container ID.

Optional GTM mode: first configure GTM-PPRM27CS with a Google tag pointing to G-P255PGESBV, configure GA4 history-change measurement, and set up GA4 event tags for game_link_click and social_link_click, passing game and platform from the data layer. Preview/test and publish the container in GTM only after reviewing its tags. Set REACT_APP_ANALYTICS_MODE=gtm in Vercel and redeploy to switch from direct GA4 to GTM; do not run both.

Direct GA4 uses GA4's enhanced measurement for initial and history-change page views. Confirm Page views > Page changes based on browser history events is enabled in GA4. Custom events track game and social destination clicks, not actual plays or purchases in the iframe. Register game and platform as event-scoped custom dimensions if needed.

Before merging: check route navigation and legacy /#demo, mobile, iframe game controls, all outbound links, contact form (without sending a test message unless authorized), privacy preferences, and the Vercel production plan. Confirm the site owner's privacy disclosures before production. On production, accept analytics and check Realtime / DebugView for page views and custom clicks. Decline in a new profile and verify no analytics requests. Check that only one tag sends GA4 hits. Use tagged links in social posts, e.g. ?utm_source=instagram&utm_medium=organic_social&utm_campaign=redbox_demo&utm_content=reel_01. For links directly to itch, use the same convention on the itch URL. Keep native itch browser plays/payments and Horizon plays as separate metrics; GA4 can't infer them from an outbound click.

STEAM: Set REACT_APP_REDBOX_STEAM_URL only after obtaining the real Steam store app URL. The site omits wishlist links until then.

