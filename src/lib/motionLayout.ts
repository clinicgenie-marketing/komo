/**
 * motion's layout animations (domMax), as a module of their own: the
 * treatment catalogue (src/sections/TreatmentCollection.tsx) fetches them
 * after the page has drawn, so they are not part of its first download.
 */
export { domMax as default } from "motion/react";
