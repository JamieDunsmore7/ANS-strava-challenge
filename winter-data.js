/* ============================================================
   MIT ANS  —  WINTER STRAVA CHALLENGE  —  DATA
   ============================================================
   Runs Mon 4 Jan 2027 → Sun 31 Jan 2027 (4 weeks).

   >> THIS IS THE ONLY FILE YOU EDIT EACH WEEK. <<
   The website recomputes all points, weekly + cumulative, automatically.

   ------------------------------------------------------------
   HOW SCORING WORKS
   ------------------------------------------------------------
   Points = minutes of activity  ×  that sport's weight.
   Each athlete's weekly points = the sum over all their activities.

   You log each athlete's activities for the week as a list of
   { sport, min } entries, where:
     • sport = one of the KEYS in SPORT_WEIGHTS below
     • min   = total minutes of that activity that week
   You can have as many entries as you like per person (one per
   activity, or one combined entry per sport — your choice; they
   just get summed).

   ------------------------------------------------------------
   HOW TO ADD A WEEK'S DATA
   ------------------------------------------------------------
   1. Find the week block below (Week 1 … Week 4).
   2. Set its "live": true  (so it counts; example weeks stay false).
   3. Fill in the athletes array. One object per person:
        { name: "Jane Doe", acts: [
            { sport:"run_out", min:120 },
            { sport:"indoor",  min:60  },
        ]}
   4. Save / commit. The site redeploys itself.

   Notes:
     • minutes: a 1h 15m run = 75.  (hours*60 + minutes)
     • A person with no activity that week: just omit them, or
       give them an empty acts: [].
     • Name must match week-to-week EXACTLY (used to join weeks).
     • "live": false  → shown as an example / preview, NOT counted.
   ============================================================ */


/* ---- SPORT WEIGHTS ----------------------------------------
   The key is what you type in each activity's "sport" field.
   label = how it shows on the site.  w = points per minute.
   icon  = emoji shown next to it.
   (Edit weights here and the whole site updates.)
----------------------------------------------------------- */
const SPORT_WEIGHTS = {
  swim:     { label:"Swimming",        w:1.2,  icon:"🏊" },
  nordic:   { label:"Nordic skiing",   w:1.2,  icon:"⛷️" },
  run_out:  { label:"Running (outdoor)",w:1.0, icon:"🏃" },
  row_out:  { label:"Rowing (outdoor)", w:0.75,icon:"🚣" },
  cycle_out:{ label:"Cycling (outdoor)",w:0.7, icon:"🚴" },
  ball:     { label:"Racquet & ball",   w:0.7, icon:"🎾" },
  indoor:   { label:"Indoor / gym",     w:0.6, icon:"🏋️" },
  hike:     { label:"Hiking",           w:0.25,icon:"🥾" },
  ebike:    { label:"E-biking",         w:0.1, icon:"⚡" },
  alpine:   { label:"Alpine skiing",    w:0.1, icon:"🎿" },
};

/* Order the sports appear in (points table + breakdowns). */
const SPORT_ORDER = ["swim","nordic","run_out","row_out","cycle_out","ball","indoor","hike","ebike","alpine"];


/* ---- WEEKS -------------------------------------------------
   Four weeks of IAP. Set live:true and fill athletes when the
   week's data is ready. Example data left in Week 1 (live:false)
   so you can see how the page looks — delete / replace it.
----------------------------------------------------------- */
const WEEKS = [
  {
    label: "Week 1",
    dates: "4–10 Jan",
    live: false,          // ← EXAMPLE DATA. Set true & replace to go live.
    athletes: [
      { name:"Example Runner", acts:[ {sport:"run_out",min:180}, {sport:"indoor",min:60} ] },
      { name:"Example Swimmer", acts:[ {sport:"swim",min:90}, {sport:"run_out",min:40} ] },
      { name:"Example Rower",  acts:[ {sport:"row_out",min:120}, {sport:"indoor",min:45} ] },
      { name:"Example Cyclist", acts:[ {sport:"cycle_out",min:200} ] },
      { name:"Example Skier",  acts:[ {sport:"nordic",min:75}, {sport:"alpine",min:180} ] },
    ]
  },
  {
    label: "Week 2",
    dates: "11–17 Jan",
    live: false,
    athletes: []
  },
  {
    label: "Week 3",
    dates: "18–24 Jan",
    live: false,
    athletes: []
  },
  {
    label: "Week 4",
    dates: "25–31 Jan",
    live: false,
    athletes: []
  },
];
