// components/globe/globe.html.js
//
// A small canvas globe, decorative and aria-hidden: what it shows (a marked
// location) is already stated as plain text beside it, so a screen reader
// gets nothing by entering an un-navigable canvas (R1 — one source of truth,
// this is the visual, not a second copy of the fact).
//
// Markers are a prop, not baked into the component, so this stays a general
// "rotating globe" rather than one hardcoded to a single site's cities.

/** @param {{id?:string, lat?:number, lon?:number,
 *           markers?:Array<{lat:number, lon:number, label:string}>}} p */
export const Globe = {
  html({ id = 'globe', lat = 22, lon = 78, markers = [] } = {}) {
    return `<div class="globe" aria-hidden="true">
  <canvas class="globe__canvas" id="${id}" width="220" height="220"
      data-lat="${lat}" data-lon="${lon}" data-markers='${JSON.stringify(markers)}'></canvas>
  <div class="globe__tip" id="${id}-tip"></div>
</div>`;
  },
};
