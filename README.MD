🔐 Authentication Strategy (Important)

This project uses UI-based login for all test flows.

Although Cypress provides cy.session(), the application under test (SauceDemo) does not expose any server-backed authentication mechanism that would allow reliable session caching:

No login API endpoint
No authentication cookie
No server-managed session

All state stored only in localStorage

Because of this, using cy.session() would add complexity without improving performance or stability.
Login through the UI is extremely fast and consistent, which makes it the most reliable approach for this project.

Therefore, the test suite intentionally performs UI login in beforeEach() and does not use cy.session().

This is a deliberate design choice aligned with real-world best practices when backend session validation is not available.