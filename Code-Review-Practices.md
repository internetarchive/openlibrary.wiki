These are proposed and have not yet been ratified by the team:

Can you help me come up with some basic extremely meaningful code review guidelines that won't grind our team to a halt? Ideally, cite other public code review standards.

Here are some examples of what I have in mind:
1. - [ ] **Passes CI**; linters, tests, etc
2. - [ ] Strings are **[internationalized](https://www.w3.org/International)**
3. - [ ] **No debugging** or print statements, successfully use logging
4. - [ ] The approach is **secure**; does not expose secret keys, introduce security vulnerabilities, not susceptible to XSS, sql injection, MITM attack, etc.
5. - [ ] All code paths are reachable (i.e. **no dead code**), unless a note is included about why it's being staged.
6. - [ ] Meets **performance** requirements (i.e. author has sufficiently acknowledged edge cases and scale of use). Does not place unreasonable burden on cache, solr, database, web workers, third-party services
7. - [ ] **No self-merges** (unless on a call w/ reviewer and receiving check-off or patch-deploying in case of emergency and no one else reachable -- must leave a comment on PR and slack)
8. - [ ] Code is **maintainable**: i.e. DRY, documented, well structured, and understandable.
9. - [ ] PR is appropriately **scoped** and addresses the issue in question, is not a burden on reviewer.
10. - [ ] Code is **testable** has been **tested**, e.g. deployed to testing. The author has explained how to test, the reviewer has tested. Changes of incontrovertible consequence (e.g. db modifications, account deletion, bulk imports) should have test cases.