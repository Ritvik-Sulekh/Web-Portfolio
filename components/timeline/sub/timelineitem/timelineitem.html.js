// components/timeline/sub/timelineitem/timelineitem.html.js

import { CardTag } from '../../../card/sub/cardtag/cardtag.html.js';
import { Button } from '../../../button/button.html.js';

/** @param {{role:string, org?:string, date?:string, points?:string[],
 *           positions?:Array<{title:string, points:string[], group?:string}>,
 *           body?:string, tags?:string[], level?:3|4,
 *           actions?:Array<object>}} p */
export const TimelineItem = {
  html({ role, org, date, points = [], positions, body, tags = [], actions = [], level = 3 } = {}) {
    const H = `h${level}`;

    /* Group positions by their `group` field. Positions without a group
       each get their own block. Within a group, render the group label
       once, then each position as a sub-entry. */
    const grouped = {};
    const ungrouped = [];
    if (positions && positions.length) {
      positions.forEach(pos => {
        if (pos.group) {
          (grouped[pos.group] ??= []).push(pos);
        } else {
          ungrouped.push(pos);
        }
      });
    }

    const renderPosition = pos => `
        <div class="timelineitem__position">
          <span class="timelineitem__positionlabel">${pos.title}</span>
          ${pos.points.length ? `<ul class="timelineitem__positionpoints">${pos.points.map(p => `<li>${p}</li>`).join('')}</ul>` : ''}
        </div>`;

    const positionsHtml = positions && positions.length
      ? `<div class="timelineitem__positions">
        ${Object.entries(grouped).map(([group, items]) => `
          <div class="timelineitem__group">
            <span class="timelineitem__grouplabel">${group}</span>
            ${items.map(renderPosition).join('')}
          </div>`).join('')}
        ${ungrouped.map(renderPosition).join('')}
      </div>`
      : '';

    const pointsHtml = points.length
      ? `<ul>${points.map(p => `<li>${p}</li>`).join('')}</ul>`
      : '';

    return `<li class="timelineitem">
  <div class="timelineitem__head">
    <${H} class="timelineitem__role">${role}${org ? ` <span class="timelineitem__org">· ${org}</span>` : ''}</${H}>
    ${date ? `<span class="timelineitem__date">${date}</span>` : ''}
  </div>
  ${body || positionsHtml || pointsHtml ? `<div class="timelineitem__body">
    ${body ?? ''}
    ${positionsHtml}
    ${pointsHtml}
  </div>` : ''}
  ${tags.length ? `<div class="timelineitem__tags">${
      tags.map(t => CardTag.html({ label: t, variant: 'outline' })).join('')}</div>` : ''}
  ${actions.length ? `<div class="timelineitem__actions">${
      actions.map(a => Button.html(a)).join('')}</div>` : ''}
</li>`;
  },
};
