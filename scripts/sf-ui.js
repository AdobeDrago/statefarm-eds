import { loadCSS } from './aem.js';

export const SF_UI_BASE = 'https://www.statefarm.com/etc.clientlibs/StateFarmAEM/clientlibs/clientlib-site/resources/sf-ui/dist';

export const SF_UI_CSS = `${SF_UI_BASE}/css/sf-ui-ssr.css`;

/**
 * Loads sf-ui CSS once, then dynamically imports the named Lit components.
 * Returns per-component status so the demo can show what defined vs failed.
 * @param {string[]} names component file stems, e.g. ['sf-tag','sf-icon']
 */
export async function loadSfUi(names = ['sf-tag']) {
  await loadCSS(SF_UI_CSS);
  const results = await Promise.all(names.map(async (name) => {
    try {
      await import(`${SF_UI_BASE}/${name}.js`);
      return { name, ok: true, defined: !!customElements.get(name) };
    } catch (error) {
      return { name, ok: false, defined: !!customElements.get(name), error: String(error) };
    }
  }));
  return results;
}
