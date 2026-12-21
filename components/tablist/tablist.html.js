// components/tablist/tablist.html.js — ARIA tabs pattern.

import { esc } from '../../universal/dom.js';
import { Tab } from './sub/tab/tab.html.js';
import { TabPanel } from './sub/tabpanel/tabpanel.html.js';

/** @param {{id:string, label:string, tabs:Array<{id:string,label:string,body:string,count?:number}>}} p */
export const TabList = {
  html({ id, label = 'Filter', tabs = [] } = {}) {
    const tabsHtml = tabs.map((t, i) =>
      Tab.html({ ...t, group: id, selected: i === 0 })).join('');
    const panelsHtml = tabs.map((t, i) =>
      TabPanel.html({ ...t, group: id, hidden: i !== 0 })).join('');

    return `<div class="tablist" id="${esc(id)}">
  <div class="tablist__tabs" role="tablist" aria-label="${esc(label)}">${tabsHtml}</div>
  <div class="tablist__panels">${panelsHtml}</div>
</div>`;
  },
};
