/* =====================================================================
   BUILD LOG — short dated updates. Newest goes at the TOP.
   project: the id of a project in projects.ts (or "" for general news).
   ===================================================================== */
import type { Update } from "./types";

export const updates: Update[] = [
  {
    date: "2026-12-24",
    project: "trackbot",
    title: "Trackbot: built, with app and hardware files released",
    text: "Pip is assembled on his custom PCB, and the screen, sensors, LED, motors and servo pass their bench tests. The repo now has the firmware, STL files, PCB Gerbers and an Android controller app. Next: tuning hand tracking and driving, and replacing a damaged audio amp."
  },
  {
    date: "2026-11-25",
    project: "trackbot",
    title: "Trackbot: firmware first draft done",
    text: "CAD is finished, including the custom 35-link tracks. The first full draft of the firmware is written. Next: the custom power PCB and final assembly."
  },
  {
    date: "2026-11-07",
    project: "quadbot",
    title: "Quadbot: Android app + docs",
    text: "Added a full-screen Android controller app and wrote up the firmware, PCB and wiring in the repo README."
  },
  {
    date: "2026-10-24",
    project: "gripper",
    title: "Gripper Arm: PCB photos and write-up",
    text: "Documented the custom Nano board from schematic to soldered PCB."
  }
];
