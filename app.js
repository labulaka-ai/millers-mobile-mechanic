(() => {
  "use strict";

  const PHONE_E164 = "+17372320833";
  const EMAIL_ADDRESS = "turbocamaro159@gmail.com";

  /* ------------------------------------------------------------------------
     1. Interactive Vehicle System CAD Blueprint Data
     ------------------------------------------------------------------------ */
  const CAD_ZONES = {
    "01": {
      index: "ZONE 01 / 04",
      shortLabel: "STARTING & CHARGING",
      title: "Starting & Charging Systems",
      badge: "ON-SITE READY",
      summary:
        "Full electrical verification of the battery, starter solenoid, starter motor, and alternator right where your car stalled—eliminating blind battery swaps.",
      checks: [
        "Battery resting voltage, cold-cranking load test, and terminal resistance",
        "Starter solenoid trigger signal and starter motor amperage draw",
        "Alternator output ripple, charging voltage under load, and belt tension",
        "Ground-strap and positive cable voltage-drop verification"
      ],
      failureModes:
        "Central Texas heat accelerating battery cell degradation, worn starter solenoids (including tight-access V6 sedans like the Ford Taurus), and failing alternator voltage regulators in stop-and-go I-35 traffic.",
      readiness:
        "Diagnosed and repaired in driveways, apartment lots, and workplace parking. Upfront quote confirmed before any parts are installed.",
      symptomTarget: "rapid-clicking"
    },
    "02": {
      index: "ZONE 02 / 04",
      shortLabel: "ENGINE & NO-START",
      title: "Engine & No-Start Diagnostics",
      badge: "ROOT-CAUSE SCAN",
      summary:
        "Pinpoint root-cause testing for crank-no-start vehicles, rough idling, stalling, and check-engine codes before replacing ignition or fuel components.",
      checks: [
        "OBD-II live sensor data, freeze-frame faults, and fuel-trim inspection",
        "Crankshaft and camshaft position signal verification during cranking",
        "Ignition coil trigger testing, spark plug inspection, and cylinder balance",
        "Fuel pump relay activation, fuse integrity, and fuel delivery verification"
      ],
      failureModes:
        "Heat-soaked ignition coils, cracked vacuum lines, failing crank/cam sensors, intermittent fuel pump relays, and misfires under Austin highway heat.",
      readiness:
        "Complete scan and circuit check on-site from 7:00 AM – 11:00 PM daily. Clear explanation of what failed and an upfront repair quote before wrenching.",
      symptomTarget: "cranks-no-start"
    },
    "03": {
      index: "ZONE 03 / 04",
      shortLabel: "BRAKES & SUSPENSION",
      title: "Brakes, Rotors & Suspension",
      badge: "DRIVEWAY BAY",
      summary:
        "Safe on-site brake and wheel-end repair at your home or workplace—stopping metal-on-metal grinding, pedal vibration, and noisy wheel hubs without a shop drop-off.",
      checks: [
        "Brake pad lining thickness, rotor runout, and heat-spot inspection",
        "Caliper slide-pin movement, piston retraction, and brake hose condition",
        "Wheel bearing play, hub noise inspection, and lug torque verification",
        "Strut, tie-rod, sway-bar link, and fluid level safety check"
      ],
      failureModes:
        "Warped front rotors from stop-and-go MoPac and I-35 braking, seized caliper slide pins, worn wheel hub bearings, and uneven pad wear.",
      readiness:
        "Completed cleanly on level residential driveways or work lots with proper jack-stand support and calibrated torque verification.",
      symptomTarget: "grinding-brakes"
    },
    "04": {
      index: "ZONE 04 / 04",
      shortLabel: "PRE-PURCHASE & RESCUE",
      title: "Pre-Purchase & Roadside Rescue",
      badge: "MOBILE DISPATCH",
      summary:
        "Independent mechanical walk-around and OBD-II inspection before buying a used vehicle in Austin, plus fast roadside triage when a vehicle leaves you stranded.",
      checks: [
        "Full-module OBD-II fault scan and readiness monitor check for cleared codes",
        "Under-hood fluid condition, belt wear, cooling leaks, and charging health",
        "Brake, tire tread, suspension, and underbody visual leak inspection",
        "Startup behavior, idle quality, and immediate roadside safety assessment"
      ],
      failureModes:
        "Recently cleared check-engine lights on private-party listings, weak batteries masked by a quick jump, hidden coolant leaks, and neglected brakes.",
      readiness:
        "Dispatched from 9203 Georgian Dr (78753) to private sellers, lots, or roadside locations across Greater Austin. Reasonable fees verified by customers.",
      symptomTarget: "pre-purchase"
    }
  };

  /* ------------------------------------------------------------------------
     2. Interactive Austin Dispatch Triage Data
     ------------------------------------------------------------------------ */
  const TRIAGE_SYMPTOMS = {
    "cranks-no-start": {
      label: "Cranks, Won't Start",
      checklist: [
        "Verify cranking RPM, battery voltage stability, and starter draw",
        "Scan ECU for crank/cam position sensor and immobilizer faults",
        "Confirm fuel rail pressure and injector pulse during cranking",
        "Test ignition coil trigger and spark delivery before quoting parts"
      ]
    },
    "rapid-clicking": {
      label: "Rapid Clicking / Dead Battery",
      checklist: [
        "Load-test battery state of health and clean/tighten cable clamps",
        "Measure voltage drop across battery cables and engine ground straps",
        "Test starter solenoid engagement signal and starter motor draw",
        "Verify alternator charging output once started so it does not stall again"
      ]
    },
    "battery-alternator": {
      label: "Battery / Alternator Warning Light",
      checklist: [
        "Test alternator charging voltage at idle and under A/C + headlight load",
        "Check serpentine belt condition, tensioner alignment, and pulley spin",
        "Inspect alternator harness plug, fuse link, and charging signal wire",
        "Confirm battery cell recovery and resting voltage before repair quote"
      ]
    },
    "grinding-brakes": {
      label: "Grinding Brakes / Shaking",
      checklist: [
        "Inspect inner and outer pad thickness across affected wheels",
        "Check rotor scoring, hot spots, and warping causing pedal shake",
        "Verify caliper piston movement, slide pins, and flexible brake lines",
        "Check wheel bearing play and torque all lugs to factory spec"
      ]
    },
    "check-engine": {
      label: "Check Engine / Misfire Scan",
      checklist: [
        "Pull active, pending, and freeze-frame diagnostic trouble codes",
        "Monitor live fuel trims, O2 sensors, and cylinder misfire counters",
        "Inspect ignition coils, spark plugs, intake boots, and vacuum lines",
        "Pinpoint the root cause and confirm upfront quote before replacing parts"
      ]
    },
    "pre-purchase": {
      label: "Pre-Purchase Inspection",
      checklist: [
        "Run OBD-II scan and check emissions monitors for recently cleared codes",
        "Inspect engine bay for oil/coolant leaks, belt wear, and charging health",
        "Check brakes, tire wear patterns, suspension joints, and fluid condition",
        "Deliver straightforward mechanical findings before you buy the car"
      ]
    }
  };

  const state = {
    activeZone: "01",
    symptomKey: "cranks-no-start",
    corridor: "North Austin / 78753",
    vehicle: ""
  };

  /* ------------------------------------------------------------------------
     CAD Blueprint Rendering & Binding
     ------------------------------------------------------------------------ */
  const cadWorkbench = document.querySelector(".cad-workbench");
  const cadReadout = document.getElementById("cad-active-readout");
  const cadPins = document.querySelectorAll(".cad-pin");
  const cadTabs = document.querySelectorAll(".cad-tab");

  const specIndex = document.getElementById("spec-zone-index");
  const specBadge = document.getElementById("spec-readiness-badge");
  const specTitle = document.getElementById("spec-zone-title");
  const specSummary = document.getElementById("spec-zone-summary");
  const specChecksList = document.getElementById("spec-checks-list");
  const specFailureModes = document.getElementById("spec-failure-modes");
  const specFieldReadiness = document.getElementById("spec-field-readiness");
  const specLoadDispatchBtn = document.getElementById("spec-load-dispatch");

  function renderCadZone(zoneId) {
    const zone = CAD_ZONES[zoneId];
    if (!zone || !cadWorkbench) return;

    state.activeZone = zoneId;
    cadWorkbench.setAttribute("data-active-zone", zoneId);

    if (cadReadout) {
      cadReadout.textContent = `ACTIVE: ZONE ${zoneId} · ${zone.shortLabel}`;
    }

    cadPins.forEach((pin) => {
      const isActive = pin.dataset.zone === zoneId;
      pin.classList.toggle("is-active", isActive);
      pin.setAttribute("aria-pressed", String(isActive));
    });

    cadTabs.forEach((tab) => {
      const isActive = tab.dataset.zoneTab === zoneId;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    if (specIndex) specIndex.textContent = zone.index;
    if (specBadge) specBadge.textContent = zone.badge;
    if (specTitle) specTitle.textContent = zone.title;
    if (specSummary) specSummary.textContent = zone.summary;
    if (specFailureModes) specFailureModes.textContent = zone.failureModes;
    if (specFieldReadiness) specFieldReadiness.textContent = zone.readiness;

    if (specChecksList) {
      specChecksList.textContent = "";
      zone.checks.forEach((itemText) => {
        const li = document.createElement("li");
        li.textContent = itemText;
        specChecksList.appendChild(li);
      });
    }

    if (specLoadDispatchBtn) {
      specLoadDispatchBtn.dataset.symptomTarget = zone.symptomTarget;
    }
  }

  cadPins.forEach((pin) => {
    pin.addEventListener("click", () => {
      renderCadZone(pin.dataset.zone);
    });
  });

  cadTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      renderCadZone(tab.dataset.zoneTab);
    });
  });

  /* ------------------------------------------------------------------------
     Dispatch Triage & SMS / Email / Copy Builder
     ------------------------------------------------------------------------ */
  const symptomButtons = document.querySelectorAll("#symptom-selector [data-symptom]");
  const corridorButtons = document.querySelectorAll("#corridor-selector [data-corridor]");
  const vehicleInput = document.getElementById("vehicle-input");

  const checklistTitle = document.getElementById("triage-checklist-title");
  const checklistList = document.getElementById("triage-checklist-items");
  const corridorTag = document.getElementById("brief-corridor-tag");
  const briefPreview = document.getElementById("dispatch-brief-preview");

  const smsLink = document.getElementById("btn-sms-dispatch");
  const mobileBarSmsLink = document.getElementById("mobile-bar-sms");
  const emailLink = document.getElementById("btn-email-dispatch");
  const copyBtn = document.getElementById("btn-copy-dispatch");
  const copyBtnLabel = document.getElementById("copy-btn-label");

  function buildDispatchText() {
    const symptom = TRIAGE_SYMPTOMS[state.symptomKey] || TRIAGE_SYMPTOMS["cranks-no-start"];
    const vehicleText = state.vehicle.trim() || "Not specified yet";

    return [
      "Hi Keyvon — Dispatch Request for Miller's Mobile Mechanic:",
      `• Symptom: ${symptom.label}`,
      `• Austin Area: ${state.corridor}`,
      `• Vehicle: ${vehicleText}`,
      "Please let me know your earliest arrival window and upfront diagnostic quote."
    ].join("\n");
  }

  function renderDispatchTriage() {
    const symptom = TRIAGE_SYMPTOMS[state.symptomKey] || TRIAGE_SYMPTOMS["cranks-no-start"];

    symptomButtons.forEach((btn) => {
      const isSelected = btn.dataset.symptom === state.symptomKey;
      btn.classList.toggle("is-selected", isSelected);
      btn.setAttribute("aria-checked", String(isSelected));
    });

    corridorButtons.forEach((btn) => {
      const isSelected = btn.dataset.corridor === state.corridor;
      btn.classList.toggle("is-selected", isSelected);
      btn.setAttribute("aria-checked", String(isSelected));
    });

    if (checklistTitle) {
      checklistTitle.textContent = symptom.label;
    }

    if (checklistList) {
      checklistList.textContent = "";
      symptom.checklist.forEach((step) => {
        const li = document.createElement("li");
        li.textContent = step;
        checklistList.appendChild(li);
      });
    }

    if (corridorTag) {
      corridorTag.textContent = state.corridor.toUpperCase();
    }

    const briefText = buildDispatchText();
    if (briefPreview) {
      briefPreview.textContent = briefText;
    }

    const encodedBody = encodeURIComponent(briefText);
    const smsHref = `sms:${PHONE_E164}?&body=${encodedBody}`;
    if (smsLink) {
      smsLink.setAttribute("href", smsHref);
    }
    if (mobileBarSmsLink) {
      mobileBarSmsLink.setAttribute("href", smsHref);
    }

    const emailSubject = encodeURIComponent(
      `Mobile Mechanic Dispatch — ${symptom.label} (${state.corridor})`
    );
    const mailtoHref = `mailto:${EMAIL_ADDRESS}?subject=${emailSubject}&body=${encodedBody}`;
    if (emailLink) {
      emailLink.setAttribute("href", mailtoHref);
    }
  }

  symptomButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.symptomKey = btn.dataset.symptom;
      renderDispatchTriage();
    });
  });

  corridorButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.corridor = btn.dataset.corridor;
      renderDispatchTriage();
    });
  });

  if (vehicleInput) {
    vehicleInput.addEventListener("input", () => {
      state.vehicle = vehicleInput.value;
      renderDispatchTriage();
    });
  }

  if (specLoadDispatchBtn) {
    specLoadDispatchBtn.addEventListener("click", () => {
      const target = specLoadDispatchBtn.dataset.symptomTarget;
      if (target && TRIAGE_SYMPTOMS[target]) {
        state.symptomKey = target;
        renderDispatchTriage();
      }
      const dispatchSection = document.getElementById("dispatch");
      if (dispatchSection) {
        dispatchSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  document.querySelectorAll("[data-prefill-symptom]").forEach((link) => {
    link.addEventListener("click", () => {
      const target = link.dataset.prefillSymptom;
      if (target && TRIAGE_SYMPTOMS[target]) {
        state.symptomKey = target;
        renderDispatchTriage();
      }
    });
  });

  let copyResetTimer = null;

  function showCopiedFeedback() {
    if (!copyBtnLabel) return;
    copyBtnLabel.textContent = "Copied to Clipboard";
    if (copyResetTimer) window.clearTimeout(copyResetTimer);
    copyResetTimer = window.setTimeout(() => {
      copyBtnLabel.textContent = "Copy Dispatch Brief";
    }, 2200);
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const text = buildDispatchText();
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
          showCopiedFeedback();
          return;
        }
      } catch (_) {
        // Fallback below for non-secure local preview contexts
      }

      const helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      try {
        document.execCommand("copy");
        showCopiedFeedback();
      } finally {
        document.body.removeChild(helper);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Footer Year + Initial Sync
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  renderCadZone("01");
  renderDispatchTriage();
})();
