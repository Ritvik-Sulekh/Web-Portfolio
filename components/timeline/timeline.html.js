// components/timeline/timeline.html.js

import { TimelineItem } from './sub/timelineitem/timelineitem.html.js';

/** @param {{items:object[], variant?:string}} p */
export const Timeline = {
  html({ items = [], variant = '' } = {}) {
    const cls = ['timeline', variant && `timeline--${variant}`].filter(Boolean).join(' ');
    return `<ol class="${cls}">${items.map(i => TimelineItem.html(i)).join('')}</ol>`;
  },
};
