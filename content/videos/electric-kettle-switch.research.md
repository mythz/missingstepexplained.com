## How an Automatic Electric Kettle Knows When to Switch Off

### How an Automatic Electric Kettle Knows When to Switch Off

A common automatic electric kettle does not measure the temperature of the water with a thermometer [1][src1]. Instead, it waits for a sustained boil to push a surge of hot steam through an internal passage—typically from a vent near the lid down a channel in the handle or body—onto a small bimetallic actuator in the base [1][src1]. Heated by that steam, two bonded metals expand at different rates and snap abruptly into a reversed shape, driving a mechanical plunger or lever that latches the electrical contacts open and cuts power to the heating element [1][src1].

Because this mechanism responds to steam released at the boil rather than a probe sitting in the water, it is not thrown off by mineral scale insulating a water sensor—though heavy scale can still clog a narrow steam tube—and it naturally adapts when lower ambient air pressure lowers water's boiling point [1][src1]. At the same time, it depends on a closed lid to trap and funnel vapor [10][src10], and it operates separately from the kettle's boil-dry cutout—a backup thermal protector designed to disconnect power if the appliance is switched on with too little water [6][src6].

#### From Rolling Boil to Open Contacts: The Mechanical Sequence

When you press a standard kettle's power switch down, spring-loaded electrical contacts close and send mains current through a resistive heating element—either a sealed tubular loop immersed directly in the water or, in most modern cordless designs, a heater brazed beneath the stainless-steel floor plate [1][src1]. As water warms on the hot floor, small vapor bubbles form and collapse in the cooler liquid above, producing the familiar rising roar [15][src15]. Once the liquid reaches its local boiling point, vapor bubbles grow throughout the water and steam production surges sharply [1][src1].

Original patents and manufacturer technical disclosures document five mechanical stages from that rolling boil to the click of the switch:

1. **Steam capture and baffling:** Rather than letting all vapor drift harmlessly out of the spout or rim, the upper vessel uses internal baffling—described in Strix Group technical documentation as an internal face that restricts steam loss out of the kettle during a boil—while keeping ordinary warm air rising off pre-boiling water away from the sensor [6][src6].
2. **Guided travel through the steam passage:** Steam enters a vent near the top of the jug and travels downward through a dedicated internal conduit—such as the pipe leading into chamber `50` in Russell Hobbs patent `GB1408388A` [6][src6], the downward steam tube illustrated in Figure 3 (item 2) of an Equity Development analyst report reproducing Strix's AIM Admission Document [4][src4], or conduit `654` in Strix patent `GB2508744A` [17][src17]. Once the boil finishes, that trapped steam condenses and drains through underside vents, which is why Russell Hobbs user manuals note that a little moisture on the power stand is normal [11][src11].
3. **Rapid heating of the bimetallic actuator:** Inside the sheltered control chamber, hot steam heats a thin strip or dished disc made of two dissimilar metals bonded together—for example, bimetal `51` positioned between baffles `81` in `GB1408388A` [6][src6] or snap-acting bimetallic element `583` in `GB2508744A` [17][src17]. No single universal switch temperature or shutoff timing applies across all kettles; engineers calibrate the bimetallic threshold and steam-path baffling to respond to the sudden arrival of boiling steam [1][src1].
4. **Snap-action inversion:** Because the two bonded metals expand by different amounts when heated, internal mechanical stress builds across the element until it flips suddenly ("snap action") to an inverted curvature [1][src1]. Rapid snap action is essential for electrical longevity: parting contacts cleanly reduces electrical arcing and ensures a crisp break [5][src5].
5. **Mechanical linkage and opening electrical contacts:** The snapping actuator pushes a plunger, push-rod, or trip lever connected to an over-center switch toggle [1][src1]. In Russell Hobbs patent `GB1408388A`, bimetal `51` drives a plunger against operating dolly `32` (biased into stable ON and OFF positions by snap-action spring `54`); arm `45` on the dolly then acts on extension `46` of moving contact blade `43`, separating it from fixed contact blade `44` [6][src6]. Externally, the rocker lever flips back to `0` and the indicator light turns off, leaving the contacts latched open until a user resets the switch [6][src6].

| **Stage in Sequence** | **Physical Mechanism** | **Documented Design Examples** |
| --- | --- | --- |
| Sustained boil and baffling | Sharp rise in vapor production; internal baffles restrict steam escape and block pre-boil warm air | Russell patent `GB755971A` (baffle) [13][src13]; Russell Hobbs `GB1408388A` (baffles `81`) [6][src6]; Strix baffling [16][src16] |
| Steam passage | Vapor routed from upper jug down a narrow tube or handle channel to base control housing | Strix AIM overview Figure 3, item 2 (via Equity Development, Section 5) [4][src4]; Russell Hobbs `GB1408388A` (pipe to chamber `50`) [6][src6]; Strix `GB2508744A` (conduit `654`) [17][src17] |
| Actuator heating | Boiling steam heats a bonded dual-metal strip or dished disc in a sheltered chamber | Russell Hobbs `GB1408388A` (bimetal `51`) [6][src6]; Taylor `IE800069L` / `US4358666A` (steam-sensitive unit) [15][src15]; Strix `GB2508744A` (element `583`) [17][src17] |
| Snap action | Differential thermal expansion flips a dished or spring-biased element between stable states | Russell Hobbs `GB1408388A` (snap-action spring `54`) [6][src6]; Strix `WO1999048331A1` (inherently snap-acting bimetal) [20][src20] |
| Linkage and contact break | Plunger or trip lever moves an arm to snap moving contact away from fixed contact, latching OFF | Russell Hobbs `GB1408388A` (plunger, dolly `32`, arm `45`, extension `46`, blades `43`/`44`) [6][src6]; Russell Hobbs manual `product_180_13901.pdf` (switch returns to `0`) [19][src19] |

#### Boil Shutoff vs. Boil-Dry Protection—and Electronic Kettle Controls

Compliant modern electric kettles—such as those built to UK and international safety standards—incorporate at least two separate thermal safeguards [6][src6]. The steam-operated switch handles normal boiling, whereas a dedicated **boil-dry** (or **switch-on-dry**) cutout protects the appliance if it is energized empty, contains too little water, boils dry, or suffers a jammed steam switch [6][src6].

Before steam-operated switches became standard, early boil-safe kettles relied on single-use **fusible cutouts**—a metal alloy link that melted like an electrical fuse, seen in Science Museum Group artifact `Y1994.72.2` [22][src22]—or mechanical safety devices such as the Premier Quickset Device (British Patent `350611`, c. 1935) [23][src23] and Bulpitt & Sons' 1951 cut-out connector [24][src24]. Modern steam-controlled kettles instead wire a second, heat-sensing switch in electrical series with the steam switch [6][src6]. Because an empty kettle produces no steam, the boil-dry sensor sits directly against the heating element or floor plate [6][src6]. In Russell Hobbs patent `GB1408388A`, thermal expansion of the dry metal-sheathed element moves stainless-steel rod `28` (via ceramic bead `80`, horizontal dimples `311` and `3111`, and actuator arm `31`) to snap bifurcated contact blade `26` (pulled together by silver-inlay copper strip `26'`) away from fixed blade `25` [6][src6]. Modern underfloor-element kettles—such as those using Strix `U18` (1996), `U9` (2017), and `Z series` (2024) controls [25][src25]—place dry-sensor bimetallic discs directly against the heater plate to open the circuit if the plate climbs above normal water-cooled temperatures, roughly 130 °C according to a UK appliance-repair guide [7][src7].

The two mechanisms also differ sharply in endurance ratings and reset behavior. On its safety qualification page, Strix—which reports holding roughly 50% of the global kettle-control market by value, with controls used over one billion times daily [26][src26]—lists 1,000 internal qualification cycles for the steam-sensor bimetal ("Normal Control Operation") versus 600 cycles for the dry-sensor bimetal ("Abnormal Control Operation"), and 1,200 full-kettle boil cycles versus 25 empty switch-on cycles [14][src14]. Once tripped, a steam switch stays latched off until the user manually flips it back on [6][src6]. By contrast, while `GB1408388A` reset its boil-dry blade mechanically via plunger `34` when dolly `32` was pushed to OFF [6][src6], many modern cordless kettles use self-resetting thermal discs that close again as the base cools—which is why Breville's `VKJ405` manual directs owners to unplug and wait for the cutout to reset [28][src28], and Russell Hobbs manuals instruct users to lift a dry-boiled kettle off its stand so it does not cycle repeatedly on and off [18][src18].

Electronic variable-temperature kettles replace the steam-passage switch for everyday temperature selection [8][src8]. Instead of routing steam, they mount a **Negative Temperature Coefficient (NTC) thermistor**—a semiconductor sensor whose electrical resistance falls predictably as temperature rises—against the floor plate or inside a sensing conduit [8][src8]. A microcontroller reads the sensor via analog-to-digital conversion and switches heater power using a mechanical relay, solid-state relay, or triac, often pulsing energy with Proportional-Integral-Derivative (PID) control as the water nears its target [8][src8]. That architecture enables sub-boiling presets for green or white tea and timed hold modes—such as the 40-minute keep-warm cycle in Russell Hobbs's `N21150-70` manual [35][src35]. Some hybrid designs still combine an NTC thermistor (`1813`) with a rotating steam lever (`1814`), as in patent `WO2012151629A1` [36][src36], and digital models still require a boil-dry safety cutout [35][src35]. According to an appliance technical guide, floor-mounted NTC thermistors are also susceptible to calcium and magnesium scale buildup, which acts as a thermal insulator and can cause premature shutoffs [8][src8].

| **Feature** | **Steam-Operated Boil Shutoff** | **Boil-Dry / Switch-on-Dry Cutout** | **Electronic Temperature Control** |
| --- | --- | --- | --- |
| Primary trigger | Steam surge from sustained boil [1][src1] | Overheating of dry or uncooled heating plate/element [6][src6] | Water/floor temperature measured via resistance change [8][src8] |
| Sensing element | Bimetallic disc or strip in sheltered steam chamber [1][src1] | Bimetallic disc on heater plate or expansion rod (`28` in `GB1408388A`) [6][src6] | NTC thermistor embedded in base plate or conduit [8][src8] |
| Switching hardware | Snap-action bimetal + mechanical plunger/lever opening contacts [1][src1] | Snap-action bimetal or blade (`26` in `GB1408388A`) wired in series [6][src6] | Microcontroller driving a relay or triac (often with PID pulsing) [8][src8] |
| Typical reset behavior | Stays latched OFF until user switches back ON [6][src6] | Auto-resets on cooling [18][src18] or manual OFF-dolly reset [6][src6] | Software resets cycle; keep-warm re-pulses heater [8][src8] |
| Key vulnerability | Open lid or scale-blocked steam tube [7][src7]; contact carbonization [7][src7] | Repeated dry-boil cycles wear contacts and shorten element life [7][src7] | Limescale on floor sensor or poor element shielding skews readings [8][src8] |

#### Why an Open Lid Can Defeat Automatic Shutoff

Because a steam-actuated kettle relies on its top enclosure to channel vapor downward into a narrow internal tube, operating the appliance with the lid open—or even incompletely latched—can prevent automatic shutoff altogether [1][src1]. Instead of building pressure against the upper baffle and traveling down the conduit to the bimetallic disc, steam escapes directly into the kitchen air [2][src2].

Explicit manufacturer safety manuals across major brands confirm this failure mode. Multiple Russell Hobbs instruction booklets—including `product_259_14387.pdf` (Item 11), `product_37_13355.pdf` (Item 11), and `product_180_13901.pdf` (Item 11 and Step 8)—warn owners to check that the lid is fully or properly closed before switching the kettle on, stating directly that otherwise it "may not switch off" when it boils [11][src11]. Bosch's electric kettle manual (`9001320818_A.pdf`) similarly instructs users to operate the kettle only with the lid closed and the limescale filter fitted so it can switch off automatically [12][src12]. Westinghouse Homeware manuals go further: the `WKWK142` retro kettle booklet states that the kettle "will not switch off automatically if the ON/OFF switch is obstructed or the lid is open" and warns never to open the lid while water is boiling [10][src10], while its `wkwkkl21wh` glass kettle manual repeats that if the lid is not closed correctly, "the kettle will not switch off automatically" [37][src37]. Manuals from Scarlett and a major retailer electric-kettle instruction PDF issue the same warning, noting that open-lid operation also risks splashing boiling water [38][src38].

When a kettle fails to shut off because of an open lid—or because limescale has blocked the steam tube or electrical arcing has carbonized and welded the switch contacts (a fault that one UK repair service reported accounted for roughly half of the non-switching kettles in its bench testing)—the heater keeps running until the water boils away and the backup boil-dry cutout trips [7][src7]. Technicians emphasize that a kettle failing to switch off with a closed lid has lost its primary control and is relying solely on its secondary thermal safety layer [7][src7].

#### What Boiling-Point Pressure Shifts Reveal About Steam vs. Water Sensing

Pure water does not boil at one fixed temperature. Boiling occurs when water's saturation vapor pressure equals the ambient air pressure pressing down on its surface [40][src40]. As elevation increases—or, to a smaller extent, as low-pressure weather systems pass—ambient pressure drops and water boils at a lower temperature [40][src40].

Combining the International Standard Atmosphere (ISA) pressure profile with the IAPWS-IF97 saturation curve for pure water—tabulated in engineering reference calculators [40][src40] and corroborated at 90 °C by NIST Chemistry WebBook saturation vapor-pressure data of 70.18 kPa [43][src43]—shows how sharply the boiling point falls with decreasing ambient pressure:

| **Reference Altitude (ISA)** | **Ambient Pressure (kPa abs)** | **Pure Water Boiling Point (°C)** | **Difference vs. Sea Level (°C)** |
| --- | --- | --- | --- |
| Sea level (0 m) | 101.325 | 99.97 (100.0 rounded) | 0.0 |
| 1,500 m (4,921 ft) | 84.556 | 95.0 | −5.0 |
| 3,000 m (9,843 ft) | 70.109 | 90.0 | −10.0 |
| 5,000 m (16,404 ft) | 54.020 | 83.3 | −16.7 |

Sources: ISA / IAPWS-IF97 saturation tables (SimuPipe [41][src41]; TheScience360 [40][src40]), corroborated at 90 °C by NIST Chemistry WebBook data (70.18 kPa) cited in ChemCapital [43][src43] and Hastings College thermodynamics notes [42][src42]. Under the modern ITS-90 temperature scale, pure water boils at 99.97 °C (or 99.9839 °C in standard reference tables [44][src44]) at 101.325 kPa rather than an exact 100.0 °C [40][src40].

That 10.0 °C drop between sea level (101.325 kPa) and 3,000 m (70.109 kPa) highlights the practical difference between sensing bulk water temperature and sensing steam [1][src1]. An electronic kettle whose software simply waits for a floor thermistor to read 100 °C—described in plain language in Russell Hobbs's `N21150-70` manual ("When 100°C is reached the kettle will switch off automatically") [35][src35]—will never reach 100 °C in an open vessel at 3,000 m, where pure water boils away at 90.0 °C [40][src40]. Unless its microcontroller detects boiling indirectly by watching the rate of temperature rise flatten out—a technique described in patent `WO2011002421A2` [32][src32]—a fixed-temperature bulk water sensor will keep heating until the kettle boils dry [1][src1].

A steam-operated bimetallic switch avoids that trap because it does not measure whether the bulk water has reached 100 °C [1][src1]. Isolated from the liquid, the disc remains relatively cool until vigorous boiling sends a sudden rush of steam down the conduit [1][src1]. Provided the actuator's snap threshold lies below the local boiling temperature—a secondary engineering explainer citing Strix's 2017 AIM admission document notes 75 °C as one example calibration, though there is no universal switch temperature or timing across designs [1][src1]—steam generated at 90.0 °C still carries enough heat to trip the switch cleanly across high-altitude cities and changing weather [1][src1]. Only at extreme elevations, such as 5,000 m where water boils at 83.3 °C [41][src41], does the temperature margin above a mid-70s °C actuator threshold narrow appreciably.

#### Verifying the History: Museum Records, Patents, and Commercial Firsts

Popular trivia lists often reduce electric kettle history to a single milestone—and sometimes misattribute it. One widely circulated compilation, for instance, credits Russell Hobbs co-founder Peter Hobbs as the sole inventor of both the 1955 automatic kettle and the world's first coffee percolator [45][src45]. Cross-checking Science Museum Group records, Grace's Guide industrial biographies, and original patent filings reveals a more accurate, incremental lineage.

Electric kettles operated without automatic boil shutoff for more than half a century. The Science Museum Group Collection holds English copper electric kettles from 1890–1910 heated by bare resistance wire wound on mica formers bolted beneath a false bottom (achieving 50% heat efficiency), c. 1905 nickel-plated "Prometheus" kettles, and a 1906 American "Hotpoint" kettle with an early safety cutout [23][src23]. Efficiency doubled in 1921–1922 when Birmingham firm Bulpitt & Sons ("Swan" brand) introduced a sectioned copper kettle (provisional patent `33221/21`) documented in Science Museum records as the first kettle type fitted with a totally immersed heating element [23][src23]. Early dry-boil safeguards also appeared decades before 1955, including melting-alloy fusible cutouts (`Y1994.72.2`) [22][src22], the c. 1935 Premier Quickset Device (`British Patent 350611`) [23][src23], and Bulpitt's 1951 electric cut-out connector [24][src24].

Museum catalogs and patent records also show that Russell Hobbs was not the first company to build a water-boiling device that switched itself off at the boil. In 1902, Frank Clarke of Birmingham patented an automatic tea-making machine (`Patent 15,170`; Science Museum object `1961-6`, made 1902–1910) whose spirit-heated kettle tipped forward to pour once boiling occurred [46][src46]. By circa 1929, Metropolitan Vickers produced the "EDISWAN" electric kettle (`Patent 310581`, 1,050 W), cataloged by the Science Museum as fitted "with mercury switch boiling control" [23][src23]. From the 1930s through 1952, automatic electric teamakers—including Goblin's Teasmade (rooted in a 1934 patent) and a 1952 Pye Teamaker (`Y1978.29`)—used steam pressure to push boiling water through a pipe into a teapot, allowing the lightened kettle on a sprung platform to trip the heater switch [46][src46].

What Russell Hobbs commercialized in **1955** with its stainless-steel **K1** (held by the Science Museum Group as object `Y7001.719`, made circa 1955 in the United Kingdom) was the landmark standalone **steam-actuated bimetallic automatic electric kettle**, followed by the K2 (featured in 1959 UK magazine advertising and dated to 1960 in company catalog history) [13][src13]. Original patent and company records settle who engineered it: while Peter Hobbs served as sales director, **William Morris Russell** led product development [54][src54] and was the named inventor on British Patent **GB755971A** (*Improvements in electric kettles and the like*), filed December 1, 1953 and published August 29, 1956 [9][src9]. (Other makers soon explored alternative bimetallic routes, such as William P. Paulin's 1959/1961 U.S. patent `US2987607A`, Figures 1–3, which critiqued leaky water-immersed probes and slow single-end clamp conduction [9][src9].) Decades later, British engineer **John C. Taylor**—filing `IE800069L` / `US4358666A` in 1980 [15][src15]—integrated compact snap-acting steam and switch-on-dry controls through Castletown Thermostats (originally an Otter Controls subsidiary; Otter Controls also patented boil-dry designs such as `EP0332445A1` / `GB2131282A` [55][src55]), forming **Strix Ltd** in its modern structure in 1982 [4][src4].

#### Bibliography

1. InventionVault — *The Electric Kettle: Heating, Automatic Shutoff, and Cordless Design* (overview of Russell Hobbs K1 1955, `GB755971A` baffle and dual-bimetal arrangement, and immersion heating). URL: <https://inventionvault.org/electric-kettle/> [13][src13]
2. Housek.ai — *Russell Hobbs and the small ritual of putting the kettle on* (company catalog milestones: CP1 1952, K1 1955, K2 1960, `GB 755971 A`). URL: <https://housek.ai/en/brands/russell-hobbs> [50][src50]
3. Why That One — *Teasmade: Forgotten Inventions* (Frank Clarke 1902 tipping kettle and Goblin Teasmade 1934 patent weight-switch mechanism). URL: <https://whythatone.com/history/forgotten-inventions/teasmade/> [46][src46]
4. Wikipedia — *Kettle* (section on automatic electric kettle development, Russell Hobbs K1 1955). URL: <https://en.wikipedia.org/wiki/Kettle> [51][src51]
5. Scribd — *50 Greatest Inventions* (Item 27: example of popular secondary misattribution crediting Peter Hobbs for automatic kettle and first coffee percolator). URL: <https://www.scribd.com/document/189514192/50-greatest-inventions-pdf> [45][src45]
6. Alamy — *Vintage electric kettle UK stock photo caption (RM KMF16B)* (1959 UK magazine advertisement for Russell Hobbs K2 citing 1955 K1). URL: <https://www.alamy.com/stock-photo/vintage-electric-kettle-uk.html> [52][src52]
7. Qianxun Electric — *Steam Kettle Thermostat Switch* (product specification noting rapid snap action reducing contact arcing). URL: <https://www.qianxunele.com/product/steam-kettle-thermostat-switch/> [5][src5]
8. Press This Next — *How Does an Electric Kettle Turn Off Automatically?* (sections 1–4 detailing steam routing, snap-action bimetal, pushrod/lever action, and pressure variability). URL: <https://pressthisnext.com/how-does-an-electric-kettle-turn-off-automatically/> [1][src1]
9. Explain That Stuff — *How electric kettles work* (teardown photography showing steam tube routing to base Strix bimetallic thermostat). URL: <https://www.explainthatstuff.com/how-electric-kettles-work.html> [3][src3]
10. YouTube Shorts (`y9O63sR5z9Q`) — *How an electric kettle switches off* (secondary explainer citing Strix 2017 AIM admission document's 75 °C disc calibration example, John C. Taylor `<https://patents.google.com/patent/US4358666A/en`>, and open-lid steam loss). URL: <https://www.youtube.com/shorts/y9O63sR5z9Q> [15][src15]
11. Google Patents — *EP0332445A1: Boil-dry switch mechanism for kettle* (Otter Controls Ltd, citing `GB2131282A`). URL: <https://patents.google.com/patent/EP0332445A1/en> [55][src55]
12. Google Patents — *GB1408388A: Electric kettles / Immersion heater* (Russell Hobbs Ltd, filed Sept 11, 1972; published Oct 1, 1975; specification reference numerals: chamber `50`, baffles `81`, bimetal `51`, dolly `32`, spring `54`, arm `45`, extension `46`, blades `43`/`44`, rod `28`, bead `80`, arm `31`, dimples `311`/`3111`, bifurcated blade `26`, strip `26'`, fixed blade `25`, carrier `10`, plate `11`, strip `30`, extension `33`, plunger `34`; figure numbers not specified in available extract). URL: <https://patents.google.com/patent/GB1408388A/en> [6][src6]
13. YouTube Shorts (`rtXuiJdJiww`) — *How kettles know when to switch off* (steam vent near jug top, handle channel, and open-lid steam escape). URL: <https://www.youtube.com/shorts/rtXuiJdJiww> [2][src2]
14. Zsanpin — *Why Your Electric Kettle Won't Turn Off and How to Fix It* (failure modes: welded/carbonized contacts, scale-blocked steam tube, latch faults, ~130 °C boil-dry backup threshold). URL: <https://www.zsanpin.com/why-your-electric-kettle-wont-turn-off-and-how-to-fix-it> [7][src7]
15. Westinghouse Homeware — *Retro Kettle Instruction Booklet (`WKWK142_retro_kettle_IB.pdf`)* (safety instructions on open lid and obstructed ON/OFF switch preventing automatic shutoff). URL: <https://www.westinghousehomeware.com/wp-content/uploads/2024/02/WKWK142_retro_kettle_IB.pdf> [10][src10]
16. Device.Report — *Westinghouse Homeware Electric Glass Kettle Manual (`wkwkkl21wh`)* (warning that kettle will not switch off automatically if lid is not closed correctly). URL: <https://device.report/manuals/westinghouse-homeware-electric-glass-kettle-manual-wkwkkl21wh> [37][src37]
17. Home Depot Technical PDF — *Electric Kettle Safety Instructions (`d7604907-3614-4f5d-b1d4-5968a447d149.pdf`)* (open-lid shutoff failure and boiling-water splashing hazard). URL: <https://images.thdstatic.com/catalog/pdfImages/d7/d7604907-3614-4f5d-b1d4-5968a447d149.pdf> [38][src38]
18. Scarlett — *Electric Kettle User Manual* (warning that open lid prevents automatic switch-off). URL: <https://www.scarlett.ru/ajax/files/190502/63d9fb80dc6a358c13d75762651461bc/> [39][src39]
19. Google Patents — *US2987607A: Automatically controlled electric kettle* (William P. Paulin, filed June 18, 1959; patented June 6, 1961; Figures 1, 2, and 3; cross-references priority/related British patent `GB755971A` by William Morris Russell, 1953-12-01 / 1956-08-29). URL: <https://patents.google.com/patent/US2987607A/en> [9][src9]
20. ChemCapital — *NPSH Explained* (table and calculations citing NIST Chemistry WebBook saturation properties for water: 47.414 kPa at 80 °C and 70.18 kPa at 90 °C). URL: <https://chemcapital.co.uk/insights/npsh-explained> [43][src43]
21. RepairFAQ — *Small Appliance Repair FAQ* (NTC thermistors in variable-temperature appliances). URL: <https://www.repairfaq.org/sam/appfaq.htm> [29][src29]
22. Runwell Company — *Electric Geyser / Water Heater Control Overview* (NTC thermistor probe and relay power control module). URL: <https://runwellcompany.com/delhi/geyser/orient-electric-geyser-repair-service-in-delhi.html> [30][src30]
23. Bentley Publishers / Bosch Automotive Handbook excerpt via Studylib — *Temperature sensors and microcontroller A/D conversion* (NTC thermistor interface to microcontroller). URL: <https://studylib.net/doc/25865456/-bentley-publishers--bosch-automotive-handbook-bookzz.org-> [31][src31]
24. Strix Group — *Safety & Qualification Testing* (normal boil shutoff vs. boil-dry protection functions and qualification cycle tables). URL: <https://strix.com/safety.html> [14][src14]
25. Equity Development / Strix Group plc — *Steaming ahead: Analyst Overview (18 July 2018)* (Section 5 and Figure 3: "Controls in the context of an under floor element kettle," reproduced from Strix AIM Admission Document). URL: <https://strix.com/docs/2022/strix-group-plc-final-18-july-2018_08e4f8b0d3.pdf> [4][src4]
26. Strix Group — *Annual Report / Investor Presentation 2025 (`img_35814d50ff.pdf`)* (Controls division ~50% global market share by value, >1 billion daily uses). URL: <https://strix.com/docs/2025/img_35814d50ff.pdf> [26][src26]
27. Strix Group — *Corporate Overview 2026 (`img_cb9755c0ae.pdf`)* (Controls division global market position and >1 billion daily uses). URL: <https://strix.com/docs/2026/img_cb9755c0ae.pdf> [27][src27]
28. Strix Group — *Product Family Evolution (`img_a4c0d3e5bd.pdf`)* (`U18` Family 1996, `U9` Family 2017, `Z series` 2024). URL: <https://strix.com/docs/2025/img_a4c0d3e5bd.pdf> [25][src25]
29. Strix Group — *Technical / Product Presentation (`img_a19db329f8.pdf`)* (definition of internal baffling restricting steam loss during boil). URL: <https://strix.com/docs/2024/img_a19db329f8.pdf> [16][src16]
30. Science Museum Group Collection — *Electric kettle by Russell Hobbs (Object Number Y7001.719)* (circa 1955, United Kingdom). URL: <https://collection.sciencemuseumgroup.org.uk/objects/co8419734/electric-kettle-by-russell-hobbs> [53][src53]
31. Science Museum Group Collection — *Teamaker by Pye (Object Number Y1978.29)* (1952, United Kingdom, semi-automatic steam-pressure transfer kettle). URL: <https://collection.sciencemuseumgroup.org.uk/objects/co8405416/teamaker-by-pye> [48][src48]
32. Science Museum Group Collection — *Automatic tea-making machine (Object Number 1961-6)* (patented by Frank Clarke, 1902, Patent `15,170`). URL: <https://collection.sciencemuseumgroup.org.uk/objects/co48630/automatic-tea-making-machine> [47][src47]
33. Google Patents — *GB2508744A: Steam conducting arrangement for the boiling control of liquid heating vessels* (Strix Ltd; conduit `654` with optional NTC thermistor, and snap-acting bimetallic element `583`). URL: <https://patents.google.com/patent/GB2508744A/en> [17][src17]
34. Google Patents — *WO2011002421A2: Beverage preparation device / temperature control* (microprocessor detecting boiling onset via sudden decrease in rate of temperature rise; triac/transistor phase or PWM power control). URL: <https://patents.google.com/patent/WO2011002421A2/en> [32][src32]
35. Google Patents — *WO2012151629A1: Electric kettle with thermistor and steam lever* (NTC thermistor `1813` and rotating steam lever `1814`). URL: <https://patents.google.com/patent/WO2012151629A1> [36][src36]
36. Google Patents — *IE800069L: Control for electric heater* (John C. Taylor, filed Jan 14, 1980; cross-referencing `US4358666A`, `GB755971A`, `GB1542252A`; dual switch-on-dry and steam-sensitive control units). URL: <https://patents.google.com/patent/IE800069L/en> [21][src21]
37. Russell Hobbs — *User Manual (`product_259_14387.pdf`)* (Item 11 closed-lid requirement; switch reset to `0`; normal condensed steam escaping underside vents). URL: <https://cdn-img.russellhobbs.com/manager/russellhobbs_com/PDFs/user-manuals/product_259_14387.pdf> [11][src11]
38. Russell Hobbs — *Variable Temperature Kettle Manual (`N21150-70_9707_APR18.pdf`)* (100 °C shutoff, selected tea temperatures, 40-minute keep-warm cycling, and boil-dry cutout reset). URL: <https://cdn-img.russellhobbs.com/manager/russellhobbs_com/PDFs/N21150-70_9707_APR18.pdf> [35][src35]
39. Breville — *Electric Kettle Use and Care Instructions (`vkj405-rev6.pdf`)* (boiling shutoff and self-resetting fail-safe boil-dry device instructions). URL: <https://www.breville.co.uk/media/useandcare/instruction/breville/vkj405-rev6.pdf> [28][src28]
40. Russell Hobbs — *User Manual (`product_37_13355.pdf`)* (Item 11 closed-lid warning; Items 22–25 boil-dry cycling warning and condensed steam note). URL: <https://cdn-img.russellhobbs.com/manager/russellhobbs_com/PDFs/user-manuals/product_37_13355.pdf> [18][src18]
41. Russell Hobbs — *User Manual (`product_180_13901.pdf`)* (Item 11 and Step 8 closed-lid warnings; automatic switch return to `0`; underside steam condensation vents and boil-dry safety on page 5). URL: <https://cdn-img.russellhobbs.com/manager/russellhobbs_com/PDFs/user-manuals/product_180_13901.pdf> [19][src19]
42. Bosch Home Appliances — *Electric Kettle User Manual (`9001320818_A.pdf`)* (instruction to operate only with lid closed and limescale filter fitted for automatic switch-off). URL: <https://media3.bosch-home.com/Documents/9001320818_A.pdf> [12][src12]
43. Wikipedia — *Celsius* (Common temperatures table: boiling point of water 373.1339 K / 99.9839 °C). URL: <https://en.wikipedia.org/wiki/Celsius> [44][src44]
44. TheScience360 — *Boiling Point at Altitude Calculator* (ISA pressure and IAPWS-IF97 boiling point table; modern 99.97 °C value at 101.325 kPa). URL: <https://thescience360.com/simulations/boiling-point-altitude/> [40][src40]
45. SimuPipe — *Atmospheric Pressure vs Altitude* (International Standard Atmosphere and IAPWS-IF97 saturation curve table: 101.325 kPa, 84.556 kPa, 70.109 kPa, 54.020 kPa). URL: <https://simupipe.com/resources/atmospheric-pressure-altitude> [41][src41]
46. Science Museum Group Collection — *Collection of Electric Kettles (Object Number Y1994.72; `Y1994.72.2`)* (early boil-safe kettle with sealed base element and melting-alloy fusible cutout). URL: <https://collection.sciencemuseumgroup.org.uk/objects/co8408515/collection-of-electric-kettles> [22][src22]
47. Science Museum Group Collection — *Search Results: Kettles* (external-element copper kettle 1890–1910; Hotpoint 1906; Swan 1921–1922 provisional patent `33221/21` immersed element; Metropolitan Vickers "EDISWAN" c. 1929 Patent `310581` mercury switch boiling control; Premier c. 1935 Patent `350611` Quickset Device). URL: <https://collection.sciencemuseumgroup.org.uk/search/objects/object_type/kettles> [23][src23]
48. Grace's Guide to British Industrial History — *Russell Hobbs* (division of roles: William Russell in product development, Peter Hobbs as sales director). URL: <https://www.gracesguide.co.uk/Russell_Hobbs> [54][src54]
49. Grace's Guide to British Industrial History — *Bulpitt and Sons* (Swan Brand history, 1951 electric cut-out connector patent, and Goblin Teasmade acquisition). URL: <https://www.gracesguide.co.uk/Bulpitt_and_Sons> [24][src24]
50. Grace's Guide to British Industrial History — *Goblin Teasmade* (British Vacuum Cleaner & Engineering Co. production history). URL: <https://www.gracesguide.co.uk/Goblin_Teasmade> [49][src49]
51. Grace's Guide to British Industrial History — *Castletown Thermostats* (Otter Controls subsidiary origin and Strix market scale). URL: <https://www.gracesguide.co.uk/Castletown_Thermostats> [56][src56]
52. Google Patents — *WO1999048331A1: Thermally-actuated switches* (Strix Ltd; inherently snap-acting bimetallic element associated with trip lever). URL: <https://patents.google.com/patent/WO1999048331A1/nl> [20][src20]
53. Woya Cooker — *How Temperature Control Electric Kettles Work* (comparison of bimetallic steam switch vs. floor-mounted NTC thermistor, PID pulsing, relay clicks, and limescale distortion). URL: <https://www.woyacooker.com/How-Temperature-Control-Electric-Kettles-Work-id07854235.html> [8][src8]
54. HardLabs — *Arduino Kettle Temperature Controller* (NTC thermistor and solid-state relay architecture). URL: <https://www.hardlabs.io/boards/bubbles-sz--arduino-kettle-temperature-controller> [33][src33]
55. CNYeahGo — *Electric Water Pot Temperature Control, Tolerance Presets, and Keep-Warm* (NTC thermistor feeding microcontroller switching relay or triac). URL: <https://www.cnyeahgo.com/news/industry-news/electric-water-pot-temperature-control-tolerance-presets-and-keep-warm.html> [34][src34]
56. Hastings College — *Boiling Point of Water* (Pages 1–8: vapor-pressure equilibrium, Clausius-Clapeyron relation, 101.325 kPa sea-level reference, ~90 °C at 3,000 m). URL: <https://discover.hastings.edu/public/files/zMW485Qv8ZBy/Boiling_Point_Of_Water> [42][src42]

##### Numbered citation links

1. [How Does an Electric Kettle Turn Off Automatically? - Press This Next](https://pressthisnext.com/how-does-an-electric-kettle-turn-off-automatically/)
2. [How your kettle knows the water is boiling - YouTube](https://www.youtube.com/shorts/rtXuiJdJiww)
3. [How do electric kettles work? - Explain that Stuff](https://www.explainthatstuff.com/how-electric-kettles-work.html)
4. [Strix Group plc](https://strix.com/docs/2022/strix-group-plc-final-18-july-2018_08e4f8b0d3.pdf)
5. [Sale Strix Kettle Steam Temperature Control Thermostat Switch in](https://www.qianxunele.com/product/steam-kettle-thermostat-switch/)
6. [Electric kettles - GB1408388A - Google Patents](https://patents.google.com/patent/GB1408388A/en)
7. [Why your electric kettle won't turn off and how to fix it - anpin](https://www.zsanpin.com/why-your-electric-kettle-wont-turn-off-and-how-to-fix-it)
8. [How Temperature Control Electric Kettles Work - Rice Cooker](https://www.woyacooker.com/How-Temperature-Control-Electric-Kettles-Work-id07854235.html)
9. [US2987607A - Automatically controlled electric kettle - Google Patents](https://patents.google.com/patent/US2987607A/en)
10. [ELECTRIC KETTLE - Westinghouse Homeware](https://www.westinghousehomeware.com/wp-content/uploads/2024/02/WKWK142_retro_kettle_IB.pdf)
11. [instructions - Russell Hobbs](https://cdn-img.russellhobbs.com/manager/russellhobbs_com/PDFs/user-manuals/product_259_14387.pdf)
12. [TWK7S0..GB - BSH CDN Service - Bosch Home](https://media3.bosch-home.com/Documents/9001320818_A.pdf)
13. [Invention of Electric Kettle: History of Heating Element Technology](https://inventionvault.org/electric-kettle/)
14. [international safety standards - Strix](https://strix.com/safety.html)
15. [Anatomy of an Electric Kettle: How it knows to switch off ... - YouTube](https://www.youtube.com/shorts/y9O63sR5z9Q)
16. [Our Sustainability Journey - Strix](https://strix.com/docs/2024/img_a19db329f8.pdf)
17. [GB2508744A - Base assembly for a cordless appliance](https://patents.google.com/patent/GB2508744A/en)
18. [13355 RH cordless kettle.indd - Russell Hobbs](https://cdn-img.russellhobbs.com/manager/russellhobbs_com/PDFs/user-manuals/product_37_13355.pdf)
19. [13901 RH seville kettle.indd - Russell Hobbs](https://cdn-img.russellhobbs.com/manager/russellhobbs_com/PDFs/user-manuals/product_180_13901.pdf)
20. [WO1999048331A1 - Thermally sensitive controls - Google Patents](https://patents.google.com/patent/WO1999048331A1/nl)
21. [IE800069L - Control for electric heater - Google Patents](https://patents.google.com/patent/IE800069L/en)
22. [Collection of electric kettles](https://collection.sciencemuseumgroup.org.uk/objects/co8408515/collection-of-electric-kettles)
23. [Kettles | Science Museum Group Collection](https://collection.sciencemuseumgroup.org.uk/search/objects/object_type/kettles)
24. [Bulpitt and Sons - Graces Guide](https://www.gracesguide.co.uk/Bulpitt_and_Sons)
25. [Strix 2024 Sustainability Report](https://strix.com/docs/2025/img_a4c0d3e5bd.pdf)
26. [Innovative & Sustainable Technology - Strix](https://strix.com/docs/2025/img_35814d50ff.pdf)
27. [Innovative & Sustainable Technology - Strix](https://strix.com/docs/2026/img_cb9755c0ae.pdf)
28. [kettle - Breville](https://www.breville.co.uk/media/useandcare/instruction/breville/vkj405-rev6.pdf)
29. [Notes on the Troubleshooting and Repair of Small Household](https://www.repairfaq.org/sam/appfaq.htm)
30. [Orient Electric Geyser Repair Service in Delhi | Doorstep Fix - Runwell](https://runwellcompany.com/delhi/geyser/orient-electric-geyser-repair-service-in-delhi.html)
31. [Automotive Electronics Handbook: Units & Physics - Studylib](https://studylib.net/doc/25865456/-bentley-publishers--bosch-automotive-handbook-bookzz.org-)
32. [A turkish coffee machine and a turkish coffee brewing method](https://patents.google.com/patent/WO2011002421A2/en)
33. [Arduino-Kettle-Temperature-Controller by Bubbles-sz: open source](https://www.hardlabs.io/boards/bubbles-sz--arduino-kettle-temperature-controller)
34. [Electric Water Pot Temperature Control: Tolerance, Presets and](https://www.cnyeahgo.com/news/industry-news/electric-water-pot-temperature-control-tolerance-presets-and-keep-warm.html)
35. [21150-70 - Russell Hobbs](https://cdn-img.russellhobbs.com/manager/russellhobbs_com/PDFs/N21150-70_9707_APR18.pdf)
36. [Apparatus and method for an improved coffee maker - Google Patents](https://patents.google.com/patent/WO2012151629A1)
37. [Westinghouse Homeware Electric Glass Kettle Manual - device.report](https://device.report/manuals/westinghouse-homeware-electric-glass-kettle-manual-wkwkkl21wh)
38. [GLASS WATER KETTLE 1.8 QT](https://images.thdstatic.com/catalog/pdfImages/d7/d7604907-3614-4f5d-b1d4-5968a447d149.pdf)
39. [SC-EK21S20 - Scarlett.ru](https://www.scarlett.ru/ajax/files/190502/63d9fb80dc6a358c13d75762651461bc/)
40. [Boiling Point at Altitude Calculator for Water - The Science 360](https://thescience360.com/simulations/boiling-point-altitude/)
41. [Atmospheric Pressure vs Altitude - SimuPipe](https://simupipe.com/resources/atmospheric-pressure-altitude)
42. [Boiling Point of Water - discover.hastings.edu](https://discover.hastings.edu/public/files/zMW485Qv8ZBy/Boiling_Point_Of_Water)
43. [NPSH Explained: NPSHa vs NPSHr, Margin and Worked Example](https://chemcapital.co.uk/insights/npsh-explained)
44. [Celsius - Wikipedia](https://en.wikipedia.org/wiki/Celsius)
45. [50 Greatest Inventions PDF | PDF | Tanks | Steam Engine - Scribd](https://www.scribd.com/document/189514192/50-greatest-inventions-pdf)
46. [The Alarm Clock That Made Tea - WhyThatOne.com](https://whythatone.com/history/forgotten-inventions/teasmade/)
47. [Automatic tea-making machine | Science Museum Group Collection](https://collection.sciencemuseumgroup.org.uk/objects/co48630/automatic-tea-making-machine)
48. [Teamaker by Pye | Science Museum Group Collection](https://collection.sciencemuseumgroup.org.uk/objects/co8405416/teamaker-by-pye)
49. [Goblin Teasmade - Graces Guide](https://www.gracesguide.co.uk/Goblin_Teasmade)
50. [The Russell Hobbs story | Automatic kettles, breakfast and everyday](https://housek.ai/en/brands/russell-hobbs)
51. [Kettle - Wikipedia](https://en.wikipedia.org/wiki/Kettle)
52. [Vintage electric kettle uk hi-res stock photography and images - Alamy](https://www.alamy.com/stock-photo/vintage-electric-kettle-uk.html)
53. [Electric kettle by Russell Hobbs | Science Museum Group Collection](https://collection.sciencemuseumgroup.org.uk/objects/co8419734/electric-kettle-by-russell-hobbs)
54. [Russell Hobbs - Graces Guide](https://www.gracesguide.co.uk/Russell_Hobbs)
55. [Electric kettles - EP0332445A1 - Google Patents](https://patents.google.com/patent/EP0332445A1/en)
56. [Castletown Thermostats - Graces Guide](https://www.gracesguide.co.uk/Castletown_Thermostats)

[src1]: https://pressthisnext.com/how-does-an-electric-kettle-turn-off-automatically/
[src2]: https://www.youtube.com/shorts/rtXuiJdJiww
[src3]: https://www.explainthatstuff.com/how-electric-kettles-work.html
[src4]: https://strix.com/docs/2022/strix-group-plc-final-18-july-2018_08e4f8b0d3.pdf
[src5]: https://www.qianxunele.com/product/steam-kettle-thermostat-switch/
[src6]: https://patents.google.com/patent/GB1408388A/en
[src7]: https://www.zsanpin.com/why-your-electric-kettle-wont-turn-off-and-how-to-fix-it
[src8]: https://www.woyacooker.com/How-Temperature-Control-Electric-Kettles-Work-id07854235.html
[src9]: https://patents.google.com/patent/US2987607A/en
[src10]: https://www.westinghousehomeware.com/wp-content/uploads/2024/02/WKWK142_retro_kettle_IB.pdf
[src11]: https://cdn-img.russellhobbs.com/manager/russellhobbs_com/PDFs/user-manuals/product_259_14387.pdf
[src12]: https://media3.bosch-home.com/Documents/9001320818_A.pdf
[src13]: https://inventionvault.org/electric-kettle/
[src14]: https://strix.com/safety.html
[src15]: https://www.youtube.com/shorts/y9O63sR5z9Q
[src16]: https://strix.com/docs/2024/img_a19db329f8.pdf
[src17]: https://patents.google.com/patent/GB2508744A/en
[src18]: https://cdn-img.russellhobbs.com/manager/russellhobbs_com/PDFs/user-manuals/product_37_13355.pdf
[src19]: https://cdn-img.russellhobbs.com/manager/russellhobbs_com/PDFs/user-manuals/product_180_13901.pdf
[src20]: https://patents.google.com/patent/WO1999048331A1/nl
[src21]: https://patents.google.com/patent/IE800069L/en
[src22]: https://collection.sciencemuseumgroup.org.uk/objects/co8408515/collection-of-electric-kettles
[src23]: https://collection.sciencemuseumgroup.org.uk/search/objects/object_type/kettles
[src24]: https://www.gracesguide.co.uk/Bulpitt_and_Sons
[src25]: https://strix.com/docs/2025/img_a4c0d3e5bd.pdf
[src26]: https://strix.com/docs/2025/img_35814d50ff.pdf
[src27]: https://strix.com/docs/2026/img_cb9755c0ae.pdf
[src28]: https://www.breville.co.uk/media/useandcare/instruction/breville/vkj405-rev6.pdf
[src29]: https://www.repairfaq.org/sam/appfaq.htm
[src30]: https://runwellcompany.com/delhi/geyser/orient-electric-geyser-repair-service-in-delhi.html
[src31]: https://studylib.net/doc/25865456/-bentley-publishers--bosch-automotive-handbook-bookzz.org-
[src32]: https://patents.google.com/patent/WO2011002421A2/en
[src33]: https://www.hardlabs.io/boards/bubbles-sz--arduino-kettle-temperature-controller
[src34]: https://www.cnyeahgo.com/news/industry-news/electric-water-pot-temperature-control-tolerance-presets-and-keep-warm.html
[src35]: https://cdn-img.russellhobbs.com/manager/russellhobbs_com/PDFs/N21150-70_9707_APR18.pdf
[src36]: https://patents.google.com/patent/WO2012151629A1
[src37]: https://device.report/manuals/westinghouse-homeware-electric-glass-kettle-manual-wkwkkl21wh
[src38]: https://images.thdstatic.com/catalog/pdfImages/d7/d7604907-3614-4f5d-b1d4-5968a447d149.pdf
[src39]: https://www.scarlett.ru/ajax/files/190502/63d9fb80dc6a358c13d75762651461bc/
[src40]: https://thescience360.com/simulations/boiling-point-altitude/
[src41]: https://simupipe.com/resources/atmospheric-pressure-altitude
[src42]: https://discover.hastings.edu/public/files/zMW485Qv8ZBy/Boiling_Point_Of_Water
[src43]: https://chemcapital.co.uk/insights/npsh-explained
[src44]: https://en.wikipedia.org/wiki/Celsius
[src45]: https://www.scribd.com/document/189514192/50-greatest-inventions-pdf
[src46]: https://whythatone.com/history/forgotten-inventions/teasmade/
[src47]: https://collection.sciencemuseumgroup.org.uk/objects/co48630/automatic-tea-making-machine
[src48]: https://collection.sciencemuseumgroup.org.uk/objects/co8405416/teamaker-by-pye
[src49]: https://www.gracesguide.co.uk/Goblin_Teasmade
[src50]: https://housek.ai/en/brands/russell-hobbs
[src51]: https://en.wikipedia.org/wiki/Kettle
[src52]: https://www.alamy.com/stock-photo/vintage-electric-kettle-uk.html
[src53]: https://collection.sciencemuseumgroup.org.uk/objects/co8419734/electric-kettle-by-russell-hobbs
[src54]: https://www.gracesguide.co.uk/Russell_Hobbs
[src55]: https://patents.google.com/patent/EP0332445A1/en
[src56]: https://www.gracesguide.co.uk/Castletown_Thermostats

## How we checked it

| Claim | Result | Evidence |
| --- | --- | --- |
| Steam from boiling water can reach a switch through a duct in the handle. | **Confirmed.** Otter Controls’ 1983 publication shows the inlet through the upper vessel wall and the duct molded into the handle. It identifies the Z4 as one compatible control. | [GB2108825A, Figure 1 and claims 1 and 4](https://patents.google.com/patent/GB2108825A/en) |
| A lid left open or poorly closed can interrupt the normal shutoff. | **Confirmed for documented models.** Bosch requires the lid closed and limescale filter fitted on the TWK7901GB. Philips identifies poor lid closure and liquid entering the steam tube as separate reasons for a kettle staying on. | [Bosch instructions, PDF page 6](https://media3.bosch-home.com/Documents/9001320815_A.pdf#page=6), [Philips support](https://www.philips.com.ph/c-t/XC000003396/my-philips-kettle-stays-in-the-on-position) |
| Heating two bonded metals can produce motion. | **Confirmed.** Unequal thermal expansion bends the bonded layers. In the dished Strix design the shape changes abruptly at a specified operating point. | [OpenStax, Thermal Expansion](https://openstax.org/books/college-physics/pages/13-2-thermal-expansion-of-solids-and-liquids), [Strix EP1312290B1, Figures 1–7](https://patents.google.com/patent/EP1312290B1/en) |
| The steam switch opens the heater circuit mechanically. | **Confirmed.** In the Strix design the disc displaces a pushrod, a lever lifts the moving contact, and the gap interrupts current through the series circuit. Seals divide the steam-facing side from the contacts. | [Strix EP1312290B1, description and claim 1](https://patents.google.com/patent/EP1312290B1/en) |
| Dry-boil protection can act independently of steam. | **Confirmed.** The GB2056777A example places a bimetal at a hot spot on the heating assembly. It and the steam actuator can separate the same pair of contacts through two different linkages. | [GB2056777A, description and claim 1](https://patents.google.com/patent/GB2056777A/en), [Philips HD4665–HD4668 instructions](https://www.documents.philips.com/assets/20210423/69478e4acd684400b6a6ad130164f530.pdf#page=2) |
| The boiling point changes with pressure. | **Confirmed.** Pure water reaches vapor–liquid equilibrium at 90 °C and 70.182 kPa, or 100 °C and 101.42 kPa. These are data for water. A kettle switch has a separate operating temperature and heating rate. | [NISTIR 5078, Table 1](https://www.nist.gov/system/files/documents/srd/NISTIR5078-Tab1.pdf), [OpenStax, Phase Transitions](https://openstax.org/books/chemistry-2e/pages/10-3-phase-transitions) |
| The same steam-dependent design explains every programmed temperature. | **Corrected.** Breville’s BKE825 has an electronic control panel with five settings between 80 °C and 100 °C. At ordinary atmospheric pressure the low settings call for controlling heating before a sustained boil. | [Breville BKE825 instructions, Variable Temperature Control](https://assets.breville.com/Instruction-Booklets/ANZ/Kettles/BKE825_ANZ_IB_H17_WEB.pdf#page=9) |
| An early Russell Hobbs kettle was marketed with a steam-based shutoff. | **Confirmed for the K2 artifact.** Its handle and base are marked with the lid instruction and vapor-controlled function. The company dates the K2 introduction to 1960. The company’s global priority claim for its earlier model is unverified here. | [Ingenium object record](https://collections.ingenium.ca/en/id/1996.0010.001/), [Russell Hobbs catalogue timeline](https://cdn-img.russellhobbs.com/manager/russellhobbs_com/PDFs/Catalogues/rh-bg-catalogue-q223.pdf#page=4), [Science Museum Group](https://collection.sciencemuseumgroup.org.uk/objects/co8419734/electric-kettle-by-russell-hobbs) |
| GB2508744A is titled “Steam conducting arrangement for the boiling control of liquid heating vessels” and its conduit 654 is the steam path to the boil switch. | **Corrected.** The publication is titled “Base assembly for a cordless appliance.” Figure 52 uses conduit 654 in a water circulation arrangement. Paragraphs 1104–1108 describe a different arrangement involving steam tube 70 and control 73. Otter’s named handle duct is a direct example of the normal steam path. | [GB2508744A, paragraphs 592–605 and 1104–1108](https://patents.google.com/patent/GB2508744A/en), [Otter Controls GB2108825A](https://patents.google.com/patent/GB2108825A/en) |
| At 3,000 m, 90 °C steam guarantees a clean trip when the actuator is rated below 90 °C. | **Unverified.** The room pressure and boiling temperature establish the conditions at the water. They do not establish that the assembled switch reaches its operating temperature. Steam delivery, actuator heating, ventilation and model limits also matter. The Bosch example specifies use up to 2,000 m. | [NISTIR 5078, Table 1](https://www.nist.gov/system/files/documents/srd/NISTIR5078-Tab1.pdf), [Strix EP1312290B1](https://patents.google.com/patent/EP1312290B1/en), [Bosch instructions, PDF page 4](https://media3.bosch-home.com/Documents/9001320815_A.pdf#page=4) |
| Boil-dry protection can always stop heating after the main switch fails. | **Corrected.** The patent evidence confirms two triggers in particular designs. In GB2056777A the triggers share a contact pair, so independent sensing cannot guarantee cutoff if that shared pair welds shut. | [GB2056777A, contact arrangement in claim 1](https://patents.google.com/patent/GB2056777A/en) |
