# New website (/new): connecting the leads

**Today:** /new is a preview. Its forms are NOT connected to the CRM and send no OTP.
The original website and its lead flow are unchanged. Nothing in `src/app/api` was changed.

## Connect it (one switch)

In `public/assets/js/site.js`, near the top:

```js
const LEADS_LIVE = false; // change to true
```

Then raise `ASSET_VERSION` by one in `src/app/new/layout.tsx` and `src/app/new/home1/layout.tsx`,
so visitors' browsers load the new file.

With `true`, every /new form uses the routes the original website already uses:

| Step | Route |
|---|---|
| Send / resend OTP | `/api/send-msg91-otp`, `/api/resend-msg91-otp` |
| Check OTP | `/api/verify-msg91-otp` |
| Lead to CRM and email | `/api/contact` (goes to WebsiteLead) |
| Franchise form | `/api/franchise-contact` |
| After sending | `/Form-Submit-Thank-You` or `/thank-you-franchisee` (Google Ads conversion) |

Field mapping is in `postLead()` in the same file.

## Check before switching on

1. `OTP_DIGITS` is 4, like the original forms. Change it if the MSG91 template sends another length.
2. Preview deployments use the real CRM and real SMS once the switch is on. Use a clearly marked test lead.
3. Source: `/api/contact` picks the CRM list from the page address. /new addresses go to WebsiteLead, not
   to Home1 (Google Ads) or MetaLead. Decide this before ads point to /new.
4. The email copy for /new leads gets the subject "Google Ads Lead" (the route's default). Add a /new case if needed.
5. `/api/contact` answers "success" even when the CRM refuses a lead (it only logs the error). Check that the
   test lead really appears in the CRM.
6. If a visitor leaves at the OTP step, /new sends nothing. Some original ad forms save an UNVERIFIED lead there.
7. The calculator shows the estimate on the page and does not open the thank-you page, so it counts no Ads conversion.

## Test list

Home form, offer pop-up, calculator, one room page, experience-centre visit, franchise. For each: OTP arrives,
wrong OTP is refused, lead is in the CRM, email arrives, thank-you page opens (not for the calculator).

## Tags and SEO (do not remove)

- `src/app/layout.tsx` holds Google Tag Manager, Meta Pixel, Bing verification and Vercel Analytics. It also covers /new.
- `next.config.ts` sends `X-Robots-Tag: noindex` for /new, so Google does not list the preview beside the original.
  Remove it only when the new website replaces the original, together with redirects and canonical addresses.

## Undo

Set `LEADS_LIVE` back to `false`, or use Instant Rollback in Vercel.
