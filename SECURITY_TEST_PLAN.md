# Security Test Plan

The final security pass will test the deployed site only with authorized, non-destructive checks and will record each finding before applying a fix.

## Attack classes to simulate

1. Broken access control: direct access to Administrative Hall routes and admin APIs without a valid session.
2. Privilege escalation: attempt to perform Super Admin-only actions with a lower-privilege session.
3. Authentication abuse: malformed/expired sessions, repeated login failures, session fixation and logout invalidation.
4. CSRF: cross-site attempts against state-changing Administrative Hall actions.
5. Injection: harmless payloads in every editable text field, URL field and query parameter.
6. XSS: stored and reflected payload probes in public content such as Honors, events, captions and social links.
7. Path/file abuse: traversal and unsafe file-name probes against media handling.
8. API abuse: unexpected methods, missing fields, oversized bodies, replayed requests and unauthorized calls.
9. Data integrity: concurrent updates, stale-version updates and publish/restore race conditions.
10. Security misconfiguration: headers, cookies, verbose errors, exposed secrets and public admin artifacts.
11. Dependency/supply-chain review: inspect package versions and build configuration for known-risk dependencies.
12. Availability: bounded rate/size tests that stop well before service degradation.

## Rules

- Test only the school website and its authorized deployment.
- No destructive payloads, persistence, credential theft, denial-of-service, or third-party targeting.
- Capture the expected result, observed result, severity and remediation for every check.
- Re-test every remediation after it is applied.
