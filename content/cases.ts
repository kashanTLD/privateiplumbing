import type { CaseFile, RecentCase } from "@/lib/types";

const author = "Private I Plumbing LLC";

/** Sample dossier for the layout. Replace with a completed job before treating it as a real case. */
export const featuredCase: CaseFile = {
  number: "04",
  title: "The Case of the Water Where It Shouldn't Be",
  service: "Water heater",
  case: "The customer found water on the floor beside a tank that was still making hot water.",
  evidence: [
    "Corrosion at the base of the tank",
    "Age past a typical service life",
    "Moisture limited to the heater closet",
  ],
  investigation:
    "Private I Plumbing traced the water to the tank itself, not a supply line or a drain.",
  solution:
    "The failed water heater was replaced, and the connections were redone correctly.",
  placeholder: true,
};

/** Expand with completed jobs. Featured case is included for a single-file layout. */
export const cases: CaseFile[] = [featuredCase];

/** Card-file entries for the Recent Cases index. Newest first. */
export const recentCases: RecentCase[] = [
  {
    slug: "drain-cleaning-solutions-for-redmond-wa-homeowners",
    title: "Drain Cleaning Solutions for Redmond, WA Homeowners",
    summary:
      "Get expert drain cleaning to remove clogs & buildup. Trust Private I Plumbing for effective solutions. Contact us today!",
    date: "October 2, 2026",
    author,
    lede: "Drain cleaning in Redmond, WA removes clogs and buildup from sinks, tubs, showers, and main lines to restore proper drainage and prevent water backups throughout your home.",
    sections: [
      {
        heading: "What Causes Drains to Clog Over Time?",
        paragraphs: [
          "Drains clog when hair, soap scum, grease, food particles, and mineral deposits accumulate inside pipes, narrowing the passage until water can no longer flow freely.",
          "Bathroom sinks collect hair and toothpaste residue. Kitchen drains trap cooking oils and food scraps that harden as they cool.",
          "Soap combines with minerals in your water to form a sticky film on pipe walls. Over months or years, this film thickens and catches debris, creating a slow drain or total blockage.",
        ],
      },
      {
        heading: "Do Chemical Drain Cleaners Really Work?",
        paragraphs: [
          "Chemical cleaners dissolve organic clogs temporarily but can corrode older pipes, harm septic systems, and fail against hair or grease buildup lodged deep in the line.",
          "Store-bought liquids generate heat to break down clogs. That heat can weaken plastic drain fittings and eat away at older metal pipes, leading to leaks down the road.",
          "Most chemicals only clear the top layer of a clog. Water flows for a few days, then the blockage returns because the root cause remains untouched. Homeowners dealing with broader plumbing concerns can explore residential plumbing services in Redmond, WA for whole-system inspections and pipe upgrades.",
        ],
      },
      {
        heading: "How Does Professional Drain Cleaning Differ?",
        paragraphs: [
          "Professional cleaning uses motorized augers and hydro-jetting to physically remove clogs, scrub pipe walls, and identify underlying issues like root intrusion or broken lines.",
          "A plumber's snake reaches deep into the drain to break up or pull out hair, grease, and debris. For stubborn blockages, hydro-jetting blasts high-pressure water through the pipe to scour away buildup.",
          "Camera inspections reveal exactly where the clog sits and whether tree roots or a collapsed section of pipe is causing repeated problems. This information guides long-term solutions instead of quick fixes.",
        ],
      },
      {
        heading: "How Do Redmond's Frequent Rains Affect Drain Performance?",
        paragraphs: [
          "Redmond's heavy rainfall saturates soil and raises groundwater levels, which can infiltrate cracked sewer lines and flood drains with silt, leaves, and debris that accelerate clogging.",
          "When water tables rise, older clay or concrete sewer laterals let groundwater seep in through cracks and joints. That extra volume brings soil particles that settle inside the pipe.",
          "Tree roots grow toward moisture, especially during wet seasons. Once roots find a crack, they expand inside the line and catch passing debris, creating a blockage that worsens over time.",
          "Private I Plumbing LLC uses professional tools to clear clogs thoroughly and inspect lines for damage, drawing on over 15 years of field experience to prevent recurring issues. For fixture-related drainage concerns, [plumbing fixture repairs and replacements in Redmond, WA](/areas/faucet-installation-replacement-service-in-redmond-wa) ensure proper trap and drain connections.",
        ],
      },
    ],
    closing:
      "Explore reliable drain cleaning by calling Private I Plumbing LLC at 425-220-9489 and keep your Redmond home flowing smoothly every season.",
  },
  {
    slug: "what-to-do-when-you-need-emergency-plumbing-in-bothell-wa",
    title: "What to Do When You Need Emergency Plumbing in Bothell, WA",
    summary:
      "Burst pipe, major backup, or failed water heater in Bothell? Here's exactly what to do before the plumber arrives — and what to expect when they get there",
    date: "September 9, 2026",
    author,
    lede: "When water is running somewhere it should not, every minute counts — and in Bothell, where many neighborhoods have older pipe systems and tree-lined lots with roots near sewer lines, a small problem can become a big one fast. This post walks you through exactly what to do from the moment you notice the problem to the moment it gets fixed.",
    sections: [
      {
        heading: "Is This Actually a Plumbing Emergency?",
        paragraphs: [
          "A true plumbing emergency involves active water flow you cannot stop, sewage reaching living areas, or a failure that threatens your home's structure or safety — not every drip or slow drain rises to that level.",
          "Call for emergency service right away if you have a burst or ruptured pipe with water still flowing, a sewage backup reaching your floors, a complete drain failure across multiple fixtures, or a water heater that is actively leaking and flooding your utility space. A toilet or supply line that will not shut off also qualifies.",
          "A single slow drain, a dripping faucet that is not causing damage, or a running toilet with no overflow can usually wait until regular business hours. Knowing the difference saves you stress and lets you make a clear-headed decision about next steps.",
        ],
      },
      {
        heading: "What to Do Before the Plumber Arrives",
        paragraphs: [
          "Taking a few steps right now limits how much damage spreads and helps the plumber work faster once on-site — less cleanup means more time solving the actual problem.",
          "**Shut off the water.** Find the shutoff valve closest to the problem first. If you cannot isolate it, go to the main shutoff for the house.",
          "**Cut power to affected areas** if water is near any electrical panel, outlet, or appliance.",
          "**Take photos and short videos** of the damage before anything is moved or cleaned — your insurance claim will depend on this documentation.",
          "**Clear a path** to the problem area so the plumber can move quickly on arrival.",
          "**Note when the problem started** and what happened just before it — a gurgling sound, a pressure change, a recent repair. That context speeds up diagnosis.",
          "**Do not attempt DIY repairs on pressurized lines.** A temporary fix that fails can make the damage worse and complicate the professional repair.",
        ],
      },
      {
        heading: "Common Emergency Scenarios in Bothell Homes",
        paragraphs: [
          "Bothell's mix of older construction, cold-weather snaps, and mature tree canopy creates a specific set of plumbing risks that come up repeatedly.",
          "Burst pipe. Galvanized and older copper lines in Bothell homes from the 1970s and 1980s become brittle over time. A cold snap — even a mild one — can push a weakened line past its limit. Immediate shutoff is critical because water can spread into wall cavities within minutes, turning a pipe repair into a drywall job too.",
          "Severe drain backup. When a backup hits multiple fixtures at once, the problem is almost always in the main sewer line, not a single clog. Bothell's older tree-lined streets mean root intrusion is a real and common cause — roots seek out small cracks in aging clay or cast-iron sewer pipes and grow in over time. A full main-line blockage needs professional [drain cleaning](/areas/drain-cleaning-service-in-bothell-wa) equipment, not a store-bought snake.",
          "Failed water heater. A tank that ruptures does two things at once: floods your utility space and leaves you without hot water. The emergency visit often includes an assessment of whether [water heater repair](/areas/water-heater-repair-replacement-service-in-bothell-wa) is the right path or whether [water heater replacement](/areas/water-heater-repair-replacement-service-in-bothell-wa) makes more sense given the unit's age and condition.",
          "Fixture failure. A cracked supply line behind a toilet or a stuck fill valve can release a surprising volume of water in a short time. These repairs are typically handled in the same visit once the source is identified.",
          "Fall and back-to-school timing. Households run harder in fall — more laundry, more showers, more cooking, more toilet use. That increased load often surfaces problems that sat quiet all summer. Drain systems and water heaters are especially vulnerable at this seasonal transition.",
        ],
      },
      {
        heading: "What to Expect When the Plumber Arrives",
        paragraphs: [
          "A professional emergency visit starts with a walk-through of the affected area, not immediate tool work — understanding where the problem originated matters more than speed in the first few minutes.",
          "After the walk-through, you get a diagnosis and a clear explanation of what is needed and why before any work begins. Many emergency visits resolve more than one issue in the same appointment: a main-line backup often gets followed by a thorough drain cleaning, and a failed supply line may lead to a fixture swap on the spot. You can see examples of how that plays out in [recent cases](/recent-cases) handled across the area.",
        ],
      },
      {
        heading: "How Emergency Calls Connect to Your Home's Bigger Plumbing Picture",
        paragraphs: [
          "Many emergencies are not isolated events — they reveal something that has been building for a while.",
          "A burst pipe in an older home often points to a broader pipe condition issue worth evaluating while the plumber is already there. A recurring drain backup that finally became a full blockage suggests the main line may need more than a one-time clearing. A water heater that failed may have been showing warning signs — sediment buildup, inconsistent heating — that went unnoticed. If the emergency conversation turns toward 'maybe it is time to update some of this,' a discussion about [remodel plumbing](/areas/plumbing-remodels-service-in-bothell-wa) can start right there, when the full picture of your system is already in front of you.",
        ],
      },
      {
        heading: "Will an Emergency Call Cost More?",
        paragraphs: [
          "Emergency plumbing service does typically carry different pricing than a scheduled appointment — that is honest and worth knowing upfront.",
          "What is also worth knowing: the cost of water damage, mold remediation, or structural repair from a problem left unaddressed almost always exceeds the cost of the emergency call. Getting an accurate assessment fast is the financially responsible move, not a reactive one. Transparent pricing before work begins lets you make that decision clearly.",
          "Handling a plumbing emergency well comes down to acting quickly on shutoff, documenting what happened, and getting a professional on-site who can diagnose the source — not just stop the visible symptom. When those steps happen in order, the damage stays limited and the repair stays focused.",
        ],
      },
    ],
    closing:
      "[Schedule your emergency visit](/contact) or explore what Private I Plumbing LLC handles for [Bothell homeowners](/areas/emergency-plumbing-repairs-service-in-bothell-wa) before the next problem catches you off guard.",
  },
  {
    slug: "choosing-plumbing-fixture-repairs-and-replacements-in-kirkland-wa",
    title: "Choosing Plumbing Fixture Repairs and Replacements in Kirkland, WA",
    summary:
      "Learn when to repair vs. replace plumbing fixtures. Contact Private I Plumbing today!",
    date: "September 2, 2026",
    author,
    lede: "Plumbing fixture repairs and replacements in Kirkland, WA restore proper function by fixing leaks, low pressure, and worn parts or installing new toilets, faucets, and components when repair isn't enough.",
    sections: [
      {
        heading: "When Is Repair More Cost-Effective Than Replacement?",
        paragraphs: [
          "Repair works best when the fixture is less than ten years old, only one component is broken, and replacement parts are readily available at reasonable cost.",
          "A dripping faucet often needs just a new cartridge or O-ring. Swapping these parts takes less than an hour and costs a fraction of a full fixture replacement.",
          "Toilets with cracked tanks or bowls must be replaced, but a worn flapper, fill valve, or flush handle can be fixed quickly. Identifying the exact part saves money and keeps your bathroom running smoothly.",
        ],
      },
      {
        heading: "Which Fixture Problems Signal It's Time to Replace?",
        paragraphs: [
          "Persistent leaks after multiple repairs, visible cracks in porcelain or metal, outdated low-efficiency models, and corroded finishes all indicate replacement will deliver better long-term value.",
          "If your kitchen faucet drips no matter how many times you change the cartridge, internal corrosion may have damaged the valve body. At that point, a new faucet costs less than repeated service calls.",
          "Old toilets use three to seven gallons per flush, while modern WaterSense models use 1.28 gallons or less. Replacing an older toilet cuts your water bill and qualifies for utility rebates in many areas. Homeowners planning larger projects can pair fixture work with [remodel plumbing services in Kirkland, WA](/areas/plumbing-remodels-service-in-kirkland-wa) to reroute supply lines and upgrade drain configurations.",
        ],
      },
      {
        heading: "How Do You Match New Fixtures to Existing Plumbing?",
        paragraphs: [
          "Measure hole spacing on sinks and tubs, check supply line locations, confirm drain size and position, and verify water pressure to ensure new fixtures fit without major pipe modifications.",
          "Faucets come in single-hole, centerset, and widespread configurations. Choosing the wrong type means drilling new holes in your countertop or vanity.",
          "Toilet rough-in distance from the wall to the drain center is typically twelve inches, but some older homes use ten or fourteen inches. Measure before you buy to avoid a mismatch.",
          "Low water pressure may require a pressure-boosting valve or aerator adjustments. High pressure can damage washers and seals, so consider installing a pressure regulator if readings exceed eighty psi.",
        ],
      },
      {
        heading: "How Does Kirkland's Lake Washington Shoreline Affect Indoor Fixtures?",
        paragraphs: [
          "Homes near Lake Washington experience higher indoor humidity, which accelerates mineral deposits on faucet aerators and showerheads, making regular cleaning or replacement more important for consistent flow.",
          "Moisture in the air combines with dissolved minerals in your water supply. Over time, white scale builds up on aerator screens and reduces flow to a trickle.",
          "Soaking aerators in vinegar every few months dissolves buildup and restores pressure. If corrosion has set in, replacing the aerator is a quick fix that improves water delivery instantly.",
          "Private I Plumbing LLC repairs and replaces toilets, bathroom faucets, and kitchen faucets with over 15 years of experience across all common fixture brands. For complete fixture upgrades, [plumbing fixture replacements in Kirkland, WA](/areas/faucet-installation-replacement-service-in-kirkland-wa) offer new installations that improve both function and appearance.",
        ],
      },
    ],
    closing:
      "Request fixture repair or replacement service from Private I Plumbing LLC at 425-220-9489 and restore reliable performance to every faucet and toilet in your Kirkland home.",
  },
  {
    slug: "what-to-expect-from-remodel-plumbing-in-everett-wa",
    title: "What to Expect from Remodel Plumbing in Everett, WA",
    summary:
      "Get essential tips for remodel plumbing in Everett. Learn about planning, code compliance, & material choices. Contact Private I Plumbing today!",
    date: "August 3, 2026",
    author,
    lede: "Remodel plumbing in Everett, WA covers rerouting water and drain lines, installing upgraded fixtures, and ensuring all work meets current code to support your new kitchen or bathroom design.",
    sections: [
      {
        heading: "How Early Should Plumbing Be Planned in a Remodel?",
        paragraphs: [
          "Plumbing should be planned during the design phase, before walls are opened or cabinets ordered, so fixture locations and pipe routes align with your final layout.",
          "Moving a sink or toilet changes drain and supply line paths. If you wait until framing is complete, you may need to cut additional studs or joists, which adds cost and delays.",
          "Share your floor plan with your plumber early. They can identify potential conflicts with existing plumbing and suggest adjustments that save time during construction.",
        ],
      },
      {
        heading: "Can Older Homes Support Modern Fixture Upgrades?",
        paragraphs: [
          "Older homes can support modern fixtures, but you may need to upgrade supply lines, increase drain sizes, or add shutoff valves to handle higher flow rates and code requirements.",
          "Vintage plumbing often uses smaller pipes that restrict water pressure. Installing a high-flow shower or a pot-filler faucet might require running new half-inch or three-quarter-inch lines.",
          "Drain sizing matters too. A large soaking tub or a double-basin sink drains faster with properly sized waste pipes that prevent slow drainage and backups. For homes needing fixture swaps alongside remodel work, [plumbing fixture replacements in Everett, WA](/areas/faucet-installation-replacement-service-in-everett-wa) ensure new installations match updated plumbing capacity.",
        ],
      },
      {
        heading: "What Code Changes Affect Remodel Plumbing?",
        paragraphs: [
          "Current code in Everett requires water-saving fixtures, proper venting for all drains, accessible shutoff valves, and cross-connection prevention to protect drinking water quality.",
          "Low-flow toilets and faucets reduce water use without sacrificing performance. Most new fixtures already meet WaterSense standards, so you'll comply automatically when you upgrade.",
          "Every drain needs a vent to allow air into the system and prevent siphoning. Your plumber will ensure vent pipes extend above the roofline and tie into the main stack correctly.",
          "Shutoff valves must be reachable without removing cabinets or panels. This simple requirement makes future repairs faster and less invasive.",
        ],
      },
      {
        heading: "How Does Everett's Proximity to the Sound Influence Plumbing Choices?",
        paragraphs: [
          "Everett's coastal moisture and salt air accelerate corrosion on exposed pipes and fixtures, making stainless steel and PEX better choices than galvanized steel for long-term durability.",
          "Humidity from Puget Sound can cause metal fittings to rust faster, especially in crawl spaces and unheated areas. PEX resists corrosion and handles freeze-thaw cycles better than rigid copper.",
          "If your remodel includes outdoor fixtures or a utility sink in the garage, choose materials rated for damp environments. Stainless steel or brass fittings hold up longer near the water.",
          "Private I Plumbing LLC has coordinated remodels of all sizes since starting in the trade in 2004, ensuring plumbing upgrades are completed to code and built for lasting performance. Homeowners tackling full kitchen or bath updates can also explore [residential plumbing services in Everett, WA](/areas/plumbing-remodels-service-in-everett-wa) for whole-system inspections and pipe replacements.",
        ],
      },
    ],
    closing:
      "Start your remodel plumbing project with Private I Plumbing LLC by calling 425-220-9489 and ensure every pipe and fixture supports your new Everett home design.",
  },
  {
    slug: "key-steps-in-water-heater-replacement-for-bellevue-wa-homes",
    title: "Key Steps in Water Heater Replacement for Bellevue, WA Homes",
    summary:
      "Learn key steps for water heater replacement. Explore tank vs tankless options & ensure code compliance. Contact Private I Plumbing for expert help!",
    date: "July 4, 2026",
    author,
    lede: "Water heater replacement in Bellevue, WA involves selecting the right system for your home size, removing the old unit safely, and installing new equipment to current code for reliable hot water.",
    sections: [
      {
        heading: "How Do You Choose Between Tank and Tankless Systems?",
        paragraphs: [
          "Tank systems store hot water for immediate use and cost less upfront, while tankless heaters provide endless hot water on demand but require higher initial investment and sometimes electrical upgrades.",
          "A traditional tank heater works well for families with predictable hot water patterns. You get a reservoir of heated water ready whenever you turn on a faucet or start the dishwasher.",
          "Tankless models heat water only when you need it, which cuts standby energy loss. They also take up less space, making them ideal for smaller utility rooms or closet installations.",
          "Consider your household size and peak usage times. A large family running multiple showers at once may need a high-capacity tank or a larger tankless unit with sufficient flow rate.",
        ],
      },
      {
        heading: "Which Fuel Type Offers Better Efficiency?",
        paragraphs: [
          "Gas water heaters heat faster and often cost less to operate in areas with low natural gas rates, while electric models are simpler to install and maintain with no venting requirements.",
          "Natural gas units recover hot water more quickly, so you're less likely to run out during back-to-back showers. They do require proper venting to expel combustion gases safely.",
          "Electric heaters plug into your existing electrical panel and don't need a flue or chimney. Hybrid electric models use a heat pump to pull warmth from surrounding air, boosting efficiency even further. For homes planning broader updates, [remodel plumbing services in Bellevue, WA](/areas/plumbing-remodels-service-in-bellevue-wa) can reroute lines and upgrade supply piping during the same project.",
        ],
      },
      {
        heading: "What Does Code-Compliant Installation Include?",
        paragraphs: [
          "Code-compliant installation means proper venting, earthquake straps, expansion tanks, pressure relief valves, and clearances that meet local building and safety standards in Bellevue.",
          "Earthquake straps secure the tank to wall studs so it won't tip during seismic activity. Expansion tanks absorb pressure changes in closed plumbing systems, protecting pipes and fixtures from stress.",
          "Pressure relief valves vent excess heat and pressure to prevent tank rupture. Your plumber will install a discharge pipe that runs safely to a drain or exterior location.",
        ],
      },
      {
        heading: "How Do Bellevue's Building Codes Address Energy Efficiency?",
        paragraphs: [
          "Bellevue follows Washington State energy codes requiring high-efficiency water heaters and proper insulation on hot water lines to reduce heat loss and lower utility bills over time.",
          "New installations must meet minimum energy factor ratings. Tankless and hybrid models often exceed these thresholds, qualifying for utility rebates that offset upfront costs.",
          "Insulating the first few feet of hot and cold pipes minimizes standby loss. This simple step keeps water hotter longer and reduces the workload on your heater.",
          "Private I Plumbing LLC is a registered Bradford White dealer and installs Rheem, A. O. Smith, Rinnai, and Navien systems with over 15 years of hands-on experience. If you're upgrading fixtures at the same time, [plumbing fixture replacements in Bellevue, WA](/areas/faucet-installation-replacement-service-in-bellevue-wa) ensure new faucets and appliances match your updated water heating capacity.",
        ],
      },
    ],
    closing:
      "Plan your water heater replacement by calling Private I Plumbing LLC at 425-220-9489 and experience efficient, code-compliant installation that serves your Bellevue home for years.",
  },
  {
    slug: "how-water-heater-repair-works-for-seattle-wa-homeowners",
    title: "How Water Heater Repair Works for Seattle, WA Homeowners",
    summary:
      "Get expert water heater repair for Seattle homeowners. We diagnose issues & ensure efficient hot water. Contact us for service today!",
    date: "June 4, 2026",
    author,
    lede: "Water heater repair in Seattle, WA involves diagnosing issues in electric, gas, tankless, power vent, direct vent, and hybrid systems to restore consistent hot water and prevent costly replacements.",
    sections: [
      {
        heading: "What Causes a Water Heater to Stop Heating?",
        paragraphs: [
          "Loss of hot water usually stems from a failed heating element, faulty thermostat, sediment buildup, or a pilot light that won't stay lit in gas models.",
          "Electric units rely on upper and lower heating elements that wear out over time. When one element fails, you might get lukewarm water or none at all.",
          "Gas water heaters depend on a working pilot or electronic ignition. If the flame won't ignite, check for a clogged burner or a malfunctioning thermocouple that shuts off gas flow for safety.",
          "Sediment collects at the bottom of the tank and insulates water from the heat source. Flushing the tank annually keeps heating efficient and extends the unit's life.",
        ],
      },
      {
        heading: "Can Tankless Systems Experience the Same Problems?",
        paragraphs: [
          "Tankless water heaters can suffer from mineral scale, ignition errors, and flow sensor failures that interrupt hot water delivery or reduce output temperature.",
          "Hard water in Seattle leaves calcium deposits inside the heat exchanger. Over time, scale restricts water flow and forces the unit to work harder, which drives up energy costs.",
          "Ignition errors appear as error codes on the display panel. These often trace back to gas valve issues, venting blockages, or electrical connection problems. If your system also needs broader plumbing attention, [residential plumbing services in Seattle, WA](/areas/plumbing-remodels-service-in-seattle-wa) can address supply lines and pressure regulators at the same time.",
        ],
      },
      {
        heading: "When Should You Repair Instead of Replace?",
        paragraphs: [
          "Repair makes sense when the unit is under ten years old, the fix costs less than half the price of replacement, and the tank shows no signs of corrosion or leaks.",
          "A simple thermostat swap or element replacement can add several more years to a well-maintained heater. Replacing a pressure relief valve or anode rod is routine maintenance that prevents larger failures.",
          "If rust appears in the hot water or you see moisture around the base, the tank may be corroding from the inside. At that point, replacement becomes the safer long-term choice.",
        ],
      },
      {
        heading: "How Does Seattle's Water Quality Impact Heater Longevity?",
        paragraphs: [
          "Seattle's relatively soft water reduces mineral buildup compared to harder regions, but sediment from older city mains can still accumulate and shorten heater lifespan if not flushed regularly.",
          "Even low-mineral water carries particles that settle at the bottom of your tank. Annual flushing clears debris before it hardens into a thick layer that blocks heat transfer.",
          "If you live in an area with aging infrastructure, consider installing a sediment filter at the water heater inlet. This simple step protects heating elements and extends time between service calls.",
          "Private I Plumbing LLC works with Rheem, A. O. Smith, Rinnai, Navien, and Bradford White systems, bringing over 15 years of troubleshooting experience to every repair. For homeowners planning fixture upgrades, [plumbing fixture replacements in Seattle, WA](/areas/faucet-installation-replacement-service-in-seattle-wa) ensure new faucets and appliances match your water pressure and layout.",
        ],
      },
    ],
    closing:
      "Connect with Private I Plumbing LLC at 425-220-9489 to restore hot water fast and keep your Seattle home comfortable all year.",
  },
  {
    slug: "understanding-residential-plumbing-services-in-bothell-wa",
    title: "Understanding Residential Plumbing Services in Bothell, WA",
    summary:
      "Get expert plumbing solutions for your home. From leaks to fixture upgrades, trust Private I Plumbing's experience. Contact us today!",
    date: "May 5, 2026",
    author,
    lede: "Residential plumbing in Bothell, WA includes diagnosing, repairing, and upgrading your home's pipes, valves, fixtures, and water lines to ensure everything works reliably for years to come.",
    sections: [
      {
        heading: "How Does Residential Plumbing Address Hidden Issues?",
        paragraphs: [
          "Every leak tells a story, and residential plumbing uncovers the root cause behind drips, clogs, and pressure drops before they turn into bigger problems.",
          "You might notice a slow drain or a faucet that won't stop running. These symptoms often point to worn parts, mineral buildup, or corroded pipes deep inside your walls.",
          "A plumber with over 15 years of field experience can trace problems back to their source. That means fixing what's broken and preventing the same issue from returning a few months later.",
        ],
      },
      {
        heading: "Which Plumbing Materials Are Common in Bothell Homes?",
        paragraphs: [
          "Bothell homes typically use copper, PEX, and galvanized steel piping, each requiring different repair techniques and tools to maintain water flow and pressure.",
          "Copper resists corrosion but can develop pinhole leaks over time. PEX is flexible and easier to install during remodels, while older galvanized steel may rust from the inside out.",
          "Understanding your home's plumbing material helps you plan smarter upgrades. If you're also dealing with aging water heating equipment, you might explore [water heater repair services in Bothell, WA](/areas/water-heater-repair-replacement-service-in-bothell-wa) to keep hot water flowing reliably.",
        ],
      },
      {
        heading: "What Should You Check Before Calling for Service?",
        paragraphs: [
          "Before scheduling a visit, check your main shutoff valve location, note any unusual sounds or odors, and identify which fixtures are affected.",
          "Knowing these details saves time during the first visit. Your plumber can bring the right parts and tools instead of making a second trip.",
          "Write down when the problem started and whether it happens constantly or only at certain times of day. These clues help pinpoint whether the issue is isolated or tied to your whole system.",
        ],
      },
      {
        heading: "How Do Bothell's Soil Conditions Affect Underground Pipes?",
        paragraphs: [
          "Bothell's clay-heavy soil shifts with seasonal rain, placing stress on buried water lines and sewer laterals that can lead to cracks or misalignment over time.",
          "When the ground absorbs moisture in winter and dries out in summer, pipes buried below your yard move slightly. Older pipe materials may crack at joints or develop small separations.",
          "Regular inspections catch these shifts early. A camera inspection can reveal root intrusion or soil pressure before you see water pooling in your basement.",
          "Homeowners in Bothell benefit from working with a plumber who understands local soil behavior. If you're upgrading fixtures during a kitchen or bathroom refresh, [plumbing fixture replacements in Bothell, WA](/areas/faucet-installation-replacement-service-in-bothell-wa) ensure new installations match your system's layout and pressure.",
          "Private I Plumbing LLC brings more than 15 years of hands-on experience to every residential job, from diagnosing hidden leaks to upgrading outdated systems. The company started in July 2025 with a mission to solve problems efficiently and build long-term relationships across North King and South Snohomish County.",
        ],
      },
    ],
    closing:
      "Schedule your residential plumbing consultation with Private I Plumbing LLC by calling 425-220-9489 and discover reliable service that keeps your Bothell home running smoothly year-round.",
  },
];

export function getRecentCaseBySlug(slug: string): RecentCase | undefined {
  return recentCases.find((entry) => entry.slug === slug);
}

export function getRecentCaseHref(item: Pick<RecentCase, "slug" | "href" | "sections">): string {
  if (item.sections?.length) return `/${item.slug}`;
  return item.href ?? "/recent-cases";
}

/** Next older post in the newest-first list (item after the current one). */
export function getOlderRecentCase(slug: string): RecentCase | undefined {
  const index = recentCases.findIndex((entry) => entry.slug === slug);
  if (index < 0 || index >= recentCases.length - 1) return undefined;
  return recentCases[index + 1];
}

export function getNewerRecentCase(slug: string): RecentCase | undefined {
  const index = recentCases.findIndex((entry) => entry.slug === slug);
  if (index <= 0) return undefined;
  return recentCases[index - 1];
}

export function getRecentCaseStaticParams(): { slug: string }[] {
  return recentCases
    .filter((entry) => entry.sections && entry.sections.length > 0)
    .map((entry) => ({ slug: entry.slug }));
}

export const casesSection = {
  eyebrow: "Closed files",
  title: "Recent cases",
  lede: "Actual service calls become case files — evidence, investigation, solution. Case closed.",
} as const;

export const recentCasesPage = {
  eyebrow: "Closed files",
  title: "Recent cases",
  lede: "Case notes from the field — what we investigated, what the evidence showed, and how the file closed.",
  contactEyebrow: "Open a case",
  contactTitle: "Ready to file yours?",
  contactLede: "Tell us what you are seeing. Call, text, or email — we will open the case.",
} as const;
