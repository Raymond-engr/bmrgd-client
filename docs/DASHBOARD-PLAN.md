# Dashboard connection plan

The dashboards are UBJH's pages in BMRGD's names and colours. Change only what differs. The contract is
`../bmrgd-server/docs/DASHBOARD-CONTRACT.md`; where it and the server code disagree, the code wins.

## Decisions for every session
- Don't copy the dashboards again or run `port-dashboards.mjs`. Don't rewrite or read whole pages that already work.
- Work in bmrgd-client. Change bmrgd-server only when the work truly needs it: tell Raymond, use a branch and add a
  test. UBJH_client is read only. Don't push or deploy.
- Per group: types and functions in `services/api.ts` first, then let TypeScript errors show which pages to touch.
- Keep the override page and free manual assignment. The Editor-in-Chief sometimes works alone.
- Hide the reconciliation filters and cards. Nothing creates those reviews now.
- `admin/reviews/[id]` and `admin/decisions/[id]` are the same file: share one component. Same for the two
  review-guideline pages.
- DESIGN.md: square corners, the site's fonts, no gradients or heavy shadows. Fix shared layouts and `components/ui`
  before single pages.
- Check each page in a browser against a local bmrgd-server on test data. No real accounts, database or email.
- End each group with lint, build, this table and one commit (no Claude attribution).

## Running the test server
`node scripts/local-api.js` starts bmrgd-server on port 5000 with an in-memory MongoDB, test accounts (listed at the
top of the script) and no real email: each message is printed instead. Then
`NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1 npm run dev`.

## Pages

| Group | Page | API functions | Differs from UBJH | Done |
|---|---|---|---|---|
| 1 Accounts | `admin/login`, `author/login`, `reviewer/login` | `authApi.login*`, `verifyToken` | `user.roles`; one message for any wrong sign-in | Yes |
| 1 | `AdminLayout`, `AuthorLayout`, `ReviewerLayout`, `components/ui` | `logout` | Switch author/reviewer; square, flat style | Yes |
| 1 | `forgot-password`, `reset-password/[token]` | `forgotPassword`, `checkResetToken`, `resetPassword` | Reset ends every session | Yes |
| 1 | `accept-*-invite/[token]` | `complete*Profile` | Existing password is kept | Yes |
| 1 | `admin/author-invite`, `admin/reviewer-invite` | `invite*`, `add*Profile`, `resend*Invitation`, `delete*`, `get*Invitations` | Adds a role to an account; delete removes a role | Yes |
| 1 | `admin/authors` | `getAuthors`, `getAuthorDetails`, `send/resendAuthorCredentials` | Resend no longer resets a password | Yes |
| 1 | `admin/reviewers` | `getAllReviewers`, `getReviewerById`, `checkOverdueReviews` | Check only | Yes |
| 2 Manuscripts | `admin/manuscripts` | `getManuscripts`, `searchManuscripts`, `editManuscript`, `editRevisedManuscript`, `assignReviewer`, `reassign*`, `getEligible*`, `assignFaculty` | Number, type, three reviewers, several at once, conflict notes, blind copy, `confirmNoNames`, revisions waiting for a copy | Yes |
| 2 | `admin/manuscripts/[id]` | `getManuscriptById` | Number, type, phone, signed-in downloads, payment status | Yes |
| 2 | `admin/dashboard` | `getStatistics` | Hide reconciliation cards | Yes |
| 3 Reviews | `admin/reviews`, `admin/reviews/[id]` | `manuscriptReviewApi.*`, `sendReviewToAuthor` | Tally; no reconciliation; shared detail component | Yes |
| 3 | `admin/decisions`, `admin/decisions/[id]` | `getManuscriptsForDecision`, `updateManuscriptStatus`, `getReviewDetails` | Tally; same shared component | Yes |
| 3 | `admin/assignments`, `admin/assignments/[id]` | `adminReviewApi.*` | Number; hide reconciliation | Yes |
| 3 | `admin/override-decision` | `overrideStatus`, `searchManuscripts` | Reason required | Yes |
| 4 Publishing | `admin/articles/publication` | `publishArticle`, `getPendingPublications`, new `getServices`, new `updatePayment` | Multipart with final PDF, pages fields, service switches, fee control, no volume yet | Yes |
| 4 | `admin/articles/publication/manual` | `createManualArticle` | Services that are off are refused | Yes |
| 4 | `admin/articles/volume`, `issues`; `admin/email-campaign`, `jobs` | `volumeApi`, `issueApi`, `emailCampaignApi`, `failedJobsApi` | Check only | Yes |
| 4 | `next.config.ts` | | Local image addresses in development only | Yes |
| 5 Author | `author/dashboard`, `dashboard/[manuscriptId]` | `authorPortalApi.getDashboard`, `getManuscriptDetails`, `submitPostReviewRevision` | Number, type, payment status, `.doc/.docx` only | Yes |
| 5 | `author/co-authors` | `getCoAuthors`, `updateCoAuthor` | Check only | Yes |
| 6 Reviewer | `reviewer/dashboard`, `assignments`, `completed` | `getReviewerDashboard`, `getReviewerAssignments` | No author names; number not sent; hide reconciliation; counts come from the list | Yes |
| 6 | `reviewer/assignments/[id]` | `getReviewById`, `submitReview`, `saveReviewProgress` | Fewer paper fields; a revision's `pdfFile` is the revised file; no saving once overdue | Yes |
| 6 | `reviewer/review-guideline`, `admin/review-guideline` | | Share one component | Yes |

## After the last group
- Walk the whole path in the browser: submit, upload the blind copy, assign three reviewers, send three reviews,
  decide, mark the fee paid, publish, read it on the public site. Repeat with an override and no reviews.
- Connect any public page still on sample data, and turn sample data off by default.
- Update `../bmrgd-kit/client-docs` and list what is still open.

## Walkthrough, 2026-12-28
Done twice in headless Chrome on the local API with sample data off: three reviews and an approval, then an override with
no reviews. Submit, blind copy, assign, review, decide, fee paid or waived, volume, issue, publish and read all worked.
Public pages showed both papers with their PDFs. Fixed here: search results read "Invalid Date", and a home page button
was clipped on phones. Not walked: contact form, sending a revision (checked in group 6), invitations, email campaign.

- A volume and an issue must exist before a paper can be published.
- The public site keeps API answers for five minutes (the running head for an hour), so a new paper appears late.

## Found in the backend (not changed from here)

- Fixed and merged 2026-12-28 in bmrgd-server: the upgraded packages (agenda 6, zod 4, mongodb 8 and others).
- `npm test` there now wants MongoDB 8.3 and will download about 880 MB, unless `MONGOMS_SYSTEM_BINARY` points at
  an installed `mongod`.
- Fixed 2026-12-28 in bmrgd-server: a revision could not be uploaded after a Minor or Major Revision status.
  Send Review now records `revisionType` and takes the editor's wording even with one review. Final Decisions offers
  only Approve and Reject.
- Send Review is accepted on an approved or rejected paper and replaces the decision. The dashboard hides the button.
- Review details leave out reviewer ids, so All Reviews takes them from the list.
- The review list and the editors' own assignments leave out `manuscriptNumber`; the dashboard looks it up.
- The manuscripts list leaves out `revisedFrom`; the dashboard knows a revision by its `-R1` number.
- The pending publications list leaves out the manuscript number and fee; the page takes them from the manuscripts
  list, up to 1000 papers.
- A manual upload keeps a comma-separated keywords string as one keyword. The page sends `keywords[]`.
- Fixed and merged 2026-12-28 (PR #3): any signed-in author could read another paper's co-authors and complete an
  unfinished one.
- Fixed and merged 2026-12-28 (PR #4): `GET /reviewer/dashboard` sent reviewers the submitter's name and email and the
  original file name.
- Fixed 2026-12-29 (PR #6): a `.docx` is downloaded without the names Word hides in it. The copy without names must
  be `.docx`, and an old `.doc` cannot be given to a reviewer. Names typed in the text stay.
- Fixed 2026-12-29 (bmrgd-server branch `fix/co-authors-on-published-papers`): the submit form and the API need an
  email, department and institution for every co-author, and a published paper lists affiliations and the
  corresponding author. Release both together, because the new API refuses a co-author sent by the old form. Papers
  submitted before this keep the old behaviour.
- Fixed 2026-12-29 (same branch): two authors on a paper cannot share an email, a paper prints names as typed for it,
  and reviewer matching also avoids the department typed on the paper. Accounts themselves are not changed, and no
  screen edits a name typed wrongly on a paper.
- Fixed 2026-12-29 (same branch): a manual upload keeps the chosen order of co-authors and records each author's
  name, department, institution and the corresponding (main) author. Every author still needs an account, so entering
  the June and August 2026 papers needs an email address for each, and each person is sent a sign-in message.
- Fixed 2026-12-29: Override has an "Email the author" box, ticked by default.
- Open: `GET /reviewsys/statistics` stops counting a review as overdue once it is marked overdue (six weeks past the
  due date). The assignments page counts from the list instead.
- Open: `save-progress` answers 404 for a review marked overdue, though it can still be submitted. The page hides Save.
- Open: a review marked overdue gets no more automatic reminders.

## Open on the site, 2026-12-29
- Only PDFs are published. Accepting a paper puts it under Publication as "Needs final PDF"; an editor downloads the
  author's Word file there, lays it out, saves it as PDF and uploads it at Publish. The site converts nothing.
- No screen corrects an author's name, department or institution after publishing.
- Reviewers see a revision with tracked changes accepted, so its highlighting is gone.
- `app/admin/assignments/[id]/page.tsx` calls the Word file a "PDF".
- The publish confirmation says a DOI was chosen not to be registered, though one cannot be registered yet.
- On phones the Issue box on manual upload sticks out slightly.
- Not tested: a cleaned file in Microsoft Word, the contact form, invitations, the email campaign, real email delivery,
  a real phone, security.
