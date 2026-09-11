/* ============================================================
   MIT ANS SUMMER STRAVA CHALLENGE  —  WEEKLY DATA
   ============================================================
   THIS IS THE ONLY FILE YOU EDIT EACH WEEK.

   How to add a week:
     1. Copy one whole { ... } week block below.
     2. Paste it above the closing "];"
     3. Change the label (e.g. "Week 6") and remove example:true.
     4. Replace the athlete numbers.
     5. Save / commit. The site redeploys itself.

   Field guide (per athlete):
     name       - exactly as in Strava (must match week to week)
     run_mi / swim_mi / cycle_mi / row_mi   - distance per sport, MILES
     run_sec / swim_sec / cycle_sec / row_sec - TIME per sport, SECONDS
       (each sport's own time, read from that sport's Strava board;
        total time = the four *_sec added together, done automatically)

   Notes:
     • example:true -> shown in dropdown but NOT counted in totals/records.
     • Miles = km / 1.60934.  Seconds = h*3600 + m*60 + s.
     • No value? Use 0.
   ============================================================ */

const WEEKS = [
  {
    label: "Week 0",
    example: true,
    athletes: [
      { name: "Bryan Foo", run_mi: 40.26, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 22680, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Abby Feyrer", run_mi: 34.05, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 18796, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Leo Murphy", run_mi: 26.66, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 19991, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Greta Hibbard", run_mi: 15.6, swim_mi: 1.37, cycle_mi: 13.48, row_mi: 0, run_sec: 15658, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Taylor Hampson", run_mi: 14.98, swim_mi: 1.3, cycle_mi: 36.04, row_mi: 0, run_sec: 19852, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Pavel Shilenko", run_mi: 8.76, swim_mi: 0, cycle_mi: 0.87, row_mi: 0, run_sec: 4692, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Antoine Lucas", run_mi: 6.21, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 3030, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Jiyun Han", run_mi: 4.6, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2523, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Brandon Aranda", run_mi: 4.54, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2832, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Grégoire Biot", run_mi: 3.29, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 1870, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Ben Clark", run_mi: 3.23, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 1320, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Alessandro Persico", run_mi: 3.23, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 1778, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Will Savage", run_mi: 0, swim_mi: 0, cycle_mi: 0, row_mi: 20.51, run_sec: 0, swim_sec: 0, cycle_sec: 0, row_sec: 11580 }
    ]
  },
  {
    label: "Week 1",
    athletes: [
      { name: "Abby Feyrer", run_mi: 39.71, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 22046, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Bryan Foo", run_mi: 35.6, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 20227, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Leo Murphy", run_mi: 13.48, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 9266, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Jiyun Han", run_mi: 12.3, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 7029, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Antoine Lucas", run_mi: 11.62, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 6152, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Jamie Dunsmore", run_mi: 11.56, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 5692, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Olivia Stinson", run_mi: 10.69, swim_mi: 0, cycle_mi: 0, row_mi: 9.32, run_sec: 5022, swim_sec: 0, cycle_sec: 0, row_sec: 5280 },
      { name: "Alessandro Persico", run_mi: 9.88, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 5438, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Greta Hibbard", run_mi: 9.32, swim_mi: 2.73, cycle_mi: 0, row_mi: 0, run_sec: 4905, swim_sec: 6300, cycle_sec: 0, row_sec: 0 },
      { name: "Brandon Aranda", run_mi: 7.46, swim_mi: 0.68, cycle_mi: 0, row_mi: 0, run_sec: 4008, swim_sec: 897, cycle_sec: 0, row_sec: 0 },
      { name: "Pavel Shilenko", run_mi: 6.59, swim_mi: 0, cycle_mi: 3.98, row_mi: 0, run_sec: 3434, swim_sec: 0, cycle_sec: 1496, row_sec: 0 },
      { name: "Taylor Hampson", run_mi: 5.47, swim_mi: 1.37, cycle_mi: 39.83, row_mi: 0, run_sec: 2702, swim_sec: 3628, cycle_sec: 9947, row_sec: 0 },
      { name: "Grégoire Biot", run_mi: 5.28, swim_mi: 0, cycle_mi: 51.2, row_mi: 0, run_sec: 3000, swim_sec: 0, cycle_sec: 11961, row_sec: 0 },
      { name: "Abi k", run_mi: 4.97, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2424, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Erick Liang", run_mi: 2.24, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 1444, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Petr Červenka", run_mi: 0, swim_mi: 0, cycle_mi: 37.28, row_mi: 0, run_sec: 0, swim_sec: 0, cycle_sec: 8213, row_sec: 0 }
    ]
  },
  {
    label: "Week 2",
    athletes: [
      { name: "Abby Feyrer", run_mi: 40.58, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 21353, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Bryan Foo", run_mi: 19.45, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 11769, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Grace Qiu", run_mi: 16.71, swim_mi: 0, cycle_mi: 0, row_mi: 23.98, run_sec: 9469, swim_sec: 0, cycle_sec: 0, row_sec: 21000 },
      { name: "Jiyun Han", run_mi: 14.98, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 8676, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Leo Murphy", run_mi: 13.48, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 8441, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Greta Hibbard", run_mi: 13.17, swim_mi: 3.23, cycle_mi: 8.08, row_mi: 0, run_sec: 7378, swim_sec: 7500, cycle_sec: 1793, row_sec: 0 },
      { name: "Pavel Shilenko", run_mi: 12.18, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 6115, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Taylor Hampson", run_mi: 12.05, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 5704, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Xavior Wang", run_mi: 10.07, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 7322, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Brandon Aranda", run_mi: 8.45, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 4910, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Alessandro Persico", run_mi: 7.83, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 4183, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Antoine Lucas", run_mi: 5.1, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2772, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Youyeon Choi", run_mi: 3.73, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2382, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Alina Jugan", run_mi: 2.49, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 1800, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Petr Červenka", run_mi: 0, swim_mi: 0, cycle_mi: 70.28, row_mi: 0, run_sec: 0, swim_sec: 0, cycle_sec: 15720, row_sec: 0 },
      { name: "Grégoire Biot", run_mi: 0, swim_mi: 1.24, cycle_mi: 40.39, row_mi: 0, run_sec: 0, swim_sec: 2100, cycle_sec: 10685, row_sec: 0 }
    ]
  },
  {
    label: "Week 3",
    athletes: [
      { name: "Abby Feyrer", run_mi: 34.3, swim_mi: 0.43, cycle_mi: 0, row_mi: 0, run_sec: 17719, swim_sec: 2220, cycle_sec: 0, row_sec: 0 },
      { name: "Greta Hibbard", run_mi: 26.41, swim_mi: 1.74, cycle_mi: 0, row_mi: 0, run_sec: 21930, swim_sec: 4800, cycle_sec: 0, row_sec: 0 },
      { name: "Olivia Stinson", run_mi: 16.28, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 8934, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Jiyun Han", run_mi: 13.73, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 8243, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Jamie Dunsmore", run_mi: 13.48, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 5685, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Grace Qiu", run_mi: 12.24, swim_mi: 0, cycle_mi: 0, row_mi: 12.49, run_sec: 7112, swim_sec: 0, cycle_sec: 0, row_sec: 11160 },
      { name: "Antoine Lucas", run_mi: 11.5, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 5976, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Taylor Hampson", run_mi: 10.56, swim_mi: 0.25, cycle_mi: 8.02, row_mi: 0, run_sec: 10064, swim_sec: 420, cycle_sec: 2140, row_sec: 0 },
      { name: "Bryan Foo", run_mi: 9.13, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 5645, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Abi k", run_mi: 8.7, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 6972, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Leo Murphy", run_mi: 5.84, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 3017, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Pavel Shilenko", run_mi: 5.72, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2751, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Alessandro Persico", run_mi: 4.78, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2533, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Brandon Aranda", run_mi: 2.73, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 1544, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Alina Jugan", run_mi: 0.99, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 754, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Petr Červenka", run_mi: 0, swim_mi: 0, cycle_mi: 82.33, row_mi: 0, run_sec: 0, swim_sec: 0, cycle_sec: 18137, row_sec: 0 }
    ]
  },
  {
    label: "Week 4",
    athletes: [
      { name: "Greta Hibbard", run_mi: 21.75, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 13755, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Jiyun Han", run_mi: 21.75, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 12530, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Antoine Lucas", run_mi: 19.82, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 11101, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Grace Qiu", run_mi: 14.17, swim_mi: 0.99, cycle_mi: 27.15, row_mi: 6.4, run_sec: 8231, swim_sec: 1860, cycle_sec: 7637, row_sec: 6480 },
      { name: "Leo Murphy", run_mi: 13.42, swim_mi: 0, cycle_mi: 6.28, row_mi: 0, run_sec: 7582, swim_sec: 0, cycle_sec: 2190, row_sec: 0 },
      { name: "Taylor Hampson", run_mi: 12.8, swim_mi: 1.3, cycle_mi: 4.04, row_mi: 0, run_sec: 6221, swim_sec: 3480, cycle_sec: 1109, row_sec: 0 },
      { name: "Bryan Foo", run_mi: 10.56, swim_mi: 0, cycle_mi: 7.27, row_mi: 0, run_sec: 7106, swim_sec: 0, cycle_sec: 1792, row_sec: 0 },
      { name: "Abi k", run_mi: 7.33, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 3929, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Jamie Dunsmore", run_mi: 5.97, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 3350, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Grégoire Biot", run_mi: 5.03, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2859, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Pavel Shilenko", run_mi: 4.41, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2073, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Youyeon Choi", run_mi: 3.11, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2255, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Brandon Aranda", run_mi: 0.93, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 556, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Petr Červenka", run_mi: 0, swim_mi: 1.24, cycle_mi: 56.54, row_mi: 0, run_sec: 0, swim_sec: 3540, cycle_sec: 13881, row_sec: 0 }
    ]
  },
  {
    label: "Week 5",
    athletes: [
      { name: "Abby Feyrer", run_mi: 31.75, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 17885, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Grace Qiu", run_mi: 9.51, swim_mi: 0, cycle_mi: 0, row_mi: 11.43, run_sec: 5080, swim_sec: 0, cycle_sec: 0, row_sec: 7620 },
      { name: "Taylor Hampson", run_mi: 9.44, swim_mi: 1.55, cycle_mi: 27.71, row_mi: 0, run_sec: 3891, swim_sec: 4260, cycle_sec: 6775, row_sec: 0 },
      { name: "Jamie Dunsmore", run_mi: 6.46, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2465, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Leo Murphy", run_mi: 5.97, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 3936, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Grégoire Biot", run_mi: 5.9, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 3325, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Antoine Lucas", run_mi: 5.47, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 3080, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Brandon Aranda", run_mi: 4.1, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2244, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Jiyun Han", run_mi: 3.98, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2515, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Olivia Stinson", run_mi: 3.67, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2738, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Greta Hibbard", run_mi: 3.23, swim_mi: 0.75, cycle_mi: 31.69, row_mi: 0, run_sec: 1955, swim_sec: 2100, cycle_sec: 10552, row_sec: 0 },
      { name: "Alessandro Persico", run_mi: 3.23, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2491, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Youyeon Choi", run_mi: 3.23, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2205, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Bryan Foo", run_mi: 2.05, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 1234, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Petr Červenka", run_mi: 0, swim_mi: 1.18, cycle_mi: 56.36, row_mi: 0, run_sec: 0, swim_sec: 2880, cycle_sec: 14512, row_sec: 0 },
      { name: "Abi k", run_mi: 0, swim_mi: 0, cycle_mi: 7.95, row_mi: 0, run_sec: 0, swim_sec: 0, cycle_sec: 2451, row_sec: 0 }
    ]
  }
  ,{
    label: "Week 6",
    athletes: [
      { name: "Abby Feyrer",       run_mi: 44.74, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 24192, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Greta Hibbard",     run_mi: 28.71, swim_mi: 1.55, cycle_mi: 0, row_mi: 0, run_sec: 15569, swim_sec: 2760, cycle_sec: 0, row_sec: 0 },
      { name: "Jiyun Han",         run_mi: 21.81, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 12776, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Konstantin Bauer",  run_mi: 14.98, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 9664, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Taylor Hampson",    run_mi: 11.12, swim_mi: 1.49, cycle_mi: 0, row_mi: 0, run_sec: 5764, swim_sec: 3120, cycle_sec: 0, row_sec: 0 },
      { name: "Grace Qiu",         run_mi: 10.13, swim_mi: 0, cycle_mi: 0, row_mi: 5.53, run_sec: 5950, swim_sec: 0, cycle_sec: 0, row_sec: 4440 },
      { name: "Jamie Dunsmore",    run_mi: 9.38, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 4696, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Lucy Greenup",      run_mi: 8.26, swim_mi: 0.62, cycle_mi: 9.44, row_mi: 0, run_sec: 3950, swim_sec: 780, cycle_sec: 2198, row_sec: 0 },
      { name: "Youyeon Choi",      run_mi: 6.71, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 4471, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Abi k",             run_mi: 5.16, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2681, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Antoine Lucas",     run_mi: 5.03, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2519, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Alessandro Persico",run_mi: 4.78, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2572, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Brandon Aranda",    run_mi: 4.6, swim_mi: 0.43, cycle_mi: 0, row_mi: 0, run_sec: 2642, swim_sec: 540, cycle_sec: 0, row_sec: 0 },
      { name: "Leo Murphy",        run_mi: 3.98, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2253, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Jack Granat",       run_mi: 3.17, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 1510, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Bryan Foo",         run_mi: 0.99, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 525, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Petr Červenka",     run_mi: 0, swim_mi: 0.87, cycle_mi: 25.17, row_mi: 0, run_sec: 0, swim_sec: 2340, cycle_sec: 8055, row_sec: 0 },
      { name: "Grégoire Biot",     run_mi: 0, swim_mi: 0.37, cycle_mi: 0, row_mi: 0, run_sec: 0, swim_sec: 840, cycle_sec: 0, row_sec: 0 },
      { name: "Roger Hou",              team: "aero", run_mi: 55.7, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 32306, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Steven Roche",           team: "aero", run_mi: 50, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 29550, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Jon Arrizabalaga",       team: "aero", run_mi: 48.4, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 23813, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Álvaro Martínez Sánchez",team: "aero", run_mi: 22.4, swim_mi: 0.1, cycle_mi: 0, row_mi: 0, run_sec: 11178, swim_sec: 360, cycle_sec: 0, row_sec: 0 },
      { name: "Fausto Vega",            team: "aero", run_mi: 15.5, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 8866, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Grace Mao",              team: "aero", run_mi: 14.8, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 9235, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Carson Sobolewski",      team: "aero", run_mi: 10.9, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 7172, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Josef Biberstein",       team: "aero", run_mi: 7.7, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 4258, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Mary Foxen",             team: "aero", run_mi: 7.6, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 3884, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Juan Rodolfo Alvarez",   team: "aero", run_mi: 6.6, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 5914, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Subham Saha",            team: "aero", run_mi: 6.5, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 3712, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Viki Mancoridis",        team: "aero", run_mi: 4, swim_mi: 2.4, cycle_mi: 70.2, row_mi: 0, run_sec: 2068, swim_sec: 5040, cycle_sec: 17673, row_sec: 0 },
      { name: "Lorenzo Shaikewitz",     team: "aero", run_mi: 0, swim_mi: 0, cycle_mi: 6.9, row_mi: 13.9, run_sec: 0, swim_sec: 0, cycle_sec: 1774, row_sec: 13080 }
    ]
  }
  ,{
    label: "Week 7",
    athletes: [
      { name: "Abby Feyrer",       run_mi: 43.62, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 24149, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Greta Hibbard",     run_mi: 35.17, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 18565, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Jiyun Han",         run_mi: 25.23, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 14657, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Konstantin Bauer",  run_mi: 16.09, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 10334, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Pavel Shilenko",    run_mi: 13.73, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 7558, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Taylor Hampson",    run_mi: 12.24, swim_mi: 0, cycle_mi: 32.25, row_mi: 0, run_sec: 5812, swim_sec: 0, cycle_sec: 7951, row_sec: 0 },
      { name: "Leo Murphy",        run_mi: 12.12, swim_mi: 0, cycle_mi: 54.56, row_mi: 0, run_sec: 6513, swim_sec: 0, cycle_sec: 14980, row_sec: 0 },
      { name: "Lucy Greenup",      run_mi: 11.74, swim_mi: 0, cycle_mi: 0, row_mi: 20.07, run_sec: 5613, swim_sec: 0, cycle_sec: 0, row_sec: 11700 },
      { name: "Youyeon Choi",      run_mi: 8.39, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 5440, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Derek Lewis",       run_mi: 6.15, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 3059, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Abi k",             run_mi: 5.47, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2693, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Antoine Lucas",     run_mi: 5.03, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2527, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Alessandro Persico",run_mi: 3.23, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2642, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Bryan Foo",         run_mi: 2.11, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 1217, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Brandon Aranda",    run_mi: 1.43, swim_mi: 0.37, cycle_mi: 0, row_mi: 0, run_sec: 853, swim_sec: 420, cycle_sec: 0, row_sec: 0 },
      { name: "Grégoire Biot",     run_mi: 0, swim_mi: 0.68, cycle_mi: 19.14, row_mi: 0, run_sec: 0, swim_sec: 1620, cycle_sec: 6561, row_sec: 0 },
      { name: "Xavior Wang",       run_mi: 0, swim_mi: 0.25, cycle_mi: 0, row_mi: 0, run_sec: 0, swim_sec: 540, cycle_sec: 0, row_sec: 0 },
      { name: "Steven Roche",           team: "aero", run_mi: 51, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 31212, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Roger Hou",              team: "aero", run_mi: 37.9, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 17055, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Jon Arrizabalaga",       team: "aero", run_mi: 32.4, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 15714, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Fausto Vega",            team: "aero", run_mi: 18, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 9540, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Grace Mao",              team: "aero", run_mi: 12.3, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 7306, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Carson Sobolewski",      team: "aero", run_mi: 12, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 7344, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Juan Rodolfo Alvarez",   team: "aero", run_mi: 11.3, swim_mi: 0, cycle_mi: 1.8, row_mi: 0, run_sec: 8464, swim_sec: 0, cycle_sec: 810, row_sec: 0 },
      { name: "Nick Rober",             team: "aero", run_mi: 8.5, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 3850, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Jason Kuo",              team: "aero", run_mi: 7.5, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 4485, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Mary Foxen",             team: "aero", run_mi: 7.4, swim_mi: 1, cycle_mi: 0, row_mi: 0, run_sec: 3826, swim_sec: 2100, cycle_sec: 0, row_sec: 0 },
      { name: "Chase Dunaway",          team: "aero", run_mi: 4.7, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2942, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Álvaro Martínez Sánchez",team: "aero", run_mi: 4.7, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2594, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Subham Saha",            team: "aero", run_mi: 3.3, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 1888, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Carol K",                team: "aero", run_mi: 2.2, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 1236, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Viki Mancoridis",        team: "aero", run_mi: 0, swim_mi: 0, cycle_mi: 42.8, row_mi: 0, run_sec: 0, swim_sec: 0, cycle_sec: 12630, row_sec: 0 },
      { name: "Lorenzo Shaikewitz",     team: "aero", run_mi: 0, swim_mi: 0, cycle_mi: 14.2, row_mi: 0, run_sec: 0, swim_sec: 0, cycle_sec: 3454, row_sec: 0 },
      { name: "Josef Biberstein",       team: "aero", run_mi: 0, swim_mi: 0.1, cycle_mi: 0, row_mi: 0, run_sec: 0, swim_sec: 1320, cycle_sec: 0, row_sec: 0 }
    ]
  }
  ,{
    label: "Week 8",
    athletes: [
      { name: "Abby Feyrer",       run_mi: 45.98, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 24050, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Greta Hibbard",     run_mi: 34.11, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 18446, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Leo Murphy",        run_mi: 25.66, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 14125, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Jiyun Han",         run_mi: 23.92, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 13706, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Pavel Shilenko",    run_mi: 17.58, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 11065, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Derek Lewis",       run_mi: 12.74, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 5863, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Alessandro Persico",run_mi: 9.82, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 5625, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Konstantin Bauer",  run_mi: 9.01, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 5496, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Grace Qiu",         run_mi: 7.46, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 4392, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Jamie Dunsmore",    run_mi: 6.77, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 3259, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Lucy Greenup",      run_mi: 6.21, swim_mi: 0, cycle_mi: 18.21, row_mi: 0, run_sec: 3090, swim_sec: 0, cycle_sec: 4341, row_sec: 0 },
      { name: "Taylor Hampson",    run_mi: 5.28, swim_mi: 0, cycle_mi: 37.1, row_mi: 0, run_sec: 2320, swim_sec: 0, cycle_sec: 10138, row_sec: 0 },
      { name: "Youyeon Choi",      run_mi: 3.54, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2217, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Grégoire Biot",     run_mi: 2.61, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 1562, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Brandon Aranda",    run_mi: 0.99, swim_mi: 0.62, cycle_mi: 0, row_mi: 0, run_sec: 586, swim_sec: 600, cycle_sec: 0, row_sec: 0 },
      { name: "Xavior Wang",       run_mi: 0, swim_mi: 0.31, cycle_mi: 0, row_mi: 0, run_sec: 0, swim_sec: 600, cycle_sec: 0, row_sec: 0 },
      { name: "Will Savage",       run_mi: 0, swim_mi: 0, cycle_mi: 0, row_mi: 25.48, run_sec: 0, swim_sec: 0, cycle_sec: 0, row_sec: 15360 },
      { name: "Abi k",             run_mi: 0, swim_mi: 0, cycle_mi: 0, row_mi: 6.21, run_sec: 0, swim_sec: 0, cycle_sec: 0, row_sec: 2700 },
      { name: "Roger Hou",              team: "aero", run_mi: 58, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 26216, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Jon Arrizabalaga",       team: "aero", run_mi: 37, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 17686, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Steven Roche",           team: "aero", run_mi: 16.1, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 9193, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Fausto Vega",            team: "aero", run_mi: 14.9, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 8210, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Nathanael Jenkins",      team: "aero", run_mi: 13.6, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 7154, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Mary Foxen",             team: "aero", run_mi: 12, swim_mi: 1, cycle_mi: 0, row_mi: 0, run_sec: 6396, swim_sec: 2100, cycle_sec: 0, row_sec: 0 },
      { name: "Carson Sobolewski",      team: "aero", run_mi: 11.6, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 6983, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Lorenzo Shaikewitz",     team: "aero", run_mi: 10, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 6560, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Grace Mao",              team: "aero", run_mi: 8.8, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 5201, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Juan Rodolfo Alvarez",   team: "aero", run_mi: 8.1, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 5800, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Viki Mancoridis",        team: "aero", run_mi: 7.1, swim_mi: 2.4, cycle_mi: 41.5, row_mi: 0, run_sec: 3720, swim_sec: 5160, cycle_sec: 10095, row_sec: 0 },
      { name: "anna w",                 team: "aero", run_mi: 7, swim_mi: 1.1, cycle_mi: 57.2, row_mi: 0, run_sec: 5131, swim_sec: 3300, cycle_sec: 17304, row_sec: 0 },
      { name: "Jason Kuo",              team: "aero", run_mi: 6.4, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 3725, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Chase Dunaway",          team: "aero", run_mi: 5, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2875, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Josef Biberstein",       team: "aero", run_mi: 5, swim_mi: 0, cycle_mi: 0, row_mi: 7.3, run_sec: 3030, swim_sec: 0, cycle_sec: 0, row_sec: 4320 },
      { name: "Álvaro Martínez Sánchez",team: "aero", run_mi: 4, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 1860, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Nick Rober",             team: "aero", run_mi: 3.8, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 1949, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Bria Morse",             team: "aero", run_mi: 3, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 1671, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Bjarni Örn Kristinsson", team: "aero", run_mi: 0, swim_mi: 0, cycle_mi: 66.2, row_mi: 0, run_sec: 0, swim_sec: 0, cycle_sec: 15277, row_sec: 0 },
      { name: "Kazuki Tojo",            team: "aero", run_mi: 0, swim_mi: 0, cycle_mi: 0, row_mi: 16, run_sec: 0, swim_sec: 0, cycle_sec: 0, row_sec: 9840 }
    ]
  }
  ,{
    label: "Week 9",
    athletes: [
      { name: "Konstantin Bauer",  run_mi: 49.96, swim_mi: 0, cycle_mi: 6.46, row_mi: 0, run_sec: 31115, swim_sec: 0, cycle_sec: 2092, row_sec: 0 },
      { name: "Abby Feyrer",       run_mi: 41.32, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 21612, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Greta Hibbard",     run_mi: 38.03, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 20686, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Taylor Hampson",    run_mi: 20.88, swim_mi: 1.49, cycle_mi: 37.16, row_mi: 0, run_sec: 11088, swim_sec: 3840, cycle_sec: 8646, row_sec: 0 },
      { name: "Derek Lewis",       run_mi: 15.97, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 7324, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Leo Murphy",        run_mi: 15.66, swim_mi: 0, cycle_mi: 33.06, row_mi: 0, run_sec: 9374, swim_sec: 0, cycle_sec: 10882, row_sec: 0 },
      { name: "Abi k",             run_mi: 15.66, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 8543, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Jamie Dunsmore",    run_mi: 13.86, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 6645, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Jiyun Han",         run_mi: 12.49, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 7136, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Antoine Lucas",     run_mi: 11.68, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 6166, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Lucy Greenup",      run_mi: 11.5, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 7474, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Olivia Stinson",    run_mi: 9.69, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 4836, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Grace Qiu",         run_mi: 8.14, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 4533, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Youyeon Choi",      run_mi: 7.64, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 4723, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Elyse Lian",        run_mi: 7.52, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 4852, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Alessandro Persico",run_mi: 6.4, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 3626, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Grégoire Biot",     run_mi: 5.34, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2752, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Pavel Shilenko",    run_mi: 3.98, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2291, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Bryan Foo",         run_mi: 3.17, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 1918, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Brandon Aranda",    run_mi: 0.99, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 565, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Will Savage",       run_mi: 0, swim_mi: 0, cycle_mi: 0, row_mi: 41.01, run_sec: 0, swim_sec: 0, cycle_sec: 0, row_sec: 24180 },
      { name: "Roger Hou",              team: "aero", run_mi: 61.7, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 29369, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Steven Roche",           team: "aero", run_mi: 59.3, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 41154, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "anna w",                 team: "aero", run_mi: 13.9, swim_mi: 3.9, cycle_mi: 51.7, row_mi: 0, run_sec: 10550, swim_sec: 11160, cycle_sec: 15908, row_sec: 0 },
      { name: "Fausto Vega",            team: "aero", run_mi: 11.7, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 6716, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Mary Foxen",             team: "aero", run_mi: 11, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 5456, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Youngjae Min",           team: "aero", run_mi: 8.1, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 4350, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Grace Mao",              team: "aero", run_mi: 8, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 4608, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Josef Biberstein",       team: "aero", run_mi: 6.7, swim_mi: 0, cycle_mi: 0, row_mi: 6.2, run_sec: 3879, swim_sec: 0, cycle_sec: 0, row_sec: 4560 },
      { name: "Evrard Constant",        team: "aero", run_mi: 5, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 2370, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Subham Saha",            team: "aero", run_mi: 3.2, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 1923, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Bria Morse",             team: "aero", run_mi: 3.1, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 1658, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Kylyn Smith",            team: "aero", run_mi: 3.1, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 1733, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Carol K",                team: "aero", run_mi: 2.1, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 1094, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Daniela Davalos",        team: "aero", run_mi: 2, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 1252, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Jason Kuo",              team: "aero", run_mi: 1.9, swim_mi: 0, cycle_mi: 0, row_mi: 0, run_sec: 1089, swim_sec: 0, cycle_sec: 0, row_sec: 0 },
      { name: "Bjarni Örn Kristinsson", team: "aero", run_mi: 0, swim_mi: 0, cycle_mi: 53.1, row_mi: 0, run_sec: 0, swim_sec: 0, cycle_sec: 11311, row_sec: 0 },
      { name: "Viki Mancoridis",        team: "aero", run_mi: 0, swim_mi: 0.9, cycle_mi: 0, row_mi: 0, run_sec: 0, swim_sec: 2100, cycle_sec: 0, row_sec: 0 },
      { name: "Álvaro Martínez Sánchez",team: "aero", run_mi: 0, swim_mi: 0.2, cycle_mi: 0, row_mi: 0, run_sec: 0, swim_sec: 540, cycle_sec: 0, row_sec: 0 },
      { name: "Kazuki Tojo",            team: "aero", run_mi: 0, swim_mi: 0, cycle_mi: 0, row_mi: 18.3, run_sec: 0, swim_sec: 0, cycle_sec: 0, row_sec: 10200 }
    ]
  }
];

/* ============================================================
   NSE vs AeroAstro COMPETITION  (Weeks 6-8)
   ============================================================
   Everyone counts as NSE by default. List AeroAstro athletes'
   names below (exactly as in Strava) — anyone on this list is
   AeroAstro; everyone else is NSE.
   ============================================================ */
const AEROASTRO = [
  // "Firstname Lastname",
];

const COMPETITION_WEEKS = ["Week 6", "Week 7", "Week 8", "Week 9"];

// Department sizes, for per-student normalization of the overall result.
const DEPT_SIZE = { nse: 163, aero: 400 };
