/* ===========================================================================
   SoCal Gas System Outlook - data feed.
   SPINE: FERC-jurisdictional interstate pipeline EBB postings (NAESB WGQ
   Operationally Available Capacity). OVERLAY: SoCalGas Envoy fields that have
   no federal equivalent, kept separate and labelled.
   Captured by browser session; see sources[].access for why each differs.
   ASCII only. Loaded via a script tag so it works from the file system.
   =========================================================================== */
window.SGSO = {
  meta: {
    title: "SoCal Gas System Outlook",
    subtitle: "Interstate supply into the SoCalGas system, from FERC-jurisdictional pipeline postings",
    version: "0.1 - proof of concept",
    gas_day: "2026-07-27",
    built: "2026-07-27",
    independence: "Built and maintained independently. The load-bearing supply figures come from FERC-jurisdictional interstate pipeline electronic bulletin boards, which SoCalGas does not operate or control. Fields that exist only in SoCalGas Envoy postings are shown in a separate, labelled overlay and are never used to compute the headline balance.",
    poc_warning: "PROOF OF CONCEPT. Figures below were captured manually in a browser session on 2026-07-27 and are NOT auto-refreshing yet. Do not use for scheduling decisions."
  },

  /* ---- Source registry. Drives the parser; documents access reality. ---- */
  sources: [
    {tsp:"Kern River Gas Transmission", code:"KRGT", duns:"621617372",
     url:"https://services.kernrivergas.com/portal/Informational-Postings/Capacity/Operationally-Available",
     covers:["Kern River","Mojave"], access:"blocked-automation",
     access_note:"Richest report of the five - one table carries both Kern and Mojave scheduled quantities across 18 NAESB columns. Form is POST-only with no query parameters and is guarded by an invisible reCAPTCHA, so unattended polling is not viable. Refresh is human-triggered until a registered NAESB feed is in place.",
     captured:"2026-07-27 21:32:17", cycle:"ID2", verified:true},

    {tsp:"El Paso Natural Gas", code:"EPNG", duns:"8001703",
     url:"https://pipeline2.kindermorgan.com/Capacity/OpAvailPoint.aspx?code=EPNG",
     covers:["El Paso Natural Gas"], access:"automatable",
     access_note:"Kinder Morgan platform. No bot detection. ASP.NET WebForms postback carrying viewstate, results paginated at 75 rows. Needs a GET-then-POST session and page walking, but nothing adversarial.",
     captured:"2026-07-27 21:31", cycle:"INTRADAY 3", verified:true},

    {tsp:"Transwestern Pipeline", code:"TW", duns:null,
     url:"https://pipeline2.kindermorgan.com/Capacity/OpAvailPoint.aspx?code=TW",
     covers:["Transwestern"], access:"automatable-untested",
     access_note:"Same Kinder Morgan platform and URL pattern as EPNG. Expected to behave identically; not yet exercised. TSP code needs confirming.",
     captured:null, cycle:null, verified:false},

    {tsp:"Mojave Pipeline", code:"MOPC", duns:null,
     url:"https://services.kernrivergas.com/portal/Informational-Postings/Capacity/Operationally-Available",
     covers:["Mojave"], access:"via-kern-river",
     access_note:"Mojave scheduled quantities are posted inside Kern River's report as a separate column, so no independent fetch is required. Inherits Kern River's reCAPTCHA constraint.",
     captured:"2026-07-27 21:32:17", cycle:"ID2", verified:true},

    {tsp:"North Baja Pipeline", code:"NBAJA", duns:null,
     url:null, covers:["North Baja"], access:"endpoint-dead",
     access_note:"The long-standing ebb.northbaja.com address no longer resolves - DNS returns NXDOMAIN. TC Energy consolidated its bulletin boards and the replacement endpoint has not been identified. Blythe therefore has no FERC-side figure in this build.",
     captured:null, cycle:null, verified:false}
  ],

  /* ---- NAESB WGQ Operationally Available Capacity - the standard schema. ---- */
  naesb_schema: {
    note:"Field names are standardised across every FERC-jurisdictional interstate pipeline. Access methods are not. This is why the parser is config-driven per source rather than per pipeline.",
    core: ["Eff Gas Day","Eff Time","End Eff Gas Day","Cycle","Flow Ind","Loc Purp Desc",
           "Loc/QTI","Loc","Loc Prop","Loc Name","Design Capacity","Operating Capacity",
           "Total Scheduled Quantity","Operationally Available Capacity","Meas Basis Desc",
           "IT","All Qty Avail"],
    variants: {
      KRGT:"Splits Total Scheduled Quantity into two columns, one per pipeline: 'Total Scheduled Quantity-Kern' and 'Total Scheduled Quantity-Mojave'.",
      EPNG:"Adds 'Loc Zn', 'Loc (Segment)' and 'Qty Reason'. Single 'Total Scheduled Quantity' column."
    }
  },

  /* ---- Captured delivery points into the SoCalGas system. FERC-sourced. ---- */
  points: [
    {tsp:"KRGT", loc:"332531", loc_prop:"025011", name:"Wheeler Ridge - SoCal Gas",
     purpose:"Delivery Location", cycle:"ID2", gas_day:"2026-07-27",
     design:908871, operating:1056000, sched:39232, sched_detail:{Kern:39232, Mojave:0},
     available:1016768, units:"Dth", verified:true},

    {tsp:"KRGT", loc:"332554", loc_prop:"025032", name:"Kramer Junction - SoCal Gas",
     purpose:"Delivery Location", cycle:"ID2", gas_day:"2026-07-27",
     design:550000, operating:729920, sched:639248, sched_detail:{Kern:627875, Mojave:11373},
     available:90672, units:"Dth", verified:true},

    {tsp:"KRGT", loc:"349545", loc_prop:"027002", name:"Victorville - High Desert",
     purpose:"Delivery Location", cycle:"ID2", gas_day:"2026-07-27",
     design:282000, operating:155000, sched:117522, sched_detail:{Kern:117522, Mojave:0},
     available:37478, units:"Dth", verified:true,
     note:"High Desert lateral, not a SoCalGas citygate delivery. Shown for completeness; excluded from the supply total."},

    {tsp:"EPNG", loc:null, loc_prop:null, name:"Ehrenberg - SoCal Gas",
     purpose:"Delivery Location", cycle:"INTRADAY 3", gas_day:"2026-07-27",
     design:null, operating:null, sched:null, available:null, units:"Dth", verified:false,
     note:"EPNG grid paginates at 75 rows and this point sits beyond page 1. Schema and access confirmed; value not yet captured."},

    {tsp:"EPNG", loc:null, loc_prop:null, name:"Topock - SoCal Gas",
     purpose:"Delivery Location", cycle:"INTRADAY 3", gas_day:"2026-07-27",
     design:null, operating:null, sched:null, available:null, units:"Dth", verified:false,
     note:"Same pagination gap as Ehrenberg."},

    {tsp:"TW", loc:null, loc_prop:null, name:"Needles - SoCal Gas",
     purpose:"Delivery Location", cycle:null, gas_day:"2026-07-27",
     design:null, operating:null, sched:null, available:null, units:"Dth", verified:false,
     note:"Transwestern not yet exercised."},

    {tsp:"NBAJA", loc:null, loc_prop:null, name:"Blythe - SoCal Gas",
     purpose:"Delivery Location", cycle:null, gas_day:"2026-07-27",
     design:null, operating:null, sched:null, available:null, units:"Dth", verified:false,
     note:"No reachable endpoint. See source registry."}
  ],

  /* ---- SoCalGas Envoy overlay. NOT used in the headline balance. ---- */
  overlay: {
    label:"SoCalGas Envoy overlay",
    provenance:"Published by SoCalGas under CPUC Rule 30 and Rule 41. SoCalGas is a Hinshaw pipeline, exempt from FERC jurisdiction, so none of these fields has a federal equivalent or an independent second source.",
    caution:"Shown for context and cross-checking only. Every figure here is produced by the same party that issues the OFOs this board is meant to anticipate.",
    gas_day:"2026-06-28", cycle:"Intraday 4", stale:true,
    stale_note:"Captured on an earlier session and one month older than the FERC-side rows above. Not refreshed in this build.",
    fields: [
      {k:"Balancing status", v:"Monthly - High OFO (Stage 3.1, 15%)"},
      {k:"Cycle status", v:"Open"},
      {k:"Total scheduled", v:"1,873,167 Dth"},
      {k:"Forecasted send out", v:"1,478,297 Dth", note:"Calculated by SoCalGas Gas Control. No public methodology."},
      {k:"Total net system capacity", v:"1,979,297 Dth"},
      {k:"Storage withdrawal capacity", v:"187,000 Dth", sub:"net 66,434"},
      {k:"Storage injection capacity", v:"501,000 Dth", sub:"net 284,944"}
    ],
    implied_imbalance: 394870,
    implied_note:"Total scheduled minus forecasted send out = +394,870 Dth of surplus supply, which is consistent with the High OFO that was posted. Arithmetic ours, inputs theirs."
  },

  /* ---- OFO mechanics. Public tariff, so safe to rely on. ---- */
  ofo: {
    source:"SoCalGas Rule 41 and the Envoy High/Low OFO Calculation user guides.",
    definition_high:"A High OFO is declared when anticipated deliveries into the system exceed the forecasted capacity of the system for a given day - specifically when Forecasted Storage Injection for Balancing exceeds the Storage Injection Limit for Balancing.",
    definition_low:"A Low OFO is declared when anticipated deliveries are less than the forecasted capacity - when the Forecasted Total Daily Customer Imbalance exceeds the Storage Withdrawal Limit for Balancing.",
    declarable_cycles:"Evening (Cycle 2) and Intraday 1 (Cycle 3) only. Never on Timely, Intraday 2 or Intraday 3. Once declared it holds for the whole gas day.",
    calc_times: [
      {cycle:"Timely",     when:"7:00 am one day prior to flow"},
      {cycle:"Evening",    when:"3:00 pm one day prior to flow"},
      {cycle:"Intraday 1", when:"8:00 pm one day prior to flow"},
      {cycle:"Intraday 2", when:"11:30 am on the flow date"},
      {cycle:"Intraday 3", when:"4:00 pm on the flow date"}
    ],
    tolerance_range:"0% to 25%, set by stage. Negative tolerances are capped at -5% across all stages until Aliso Canyon withdrawal capacity is unconstrained for load balancing.",
    stages_verified: [
      {stage:"1", tolerance:"-5%",  charge:"$0.25/Dth", basis:"Low OFO worked example in the SoCalGas user guide"},
      {stage:"3", tolerance:"+15%", charge:"$5.00/Dth", basis:"High OFO worked example in the SoCalGas user guide; matches the Stage 3.1 posting captured above"}
    ],
    stages_unverified:"Stages 2, 4 and 5 exist in the Rule 41 table but their tolerances and charges were not confirmed from source in this build. Deliberately left out rather than guessed. Stage 5 and EFO add Daily Balancing Stand-by Rate charges on top of non-compliance charges.",
    seasonal: {
      injection_max:"817,000 Dth summer (Apr-Oct), 517,000 Dth winter (Nov-Mar)",
      injection_pct:"44% summer, 69% winter",
      withdrawal_max:"776,000 Dth summer, 1,389,000 Dth winter; 1,282,000 / 2,482,000 when the Aliso Canyon Withdrawal Protocol is met",
      withdrawal_pct:"47% summer, 19% winter; 68% / 17% under the Aliso protocol"
    }
  },

  /* ---- Demand signal. Heuristic, unfitted, honest about it. ---- */
  demand: {
    status:"not-fitted",
    headline:"No demand forecast is published on this board yet.",
    why:"A defensible send-out forecast is a regression of observed system send-out on heating and cooling degree days. That needs months of paired history. This build has none, so nothing is projected rather than projecting something unfounded.",
    plan: [
      "Log every captured cycle to a history file starting now.",
      "Pull NWS gridpoint forecasts for the SoCalGas territory (Los Angeles, Burbank, Riverside, San Diego) and compute HDD and CDD for the next seven days. The NWS API is free, keyless and CORS-enabled.",
      "Once roughly one heating season of paired data exists, fit send-out against degree days and publish the fit statistics alongside every forecast.",
      "Until then this panel states the gap instead of filling it."
    ],
    noaa_api:"https://api.weather.gov/points/{lat},{lon}/forecast"
  },

  disclaimer:"Independent analysis. Not affiliated with, endorsed by, or speaking for SoCalGas, Sempra, or any pipeline operator. Supply figures are reproduced from public FERC-jurisdictional electronic bulletin board postings; overlay figures are reproduced from public SoCalGas Envoy postings. Verify against source before making any scheduling or trading decision."
};
