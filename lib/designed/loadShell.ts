import { cmsCached } from "@/lib/cms/cache";
import { getCMS } from "@/lib/cms/payload";
import { withCMS } from "@/lib/cms/safe";
import { defaultShell, shellFromGlobals, type SiteShell } from "@/lib/designed/shell";

const readGlobals = cmsCached("shell-globals", ["cms:globals"], async () => {
  const payload = await getCMS();
  const [header, footer, settings] = await Promise.all([
    payload.findGlobal({ slug: "header", depth: 0 }),
    payload.findGlobal({ slug: "footer", depth: 0 }),
    payload.findGlobal({ slug: "site-settings", depth: 0 }),
  ]);
  return { header, footer, settings };
});

export async function loadSiteShell(): Promise<SiteShell> {
  return withCMS(async () => {
    const { header, footer, settings } = await readGlobals();
    return shellFromGlobals({ header, footer, settings });
  }, defaultShell);
}
