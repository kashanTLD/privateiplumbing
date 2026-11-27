import type { Service } from "@/lib/types";

/**
 * Extended residential service offerings.
 * Appended after the core catalog in `content/services.ts`.
 * Each service uses its own dedicated image under public/images/services/{slug}.jpg.
 */
export const additionalServices: Service[] = [
  {
    slug: "water-heater-repair-replacement",
    name: "Water heater repair & replacement",
    summary:
      "When a tank leaks, fails to heat, or ages past reliable service, we diagnose the unit and repair or replace it correctly.",
    image: "/images/services/water-heater-repair-replacement.jpg",
    evidence: [
      "Water pooling at the base of the tank",
      "No hot water or inconsistent temperature",
      "Pilot, element, or thermostat failures",
      "Rust, corrosion, or scorched fittings",
      "Age and prior repair history",
    ],
    investigation:
      "We inspect the tank, valves, anode, heating path, and supply connections to separate a failed component from a unit that has reached the end of reliable service.",
    solution:
      "Repair when the evidence supports it. Replace when the heater can no longer be trusted. Either way, the goal is dependable hot water and a clean close to the case.",
  },
  {
    slug: "50-gallon-water-heater-leak-repair-or-replacement",
    name: "50 gallon water heater leak repair or replacement",
    summary:
      "A leaking or failing 50 gallon tank needs a clear diagnosis — repair the failed part when the tank is sound, or replace the unit when it is not.",
    image: "/images/services/50-gallon-water-heater-leak-repair-or-replacement.jpg",
    evidence: [
      "Water pooling under a 50 gallon tank",
      "Rust, corrosion, or damp fittings",
      "Inconsistent or no hot water",
      "Rumbling, popping, or T&P discharge",
      "Age and prior repair history on the tank",
    ],
    investigation:
      "We inspect the 50 gallon tank, valves, anode, heating path, and supply connections to separate a failed component from a unit that has reached the end of reliable service.",
    solution:
      "Repair when the evidence supports it. Replace the 50 gallon water heater when leaks or age make further repair unreliable.",
  },
  {
    slug: "gas-water-heaters",
    name: "Gas water heaters",
    summary:
      "Gas-fired tanks that will not light, vent correctly, or deliver steady hot water need a focused investigation of combustion and plumbing.",
    image: "/images/services/gas-water-heaters.jpg",
    evidence: [
      "Pilot or ignition that will not stay lit",
      "Unusual combustion odors or soot",
      "Venting issues or poor draft",
      "Inconsistent hot water output",
      "Leaks at tank fittings or T&P discharge",
    ],
    investigation:
      "We check gas supply, burners, venting, thermocouple or ignition, and tank condition to identify whether the case is a component failure or a full replacement.",
    solution:
      "Service, repair, or replacement is completed so the gas water heater runs safely and delivers reliable hot water.",
  },
  {
    slug: "electric-water-heaters",
    name: "Electric water heaters",
    summary:
      "Element failures, thermostat issues, and tank leaks leave clear clues. We trace the failure and restore electric hot water service.",
    image: "/images/services/electric-water-heaters.jpg",
    evidence: [
      "No hot water or only lukewarm output",
      "Tripped breakers tied to the heater",
      "Failed upper or lower elements",
      "Thermostat that will not hold temperature",
      "Tank leaks or corrosion at fittings",
    ],
    investigation:
      "We test power, elements, thermostats, and tank integrity to isolate the failed part of the electric water heater case.",
    solution:
      "Elements and controls are repaired when appropriate. The tank is replaced when leaks or age make further repair unreliable.",
  },
  {
    slug: "heat-pump-hybrid-water-heaters",
    name: "Heat-pump / hybrid water heaters",
    summary:
      "Hybrid units that underperform, fault, or freeze up need diagnosis of both the plumbing connections and the heat-pump system.",
    image: "/images/services/heat-pump-hybrid-water-heaters.jpg",
    evidence: [
      "Error codes or mode switching failures",
      "Weak hot water recovery",
      "Excessive noise from the heat-pump unit",
      "Condensate or drip issues around the unit",
      "Installation or filter-related symptoms",
    ],
    investigation:
      "We review mode settings, airflow, condensate path, electrical supply, and plumbing connections to find what is limiting performance.",
    solution:
      "Adjustments, repairs, or replacement guidance follow the evidence so the hybrid system delivers efficient, reliable hot water.",
  },
  {
    slug: "water-heater-maintenance-flushing",
    name: "Water heater maintenance & flushing",
    summary:
      "Sediment, scale, and neglected anodes shorten tank life. Scheduled flushing and maintenance keep the unit working longer.",
    image: "/images/services/water-heater-maintenance-flushing.jpg",
    evidence: [
      "Rumbling or popping during heating cycles",
      "Reduced hot water capacity",
      "Discolored water from the heater",
      "Never-flushed tanks with hard-water history",
      "Anode rods past service interval",
    ],
    investigation:
      "We assess sediment load, anode condition, valves, and overall tank health before recommending flush, parts service, or replacement.",
    solution:
      "Flushing, anode service, and valve checks restore efficiency and extend service life when the tank is still sound.",
  },
  {
    slug: "hot-water-recirculation",
    name: "Hot-water recirculation systems",
    summary:
      "Long waits for hot water point to recirculation pumps, timers, sensors, or loop design that need investigation.",
    image: "/images/services/hot-water-recirculation.jpg",
    evidence: [
      "Long delay before hot water reaches fixtures",
      "Pump that runs continuously or not at all",
      "Timers or sensors that fail to trigger",
      "Wasted water while waiting for heat",
      "Noise or leaks at recirculation fittings",
    ],
    investigation:
      "We evaluate pump operation, controls, check valves, and loop layout to determine whether adjustment, repair, or a new recirculation setup is needed.",
    solution:
      "The recirculation system is repaired or installed so hot water arrives promptly without unnecessary waste.",
  },
  {
    slug: "thermostatic-tempering-valves",
    name: "Thermostatic / tempering valves",
    summary:
      "Mixing valves that fail to temper water correctly create scald risk or lukewarm delivery. We identify and correct the failure.",
    image: "/images/services/thermostatic-tempering-valves.jpg",
    evidence: [
      "Water that is too hot at fixtures",
      "Sudden temperature swings",
      "Failed or seized mixing valves",
      "Code requirements for tempering at the heater",
      "Leaks at tempering valve connections",
    ],
    investigation:
      "We check valve operation, setpoints, and connections to confirm whether the tempering valve needs service or replacement.",
    solution:
      "Failed tempering valves are replaced and set correctly so outlet temperatures stay safe and consistent.",
  },
  {
    slug: "expansion-tanks",
    name: "Expansion tanks",
    summary:
      "Water hammer, relief-valve discharge, and pressure spikes often point to a failed or missing thermal expansion tank.",
    image: "/images/services/expansion-tanks.jpg",
    evidence: [
      "T&P valve discharging intermittently",
      "Pressure that rises when the heater cycles",
      "Water hammer after fixtures close",
      "Waterlogged or corroded expansion tanks",
      "Closed-system plumbing without expansion capacity",
    ],
    investigation:
      "We measure static and dynamic pressure, check the expansion tank charge, and confirm whether the tank or related valves failed.",
    solution:
      "Expansion tanks are sized, charged, and installed correctly so thermal expansion is absorbed safely.",
  },
  {
    slug: "whole-house-repiping",
    name: "Whole-house repiping",
    summary:
      "When leaks and failures keep appearing throughout the home, the piping system itself becomes the case — not one fixture at a time.",
    image: "/images/services/whole-house-repiping.jpg",
    evidence: [
      "Recurring leaks in different locations",
      "Widespread corrosion or pinholes",
      "Chronic low flow from restricted pipe",
      "Outdated materials past reliable service",
      "Repairs that no longer keep up with the pattern",
    ],
    investigation:
      "We assess materials, access, failure pattern, and scope so you understand whether targeted repairs still make sense or a full repipe is the cleaner close.",
    solution:
      "When whole-house repiping is the right call, we plan and execute the work to restore a reliable distribution system.",
  },
  {
    slug: "whole-house-repiping-or-replacement",
    name: "Whole-house repiping or replacement",
    summary:
      "When aging or failing pipes keep producing leaks throughout the home, whole-house repiping or replacement restores a dependable distribution system — repair isolated runs when they are sound, or replace the piping when the pattern shows the system itself has become the case.",
    metaTitle:
      "Whole House Repiping & Complete Pipe Replacement Services – Hire Professional Plumbers | Private I Plumbing",
    metaDescription:
      "Looking for reliable whole house repiping and pipe replacement services? Hire Private I Plumbing for professional plumbing solutions. Get expert assistance and request your repiping service quote today!",
    image: "/images/services/whole-house-repiping-or-replacement.jpg",
    evidence: [
      "Recurring leaks in different rooms or floors",
      "Widespread corrosion, pinholes, or failed joints",
      "Chronic low flow from restricted or outdated pipe",
      "Mixed or aging materials past reliable service",
      "Repairs that no longer keep up with the failure pattern",
    ],
    investigation:
      "We assess materials, access, failure pattern, and scope so you understand whether targeted repairs still make sense or whole-house repiping or replacement is the cleaner close.",
    solution:
      "Repair isolated runs when the evidence supports it. Plan and complete whole-house repiping or replacement when the piping system itself can no longer be trusted.",
  },
  {
    slug: "pex-a-repiping",
    name: "PEX-A repiping",
    summary:
      "PEX-A repiping replaces failing distribution lines with flexible, durable piping suited to modern residential systems.",
    image: "/images/services/pex-a-repiping.jpg",
    evidence: [
      "Aging copper, polybutylene, or galvanized lines",
      "Recurring pinholes or joint failures",
      "Desire for a modern distribution system",
      "Remodel work that opens access for repipe",
      "Low flow from scaled or restricted pipe",
    ],
    investigation:
      "We map the existing system, access points, and fixture layout to plan a PEX-A repipe that fits the home correctly.",
    solution:
      "PEX-A lines are installed with proper fittings, supports, and transitions so the new system is clean, durable, and ready for service.",
  },
  {
    slug: "copper-pipe-repair-replacement",
    name: "Copper pipe repair & replacement",
    summary:
      "Pinholes, green corrosion, and failed solder joints call for targeted copper repair or section replacement.",
    image: "/images/services/copper-pipe-repair-replacement.jpg",
    evidence: [
      "Pinholes in copper lines",
      "Green oxidation at joints or runs",
      "Leaks at soldered or compression fittings",
      "Soft spots or thinning pipe walls",
      "Prior patches that keep failing nearby",
    ],
    investigation:
      "We locate the failure, assess surrounding copper condition, and determine whether a localized repair or longer replacement run is warranted.",
    solution:
      "Damaged copper is repaired or replaced with proper joints so the leak stops and the line is restored.",
  },
  {
    slug: "galvanized-pipe-replacement",
    name: "Galvanized pipe replacement",
    summary:
      "Galvanized steel restricts flow and corrodes from the inside. When the evidence points to galvanized, replacement is often the lasting fix.",
    image: "/images/services/galvanized-pipe-replacement.jpg",
    evidence: [
      "Low flow that worsens over time",
      "Rusty or discolored water",
      "Visible corrosion on threaded steel lines",
      "Mixed galvanized and copper transitions",
      "Recurring leaks on aging steel pipe",
    ],
    investigation:
      "We evaluate remaining flow capacity, corrosion, and how much of the galvanized system is still in service.",
    solution:
      "Failed galvanized runs are replaced with suitable modern materials so flow and reliability return.",
  },
  {
    slug: "water-service-repair",
    name: "Water service repair",
    summary:
      "Leaks or damage on the line between the meter and the home can often be repaired when the failure is localized and the pipe is otherwise sound.",
    image: "/images/services/water-service-repair.jpg",
    evidence: [
      "Wet ground between meter and house",
      "Sudden drop in pressure",
      "Audible water movement with fixtures off",
      "Localized soft spots or sinkholes",
      "Known damage from excavation or freeze",
    ],
    investigation:
      "We isolate whether the failure is on the service line, locate the damage, and determine if a repair section is viable.",
    solution:
      "The damaged section is repaired and tested so the home’s water supply is restored without unnecessary full replacement.",
  },
  {
    slug: "water-service-replacement",
    name: "Water service replacement",
    summary:
      "When the service line is too far gone for a reliable repair, full replacement restores pressure and stops ongoing loss.",
    image: "/images/services/water-service-replacement.jpg",
    evidence: [
      "Repeated service-line leaks",
      "Severely corroded or collapsed pipe",
      "Chronic unexplained water use",
      "Material known to fail at this age",
      "Pressure loss that traces past interior piping",
    ],
    investigation:
      "We confirm the service line is the source, assess routing and meter location, and scope a complete replacement path.",
    solution:
      "A new service line is installed and connected correctly so the home has a dependable supply from meter to foundation.",
  },
  {
    slug: "main-water-line-replacement-or-repair",
    name: "Main water line replacement or repair",
    summary:
      "A failing main water line needs a clear diagnosis — repair the damaged section when the rest of the line is sound, or replace it when age, corrosion, or repeated leaks make repair unreliable.",
    metaTitle:
      "Hire Professional Plumbers for Main Water Line Replacement & Repair Services | Private I Plumbing",
    metaDescription:
      "Experiencing main water line problems? Choose Private I Plumbing for expert water line repair and replacement services. Contact us today to schedule professional plumbing assistance and request a service estimate!",
    image: "/images/services/main-water-line-replacement-or-repair.jpg",
    evidence: [
      "Wet ground or a sinkhole between the meter and the house",
      "Sudden loss of pressure throughout the home",
      "Meter movement with every fixture off",
      "Repeated leaks on the same service line",
      "Corroded, collapsed, or outdated main line material",
    ],
    investigation:
      "We confirm the failure is on the main water line, locate the damage, and determine whether a section repair will hold or the line needs full replacement.",
    solution:
      "Repair the failed section when the evidence supports it. Replace the main water line when age, material, or repeated leaks make further repair unreliable.",
  },
  {
    slug: "main-water-shutoff-replacement",
    name: "Main water shutoff replacement",
    summary:
      "A main shutoff that leaks, seizes, or will not close fully is a critical failure — we replace it so you can control the system.",
    image: "/images/services/main-water-shutoff-replacement.jpg",
    evidence: [
      "Main valve that will not fully close",
      "Leaks at the stem or packing",
      "Seized handle during an emergency",
      "Corroded or outdated main shutoff",
      "Inability to isolate the home quickly",
    ],
    investigation:
      "We identify the valve type, condition, and access, and confirm whether adjacent piping must be addressed with the replacement.",
    solution:
      "The main shutoff is replaced with a reliable valve so the home can be isolated when it matters.",
  },
  {
    slug: "pressure-reducing-valves",
    name: "Pressure-reducing valves (PRVs)",
    summary:
      "High municipal pressure or a failed PRV can damage fixtures and appliances. We diagnose and correct pressure regulation.",
    image: "/images/services/pressure-reducing-valves.jpg",
    evidence: [
      "Pressure above safe residential range",
      "Banging pipes or fixture damage",
      "PRV that no longer holds setpoint",
      "Leaking or corroded regulator body",
      "Pressure that changes after municipal work",
    ],
    investigation:
      "We measure inlet and outlet pressure, inspect the PRV, and determine whether adjustment, rebuild, or full replacement is required.",
    solution:
      "The PRV is set or replaced so household pressure stays in a safe, usable range.",
  },
  {
    slug: "water-pressure-diagnosis-repair",
    name: "Water-pressure diagnosis & repair",
    summary:
      "High or low pressure is a clue. We measure, isolate, and repair the cause — regulator, restriction, or supply condition.",
    image: "/images/services/water-pressure-diagnosis-repair.jpg",
    caseTitle: "The Case of the Disappearing Water Pressure",
    evidence: [
      "Weak flow at multiple fixtures",
      "Pressure that spikes then drops",
      "Hammering or banging in the lines",
      "Regulator or PRV symptoms",
      "Pressure that changes by time of day",
    ],
    investigation:
      "We measure, isolate, and compare — fixture by fixture when needed — to determine whether the issue is a regulator, restriction, supply condition, or something farther upstream.",
    solution:
      "The fix matches the diagnosis: adjustment, repair, or replacement that restores safe, usable pressure.",
  },
  {
    slug: "leak-detection-diagnostics",
    name: "Leak detection & plumbing diagnostics",
    summary:
      "When water loss or damage has no obvious source, we investigate systematically until the leak or failure is identified.",
    image: "/images/services/leak-detection-diagnostics.jpg",
    evidence: [
      "Unexplained water use or meter movement",
      "Musty odor or elevated humidity",
      "Staining with no clear drip point",
      "Soft flooring or damaged finishes",
      "Intermittent wet spots that reappear",
    ],
    investigation:
      "We follow moisture patterns, pressure checks, and system clues until the origin is confirmed — not just the damage left behind.",
    solution:
      "Once the source is located, we outline the repair path and close the diagnostic file with clear findings.",
  },
  {
    slug: "water-line-leak-repair",
    name: "Water-line leak repair",
    summary:
      "Supply-line leaks behind walls, under slabs, or in crawl spaces are traced and repaired at the failed section.",
    image: "/images/services/water-line-leak-repair.jpg",
    evidence: [
      "Active drip or spray on a supply line",
      "Wet insulation or framing near piping",
      "Pressure loss on a closed system",
      "Visible corrosion at fittings or joints",
      "Damage that started after nearby work",
    ],
    investigation:
      "We isolate the circuit, locate the failed joint or pipe section, and assess whether a spot repair or longer replacement is needed.",
    solution:
      "The leaking water line is repaired or replaced and tested so the supply is sealed and restored.",
  },
  {
    slug: "emergency-plumbing-repairs",
    name: "Emergency plumbing repairs",
    summary:
      "Active leaks, burst lines, and sudden failures need fast isolation and repair. We open the urgent case and stop the damage.",
    image: "/images/services/emergency-plumbing-repairs.jpg",
    evidence: [
      "Active flooding or uncontrolled water",
      "Burst pipe or failed fitting",
      "Sewage backup requiring immediate attention",
      "No water after a sudden failure",
      "Shutoff that must be operated immediately",
    ],
    investigation:
      "We stabilize the scene first — shutoffs, containment, and safety — then identify the failed component so the emergency repair addresses the real cause.",
    solution:
      "Urgent repairs stop the damage. Follow-up work completes a lasting fix once the system is under control.",
  },
  {
    slug: "toilet-installation-replacement",
    name: "Toilet installation & replacement",
    summary:
      "Leaking bases, cracked bowls, and outdated toilets are replaced and set correctly so the fixture seals and flushes reliably.",
    image: "/images/services/toilet-installation-replacement.jpg",
    evidence: [
      "Water at the base after flushing",
      "Cracked tank or bowl",
      "Chronic rocking or poor seal",
      "Inefficient or failing flush performance",
      "Remodel or upgrade requiring a new toilet",
    ],
    investigation:
      "We check the flange, supply, and rough-in so the replacement toilet is sized and set for a lasting seal.",
    solution:
      "The toilet is installed with proper wax or seal, supply connection, and secure mounting — ready for daily use.",
  },
  {
    slug: "toilet-repair",
    name: "Toilet repair",
    summary:
      "Running toilets, weak flushes, and fill-valve failures are diagnosed and repaired without replacing the whole fixture when the evidence allows.",
    image: "/images/services/toilet-repair.jpg",
    evidence: [
      "Toilet that runs intermittently",
      "Weak or incomplete flush",
      "Fill valve that will not shut off",
      "Flapper or seal leaks into the bowl",
      "Phantom flushing overnight",
    ],
    investigation:
      "We identify whether the flapper, fill valve, flush valve, or supply is the failed component before recommending parts or replacement.",
    solution:
      "Failed toilet components are repaired or replaced so the fixture stops wasting water and flushes correctly.",
  },
  {
    slug: "bidet-installation",
    name: "Bidet installation",
    summary:
      "Bidet seats and attachments need correct water supply, isolation, and mounting. We install them cleanly and to code expectations.",
    image: "/images/services/bidet-installation.jpg",
    evidence: [
      "New bidet seat or attachment to install",
      "Existing supply that needs a proper tee",
      "Electrical requirements for heated units",
      "Leaks after a DIY bidet hookup",
      "Upgrade during bathroom work",
    ],
    investigation:
      "We confirm supply access, shutoff needs, and mounting compatibility before the bidet is connected.",
    solution:
      "The bidet is installed with a reliable supply connection and tested for leaks and function.",
  },
  {
    slug: "faucet-installation-replacement",
    name: "Faucet installation & replacement",
    summary:
      "Dripping, seized, or outdated faucets are replaced with correct deck fittings, supply lines, and shutoffs.",
    image: "/images/services/faucet-installation-replacement.jpg",
    evidence: [
      "Persistent drips at the spout or handle",
      "Corroded or seized cartridge",
      "Finish failure or outdated style",
      "Leaks at deck or under-sink connections",
      "New faucet ready for install",
    ],
    investigation:
      "We verify hole configuration, supply shutoffs, and drain clearance so the new faucet fits and seals correctly.",
    solution:
      "The faucet is installed, connected, and tested — no drips, correct flow, clean finish under the sink.",
  },
  {
    slug: "kitchen-plumbing",
    name: "Kitchen plumbing",
    summary:
      "Sinks, supply lines, disposals, dishwashers, and related kitchen connections investigated and repaired as one system.",
    image: "/images/services/kitchen-plumbing.jpg",
    evidence: [
      "Leaks under the kitchen sink",
      "Slow kitchen drain or disposal issues",
      "Supply problems to sink or dishwasher",
      "Remodel work needing kitchen rough-in",
      "Odor or backup at the kitchen line",
    ],
    investigation:
      "We inspect supply, drain, vent, and appliance connections together so the kitchen plumbing case is solved as a system, not a single fitting.",
    solution:
      "Kitchen plumbing is repaired, replaced, or rough-installed so sinks and appliances work cleanly and reliably.",
  },
  {
    slug: "bathroom-plumbing",
    name: "Bathroom plumbing",
    summary:
      "Toilets, lavatories, showers, and tubs share supply and drain systems. We diagnose bathroom failures and close the case correctly.",
    image: "/images/services/bathroom-plumbing.jpg",
    evidence: [
      "Leaks at lavatory, toilet, or shower",
      "Slow bathroom drains",
      "Pressure or temperature issues at fixtures",
      "Valve or cartridge failures",
      "Bathroom remodel plumbing needs",
    ],
    investigation:
      "We trace bathroom symptoms through supply, drain, and fixture assemblies to find the true source.",
    solution:
      "Repairs and replacements restore bathroom fixtures and piping so the room works as intended.",
  },
  {
    slug: "shower-valve-installation-replacement",
    name: "Shower valve installation & replacement",
    summary:
      "Failed shower valves cause leaks, scald risk, and no control. We replace cartridges or full valves behind the wall when needed.",
    image: "/images/services/shower-valve-installation-replacement.jpg",
    evidence: [
      "Drips from the shower head after shutoff",
      "Temperature that will not stabilize",
      "Handle that spins or sticks",
      "Moisture behind the shower wall",
      "Outdated valve needing modern replacement",
    ],
    investigation:
      "We determine whether a cartridge service is enough or whether the valve body and surrounding piping must be opened and replaced.",
    solution:
      "The shower valve is repaired or replaced and set for safe, consistent temperature control.",
  },
  {
    slug: "tub-shower-plumbing",
    name: "Tub / shower plumbing",
    summary:
      "Tub and shower supply, drains, overflows, and valves form one case file when leaks or performance problems appear.",
    image: "/images/services/tub-shower-plumbing.jpg",
    evidence: [
      "Water under or beside the tub",
      "Slow tub or shower drain",
      "Overflow or waste assembly leaks",
      "Diverter that will not hold",
      "Remodel requiring tub/shower rough-in",
    ],
    investigation:
      "We isolate whether the failure is valve, drain, overflow, or supply piping before opening finishes unnecessarily.",
    solution:
      "Tub and shower plumbing is repaired or re-roughed so the bathing fixture seals and drains correctly.",
  },
  {
    slug: "laundry-plumbing",
    name: "Laundry plumbing",
    summary:
      "Washer boxes, standpipes, and laundry supply lines fail in ways that flood quickly. We investigate and correct laundry plumbing.",
    image: "/images/services/laundry-plumbing.jpg",
    evidence: [
      "Leaks at washer hose connections",
      "Standpipe overflows during drain cycles",
      "Weak or no water at laundry valves",
      "Corroded laundry box fittings",
      "Relocation of laundry plumbing",
    ],
    investigation:
      "We check supply valves, drain capacity, and box condition to identify the laundry plumbing failure.",
    solution:
      "Laundry supply and drain connections are repaired or replaced so washing machines can run without water damage risk.",
  },
  {
    slug: "laundry-boxes-drain-pans",
    name: "Laundry boxes & drain pans",
    summary:
      "Outdated laundry boxes and missing drain pans leave washers unprotected. We install or replace them for safer laundry setups.",
    image: "/images/services/laundry-boxes-drain-pans.jpg",
    evidence: [
      "Leaking or seized laundry box valves",
      "No pan under a second-floor washer",
      "Corroded outlet box",
      "Drain pan with no proper drain path",
      "Code or insurance requirements for pans",
    ],
    investigation:
      "We review valve condition, box mounting, and whether a pan drain can be routed correctly for the location.",
    solution:
      "Laundry boxes and drain pans are installed so supply shutoffs work and incidental leaks have somewhere safe to go.",
  },
  {
    slug: "utility-sink-installation",
    name: "Utility-sink installation",
    summary:
      "Utility sinks need proper supply, trap, and drain routing. We install them for garages, basements, and laundry rooms.",
    image: "/images/services/utility-sink-installation.jpg",
    evidence: [
      "New utility sink ready for plumbing",
      "Missing or inadequate garage/basement sink",
      "Drain or vent needs for a deep sink",
      "Leaks at an existing utility setup",
      "Remodel adding a utility station",
    ],
    investigation:
      "We confirm supply access, drain tie-in, and trap requirements so the utility sink installs cleanly.",
    solution:
      "The utility sink is plumbed and tested for supply and drainage — ready for heavy household use.",
  },
  {
    slug: "dishwasher-installation-plumbing",
    name: "Dishwasher installation & plumbing",
    summary:
      "Dishwashers need correct supply, drain high-loop or air gap, and leak-free connections. We handle the plumbing side of the install.",
    image: "/images/services/dishwasher-installation-plumbing.jpg",
    evidence: [
      "New dishwasher requiring hookup",
      "Leaks under the kitchen sink after install",
      "Missing high-loop or air-gap drain",
      "Supply valve that will not shut off",
      "Relocation during kitchen remodel",
    ],
    investigation:
      "We verify shutoff, supply line, drain method, and electrical clearance so the dishwasher plumbing is correct before the unit is finished.",
    solution:
      "Dishwasher plumbing is connected and tested so the appliance fills, drains, and seals without leaks.",
  },
  {
    slug: "garbage-disposal-installation-replacement",
    name: "Garbage disposal installation & replacement",
    summary:
      "Humming, leaking, or seized disposals are replaced and wired into the drain assembly correctly.",
    image: "/images/services/garbage-disposal-installation-replacement.jpg",
    evidence: [
      "Disposal that hums but will not spin",
      "Leaks at the sink flange or dishwasher inlet",
      "Chronic clogs at the disposal",
      "Noise or vibration beyond normal operation",
      "Upgrade to a new disposal unit",
    ],
    investigation:
      "We inspect the flange seal, drain connections, and electrical reset path to separate a jam from a failed unit.",
    solution:
      "The disposal is repaired when possible or replaced and sealed so the kitchen drain assembly works quietly and cleanly.",
  },
  {
    slug: "angle-stop-replacement",
    name: "Angle-stop replacement",
    summary:
      "Under-sink and toilet shutoffs that drip or seize are replaced so you can isolate fixtures without drama.",
    image: "/images/services/angle-stop-replacement.jpg",
    evidence: [
      "Drips at angle-stop stems",
      "Valves that will not fully close",
      "Corroded multi-turn stops",
      "Leaks when a supply line is disturbed",
      "Upgrade to quarter-turn stops",
    ],
    investigation:
      "We check the stop, supply line, and fixture connection to confirm the stop is the failure — not the fixture above it.",
    solution:
      "Failed angle stops are replaced with reliable shutoffs and new supply connections as needed.",
  },
  {
    slug: "fixture-supply-line-replacement",
    name: "Fixture supply-line replacement",
    summary:
      "Aged braided or soft-copper supply lines fail without much warning. We replace them before or after they leak.",
    image: "/images/services/fixture-supply-line-replacement.jpg",
    evidence: [
      "Bulging or corroded supply lines",
      "Drips at compression or threaded ends",
      "Lines past typical service life",
      "Leaks after a fixture was moved",
      "Preventive replacement during other work",
    ],
    investigation:
      "We inspect stops, connectors, and line condition to determine the correct length and fitting style for replacement.",
    solution:
      "New supply lines are installed and leak-tested so fixtures have a secure connection from stop to inlet.",
  },
  {
    slug: "drain-repair-replacement",
    name: "Drain repair & replacement",
    summary:
      "Failed traps, corroded drain arms, and broken waste lines are repaired or replaced so fixtures drain without leaks.",
    image: "/images/services/drain-repair-replacement.jpg",
    evidence: [
      "Leaks under sinks at trap or arm",
      "Corroded metal drain assemblies",
      "Broken or separated waste fittings",
      "Odors from failed trap seals",
      "Recurring clogs at a damaged section",
    ],
    investigation:
      "We open the drain path, identify the failed fitting or run, and determine the shortest reliable repair versus replacement.",
    solution:
      "Drain assemblies are repaired or replaced and tested with water so leaks and odors stop at the source.",
  },
  {
    slug: "drain-cleaning",
    name: "Drain cleaning",
    summary:
      "Slow drains and backups leave clues. We clear the line and investigate what keeps returning after a temporary fix.",
    image: "/images/services/drain-cleaning.jpg",
    evidence: [
      "Slow drains in one or more fixtures",
      "Recurring backups after clearing",
      "Gurgling or venting symptoms",
      "Odors from drains or cleanouts",
      "History of grease, hair, or foreign material",
    ],
    investigation:
      "We look past the immediate clog to location, frequency, and what returns after a temporary clear.",
    solution:
      "Lines are cleared thoroughly. When the pattern points to a larger issue, we recommend the next investigative step.",
  },
  {
    slug: "sewer-drain-camera-inspections",
    name: "Sewer / drain camera inspections",
    summary:
      "When the cause is underground or inside the line, a camera inspection shows the evidence — offsets, roots, scale, or collapse.",
    image: "/images/services/sewer-drain-camera-inspections.jpg",
    evidence: [
      "Recurring main-line backups",
      "Suspected roots or bellies",
      "Unexplained slow drainage across fixtures",
      "Pre-purchase or pre-remodel line checks",
      "Prior clears that never last",
    ],
    investigation:
      "We run the camera through the accessible line, document conditions, and locate defects relative to cleanouts and the property.",
    solution:
      "You receive clear findings — what the camera showed and what repair or cleaning path makes sense next.",
  },
  {
    slug: "hydro-jetting",
    name: "Hydro jetting",
    summary:
      "Grease, scale, and heavy buildup often need high-pressure water jetting beyond a standard cable clear.",
    image: "/images/services/hydro-jetting.jpg",
    evidence: [
      "Grease-laden kitchen lines",
      "Scale restricting older drains",
      "Recurring clogs after snaking",
      "Camera evidence of heavy buildup",
      "Commercial-style grease history in a home line",
    ],
    investigation:
      "We confirm the line can accept jetting, review camera or clog history, and select the right approach for the material and diameter.",
    solution:
      "Hydro jetting clears the restriction so flow is restored. Follow-up inspection confirms the line is clean when needed.",
  },
  {
    slug: "waste-and-vent-piping",
    name: "Waste and vent piping",
    summary:
      "Improper waste or vent piping causes slow drains, gurgling, and sewer odors. We correct the drainage and venting path.",
    image: "/images/services/waste-and-vent-piping.jpg",
    evidence: [
      "Gurgling when fixtures drain",
      "Trap seals that break and allow odors",
      "Slow drains with clear local traps",
      "Remodel uncovering incorrect venting",
      "Inspection flags on waste or vent work",
    ],
    investigation:
      "We review fixture grouping, trap arms, and vent paths to find where the waste-and-vent system fails.",
    solution:
      "Waste and vent piping is corrected so fixtures drain quietly, traps hold, and odors stop.",
  },
  {
    slug: "plumbing-vent-alterations",
    name: "Plumbing vent alterations",
    summary:
      "Roof vent moves, island vents, and remodel-driven vent changes must be designed so the drainage system still breathes correctly.",
    image: "/images/services/plumbing-vent-alterations.jpg",
    evidence: [
      "Remodel requiring vent relocation",
      "Island sink without a proper vent path",
      "Roof penetrations that need correction",
      "Gurgling after prior vent alterations",
      "Permit notes on venting",
    ],
    investigation:
      "We evaluate existing vents, fixture loads, and available routes before altering or adding vent piping.",
    solution:
      "Vent alterations are completed so every affected fixture remains properly vented and code-ready.",
  },
  {
    slug: "plumbing-remodels",
    name: "Plumbing remodels",
    summary:
      "Full plumbing remodels need rough-in planning, fixture coordination, and finishes that close cleanly. We handle the plumbing file end to end.",
    image: "/images/services/plumbing-remodels.jpg",
    evidence: [
      "Kitchen or bath remodel in progress",
      "Fixture layout changes requiring new rough-in",
      "Outdated plumbing uncovered during demo",
      "Permit-driven remodel plumbing scope",
      "Coordination with other trades",
    ],
    investigation:
      "We review plans, existing conditions, and fixture selections to build a remodel plumbing scope that fits the home and the schedule.",
    solution:
      "Rough-in through trim is completed so the remodeled spaces have reliable supply, drain, and fixture connections.",
  },
  {
    slug: "kitchen-remodel-plumbing",
    name: "Kitchen remodel plumbing",
    summary:
      "Island sinks, dishwasher moves, pot fillers, and new layouts need kitchen remodel plumbing planned before cabinets close.",
    image: "/images/services/kitchen-remodel-plumbing.jpg",
    evidence: [
      "Sink or dishwasher relocation",
      "Island plumbing requirements",
      "New appliance water lines",
      "Outdated kitchen drains uncovered in demo",
      "Finish schedule needing plumbing trim",
    ],
    investigation:
      "We map supply, drain, and vent needs against the new kitchen layout so rough-in happens in the right places the first time.",
    solution:
      "Kitchen remodel plumbing is roughed and trimmed so every appliance and sink connection is ready when the room is finished.",
  },
  {
    slug: "bathroom-remodel-plumbing",
    name: "Bathroom remodel plumbing",
    summary:
      "Moved toilets, new showers, and double vanities require bathroom remodel plumbing that is laid out and finished correctly.",
    image: "/images/services/bathroom-remodel-plumbing.jpg",
    evidence: [
      "Toilet or shower relocation",
      "New vanity or tub rough-in",
      "Valve upgrades during remodel",
      "Floor structure issues affecting drains",
      "Permit scope for bathroom plumbing",
    ],
    investigation:
      "We confirm drain elevations, supply routes, and valve locations against the remodel plan before walls close.",
    solution:
      "Bathroom remodel plumbing is completed from rough-in through fixture set so the finished bath works as designed.",
  },
  {
    slug: "natural-gas-line-installation-repair",
    name: "Natural-gas line installation & repair",
    summary:
      "New gas runs and repairs to existing lines are sized, routed, and tested to meet the load and the jurisdiction’s requirements.",
    image: "/images/services/natural-gas-line-installation-repair.jpg",
    evidence: [
      "New appliance requiring gas supply",
      "Suspected leak on an existing gas line",
      "Undersized piping for the connected load",
      "Corrosion or damage on gas piping",
      "Relocation tied to remodel work",
    ],
    investigation:
      "We review load, routing, materials, and shutoffs so gas work is sized and installed for the job at hand.",
    solution:
      "Gas lines are installed or repaired, then tested, so appliances have a safe, correct fuel supply.",
  },
  {
    slug: "gas-appliance-connections",
    name: "Gas appliance connections",
    summary:
      "Water heaters, dryers, ranges, and other gas appliances need correct connectors, shutoffs, and leak-tested connections.",
    image: "/images/services/gas-appliance-connections.jpg",
    evidence: [
      "New gas appliance ready for hookup",
      "Flexible connector past service life",
      "Missing or improper shutoff at the appliance",
      "Odor after a prior connection",
      "Swap-out during replacement work",
    ],
    investigation:
      "We verify appliance rating, shutoff location, and connector type before making the final connection.",
    solution:
      "The appliance is connected, secured, and leak-tested so it is ready for safe operation.",
  },
  {
    slug: "cooktop-range-gas-connections",
    name: "Cooktop / range gas connections",
    summary:
      "Cooktops and ranges need properly sized gas supply, shutoff access, and a clean connection inside the cabinet or behind the unit.",
    image: "/images/services/cooktop-range-gas-connections.jpg",
    evidence: [
      "New cooktop or range installation",
      "Relocation of kitchen gas for a remodel",
      "Inadequate shutoff access",
      "Connector or fitting concerns",
      "Conversion or upgrade of cooking appliances",
    ],
    investigation:
      "We confirm gas capacity, shutoff placement, and clearances so the cooktop or range connection is correct before the kitchen is finished.",
    solution:
      "Cooktop and range gas connections are completed and tested for a clean, code-ready kitchen fuel supply.",
  },
  {
    slug: "hydronic-heating-plumbing",
    name: "Hydronic heating plumbing",
    summary:
      "Boilers and hydronic loops depend on correct piping, pumps, and valves. We investigate and repair the plumbing side of hydronic heat.",
    image: "/images/services/hydronic-heating-plumbing.jpg",
    evidence: [
      "Cold zones on a hydronic system",
      "Leaks at boilers, pumps, or manifolds",
      "Air-bound loops or noisy circulation",
      "Failed zone valves or circulators",
      "Pressure problems on a closed hydronic system",
    ],
    investigation:
      "We inspect circulation, valves, expansion, and piping to separate a plumbing failure from a control or heat-source issue.",
    solution:
      "Hydronic plumbing repairs restore circulation and sealing so heat distribution works as designed.",
  },
  {
    slug: "radiant-floor-heating-plumbing",
    name: "Radiant-floor heating plumbing",
    summary:
      "Radiant manifolds, loops, and supply piping need careful diagnosis when floors stay cold or loops leak.",
    image: "/images/services/radiant-floor-heating-plumbing.jpg",
    evidence: [
      "Cold floor zones",
      "Leaks at manifolds or loop connections",
      "Imbalanced loop flow",
      "Air in radiant circuits",
      "Repairs needed after flooring work",
    ],
    investigation:
      "We evaluate manifold valves, loop integrity, and supply temperatures to locate the radiant plumbing failure.",
    solution:
      "Radiant loops and manifolds are repaired, purged, and balanced so floor heat returns evenly.",
  },
  {
    slug: "boiler-related-plumbing",
    name: "Boiler-related plumbing",
    summary:
      "Near-boiler piping, feeds, relief valves, and closely related connections are investigated when the hydronic plant misbehaves.",
    image: "/images/services/boiler-related-plumbing.jpg",
    evidence: [
      "Leaks at near-boiler piping",
      "Relief valve discharge",
      "Feed-water or pressure issues",
      "Failed isolation or purge valves",
      "Corrosion on boiler connections",
    ],
    investigation:
      "We focus on the plumbing connected to the boiler — valves, feeds, expansion, and relief path — to find what failed.",
    solution:
      "Boiler-related plumbing is repaired or replaced so the plant can operate safely and hold pressure correctly.",
  },
  {
    slug: "backflow-dcva-installation-replacement",
    name: "Backflow / DCVA installation & replacement",
    summary:
      "Backflow preventers and DCVAs protect the potable supply. We install, replace, and support testing requirements for these devices.",
    image: "/images/services/backflow-dcva-installation-replacement.jpg",
    evidence: [
      "Failed or outdated backflow assembly",
      "Irrigation or boiler feed requiring protection",
      "Inspection or test failure notices",
      "Leaking DCVA or RPZ devices",
      "New connection that needs backflow protection",
    ],
    investigation:
      "We confirm the hazard type, device location, and jurisdiction requirements before selecting and installing the correct assembly.",
    solution:
      "Backflow devices are installed or replaced correctly so the potable system stays protected and ready for testing.",
  },
  {
    slug: "plumbing-inspections-troubleshooting",
    name: "Plumbing inspections & troubleshooting",
    summary:
      "When something feels wrong but the cause is unclear, we inspect the system, gather evidence, and explain what we find.",
    image: "/images/services/plumbing-inspections-troubleshooting.jpg",
    evidence: [
      "Unexplained noises, odors, or performance changes",
      "Pre-purchase or pre-remodel plumbing concerns",
      "Symptoms that do not match a single fixture",
      "Prior work that never fully resolved the issue",
      "Need for a clear written assessment",
    ],
    investigation:
      "We walk the system methodically — supply, drain, fixtures, and related equipment — and document what the evidence shows.",
    solution:
      "You leave with a clear diagnosis and recommended next steps, whether that is a simple repair or a larger scope of work.",
  },
  {
    slug: "permit-related-plumbing-work",
    name: "Permit-related plumbing work",
    summary:
      "When permits and inspections are part of the job, we complete the plumbing scope so the work is ready for the inspector.",
    image: "/images/services/permit-related-plumbing-work.jpg",
    evidence: [
      "Permit already pulled for plumbing work",
      "Inspection corrections to address",
      "Remodel requiring permitted rough-in",
      "Sale or insurance contingencies tied to permits",
      "Scope that must meet current requirements",
    ],
    investigation:
      "We review the permitted scope, what was flagged, and what the jurisdiction expects before work begins.",
    solution:
      "Permit-related plumbing is completed and left ready for inspection so the file can close with the city — and with you.",
  },
];
