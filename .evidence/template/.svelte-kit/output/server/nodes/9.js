import * as universal from '../entries/pages/settings/_page.js';
import * as server from '../entries/pages/settings/_page.server.js';

export const index = 9;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/settings/_page.svelte.js')).default;
export { universal };
export const universal_id = "src/pages/settings/+page.js";
export { server };
export const server_id = "src/pages/settings/+page.server.js";
export const imports = ["_app/immutable/nodes/9.V-bd-yaP.js","_app/immutable/chunks/scheduler.CulvVVTm.js","_app/immutable/chunks/index.Clt30S-e.js","_app/immutable/chunks/VennDiagram.svelte_svelte_type_style_lang.DxLsrwJ-.js","_app/immutable/chunks/entry.CWZ-5QbP.js","_app/immutable/chunks/inferColumnTypes.CVfUYBe3.js","_app/immutable/chunks/index.rV6zwFgL.js","_app/immutable/chunks/preload-helper.D7HrI6pR.js","_app/immutable/chunks/Button.D63YxoEh.js","_app/immutable/chunks/index.CqVitEmB.js","_app/immutable/chunks/AccordionItem.BoTOzZmw.js","_app/immutable/chunks/updater.DfcY-V2i.js","_app/immutable/chunks/Prismjs.rq191vt6.js"];
export const stylesheets = ["_app/immutable/assets/VennDiagram.Hmmox_0V.css"];
export const fonts = [];
