import { loadSfUi } from '../../scripts/sf-ui.js';

const COMPONENTS = ['sf-tag', 'sf-icon', 'sf-button', 'sf-accordion', 'sf-badge'];

function statusRow(result) {
  let state = 'failed';
  if (result.ok && result.defined) state = 'defined';
  else if (result.ok) state = 'loaded';
  return `<tr>
    <td><code>&lt;${result.name}&gt;</code></td>
    <td class="sf-ui-demo-status sf-ui-demo-status-${state}">${state}</td>
    <td>${result.error ? result.error : 'customElements.define succeeded'}</td>
  </tr>`;
}

function attachDeclarativeShadow(host) {
  const markup = `<template shadowrootmode="open">
    <style>
      :host { display: block; padding: 12px 14px; background: #f5f5f5; border-left: 3px solid #d62311; font: 14px/1.45 "Source Sans 3", system-ui, sans-serif; }
      strong { display: block; margin-bottom: 4px; }
    </style>
    <strong>Declarative Shadow DOM</strong>
    <slot>This text painted from a &lt;template shadowrootmode="open"&gt;, not from Lit render().</slot>
  </template>`;
  if (typeof host.setHTMLUnsafe === 'function') {
    host.setHTMLUnsafe(markup);
  } else {
    host.innerHTML = markup;
  }
}

export default async function decorate(block) {
  const results = await loadSfUi(COMPONENTS);

  block.replaceChildren();

  const inner = document.createElement('div');
  inner.className = 'sf-ui-demo-inner';
  inner.innerHTML = `
    <p class="sf-ui-demo-kicker">EDS + State Farm sf-ui</p>
    <h2>Web components proof</h2>
    <p>
      This block loads State Farm’s Lit sf-ui modules on an Edge Delivery Services
      page, then emits the same custom elements used on help-center.
    </p>
    <div class="sf-ui-demo-widgets">
      <sf-tag descriptive label="payments" tone="default" emphasis="subtle" size="lg"></sf-tag>
      <sf-badge tone="positive">custom element defined</sf-badge>
      <sf-button emphasis="primary">Start a quote</sf-button>
    </div>
    <sf-row class="sf-ui-demo-grid">
      <sf-col xs="12" md="6">
        <p><strong>sf-col md="6"</strong> — CSS-only layout tag (no JS module).</p>
      </sf-col>
      <sf-col xs="12" md="6">
        <p>Breakpoint attributes map through <code>sf-ui-ssr.css</code>, same as production.</p>
      </sf-col>
    </sf-row>
    <eds-dsd-demo></eds-dsd-demo>
    <table class="sf-ui-demo-table">
      <thead>
        <tr><th>Element</th><th>Status</th><th>Notes</th></tr>
      </thead>
      <tbody>
        ${results.map(statusRow).join('')}
        <tr>
          <td><code>&lt;sf-row&gt;</code> / <code>&lt;sf-col&gt;</code></td>
          <td class="sf-ui-demo-status sf-ui-demo-status-css">css-only</td>
          <td>No dist JS (404). Styled unknown elements, not Lit components.</td>
        </tr>
      </tbody>
    </table>
  `;

  const dsdHost = inner.querySelector('eds-dsd-demo');
  if (dsdHost) attachDeclarativeShadow(dsdHost);

  block.append(inner);
}
