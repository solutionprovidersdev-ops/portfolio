import { defineCloudflareConfig } from "@opennextjs/cloudflare";

/*
  Deliberately bare.

  The usual additions here are an R2 incremental cache and a D1 tag cache, for
  ISR and on-demand revalidation. This site has neither: every route prerenders
  static at build time (confirmed by `next build` marking them all as ○), and
  the only dynamic code path is the contact form's server action, which sends
  an email and stores nothing. Wiring up R2 and D1 would add two billable
  bindings to cache pages that never change between deploys.
*/
export default defineCloudflareConfig();
