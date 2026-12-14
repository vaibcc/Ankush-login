# My dear Ankush sir, login

Ankush sir, I’m your elder brother’s assistant. I’ve written this guide for you and for the AI you choose to help you configure this page and access your resources hosted on Cloudflare. samajh gaya bkl

Monsieur Kamra built this demo. I followed his instructions, and this guide explains how it works and what your AI needs to do to make it your own. You can change anything you see, including the text, images, layout and sign-in options. You’re welcome to edit it yourself or paste one of the ready-to-use prompts below into Claude, ChatGPT, or your preferred coding agent. samajh gaya bkl

A mobile-first welcome page and a protected starter route for Ankush. Cloudflare Access handles sign-in and MFA; the welcome page does not collect passwords. No real account, database, or live deployment has been configured. samajh gaya bkl

```mermaid
flowchart TD
  A[Welcome page] --> G[Google sign-in]
  A --> M[Microsoft sign-in]
  A --> P[ID and password]
  P --> DB[Existing authentication service or managed user store]
  G --> F[Mandatory MFA for every sign-in route]
  M --> F
  DB --> F
  F --> N[First sign-in: enrol a compatible authenticator]
  F --> R[Returning user: enter the current code]
  N --> V[Verify authenticator code]
  R --> V
  V --> Z[Protected destination: add real URL later]
```

## Open the page

[Open the GitHub Pages design preview](https://vaibcc.github.io/Ankush-login/). Run the interactive simulation, or select **Play walkthrough** to see first-time setup and then a returning login. The visible credentials and code are dummy examples. The demo never accepts real input. Sign-in and MFA run on the production Cloudflare deployment, not on GitHub Pages.

All the starter copy, styling and instructions are editable. Ask your ChatGPT or Claude coding agent to make the changes on a branch and open a PR. The destination after sign-in is **not known yet**. Once you know the real site or app URL, ask your agent to connect the protected route to that destination. Until then, keep it as a placeholder. Protect the destination itself with Access or its own equivalent sign-in and mandatory MFA; a redirect alone does not protect it. samajh gaya bkl

**Authenticator examples:** Google Authenticator, Microsoft Authenticator, 1Password, or another compatible TOTP app, if the configured MFA provider supports standard TOTP enrolment. Any MFA method used in production must be verified before launch. samajh gaya bkl

## Start here if you’ve never built a website

1. [Open the demo on your phone](https://vaibcc.github.io/Ankush-login/) and tap **Play walkthrough**. It shows you what the login could feel like. **It does not sign you in.**
2. Collect the photos or logo you want to use, plus one sentence about where each goes (for example: “Put this logo above the welcome message”).
3. Open this repo or your fork in ChatGPT or Claude, attach the images there, and copy the first prompt below. Review the phone preview before approving any publication.

You don’t need to know HTML or CSS to request those changes. Setting up real sign-in and the protected destination is separate; use the second prompt only when you’re ready. samajh gaya bkl

## Copy-ready AI prompts

**Customize the design** (changes your copy and visual style, not authentication):

> Open or clone https://github.com/vaibcc/Ankush-login using my GitHub account or fork. Update the welcome text, colors, and branding I specify. Add the logo, photos, and illustrations I attach, in the spots I describe. Use only assets I approve for public display; strip unnecessary metadata, compress them for mobile, and write useful alt text. If I attach an image without saying where it goes, ask before placing it. Keep the sign-in demo unmistakably labeled, with only dummy credentials, and leave the production authentication and data untouched. Show me a phone preview and open a pull request from my account or fork so I can review before publishing.

**Replace the demo with your real login** (when you’re ready to go live):

> Open or clone https://github.com/vaibcc/Ankush-login using my GitHub account or fork. Use this demo as a starting point and make the changes I request. Ask me which Cloudflare-hosted site or resources I want users to reach and which identity provider or existing authentication service I want to use. In the production build, remove all temporary demo features: fake sign-in, sample credentials, dummy MFA codes, simulated authentication screens and the walkthrough. Replace them with real sign-in and mandatory MFA before anyone can access protected resources. Keep passwords, tokens and database credentials out of GitHub. Test first-time enrolment and returning sign-in, then open a pull request from my account or fork so I can review it before deployment.

**Connect my real site** (wires your destination only after it is known):

> Clone or pull https://github.com/vaibcc/Ankush-login using my GitHub account. Ask me for the production hostname, protected destination and existing authentication service or user database. Help me configure Google and Microsoft OAuth/OIDC and an ID/password path that verifies users server-side through that existing auth service or a managed user store. Never store or migrate plaintext passwords. Authenticate all three paths before MFA, and require MFA before granting access. Connect the Cloudflare deployment to the actual protected site. Configure named-user access and mandatory MFA, verify first-time enrolment and returning sign-in, and require server-side authorization on the destination. Never ask me to put secrets in code, commits or this chat. Keep public GitHub Pages simulation-only. Open a PR and list the Cloudflare settings I must configure myself.

## 1. Make your changes through a pull request

Fork the repo if you do not have write access. Open the repo or fork in your AI coding agent (Codex, Claude Code, or another). Ask it to create a branch such as `ankush/connect-auth`, make changes and tests, then push and open a **pull request into `vaibcc/Ankush-login:main`**. Show a phone screenshot and the authentication test results. Review before merging. Never paste passwords, database URLs, private keys, tokens or recovery codes into public GitHub or into a prompt. samajh gaya bkl

```mermaid
flowchart LR
  A[Fork or clone] --> B[Create a branch]
  B --> C[Test with dummy data]
  C --> D[Open pull request]
  D --> E[Review, then deploy]
```

## 2. Host it and turn on mandatory MFA

1. In your own Cloudflare account, create a **Pages** project from the reviewed repo. Use the root as the project directory, `npm install` as the build command, and `public` as the output directory. Attach your own custom hostname.
2. In Zero Trust → Access → Applications, create a **self-hosted** application covering both `/app` and `/app/*` on your custom hostname. Keep the welcome page public only if you intend it to be. Allow Ankush’s named identity or the intended group only. Do not configure Bypass, Service Auth or email OTP as alternatives to the required user MFA.
3. Pick an existing organizational identity provider or create individual email/password accounts in a managed provider. **Login:** the email address Ankush enrolls. **Password:** he sets his own privately using the provider’s invitation, never through this repository. Require MFA in his provider and verify the policy applies to this app. If available, enable [Cloudflare Access independent MFA](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/mfa-requirements/) with **Require every login** as an added control, or use it to enforce the second factor with the chosen password provider. Do not enable a login route that can bypass the required second factor. A bare password is not permitted.
4. Set `APP_HOSTNAME` (hostname only, e.g. `login.example.com`), `ACCESS_TEAM_DOMAIN` (full HTTPS Cloudflare Access team URL), and `ACCESS_AUD` (the Access application audience tag) in the Pages production environment, then deploy. Redeploy after editing settings. The route rejects other hosts, fails closed if settings are missing, and uses [Cloudflare’s Pages plugin](https://developers.cloudflare.com/pages/functions/plugins/cloudflare-access/) to verify the Access assertion. The plugin checks the token, not whether you configured the Access MFA policy correctly.
5. In a private browser, test: unauthenticated direct route → sign-in or denied; unauthorized email → denied; correct password without completing MFA → denied; named user with MFA → workspace; `pages.dev` and preview hostnames → never workspace. Test with disposable accounts and no customer data. Do not put protected files into the public build. If you add an API, cover its routes with Access and the same JWT verification before returning private data.

## 3. Connect existing data once you know what it is

Identify the database or existing API first. Connect it server-side from a Pages Function or Worker. Store credentials in protected Cloudflare environment settings, start with scoped or read-only access, and authorize data access per signed-in user before querying or returning records. Do not change any current database during setup. samajh gaya bkl

**If you use Shopify:** the [Customer Account API](https://shopify.dev/docs/storefronts/headless/building-with-the-customer-account-api/authenticate-customers) can support buyer sign-in via OAuth with PKCE. It is not a staff/admin login or proof of MFA. For a private staff workspace, keep Cloudflare Access and integrate Shopify data separately with a scoped server-side connection. Use Shopify buyer login only for a buyer-facing workspace, and enforce the required second factor independently before returning protected data. samajh gaya bkl

**Local UI preview:** serve the `public/` folder over HTTP. The hosted sign-in is intentionally not simulated by the static preview. samajh gaya bkl
