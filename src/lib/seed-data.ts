import type { IncidentReport } from "./types";

export const SEED_INCIDENTS: IncidentReport[] = [
  {
    id: "INC-2401",
    title: "Thick smoke from 3rd-floor commercial wing",
    category: "Fire & Smoke",
    urgency: "CRITICAL",
    urgencyScore: 94,
    urgencyRationale:
      "Active smoke visible from upper floor with unconfirmed evacuation count and potential blocked stairwell.",
    summary:
      "Bystander reports dark smoke emerging from the 3rd-floor ventilation grille of a mixed-use commercial building near Indiranagar 12th Main. Occupants are gathering on the ground level; exact status of the upper east wing is unconfirmed.",
    locationLabel: "Indiranagar 12th Main, Sector 4",
    coordinates: { x: 64, y: 36, lat: 12.9716, lng: 77.6412 },
    language: "English",
    createdAt: "2026-12-13T09:12:00.000Z",
    modalities: ["text", "image", "audio"],
    analysisMode: "simulated_fallback",
    isSimulatedData: true,
    rawDescription:
      "Dark smoke coming out of the third floor window above the pharmacy on 12th Main. People are shouting and coming down the stairs. Someone said two workers might still be inside the back storage room.",
    voiceTranscript:
      "We can smell burning plastic from across the road. I don't see flames yet, just heavy grey-black smoke pushing out of the corner window. No fire truck here yet.",
    evidenceItems: [
      {
        id: "ev-1",
        type: "text",
        name: "Initial bystander text",
        mimeType: "text/plain",
        note: "Reports smoke above pharmacy; possible 2 workers in storage.",
      },
      {
        id: "ev-2",
        type: "image",
        name: "facade-smoke-frame.jpg",
        mimeType: "image/jpeg",
        note: "Simulated sample reference: dark plume near 3rd-floor vent.",
      },
      {
        id: "ev-3",
        type: "audio",
        name: "voice-memo-00m28s.webm",
        mimeType: "audio/webm",
        note: "28s voice clip describing burning plastic odor.",
      },
    ],
    userClaims: [
      "Reporter states people are shouting and exiting via the stairwell.",
      "Reporter heard someone mention two workers may remain in the back storage room.",
      "Reporter reports no fire engines have arrived on scene yet.",
    ],
    observableEvidence: [
      "Text specifies dark smoke issuing from a 3rd-floor window above a pharmacy.",
      "Audio transcript notes odor of burning plastic and absence of visible open flames.",
      "Location anchored to Indiranagar 12th Main, Sector 4.",
    ],
    aiInference: [
      "Dark smoke with plastic odor suggests potential electrical or synthetic material combustion (inference only).",
      "Unconfirmed headcount on the 3rd floor elevates life-safety risk to CRITICAL pending fire crew sweep.",
    ],
    missingInformation: [
      "Exact building number / landmark entrance for fire tender access.",
      "Confirmed count of people still inside the 3rd-floor back storage room.",
      "Whether main electrical breaker and LPG supply lines have been shut off.",
      "Nearest clear fire hydrant or wide approach lane status.",
    ],
    actions: [
      {
        id: "a1",
        title: "Call 112 / 101 immediately",
        detail:
          "Request Fire & Rescue and standby ambulance. Relay building landmark and possible trapped occupants.",
        priority: "IMMEDIATE",
        completed: true,
      },
      {
        id: "a2",
        title: "Keep bystanders 30m clear of facade",
        detail:
          "Do not re-enter the stairwell to search for missing workers; clear the lane for fire tenders.",
        priority: "IMMEDIATE",
        completed: false,
      },
      {
        id: "a3",
        title: "Document headcount at assembly point",
        detail:
          "Ask the shop supervisor to write down confirmed evacuated staff and share with arriving officers.",
        priority: "NEXT",
        completed: false,
      },
      {
        id: "a4",
        title: "Monitor smoke color and spread",
        detail:
          "Note if open flames appear or smoke spreads to adjacent roofs while staying upwind.",
        priority: "MONITOR",
        completed: false,
      },
    ],
    dispatcherScript:
      "Emergency at Indiranagar 12th Main, above the pharmacy, Sector 4. Heavy dark smoke is coming from a 3rd-floor window with a burning plastic smell. No open flames seen yet. People are evacuating, and there is an unconfirmed report that two workers may still be in the rear storage room. Please dispatch Fire & Rescue (101) and a standby ambulance (108).",
    recommendedResourceIds: ["er-112", "fire-101", "med-108"],
  },
  {
    id: "INC-2402",
    title: "Multi-vehicle intersection collision",
    category: "Road Accident",
    urgency: "HIGH",
    urgencyScore: 81,
    urgencyRationale:
      "Two-wheeler rider reported conscious but unable to move leg; active traffic congestion near arterial junction.",
    summary:
      "Side-impact collision between a delivery scooter and a sedan at the Old Airport Road signal. Rider is seated on the divider holding their left leg. Traffic is backing up and creating secondary collision risk.",
    locationLabel: "Old Airport Rd / Domlur Flyover",
    coordinates: { x: 46, y: 52, lat: 12.9609, lng: 77.6387 },
    language: "English",
    createdAt: "2026-12-13T08:48:00.000Z",
    modalities: ["text", "screenshot"],
    analysisMode: "simulated_fallback",
    isSimulatedData: true,
    rawDescription:
      "Car hit a scooter right under the Domlur signal. The rider fell near the median, awake and talking but says he cannot stand on his left leg. Helmet stayed on. Cars are honking and trying to squeeze past.",
    evidenceItems: [
      {
        id: "ev-201",
        type: "text",
        name: "Witness summary",
        mimeType: "text/plain",
        note: "Rider conscious, helmet on, possible lower-limb injury.",
      },
      {
        id: "ev-202",
        type: "screenshot",
        name: "maps-pin-domlur.png",
        mimeType: "image/png",
        note: "Simulated map screenshot marking westbound flyover lane.",
      },
    ],
    userClaims: [
      "Witness states the rider is awake, speaking, and wearing a helmet.",
      "Rider reportedly cannot stand on the left leg.",
    ],
    observableEvidence: [
      "Collision located at a major signalized junction under Domlur Flyover.",
      "Screenshot marks westbound approach lane as congested.",
    ],
    aiInference: [
      "Inability to bear weight indicates possible fracture or ligament trauma (requires medical evaluation).",
      "Dense moving traffic near a seated patient creates elevated secondary-impact risk.",
    ],
    missingInformation: [
      "Presence of active bleeding, head strike, or shortness of breath.",
      "Whether fuel is leaking from the damaged scooter.",
      "Exact pillion passenger count, if any.",
    ],
    actions: [
      {
        id: "b1",
        title: "Call 108 Ambulance & 112 Police",
        detail:
          "Specify westbound lane under Domlur Flyover for fastest approach.",
        priority: "IMMEDIATE",
        completed: false,
      },
      {
        id: "b2",
        title: "Do not move the rider unless in immediate danger",
        detail:
          "Keep the helmet on and calm the rider to reduce risk of worsening spinal or limb injury.",
        priority: "IMMEDIATE",
        completed: false,
      },
      {
        id: "b3",
        title: "Set visible warning distance upstream",
        detail:
          "Have a bystander signal approaching vehicles from 20m back using hazard lights or high visibility.",
        priority: "NEXT",
        completed: false,
      },
    ],
    dispatcherScript:
      "Road accident under Domlur Flyover on Old Airport Road, westbound lane. A car collided with a scooter. The rider is conscious and wearing a helmet but cannot bear weight on his left leg. Traffic is moving tightly around the scene. Please send an ambulance (108) and traffic police (100/112).",
    recommendedResourceIds: ["er-112", "med-108", "pol-100"],
  },
  {
    id: "INC-2403",
    title: "Elderly resident experiencing sudden chest tightness",
    category: "Medical Emergency",
    urgency: "CRITICAL",
    urgencyScore: 96,
    urgencyRationale:
      "Potential acute cardiac event: chest tightness with sweating and radiating arm discomfort reported.",
    summary:
      "Family member reports a 68-year-old adult sitting upright, sweating heavily, and reporting chest pressure radiating toward the left shoulder for the past 10 minutes.",
    locationLabel: "Koramangala 6th Block, Lane 3",
    coordinates: { x: 35, y: 74, lat: 12.9352, lng: 77.6245 },
    language: "Hindi",
    createdAt: "2026-12-13T08:19:00.000Z",
    modalities: ["audio", "text"],
    analysisMode: "simulated_fallback",
    isSimulatedData: true,
    rawDescription:
      "My father (68) suddenly started sweating and holding his chest about 10 minutes ago. He says it feels heavy and hurts in his left shoulder. He is conscious and breathing fast.",
    voiceTranscript:
      "He is sitting on the sofa near the front door. Gate code is 4092. He took blood pressure medicine this morning.",
    evidenceItems: [
      {
        id: "ev-301",
        type: "audio",
        name: "family-call-clip.webm",
        mimeType: "audio/webm",
        note: "Reports gate code 4092 and morning BP medication.",
      },
    ],
    userClaims: [
      "Family reports symptom onset ~10 minutes ago.",
      "Family notes morning blood pressure medication was taken.",
    ],
    observableEvidence: [
      "Patient is described as conscious, seated near front door, breathing rapidly, and sweating.",
      "Building access gate code provided (4092).",
    ],
    aiInference: [
      "Symptom triad (chest pressure, diaphoresis, shoulder radiation) warrants urgent emergency medical evaluation for possible acute coronary syndrome.",
    ],
    missingInformation: [
      "Current pulse rate or oxygen saturation if monitor is available.",
      "Known allergies or whether patient takes blood thinners.",
      "Whether lift fits a standard ambulance stretcher.",
    ],
    actions: [
      {
        id: "c1",
        title: "Call 108 / 112 for cardiac-capable ambulance",
        detail:
          "Do not drive yourself if ambulance dispatch is rapid; keep phone line clear for paramedic callback.",
        priority: "IMMEDIATE",
        completed: true,
      },
      {
        id: "c2",
        title: "Keep patient calm, seated, and loosen tight clothing",
        detail:
          "Avoid giving food, water, or unprescribed medication unless instructed by dispatcher/physician.",
        priority: "IMMEDIATE",
        completed: true,
      },
      {
        id: "c3",
        title: "Unlock front gate and guide ambulance team",
        detail:
          "Station one person at Lane 3 entrance with a phone flashlight to eliminate arrival delay.",
        priority: "NEXT",
        completed: false,
      },
    ],
    dispatcherScript:
      "Medical emergency at Koramangala 6th Block, Lane 3. A 68-year-old male has sudden chest pressure radiating to his left shoulder with heavy sweating and fast breathing for 10 minutes. He is conscious and seated by the front door. Gate code is 4092. Please dispatch an emergency ambulance immediately.",
    recommendedResourceIds: ["med-108", "er-112"],
  },
  {
    id: "INC-2404",
    title: "Smoke sighted behind metro station pharmacy",
    category: "Fire & Smoke",
    urgency: "HIGH",
    urgencyScore: 84,
    urgencyRationale:
      "Second independent bystander report referencing dark smoke in the same commercial block near 12th Main.",
    summary:
      "Correlated secondary report from the east side of the Indiranagar commercial block. Reporter estimates smoke started around 09:08 and notes electrical sparks were heard earlier near the rear AC compressor.",
    locationLabel: "Indiranagar 12th Main (East Alley)",
    coordinates: { x: 69, y: 39, lat: 12.9718, lng: 77.642 },
    language: "English",
    createdAt: "2026-12-13T09:16:00.000Z",
    modalities: ["text"],
    analysisMode: "simulated_fallback",
    isSimulatedData: true,
    rawDescription:
      "Saw grey smoke drifting from the alley behind the medical shop near 12th Main signal. Someone heard popping sounds from the outdoor AC unit maybe 10 minutes back. Everyone on the ground floor already stepped outside.",
    evidenceItems: [
      {
        id: "ev-401",
        type: "text",
        name: "Secondary witness note",
        mimeType: "text/plain",
        note: "Mentions popping sounds from rear AC unit and ground-floor evacuation.",
      },
    ],
    userClaims: [
      "Reporter heard someone mention popping sounds from the outdoor AC unit.",
      "Reporter states ground-floor occupants have exited the building.",
    ],
    observableEvidence: [
      "Smoke described as drifting from the east alley behind the medical shop near 12th Main.",
      "Time estimate aligns closely with INC-2401 (09:08–09:16).",
    ],
    aiInference: [
      "High likelihood this report describes the same physical event as INC-2401; correlation is NOT independent verification.",
      "Conflicting floor description (rear alley AC unit vs 3rd-floor window) should be flagged for fire crew.",
    ],
    missingInformation: [
      "Confirm whether smoke originates from ground-level AC bank or rises from 3rd floor.",
      "Verify whether east alley is wide enough for fire hose deployment.",
    ],
    actions: [
      {
        id: "d1",
        title: "Cross-check with Incident Fusion",
        detail:
          "Compare INC-2401 and INC-2404 to preserve both source accounts and flag location contradictions.",
        priority: "IMMEDIATE",
        completed: false,
      },
      {
        id: "d2",
        title: "Share east-alley access note with dispatcher",
        detail:
          "Inform 101 that popping sounds were reported near the outdoor AC compressor bank.",
        priority: "NEXT",
        completed: false,
      },
    ],
    dispatcherScript:
      "Follow-up bystander report near Indiranagar 12th Main, east alley behind the medical shop. Smoke is visible in the alley and popping sounds were reported near the outdoor AC unit about 10 minutes ago. Ground-floor occupants appear to have exited. Please advise crews to inspect both the rear AC unit and 3rd floor.",
    recommendedResourceIds: ["er-112", "fire-101"],
  },
  {
    id: "INC-2405",
    title: "Knee-deep waterlogging blocking clinic driveway",
    category: "Flood / Weather",
    urgency: "MODERATE",
    urgencyScore: 56,
    urgencyRationale:
      "No immediate life threat reported, but ambulance access to a neighborhood clinic is impeded.",
    summary:
      "Heavy rainfall has caused ankle-to-knee waterlogging across the entry slope of a primary care clinic. Two parked cars are stalled; pedestrians are walking carefully along the raised curb.",
    locationLabel: "HSR Layout Sector 2, 27th Main",
    coordinates: { x: 24, y: 31, lat: 12.9121, lng: 77.6446 },
    language: "English",
    createdAt: "2026-12-13T07:55:00.000Z",
    modalities: ["image", "text"],
    analysisMode: "simulated_fallback",
    isSimulatedData: true,
    rawDescription:
      "Water is up to knee level right in front of the clinic gate on 27th Main. Drain grates look blocked with leaves. Two cars stalled near the ramp so an ambulance wouldn't be able to enter cleanly.",
    evidenceItems: [
      {
        id: "ev-501",
        type: "image",
        name: "ramp-waterlog.jpg",
        mimeType: "image/jpeg",
        note: "Simulated street-level photo showing standing water across entry ramp.",
      },
    ],
    userClaims: [
      "Reporter notes drain grates appear blocked with debris.",
      "Reporter estimates water depth at knee level.",
    ],
    observableEvidence: [
      "Stalled vehicles obstruct primary driveway access to clinic.",
      "Location reported at HSR Layout Sector 2, 27th Main.",
    ],
    aiInference: [
      "Standing water near urban electrical poles presents moderate electrocution risk; avoid wading through deep sections.",
    ],
    missingInformation: [
      "Presence of exposed junction boxes or downed wires nearby.",
      "Whether an alternate rear entrance exists for clinic patients.",
    ],
    actions: [
      {
        id: "e1",
        title: "Avoid standing water near power poles",
        detail: "Direct pedestrians along raised dry pavement.",
        priority: "IMMEDIATE",
        completed: false,
      },
      {
        id: "e2",
        title: "Notify municipal drainage / NDMA helpline",
        detail:
          "Flag blocked clinic ambulance access for prioritized clearing.",
        priority: "NEXT",
        completed: false,
      },
    ],
    dispatcherScript:
      "Waterlogging report at HSR Layout Sector 2, 27th Main in front of the clinic entrance. Standing water is near knee level with two stalled vehicles blocking ambulance access. Requesting civic drainage clearance and traffic diversion.",
    recommendedResourceIds: ["ndma-1078", "er-112"],
  },
];
