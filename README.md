# Ankush Login

A mobile-first welcome page and a protected starter route for Ankush. Cloudflare Access handles sign-in and MFA; the welcome page does not collect passwords. No real account, database, or live deployment has been configured.

```mermaid
flowchart LR
  A[Welcome page] --> B[Cloudflare Access]
  B --> C[Identity provider sign-in]
  C --> D[Required second factor]
  D --> E[Protected workspace]
  E -. Later .-> F[Existing database]
```

## Open the page

[Open the GitHub Pages design preview](https://vaibcc.github.io/Ankush-login/). This is only the static welcome page. Sign-in and MFA run on the production Cloudflare deployment, not on GitHub Pages.

All the starter copy, styling and instructions are editable. Ask your ChatGPT or Claude coding agent to make the changes on a branch and open a PR. The destination after sign-in is **not known yet**. Once you know the real site or app URL, ask your agent to connect the protected route to that destination. Until then, keep it as a placeholder. Protect the destination itself with Access or its own equivalent sign-in and mandatory MFA; a redirect alone does not protect it.

## 1. Make your changes through a pull request

Fork the repo if you do not have write access. Open the repo or fork in your AI coding agent (Codex, Claude Code, or another). Ask it to create a branch such as `ankush/connect-auth`, make changes and tests, then push and open a **pull request into `vaibcc/Ankush-login:main`**. Show a phone screenshot and the authentication test results. Review before merging. Never paste passwords, database URLs, private keys, tokens or recovery codes into public GitHub or into a prompt.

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

Identify the database or existing API first. Connect it server-side from a Pages Function or Worker. Store credentials in protected Cloudflare environment settings, start with scoped or read-only access, and authorize data access per signed-in user before querying or returning records. Do not change any current database during setup.

**If you use Shopify:** the [Customer Account API](https://shopify.dev/docs/storefronts/headless/building-with-the-customer-account-api/authenticate-customers) can support buyer sign-in via OAuth with PKCE. It is not a staff/admin login or proof of MFA. For a private staff workspace, keep Cloudflare Access and integrate Shopify data separately with a scoped server-side connection. Use Shopify buyer login only for a buyer-facing workspace, and enforce the required second factor independently before returning protected data.

**Local UI preview:** serve the `public/` folder over HTTP. The hosted sign-in is intentionally not simulated by the static preview.
