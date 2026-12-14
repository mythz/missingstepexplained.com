## Why Pressing AZ-5 Destroyed Chernobyl Unit 4: A Reactor-Physics and Primary-Source Engineering Investigation

### Why Pressing AZ-5 Destroyed Chernobyl Unit 4: A Reactor-Physics and Primary-Source Engineering Investigation

Pressing the AZ-5 (EPS-5) emergency shutdown button at Chernobyl Unit 4 at 01:23:40 Moscow time on April 26, 1986 triggered a catastrophic power excursion not because the control rods failed to move, but because their initial downward motion acted as a localized reactivity accelerator. In the RBMK-1000 reactor, all top-entry boron carbide absorber rods except 12 automatic rods carried a 4.5 m graphite displacer suspended beneath them by a 1.25 m water-filled telescopic linkage, leaving a 1.25 m column of neutron-absorbing light water at the bottom of the 7.0 m core whenever a rod was fully withdrawn. When the reactor control operator initiated a planned full shutdown at the end of a turbine coast-down test, dozens of withdrawn and shallowly inserted rods descended simultaneously at 0.4 m/s. Over the first ~3 seconds, their graphite tips displaced light water at the bottom of the core—where a xenon-distorted, double-humped axial neutron flux and near-zero coolant subcooling already existed—injecting positive reactivity ("positive scram" or end-effect, cited in secondary technical summaries of *INSAG-7* at +0.2 β to +1.0 β) before the boron carbide absorbers could penetrate deep enough to counter it.

That initial positive reactivity pulse was immediately amplified by the RBMK-1000's defining neutronic instability: a large positive void coefficient of reactivity, reaching up to +5.0 βeff or more under Unit 4's high-burnup, low-power, low-margin conditions. Because solid graphite provided neutron moderation while boiling light water acted primarily as a parasitic neutron absorber, the localized power spike at the bottom of the core flashed nearly saturated coolant into steam voids, reducing neutron absorption and driving reactivity past +1.0 βeff (prompt criticality). Thermal power surged from 200 MWt past DREG-3 instrument saturation (530 MWt at 01:23:43) to peer-reviewed estimates of at least 100 times nominal output (≥320 GWt), shattering uranium dioxide fuel, rupturing pressure tubes, jamming the descending control rods short of their lower limit switches, and culminating in two explosions ~2.7–3 seconds apart that hurled the 1,000–2,000 tonne Upper Biological Shield (Scheme E) from the reactor shaft.

In its 1992 reassessment, *INSAG-7* (incorporating Annex I by a 1991 Soviet safety commission and Annex II physics reconstructions), the International Atomic Energy Agency explicitly superseded its 1986 *INSAG-1* report. Whereas *INSAG-1* largely reflected the Soviet delegation's conclusion that gross operator violations were the primary cause, *INSAG-7* shifted primary causal weight onto severe reactor design deficiencies—flaws already observed during the 1975 Leningrad Unit 1 channel rupture and the late-1983 Ignalina Unit 1 and Chernobyl Unit 4 startup tests, yet left uncorrected and undisclosed to plant operators.

#### 1. RBMK-1000 Core Architecture, Control-Rod Inventory, and Positive Void Feedback

The RBMK-1000 (*Reaktor Bolshoy Moshchnosti Kanalny*, or high-power channel-type reactor) evolved from Soviet plutonium-production reactors and was selected for rapid grid expansion because its modular pressure-tube construction required no heavy forged steel reactor pressure vessel and enabled online refueling using low-enriched uranium. That economic architecture created an extraordinarily large, neutronically loosely coupled core: a cylindrical stack of graphite blocks measuring 11.8 m in diameter and 7.0 m in active height, surrounded by graphite reflectors inside a 14.52 m × 9.75 m airtight metal shroud filled with a slowly circulating helium-nitrogen gas mixture to improve thermal conductivity, prevent graphite oxidation, and detect pressure-tube leaks via humidity and temperature monitoring.

| **Core Parameter** | **RBMK-1000 (Chernobyl Unit 4) Specification** | **Operational and Physics Significance** |
| --- | --- | --- |
| Rated thermal / electrical power | 3,200 MWt / 1,000 MWe gross (two 500 MWe turbogenerators; ~925 MWe net) | Operated at ~200 MWt (6.25% nominal) during the April 26 test |
| Active core dimensions | 11.8 m diameter × 7.0 m height | Large dimensions relative to neutron migration length enable independent regional power oscillations |
| Graphite moderator stack | ~1,700 tonnes total; 25 × 25 × 60 cm blocks; 11.4 cm bore | Primary moderator; ~5% of reactor heat deposited directly in graphite |
| Fuel channels (pressure tubes) | 1,661 total channels (1,659 fueled at Unit 4); 88 mm OD / 80 mm ID | Zirconium alloy in core welded to stainless steel ends; individual boiling coolant paths |
| Fuel assemblies and loading | ~194 tonnes U as UO₂; two stacked 3.5–3.65 m bundles/channel (18 rods/bundle: 6 inner, 12 outer; 13.6 mm OD, 0.9 mm Zr cladding) | Low initial enrichment (1.8% U-235 per MIT Press historical review; ~1.8–2.0% across RBMK literature); design burnup 20 MWd/kg; Unit 4 average burnup on April 26 was 10.3 MWd/kg |
| Primary coolant system | Boiling light water in 2 independent loops; 8 MCPs total (3 active + 1 standby per loop at 8,000 m³/h each); 4 steam separator drums | Outlet temperature ~290 °C; all 8 pumps ran simultaneously during the test |
| Control and Protection System (RCPS) | 211 boron carbide (B₄C) absorber rods in dedicated, independently water-cooled channels | 187 top-entry rods + 24 bottom-entry shortened rods |

To manage the massive core's spatial neutron flux, Unit 4 utilized 211 boron carbide control rods housed in channels cooled by an independent, non-boiling light-water circuit. According to Kyoto University Research Reactor Institute (KURRI) technical documentation—consistent with the 187 top-entry and 24 bottom-entry split documented in IAEA *INSAG-7* and TE-2085—Unit 4's 211 rods were partitioned functionally as follows:

| **Control Rod Functional Group** | **Rod Count** | **Entry Direction** | **Primary Control Role** |
| --- | --- | --- | --- |
| Manual control rods (RR) | 115 | Top-down | Radial/azimuthal flux shaping and reactivity compensation |
| Emergency protection rods (AZ / EPS) | 24 | Top-down | Reactor scram upon trip signal or AZ-5 press |
| Local emergency protection rods (LAZ / LAP) | 24 | Top-down | Zonal overpower protection across core regions |
| Global automatic control rods (AR) | 12 | Top-down | Automatic total power regulation (no graphite displacer) |
| Local automatic control rods (LAR / LAC) | 12 | Top-down | Zonal power distribution stabilization (inoperative below 10% power) |
| Shortened absorber rods (USP) | 24 | Bottom-up | Manual axial power-profile flattening in lower core |
| **Total RCPS Inventory** | **211** | **187 top / 24 bottom** | **Autonomous water-cooled channels** |

Later RBMK modifications and some simplified post-Chernobyl neutronic models (such as Mercier et al., 2021) represent 32 shortened bottom-entry rods and 179 top-entry rods, reflecting subsequent RBMK core configurations rather than Unit 4's April 1986 baseline.

##### Positive Void Coefficient vs. Western Light-Water Reactors

The root neutronic vulnerability of the RBMK-1000 stemmed from decoupling moderation from cooling. In reactor physics, the infinite multiplication factor *k*∞ = η × ε × *p* × *f* depends critically on the competition between resonance escape probability (*p*, the fraction of fast neutrons surviving slowing-down to thermal energies) and thermal utilization (*f*, the fraction of thermal neutrons absorbed in fuel rather than coolant or structural materials).

| **Reactivity Feature** | **RBMK-1000 (Pre-Chernobyl Unit 4)** | **Western PWR / BWR** |
| --- | --- | --- |
| Moderator vs. Coolant | Solid graphite moderator; boiling light-water coolant | Light water serves as *both* moderator and coolant |
| Moderation Regime | Overmoderated graphite lattice; water acts mainly as a neutron absorber | Undermoderated lattice; water density governs neutron thermalization |
| Effect of Steam Void Formation | Less water absorbs fewer thermal neutrons (*f* rises sharply while graphite sustains *p*) → reactivity **increases** | Less water slows down fewer fast neutrons (*p* drops more than *f* rises) → reactivity **decreases** |
| Void Reactivity Coefficient | **Strongly positive:** ~+4.5 β to +4.7 β nominal (~20–25 pcm/% void); climbed to **+5.0 β to +5.5 β** at low power/low ORM | **Strongly negative** across operating regimes (inherently self-limiting) |
| Fuel Doppler Coefficient | Negative (~−2.1 pcm/°C in published RBMK reference data) | Negative (prompt arrest of power spikes) |
| Moderator Temp. Coefficient | Positive for graphite (~+8 pcm/°C, slow thermal inertia) | Negative at operating temperature |
| Fast Power Coefficient | **Positive** at low power, high burnup, and low ORM—violating Soviet OPB-82 §2.2.2 and NSR-04-74 §3.2.2 | Negative across operating envelope |

Critically, the RBMK-1000's void coefficient was not a fixed constant. *INSAG-7* documented that while a freshly loaded RBMK core containing 211 fixed boron additional absorbers exhibited a slightly negative void coefficient (−0.22 βeff), removing those absorbers as fuel burnup accumulated drove the void coefficient sharply positive. By April 26, 1986, Unit 4 had reached an average burnup of 10.3 MWd/kg with its fixed absorbers removed. With an effective delayed neutron fraction βeff ≈ 0.007 (as noted in secondary technical summaries of *INSAG-7*), primary KURRI and IAEA analyses establish that the positive void coefficient climbed to ~+4.5 β to +4.7 β (~20–25 pcm/% void) at nominal power and reached +5.0 βeff (and up to ~+5.5 β in secondary *INSAG-7* reconstructions) when control rods were withdrawn at low power. In that regime, rapid positive void reactivity overwhelmed the prompt negative uranium-238 Doppler feedback, turning the overall **fast power coefficient positive**—a direct breach of Soviet General Safety Provisions (OPB-82 Paragraph 2.2.2, GSP-73 Article 2.2.3, and NSR-04-74 Article 3.2.2), which stipulated that the fast/total power coefficient should not be positive under any operational or primary heat-removal conditions.

#### 2. Control-Rod Geometry and the Positive Scram (End-Effect) Defect

Even a reactor with a large positive void coefficient requires a rapid reactivity insertion—or a failure of its shutdown system—to enter prompt criticality. In the RBMK-1000, the shutdown system itself contained the mechanical trigger.

With the exception of the 12 automatic control rods, every top-entry RBMK control and emergency protection rod carried a **4.5 m long hollow graphite cylinder ("displacer")** attached below the boron carbide (B₄C) absorber section (an annular ring with inner radius 2.52 cm and outer radius 3.28 cm in the neutronic benchmark of Mercier et al., 2021) via a **1.25 m water-filled telescopic linkage**. Exact sub-type lengths of the B₄C absorber sections from *INSAG-7* Fig. 1 and Fig. II-13 were not reproduced verbatim in the retrieved extracts; IAEA TE-2085 describes Unit 4's 187 top-entry rods as 5 m absorber rods, while secondary engineering courseware cites a 7.0 m absorber height, and *INSAG-7* notes that the original draft RBMK design envisaged full 7.0 m absorbers and 7.0 m displacers.

Soviet designers attached graphite displacers to neutron-absorbing shutdown rods because the 211 RCPS channels were continuously filled with light water from an autonomous cooling circuit. Whenever a boron carbide absorber was withdrawn from the 7.0 m active core, leaving pure light water in its place would have created a permanent neutron sink inside the core, degrading neutron economy and narrowing the reactivity span between a rod's inserted and withdrawn states. Hanging a graphite displacer below the absorber kept the vacated channel filled with moderating graphite rather than neutron-absorbing water, simultaneously improving fuel economy and increasing each rod's control worth.

The fatal engineering compromise lay in shortening the graphite displacer from the draft design's 7.0 m down to **4.5 m**. Secondary engineering analyses attribute this shortening to civil-construction economics: a 7.0 m displacer would have required a full 7 m of vertical clearance beneath the core to accommodate the displacer during full insertion, whereas a 4.5 m displacer reduced sub-reactor hall height and construction cost. That 2.5 m reduction created a hazardous vertical geometry inside the 7.0 m core whenever a top-entry rod sat at its upper limit stop (1.25 m + 4.5 m + 1.25 m = 7.0 m), which reversed the intended shutdown physics during the opening seconds of an AZ-5 scram:

| **Axial Zone of 7.0 m Active Core** | **Fully Withdrawn State (t = 0 s)** | **After Initial 1.25 m AZ-5 Descent (t ≈ 3.1 s at 0.4 m/s)** | **Resulting Local Reactivity Effect** |
| --- | --- | --- | --- |
| **Top 1.25 m** (5.75–7.00 m height) | 1.25 m upper telescopic water-filled gap | Boron carbide (B₄C) absorber enters top 1.25 m | **Negative reactivity** (boron replaces light water) |
| **Middle 4.50 m** (1.25–5.75 m height) | 4.5 m graphite displacer centered in core | Upper 1.25 m water gap moves into upper-middle zone; 3.25 m of graphite displacer remains in lower-middle zone | Transitional shift of moderating graphite downward |
| **Bottom 1.25 m** (0.00–1.25 m height) | 1.25 m column of neutron-absorbing light water | Lower 1.25 m of graphite displacer pushes light water out of bottom channel | **Positive reactivity surge** (moderator replaces absorber in lower core) |

Compounding this geometric flaw was the slow insertion speed of the RBMK emergency protection system: electric motor drives lowered the rods at just **0.4 m/s**, requiring **18–20 seconds** for full 7.0 m travel into the core (7.0 m ÷ 0.4 m/s = 17.5 s, plus mechanical end-of-travel damping). During the critical first **~3.1 seconds** of an AZ-5 scram (1.25 m ÷ 0.4 m/s = 3.125 s), every fully withdrawn rod simultaneously drove its graphite displacer down through the 1.25 m bottom water column. In an undisturbed core with a symmetric axial flux profile and normal rod insertion, negative reactivity from boron carbide entering the upper core outweighed the bottom-end positive effect. Under Unit 4's degraded April 26 core state, however, the lower core dominated neutron multiplication—turning the first 3 seconds of emergency shutdown into a runaway reactivity trigger.

#### 3. Pre-Test Transient, Xenon-135 Dynamics, and the Final 45-Second Chronology

On April 25, 1986, Chernobyl Unit 4 was scheduled to shut down for its first routine maintenance outage since entering service in December 1983. Management planned to exploit the shutdown to conduct a long-delayed electrical safety test: verifying whether the rotational kinetic energy of coasting Turbogenerator No. 8 (TG-8), after its steam supply was cut off, could power four of the eight main circulating pumps (MCPs Nos. 13, 14, 23, and 24) for ~45 seconds—bridging the gap during an external power failure until emergency diesel generators achieved full load.

##### From Power Reduction to an Unstable Core State (April 25–26)
1. **01:06 to 23:10 (April 25) — Half-Power Hold and the 9–10 Hour Kiev Grid Delay:** Power reduction began at 01:06 with an Operating Reactivity Margin (ORM) of 31 manual rods. Around 07:00–07:10 at ~1,500 MWt, ORM dipped to ~15 equivalent rods (SKALA registered 13.2 manual rods, excluding 12 partly inserted automatic rods). By 13:05, thermal power reached 1,600 MWt (50% nominal); TG-7 was taken offline and station loads were transferred to TG-8. At 14:00, the Emergency Core Cooling System (ECCS) was isolated per the test program, while the Kiev electrical grid controller requested that further power reduction be delayed to meet grid demand. Holding steady at 1,600 MWt for ~9–10 hours until 23:10 did *not* deepen xenon-135 poisoning; rather, xenon equilibrated downward toward the 1,600 MWt power level, allowing ORM to recover toward ~26 rods. The principal impact of the delay was operational: it shifted the test onto the midnight crew.
2. **23:10 (April 25) to 01:00 (April 26) — The Plunge to 30 MWt and Xenon-135 Buildup:** Power reduction resumed at 23:10, passing 720 MWt at 00:05—inside the test program's planned 700–1,000 MWt window. At 00:28, during transfer from local to global automatic power regulation at ~500 MWt, thermal power dropped abruptly to **30 MWt**. Whereas *INSAG-1* attributed this drop strictly to operator error, *INSAG-7* concluded it could have stemmed from either operator error or control-system malfunction. Dropping to 30 MWt triggered rapid xenon-135 buildup alongside reduced steam voiding and graphite cooldown. To counter the drop and restore power, operators withdrew manual control rods, stabilizing the reactor at **200 MWt** by **01:00**—fast enough to avoid complete xenon stall, but far below the planned 700–1,000 MWt test window.
3. **01:03 to 01:19 — Eight-Pump Overcooling and Erosion of the Subcooling Margin:** In accordance with the test arrangement, standby MCPs were switched into the left cooling circuit at 01:03 and the right circuit at 01:07, placing all **8 MCPs** in simultaneous operation (four on station service power, four on TG-8). Pumping near-full-power coolant volume through a core generating just 200 MWt collapsed steam voids, injecting negative reactivity that necessitated further withdrawal of manual rods. Around 01:19, struggles with water level and pressure in the steam-separator drums led to sharp feedwater adjustments and deactivation of automatic drum-level and pressure trip interlocks. Circulating massive flow with minimal steam extraction and subsequent sharp reductions in cold feedwater raised core-inlet coolant temperatures right up to saturation—eroding the **subcooling margin** to near zero so that even a minor flow reduction or power rise would trigger immediate bulk boiling.
4. **01:22:30 — ORM Collapse Without Control-Room Visibility:** Magnetic tape data recorded by the **SKALA** centralized computer at 01:22:30 later enabled post-accident reconstruction indicating that Unit 4's ORM had fallen to **6–8 effective manual control rods** (cited as 8 rods in WNA's summary and 6–8 rods in *INSAG-7* Annex II reconstructions)—well below the regulatory minimum of **15 rods** (requiring immediate shutdown) and the normal steady-state band of **26–30 rods**. Crucially, *INSAG-7* emphasized that the SKALA computer and ORM instrumentation sat roughly **50 m from the control console**, no live calculation by the PRIZMA program was run at 01:22:30, and operators likely did not know the ORM had breached 15 rods during the test. Moreover, Soviet operating procedures framed ORM strictly around spatial power-distribution control, never warning operators that low ORM rendered the AZ-5 scram system explosively unstable.

##### The Final 45 Seconds: 01:23:04 to 01:23:49

With parameters stabilized around 01:23, shift supervisors ordered the oscillograph switched on and the turbine stop valves closed at 01:23:04. The following dashboard integrates Unit 4's pre-test boundary state at 01:22:30 with the second-by-second DREG and SKALA telemetry record from 01:23:04 through 01:24.

As the telemetry record above demonstrates, the turbine coast-down proceeded within expected limits for 36 seconds. Although the four pumps powered by TG-8 slowed gradually from 01:23:04 onward—reducing core coolant flow and nudging steam void fraction upward—automatic control rods compensated smoothly, and no emergency or warning alarms registered in the control room. The 1-second timestamp offset documented in *INSAG-7* between the DREG digital logger (**01:23:40**) and the station teletype (**01:23:39**) reflects synchronization differences between separate logging clocks rather than an earlier undetected trip. Only *after* shift supervisor Alexander Akimov ordered the unit shut down and the reactor control operator pressed AZ-5 (accessed primary extracts log "the operator" pressing AZ-5 rather than naming Leonid Toptunov directly) did reactor power accelerate violently, saturating the DREG-3 recorder above 530 MWt within 3 seconds.

#### 4. Neutronics of the 01:23:40 Power Excursion, Prompt Criticality, and Core Disassembly

Understanding why AZ-5 turned lethal at 01:23:40 requires examining both the *axial* flux shape and the *physical* positions of the control rods reconstructed in *INSAG-7* Annex II.

At 01:22:30, the prolonged power transient had concentrated xenon-135 poisoning in the central vertical region of the 7.0 m core, depressing mid-height neutron flux and distorting the axial power distribution into a pronounced **double-humped profile** with distinct peaks near the top and bottom of the core. Simultaneously, the SKALA tape showed that while the *equivalent* ORM was just 6–8 manual rods, **47 physical control rods** were partially inserted into the top of the core—37 of them to depths of less than 1.5 m—while the remaining ~140 top-entry rods sat fully withdrawn at their upper limit stops.

##### Prompt Criticality, Energy Deposition, and Control-Rod Jamming

When AZ-5 was actuated at 01:23:40, roughly 140 fully withdrawn top-entry rods—alongside dozens of shallowly inserted rods—began moving downward simultaneously at 0.4 m/s. Over the first ~3 seconds, boron carbide entered the top of the core (suppressing the upper flux hump), while graphite displacers swept into the 1.25 m bottom water columns across the lower core. Secondary technical summaries of *INSAG-7* estimate this end-effect alone injected **+0.2 β to +1.0 β** of positive reactivity, rapidly concentrating the axial neutron flux peak in the lower third of the core (as tracked at 4 s, 6 s, and 7 s post-AZ-5 in *INSAG-7* Annex II, Fig. II-9).

Because coolant entering the bottom of the channels had almost zero subcooling margin, the localized lower-core power surge immediately flashed liquid water into steam voids. With the positive void coefficient standing at **+5.0 βeff** or higher—and academic neutronic analyses estimating total core voiding worth at **+2 β to +5.6 β**—steam generation fed a self-amplifying reactivity loop that drove net reactivity above **+1.0 βeff** (**prompt criticality**), where fission multiplied on prompt neutrons alone rather than waiting for delayed-neutron precursors.

By 01:23:43, power passed 530 MWt and saturated DREG-3 instrumentation. Because direct telemetry ended above 530 MWt, peak thermal power is inferred from post-accident neutronic modeling and structural irradiation analyses: peer-reviewed literature (De Geer et al., *Nuclear Technology*, 2017/2018) notes estimates that thermal power surged by **at least a factor of 100 over the 3.2 GWt design rating**—that is, **≥320 GWt**—for a few seconds. Informal secondary accounts frequently cite intermediate or unverified figures such as 33,000 MWt (as an alleged last reading) up to ~300,000 MWt, though primary DREG-3 logs saturated at 530 MWt.

Intense adiabatic heating shattered UO₂ pellets, failed zirconium cladding, and dispersed fragmented, superheated fuel directly into liquid coolant, causing explosive steam generation. Multiple zirconium pressure tubes ruptured, overpressurizing the airtight graphite reactor vault. Severe mechanical deformation of the graphite stack and pressure tubes jammed the descending control rods well short of their lower limit switches, as recorded in the chief reactor control engineer's 01:24 log entry (*"Severe shocks; the RCPS rods stopped moving before they reached the lower limit stop switches; power switch of clutch mechanisms is off"*). While the accessed primary extracts describe the rods as stopping short of lower switches—described as "halfway" in WNA's summary and "stuck with their 4.5-m-long graphite displacers close to the lower parts of the fuel elements" by De Geer et al.—they do not state an exact 2.0–2.5 m jamming depth verbatim; however, simple kinematics at 0.4 m/s over the 5.0–6.25 seconds between AZ-5 actuation (01:23:40) and catastrophic hydraulic disruption (01:23:45–01:23:46.25) yields 0.4 m/s × 5.0–6.25 s = 2.0–2.5 m of downward travel, halting the rods before the boron carbide absorbers could quench the excursion.

#### 5. Anatomy of the Two Explosions: Scheme E Mass and Competing Physical Models

Eyewitness accounts inside and outside the plant, together with seismic and acoustic recordings ~100 km west of Chernobyl, indicate that Unit 4 experienced **two distinct major explosions separated by ~2.7–3 seconds**, with the second blast widely perceived as larger.

##### Clarifying the Mass of the Upper Biological Shield (Scheme E / "Elena")

Across both technical and popular literature, the mass of the Upper Biological Shield—formally **Scheme E**, nicknamed **"Elena"**, a circular honeycomb steel disk ~17.0–17.7 m in diameter and 3.0 m thick filled with radiation-shielding aggregate—is variously reported as **1,000 metric tons** or **2,000 metric tons**. This discrepancy reflects differences in which structural components are included in the mass accounting. Summaries from the World Nuclear Association, IAEA-derived briefs, and encyclopedia accounts routinely cite **~1,000 tonnes**, reflecting simplified early estimates of the cover plate structure. Secondary technical discussions referencing the Ignalina RBMK-1500 Sourcebook quote **1,593.905 tonnes** for the filled shield drum alone, excluding attached channels and upper floor plates. By contrast, peer-reviewed analysis by Lars-Erik De Geer et al. (*Nuclear Technology*, 2017/2018) and structural assessments cite **~2,000 tonnes**, encompassing Scheme E together with its shielding fill, upper structural plates, and the hundreds of sheared fuel-channel upper standpipes and coolant pipes welded to it.

Whichever accounting boundary is used, explosive cavity overpressure tore Scheme E loose, hurled it tens of meters upward into the reactor hall, flipped it nearly upright, and dropped it back onto the rim of the reactor shaft tilted at roughly 75° from horizontal (15° from vertical) with mangled fuel channels still attached. Equal and opposite downward thrust crushed the sub-reactor support beams and pressed the Lower Biological Shield (14.5 m diameter × 2.0 m thick) **4 meters downward** into the sub-reactor room.

##### Consensus Steam + Hydrogen Sequence vs. De Geer et al.'s Nuclear-Jet Hypothesis

While the neutronic trigger (positive scram coupled with the positive void coefficient) is firmly established, the physical mechanisms distinguishing the first explosion from the second remain debated in the scientific literature.

| **Analytical Dimension** | **Mainstream Consensus (INSAG-7 / WNA / UNSCEAR)** | **Nuclear-Jet Hypothesis (De Geer, Persson & Rodhe, Nuclear Technology, 2017/2018)** |
| --- | --- | --- |
| **First Explosion** | **Core-wide steam (vapor) explosion:** Superheated steam from ruptured fuel channels pressurizes the reactor vault, shearing pipes and launching Scheme E. | **Localized thermal-neutron nuclear explosions ("fizzles"):** Positive scram triggers ~75-ton-TNT nuclear bursts in one or a few intact maximum-power (3 MW) fuel channels (~01:23:45 local / 21:23:45 UTC). |
| **Second Explosion (~2.7–3 s later)** | **Hydrogen/chemical explosion (or second larger steam explosion):** Exothermic Zr-steam (Zr + 2 H₂O → ZrO₂ + 2 H₂) and graphite-steam reactions generate H₂ (and CO) that detonate upon mixing with air; alternatively, delayed peak steam rupture. | **Core-wide steam explosion:** Occurring **2.7 seconds later**, positive-void-driven bulk steam overpressure ruptures the reactor cavity, lifts Scheme E, and presses the lower lid down 4 m. |
| **Plume Injection Mechanism** | Thermal buoyancy from the explosions and the subsequent 10-day graphite fire lofts fission products into the atmosphere. | Intact pressure tubes channel vertical plasma jets that blow off loose **350 kg** refueling caps, punch through the hall roof, and inject fresh fission debris to **2.5–3.0 km** altitude. |
| **Primary Empirical Basis** | Reactor telemetry (DREG/SKALA), post-accident core/corium inspections, steam and zirconium-water thermodynamics. | Four independent lines: (1) Cherepovets ¹³³Xe/¹³³ᵐXe ratio of **44.5 ± 5.5**; (2) 2016 European meteorological dispersion modeling; (3) Norinsk seismic/acoustic double pulse (2.7 s apart); (4) witness blue flash (~7,000 K plasma) and localized SE lower-lid damage. |
| **Scientific Status** | **Prevailing international consensus** across IAEA, UNSCEAR, and most nuclear safety assessments. | **Peer-reviewed alternative hypothesis** accounting for high-altitude fresh xenon at Cherepovets; relies on indirect atmospheric/forensic inference and has not displaced the steam+hydrogen consensus. |

De Geer, Persson, and Rodhe's study (*Nuclear Technology*, Vol. 201, Issue 1, pp. 11–22, published online November 2017 and in print January 2018) addressed a longstanding forensic anomaly from April 1986: commercial liquid-air noble-gas samples analyzed by the V. G. Khlopin Radium Institute at **Cherepovets** (370 km north of Moscow and 1,000 km north-northeast of Chernobyl) showed an average ¹³³Xe/¹³³ᵐXe activity ratio of **44.5 ± 5.5** (for ¹³³Xe half-life 5.243 days and ¹³³ᵐXe half-life 2.19 days). Because near-equilibrium core xenon (7.1 EBq total core ¹³³Xe inventory vs. 7.2 EBq full equilibrium) was roughly a thousand times more abundant than newly fissioned xenon, bulk releases from the ruptured core should have masked any fresh-fission isotopic signature. Using their Bateman decay code (*Xebate*) and 2016 high-resolution European meteorological reanalysis, De Geer et al. showed that lower-altitude debris from the core rupture and fires drifted northwest toward Scandinavia, whereas debris injected directly into the **2.5–3.0 km altitude band** bent around the Gulfs of Riga and Finland and reached Cherepovets unmixed on April 29 between 03:00 and 15:00 UTC. Fitting the Cherepovets isotopic ratio yielded an explosive nuclear energy release equivalent to **~75 tons of TNT per channel** in one to three maximum-power (3 MW) fuel channels.

De Geer et al. corroborated this sequence with acoustic and seismic arrivals recorded near **Norinsk** (~100–107 km west of Chernobyl, arriving ~5.5 minutes post-event at 338.5 m/s sound speed, matching ~112 km), which showed **two impulses separated by 2.7 seconds**, alongside witness reports of an initial clap/explosion followed seconds later by a **bright blue flash** (which they attributed to hot plasma cooling through ~7,000 K radiating blue blackbody light, distinct from sustained air fluorescence) and the **4 m downward displacement** of the southeastern lower biological shield. Nevertheless, De Geer et al.'s scenario remains a peer-reviewed alternative hypothesis rather than consensus: its atmospheric and forensic evidence is indirect, and mainstream *INSAG-7* and UNSCEAR assessments continue to model the destruction as successive steam (or steam followed by hydrogen/syngas) explosions driven by the prompt-critical nuclear surge.

#### 6. Institutional Warnings, INSAG-7's Reversal of INSAG-1, RBMK Retrofits, and UNSCEAR Casualties

The positive scram and void-instability mechanisms that destroyed Unit 4 were not unforeseen anomalies; they had surfaced repeatedly over the preceding decade and were documented inside Soviet nuclear design institutes.

##### Prior Precursors and Unheeded Technical Warnings

In **November 1975**, Unit 1 of the **Leningrad NPP** suffered a severe reactivity transient that ruptured fuel channels and caused a partial core meltdown, demonstrating the RBMK's extreme spatial instability and positive void/power feedback. Rather than redesigning the reactor physics to eliminate the positive void coefficient, Soviet authorities introduced an administrative lower limit on ORM and revised operating manuals. A more severe partial meltdown struck **Chernobyl Unit 1 on September 9, 1982**, permanently damaging graphite columns and forcing the unit to operate thereafter at 800 MWe (a 20% capacity reduction).

Even more directly, during late-1983 physical startup tests at both **Ignalina Unit 1 (RBMK-1500)** and **Chernobyl Unit 4**, engineers experimentally observed power surges upon emergency rod insertion—the **positive scram effect**. As cited from *INSAG-7* (page 44) in secondary historical reviews, the Scientific Manager (Kurchatov Institute) explicitly warned of the "extremely dangerous nature of this effect," and the Chief Design Institute (**NIKIET**) issued formal **Letter No. 050-01/1-120 on February 2, 1984** acknowledging the phenomenon. According to Anatoly Dyatlov's technical rebuttal in *Nuclear Engineering International*, a redesigned control rod was drafted by December 1984 (an earlier February 22, 1977 NIKIET proposal, Letter No. 264, regarding shortened rods had likewise gone unimplemented at Unit 4). None of these hardware fixes were installed at Chernobyl Unit 4 before April 1986, and plant operators were never warned that pressing AZ-5 at low ORM could accelerate the core. Within the Kurchatov Institute itself, **V. P. Volkov** (Head of the Group for Nuclear Power Station Reliability and Safety) sent a formal memorandum to Institute Director A. P. Aleksandrov detailing RBMK safety defects, and after the disaster joined specialists A. A. Yadrikhinsky and B. G. Dubovsky in challenging the official verdict blaming plant operators—facts documented in historical publications and Dyatlov's memoirs, though the exact dates and verbatim text of Volkov's memoranda were not reproduced in the retrieved extracts.

##### How INSAG-7 (1992) Overturned INSAG-1 (1986)

The initial international assessment in **IAEA INSAG-1 (1986)** relied heavily on the Soviet presentation at the August 1986 Vienna Post-Accident Review Meeting—a narrative shaped under the Interdepartmental Science and Technology Council chaired by A. P. Aleksandrov, the scientific leader of the RBMK program. *INSAG-1* attributed the catastrophe primarily to operator violations. Six years later, **IAEA INSAG-7 (1992)**—drawing on independent post-Soviet technical commissions (Annex I and Annex II)—substantially overturned that verdict:

| **Contested Claim in INSAG-1 (1986)** | **Reassessment in INSAG-7 (1992) and Annexes I–II** |
| --- | --- |
| Continuous operation below 700 MWt was strictly forbidden by operating rules. | **Overturned:** Based on incorrect Soviet information; Unit 4 operating procedures contained *no* prohibition against continuous operation below 700 MWt (though executing the test at 200 MWt departed from the 700–1,000 MWt test program). |
| Operating all 8 MCPs simultaneously violated approved flow limits. | **Overturned:** Running 8 pumps was *not* prohibited by pre-accident regulations; bans on operating four pumps per loop at low power were introduced only *after* Chernobyl. |
| The 00:28 power drop to 30 MWt was definitively an operator error. | **Revised:** Could have resulted from either operator error *or* an automatic control-system malfunction. |
| Operators knowingly violated the 15-rod ORM shutdown floor. | **Contextualized:** SKALA sat ~50 m from the control console with no live PRIZMA printout at 01:22:30; operators likely did not know ORM was 6–8 rods, and rules never linked ORM to AZ-5 scram safety. |
| **Root-Cause Verdict:** Human error / operator violations were the primary cause. | **Root-Cause Verdict Overturned: Fundamental reactor design flaws** (positive void/power coefficients, defective control-rod displacers, slow 0.4 m/s scram, lack of low-power in-core instrumentation) and the **absence of an independent nuclear regulator and safety culture** were the primary causes, though operator actions remained "unsatisfactory in many respects". |

##### Post-Chernobyl RBMK Safety Retrofits

Following the accident, Soviet and post-Soviet authorities implemented sweeping hardware, fuel-cycle, and procedural upgrades across all surviving RBMK units—measures largely echoing recommendations ignored a decade earlier after Leningrad 1975.

Beyond suppressing the void coefficient from ~+4.5 β to **+0.7 β** through **80 fixed additional absorbers** (initially 30, later raised to 80), **2.4%–2.5% enriched fuel**, and an elevated steady-state **ORM of 43–48 manual rods**, engineers mechanically neutralized the positive scram defect. First, rod upper travel stops were adjusted to hold rods partially inserted so displacers could not vacate the bottom water column; subsequently, redesigned control rods eliminated the bottom water gap altogether (*INSAG-7* Fig. 1 and Fig. II-13). Regulators also instituted a formal **700 MWt minimum thermal power** for sustained operation and installed a dedicated **24-rod fast-acting emergency protection system (BAZ / БАЗ)** to provide rapid shutdown far faster than the legacy 18–20 s AZ-5 drive (the exact post-retrofit BAZ insertion time in seconds was truncated in the accessed IAEA summary).

##### Verified UNSCEAR 2000 (Annex J) and 2008 (Annex D) Casualty Figures

International epidemiological evaluations in **UNSCEAR 2000 (Annex J)** and its comprehensive update, **UNSCEAR 2008 (Annex D)**, document the verified acute and long-term human toll with strict clinical attribution:

| **Casualty / Health Category** | **Verified UNSCEAR 2000 / 2008 Figure** | **Clinical and Epidemiological Context** |
| --- | --- | --- |
| **Immediate non-radiation deaths** | **2 plant workers** | Killed in the immediate blast/debris aftermath on April 26, 1986 (1 body never recovered per secondary summaries). |
| **Confirmed Acute Radiation Syndrome (ARS)** | **134** plant staff and emergency personnel | Drawn from ~600 onsite responders on day one; whole-body doses **0.8–16 Gy**. Zero ARS cases occurred in the general public. |
| **Early fatal ARS deaths (1986)** | **28 deaths** (within 3–4 months) | Combined with 2 immediate deaths = **30 verified acute fatalities**. Severe beta-radiation skin injuries (10–30× whole-body dose) were a major factor in 19 of the 28 deaths. |
| **Later deaths among ARS survivors (1987–2006)** | **19 deaths** (of 106 survivors) | Varied causes not necessarily linked to radiation: 7 non-cancers, 6 sudden cardiac arrests, 5 malignancies, 1 trauma (reported through 2004 in earlier summaries, updated to 2006 in UNSCEAR 2008 Annex D). |
| **Childhood/adolescent thyroid cancer** | **>6,000 cases** observed (with 15 fatal cases noted in secondary summaries) | Substantial fraction directly attributable to ¹³¹I-contaminated milk and delayed countermeasures. |
| **Long-term low-dose cancer projections** | *UNSCEAR declines point projection* | UNSCEAR 2008 explicitly declined to model absolute excess deaths from low population doses; the 2006 Chernobyl Forum (Cardis) estimated ~4,200 lifetime excess cancer deaths (~4,000 rounded) among the 605,000 most exposed workers, evacuees, and residents (~9,000 adding 6.8 million people across Eastern Europe). |

#### 7. Persistent Engineering Myths and Technical Clarifications

Popular accounts—and early secondary literature rooted in *INSAG-1*—continue to perpetuate four technical misconceptions that obscure the actual reactor physics of April 26, 1986.

**Myth 1: "Only 6–8 physical control rods were left in the core."** Operating Reactivity Margin (ORM) is not a count of physical control rods inside the core; it is an integral reactivity measure expressed in units of *equivalent fully inserted manual control rods*. As reconstructed in *INSAG-7* Annex II (Fig. II-6), **47 physical control rods** were partially inserted at 01:22:30, including 19 rods at 20–40 cm and 18 rods between 70 and 140 cm. Because rods penetrating only the top edge of a 7.0 m core occupy a low-worth axial zone, all 47 shallowly inserted rods combined delivered reactivity worth equivalent to just **6–8 fully inserted manual rods**.

**Myth 2: "Operators pressed AZ-5 in a panic to stop an explosion or runaway meltdown already underway."** *INSAG-7* and DREG telemetry show that reactor parameters remained within normal test bounds throughout the 36-second turbine coast-down, with zero warning or emergency alarms logged prior to 01:23:40. Shift supervisor Alexander Akimov ordered a **routine full shutdown** at the conclusion of the test ahead of the planned maintenance outage, and AZ-5 served as both the emergency scram and the normal full-shutdown button on the RBMK-1000. The runaway power surge was initiated *by*, rather than the trigger for, pressing AZ-5.

**Myth 3: "Chernobyl exploded like a nuclear bomb."** A commercial thermal power reactor fueled with ~1.8–2.0% enriched uranium dioxide cannot undergo a fast-neutron weapons-grade nuclear detonation, which requires highly enriched fissile material assembled rapidly enough to sustain hundreds of fast-neutron generations before disassembling. Even during Unit 4's prompt-critical thermal-neutron excursion—and even under De Geer et al.'s localized ~75-ton-TNT "nuclear fizzle/jet" hypothesis—rapid thermal expansion and mechanical core disassembly immediately quenched the chain reaction, producing steam- and hydrodynamic-driven destruction orders of magnitude below a nuclear weapon.

**Myth 4: "The 10-hour Kiev grid hold poisoned the reactor with xenon-135 before the test resumed."** Holding steady at 50% power (1,600 MWt) from ~13:05 to 23:10 allowed xenon-135 to *decay downward* toward the 1,600 MWt equilibrium, letting ORM recover rather than deepening an iodine pit. The acute xenon transient began only after 23:10—specifically following the sudden 00:28 drop from ~500 MWt to **30 MWt**—and even then operators stabilized power at 200 MWt quickly enough to prevent a full stall, making xenon's fatal contribution not an unbreakable stall, but the excessive rod withdrawal and double-humped axial flux distribution that turned AZ-5 into a detonation trigger.

#### Sources

1. [Sequence of Events – Chernobyl Accident Appendix 1](https://world-nuclear.org/information-library/appendices/chernobyl-accident-appendix-1-sequence-of-events)
2. [RBMK - Wikipedia](https://en.wikipedia.org/wiki/RBMK)
3. [Updating of INSAG-1](https://www-pub.iaea.org/MTcd/publications/PDF/Pub913e_web.pdf)
4. [(PDF) A simplified analysis of the Chernobyl accident - ResearchGate](https://www.researchgate.net/publication/348625574_A_simplified_analysis_of_the_Chernobyl_accident)
5. [Lecture 19: Control Rod Physics - Diffusive Press](https://diffusivepress.org/courseware/cbe30235/lecture%2019%20notes.pdf)
6. [The Chernobyl accident, step by step · Reactor Atlas](https://reactoratlas.com/en/wiki/accidents/chernobyl)
7. [Anatoly Dyatlov: Chernobyl Insights | PDF | Nuclear Fission - Scribd](https://www.scribd.com/document/708251356/How-it-was-Anatoly-Dyatlov)
8. [Into the Core - Information : r/chernobyl - Reddit](https://www.reddit.com/r/chernobyl/comments/cadnky/into_the_core_information/)
9. [INSAG-7 question : r/chernobyl - Reddit](https://www.reddit.com/r/chernobyl/comments/1mdni6o/insag7_question/)
10. [Chernobyl — Reactor No. 4, 26 April 1986 — technical case study](https://mendeleiev.org/case-studies/chernobyl)
11. [Positive Void -> Power Coefficient and Operating Reactivity Margin](https://www.reddit.com/r/chernobyl/comments/enzw6k/positive_void_power_coefficient_and_operating/)
12. [Recent Research Activities about the Chernobyl NPP Accident in](http://large.stanford.edu/courses/2014/ph241/alnoaimi2/docs/kr79.pdf)
13. [RBMK - project orlan](https://projectorlan.com/articles/rbmk.html)
14. [What is the negative void coefficient and how can it be improved or](https://www.quora.com/What-is-the-negative-void-coefficient-and-how-can-it-be-improved-or-increased-for-a-nuclear-reactor)
15. [Why do some reactors have positive reactivity coefficients, and what](https://www.quora.com/Why-do-some-reactors-have-positive-reactivity-coefficients-and-what-risks-do-they-pose-compared-to-those-with-negative-ones)
16. [RBMK - Grokipedia](https://grokipedia.com/page/RBMK)
17. [A Nuclear Jet at Chernobyl Around 21:23:45 UTC on April 25, 1986](https://www.tandfonline.com/doi/full/10.1080/00295450.2017.1384269)
18. [(PDF) A nuclear jet at chernobyl around 21:23:45 UTC on April 25](https://www.researchgate.net/publication/321130152_A_nuclear_jet_at_chernobyl_around_212345_UTC_on_April_25_1986)
19. [Chernobyl disaster - Wikipedia](https://en.wikipedia.org/wiki/Chernobyl_disaster)
20. [no75-!NSAG-1 - INIS-IAEA](https://inis.iaea.org/records/8e700-gms57/files/53074791.pdf)
21. [Major Mistakes of Episode 5 : r/chernobyl - Reddit](https://www.reddit.com/r/chernobyl/comments/c7dyx5/major_mistakes_of_episode_5/)
22. [Saving Concrete, Dooming the Soviet Union - Late Discovery and](https://www.reddit.com/r/chernobyl/comments/vno0bn/saving_concrete_dooming_the_soviet_union_late/)
23. [Chernobyl disaster: what happened, causes and death toll](https://energynews.pro/en/chernobyl-disaster-what-happened-causes-and-death-toll)
24. [Multi-side Approach to the Realities of the Chernobyl NPP Accident](http://www.rri.kyoto-u.ac.jp/NSRG/reports/kr139/pdf/kr139.pdf)
25. [Uranium of Low Enrichment and Plutonium Extraction : r/chernobyl](https://www.reddit.com/r/chernobyl/comments/xg2j0v/underlying_design_uranium_of_low_enrichment_and/)
26. [NUREG-1250, "Report on the Accident at the Chernobyl Nuclear](https://www.nrc.gov/docs/ML0716/ML071690245.pdf)
27. [Soviet Report on the Chernobyl Accident.](https://www.nrc.gov/docs/ML1536/ML15365A567.pdf)
28. [RBMK Reactors – Appendix to Nuclear Power Reactors](https://world-nuclear.org/information-library/appendices/rbmk-reactors)
29. [Scientists May Have been Wrong About Chernobyl Explosions, Says](https://www.nucnet.org/news/scientists-may-have-been-wrong-about-chernobyl-explosions-says-study)
30. [Experiences and Lessons Learned in Managing Severely Damaged](https://www-pub.iaea.org/MTCD/publications/PDF/TE-2085web.pdf)
31. [Chapter 1. Soviet and Russian Strategic Nuclear Forces](https://direct.mit.edu/books/edited-volume/chapter-pdf/2177563/9780262281706_cak.pdf)
32. [THE CHER¡{OBYL ACCIDBNT: - MSpace - University of Manitoba](https://mspace.lib.umanitoba.ca/jspui_org/bitstream/1993/17646/1/Dyck_The_Chernobyl.pdf)
33. [A simplified analysis of the Chernobyl accident | EPJ N](https://www.epj-n.org/articles/epjn/full_html/2021/01/epjn200018/epjn200018.html)
34. [NUCLEAR DEVELOPMENT AND PROLIFERATION - CIA](https://www.cia.gov/readingroom/docs/CIA-RDP09-00997R000100260001-0.pdf)
35. [Chernobyl - A Canadian Technical Perspective - Nuclear Engineering](http://www.nuceng.ca/canteach-vba/library/NJC-1-3-02.pdf)
36. [Partial meltdowns at Leningrad and Chernobyl - Wikipedia](https://en.wikipedia.org/wiki/Partial_meltdowns_at_Leningrad_and_Chernobyl)
37. [Nuclear Engineering Handbook - Xylene Power Ltd.](https://www.xylenepower.com/Nuclear_Engineering_Handbook.pdf)
38. [•^y International Atomic Energy Agency IAEA-TC-610 Division of](https://inis.iaea.org/records/kb06g-yh690/files/20012480.pdf?download=1)
39. [Nuclear Reactor Systems: A technical, historical and dynamic](https://dokumen.pub/nuclear-reactor-systems-a-technical-historical-and-dynamic-approach-9782759819850-9782759806690.html)
40. [Design, Analysis, and Optimization of Breed-and-Burn Reactor](https://escholarship.org/content/qt8xt8m141/qt8xt8m141_noSplash_fc19a79495f95779bf8be7b890f852f5.pdf)
41. [PROFILES SUMMARY](https://www-pub.iaea.org/MTCD/Publications/PDF/SupplementaryMaterials/P1728/Summary_web.pdf)
42. [Were the graphite displacers of the control rods shortened? (warning](https://www.reddit.com/r/chernobyl/comments/cd96tz/were_the_graphite_displacers_of_the_control_rods/)
43. [Ignalina 1983 and the discovery of the positive scram effect - Reddit](https://www.reddit.com/r/chernobyl/comments/cq3qkm/ignalina_1983_and_the_discovery_of_the_positive/)
44. [The case for the shortened graphite displacers effect not existing in](https://www.reddit.com/r/chernobyl/comments/kmxlf8/the_case_for_the_shortened_graphite_displacers/)
45. [The Turkish Model for Transition to Nuclear Power - Edam](https://edam.org.tr/wp-content/uploads/2011/10/edamreportnuclear.pdf)
46. [Chernobyl Record | PDF | Nuclear Fission | Absorbed Dose - Scribd](https://www.scribd.com/doc/40414231/Chernobyl-Record)
47. [What is the actual role of Xenon Poisoning? : r/chernobyl - Reddit](https://www.reddit.com/r/chernobyl/comments/c0pj5u/what_is_the_actual_role_of_xenon_poisoning/)
48. [Adult Telephone : r/chernobyl - Reddit](https://www.reddit.com/r/chernobyl/comments/eaqv7s/adult_telephone/)
49. [What happened at Leningrad in 1975? : r/chernobyl - Reddit](https://www.reddit.com/r/chernobyl/comments/dv7kni/what_happened_at_leningrad_in_1975/)
50. [Shortened Absorber Rods automatic insertion on AZ-5 (getting](https://www.reddit.com/r/chernobyl/comments/xhy8mk/shortened_absorber_rods_automatic_insertion_on/)
51. [The Accident and the Safety of RBMK-Reactors February 1996](https://www.grs.de/sites/default/files/2024-03/GRS_121_eng_0.pdf)
52. [Chernobyl disaster - Wikipedia - WeCanFigureThisOut.org](https://www.wecanfigurethisout.org/ENERGY/Web_notes/Nuclear/Nuclear_But_They_Blow_Up_Supporting_Files/Chernobyl%20disaster%20-%20Wikipedia.pdf)
53. [WORKING MATERIAL - INIS-IAEA](https://inis.iaea.org/records/fscgb-hxb06/files/28053748.pdf?download=1)
54. [Chernobyl Unit 4 — RBMK Control Room & SKALA - Dennis Hilk](https://www.dennishilk.com/museum/chernobyl-control-room/)
55. [NUCLEAR SAFETY OF RBMK REACTORS - CORE](https://core.ac.uk/download/pdf/14696543.pdf)
56. [Was the Chernobyl NPP management aware of the RBMK flaws](https://www.quora.com/Was-the-Chernobyl-NPP-management-aware-of-the-RBMK-flaws-before-the-accident)
57. [Was the Chernobyl accident partially due to the fact the reactor was](https://www.quora.com/Was-the-Chernobyl-accident-partially-due-to-the-fact-the-reactor-was-intended-to-produce-plutonium-as-well-as-electricity)
58. [How heavey was and how high did the biological shield get lifted](https://www.reddit.com/r/chernobyl/comments/st4hqx/how_heavey_was_and_how_high_did_the_biological/)
59. [Chernobyl Nuclear Power Plant sarcophagus - Wikipedia](https://en.wikipedia.org/wiki/Chernobyl_Nuclear_Power_Plant_sarcophagus)
60. [Helen in the Zone. : r/stalker - Reddit](https://www.reddit.com/r/stalker/comments/1v3h1ps/helen_in_the_zone/)
61. [This shot of the exposed core is one of the creepiest things I've ever](https://www.reddit.com/r/ChernobylTV/comments/bwk87t/this_shot_of_the_exposed_core_is_one_of_the/)
62. [A Nuclear Jet at Chernobyl Around 21:23:45 UTC on April 25, 1986](https://www.tandfonline.com/doi/pdf/10.1080/00295450.2017.1384269)
63. [UNSCEAR 2008 Report - Annex D (corr)](https://www.unscear.org/unscear/uploads/documents/publications/UNSCEAR_2008_Annex-D-CORR.pdf)
64. [Reinterpreting Chernobyl - Nuclear Engineering International](https://www.neimagazine.com/advanced-reactorsfusion/reinterpreting-chernobyl-5991960/)
65. [New Study Rewrites How We Thought The Chernobyl Meltdown](https://www.iflscience.com/new-study-rewrites-how-we-thought-the-chernobyl-meltdown-occurred-44803)
66. [Recent Research Activities about the Chernobyl NPP Accident in](http://www.rri.kyoto-u.ac.jp/NSRG/reports/kr79/kr79pdf/kr79.pdf)
67. [New finding: nuke blast crippled Chernobyl : r/science - Reddit](https://www.reddit.com/r/science/comments/7duth5/new_finding_nuke_blast_crippled_chernobyl/)
68. [Recherche en Prévision Numérique Contributions to Numerical](https://www.tandfonline.com/doi/full/10.1080/07055900.2022.2038071)
69. [Was there a hydrogen explosion after the first explosion? : r/chernobyl](https://www.reddit.com/r/chernobyl/comments/13jicdf/was_there_a_hydrogen_explosion_after_the_first/)
70. [Facing the Monster - World Construction Network](https://www.worldconstructionnetwork.com/advanced-reactors-fusion/facing-the-monster-10562146/)
71. [Examples of Risk Information Concealment Practice - PMC - NIH](https://pmc.ncbi.nlm.nih.gov/articles/PMC7175960/)
72. [Chernobyl_disaster.pdf - Slideshare](https://www.slideshare.net/slideshow/chernobyldisasterpdf/255202745)
73. [Interpretation of ORM's Significance as seen by Operators : r/chernobyl](https://www.reddit.com/r/chernobyl/comments/wy2zaq/interpretation_of_orms_significance_as_seen_by/)
74. [Just how responsible was Dyatlov? : r/chernobyl - Reddit](https://www.reddit.com/r/chernobyl/comments/1tjc5jw/just_how_responsible_was_dyatlov/)
75. [Spring, 1993 - Diasporiana](https://diasporiana.org.ua/wp-content/uploads/books/14438/file.pdf)
76. [RBMK NUCLEAR POWER PLANTS: GENERIC SAFETY ISSUES](https://inis.iaea.org/records/6ftyb-zjb95/files/28047194.pdf?download=1)
77. [Qba n Nuclear Society - INIS-IAEA](https://inis.iaea.org/records/msegn-4ze09/files/33064253.pdf?download=1)
78. [Health Effects Due to Radiation from the Chernobyl Accident. Annex](https://www.researchgate.net/publication/260292484_Health_Effects_Due_to_Radiation_from_the_Chernobyl_Accident_Annex_D_of_UNSCEAR_2008_Sources_and_Effects_of_Ionizing_Radiation_Volume_2_Effects)
79. [Chernobyl Accident 1986 - World Nuclear Association](https://world-nuclear.org/information-library/safety-and-security/safety-of-plants/chernobyl-accident)
80. [The Chornobyl Accident - the UNSCEAR](https://www.unscear.org/unscear/en/chernobyl.html)
81. [Report of the United Nations Scientific Committee on the Effects of](https://laradioactivite.r.in2p3.fr/wp-content/uploads/2022/04/UNSCEAR2008.pdf)
82. [11-80076 Report 2008 Annex D PDF - Scribd](https://www.scribd.com/document/461857035/11-80076-Report-2008-Annex-D-pdf)
83. [CHERNOBYL HOW IT HAPPENED - DOKUMEN.PUB](https://dokumen.pub/chernobyl-how-it-happened.html)
84. [53074792.pdf - INIS-IAEA - International Atomic Energy Agency](https://inis.iaea.org/records/92ygd-jqm69/preview/53074792.pdf?include_deleted=0)
85. [ILK](https://www.stmuv.bayern.de/themen/reaktorsicherheit/ilk/doc/en/26_e.pdf)
86. [Diagnosis and Treatment of Radiation Injuries](https://www-pub.iaea.org/MTCD/Publications/PDF/P040_scr.pdf)
87. [Summary report on the post-accident review meeting on ... - INIS-IAEA](https://inis.iaea.org/records/8e700-gms57)
88. [Chernobyl Accident: Exposures and Effects](https://www.irpa.net/irpa10/cdrom/00713.pdf)
89. [Investigations into the Chernobyl disaster - Wikipedia](https://en.wikipedia.org/wiki/Investigations_into_the_Chernobyl_disaster)
90. [Tschernobyl](https://www.grs.de/sites/default/files/publications/GRS-121_Deut.pdf)
91. [Nuclear fuel - Wikipedia](https://en.wikipedia.org/wiki/Nuclear_fuel)
92. [Nuclear Power, Climate Policy and Sustainability](https://www.bmluk.gv.at/dam/jcr:bded871a-3411-4a4b-a695-ac360bd6dac2/Atom_Argumentarium_2007_en.pdf)
93. ["Design Features of Soviet RBMK-1000/Chernobyl-4 Reactor."](https://www.nrc.gov/docs/ML2020/ML20202G309.pdf)
94. [New theory rewrites opening moments of Chernobyl disaster](https://www.sciencedaily.com/releases/2017/11/171117085130.htm)
95. [New theory rewrites opening moments of Chernobyl disaster](https://www.eurekalert.org/news-releases/549812)
96. [Nuke blast may have triggered Chernobyl disaster: study](https://www.newindianexpress.com/pti-news/2017/Nov/20/nuke-blast-may-have-triggered-chernobyl-disaster-study-1706033.html)
97. [Scientists have a new theory on how the Chernobyl disaster unfolded](https://en.azvision.az/news/75594/scientists-have-a-new-theory-on-how-the-chernobyl-disaster-unfolded.html)
98. [Safety Reports Series No. 101](https://www-pub.iaea.org/MTCD/Publications/PDF/PUB1891_web.pdf)
99. [Acute radiation syndrome - Wikipedia](https://en.wikipedia.org/wiki/Acute_radiation_syndrome)
100. [SAFETY ASSESSMENT OF PROPOSED MODIFICATIONS FOR](https://inis.iaea.org/records/2jw1s-b4f96/files/28047193.pdf?download=1)
101. [Ignalina RBMK-1500 Safety Overview | PDF | Nuclear Power Plant](https://www.scribd.com/document/803621933/IGNALINA-RBMK-1500-Source-book)
102. [Graphite Rods and Chernobyl's Surge | PDF | Nuclear Reactor](https://es.scribd.com/presentation/920963789/Chernobyl-PPT)
103. [The Chernobyl Reactor: Design Features and Reasons for Accident](https://www.rri.kyoto-u.ac.jp/NSRG/reports/kr79/kr79pdf/Malko1.pdf)
104. [Nuclear Power Reactors in the World - Certifico Srl](https://www.certifico.com/news/nuclear-power-reactors-in-the-world)
105. [Fundamentals of Power Reactors Module One Science ... - canteach](https://canteach.candu.org/content%20library/19930201.pdf)
106. [Adams Engine – Goal is cheap, ultra low emission fuel coupled to](https://atomicinsights.com/adams-engine-goal-is-cheap-ultra-low-emission-fuel-coupled-to-cheap-machinery/)
107. [The Essential CANDU - UNENE](https://unene.ca/essentialcandu/pdf/TheEssentialCANDU-Vol1-r.pdf)
108. [Why did energy level drop after switching to global automatic control?](https://movies.stackexchange.com/questions/101558/why-did-energy-level-drop-after-switching-to-global-automatic-control)
109. [Lars-Erik DE GEER | Nuclear Weapon issues | Research profile](https://www.researchgate.net/profile/Lars-Erik-De-Geer)
110. [and Actions for a Severe Accident in a Nuclear Power Plant](https://inis.iaea.org/records/sv2ef-t9146/files/52048853.pdf?download=1)
111. [Nuclear fission: From E. Fermi to Adm. Rickover, to industrial ... - UNIPI](https://arpi.unipi.it/retrieve/e0d6c92e-861d-fcf8-e053-d805fe0aa794/14-scieweb-position-paper.pdf)
112. [Severe Accidents in Nuclear Power Plants - INIS-IAEA](https://inis.iaea.org/records/gt124-htd30/files/20006322.pdf?download=1)
113. [Sources and effects of ionizing radiation—UNSCEAR 2008 Report](http://large.stanford.edu/courses/2014/ph241/reid2/docs/unscear-d.pdf)
114. [SOURCES AND EFFECTS OF IONIZING RADIATION - the UNSCEAR](https://www.unscear.org/unscear/uploads/documents/unscear-reports/UNSCEAR_2008_Report_Vol.II.pdf)
115. [sources and effects of ionizing radiation](https://digitallibrary.un.org/record/692851/files/UNSCEAR_2008_Report_Vol-I-CORR.pdf)
116. [(PDF) The Role of Nuclear Energy in Sustainable Development](https://www.researchgate.net/publication/385095574_The_Role_of_Nuclear_Energy_in_Sustainable_Development)
117. [Anatoly Dyatlov — Grokipedia - 知の羅針盤](https://unms.jibbajabba.uk.com/applet-k72pz2a-anatoly-dyatlov/)
118. [NUCLEAR ENERGY ENCYCLOPEDIA](http://136.175.10.10/ebook/pdf/Nuclear_Energy_Encyclopedia_Science_Technology_and_Applications.pdf)
119. [Why Nuclear Reactors Can NEVER Explode (3 Physics Laws)](https://www.youtube.com/watch?v=mN4OPWV56iU)
120. [High Power Channel-Type Reactor (RBMK) | PDF - Scribd](https://www.scribd.com/document/491230007/High-Power-Channel-type-Reactor-RBMK)
121. [Nuclear Safety [2 ed.] 0128183268, 9780128183267 - dokumen.pub](https://dokumen.pub/nuclear-safety-2nbsped-0128183268-9780128183267.html)
122. [Reactor simulator](https://reactorsimulator.com/)
123. [Use of Reprocessed Uranium](https://www-pub.iaea.org/MTCD/publications/PDF/TE_1630_CD/PDF/IAEA-TECDOC-1630.pdf)
124. [Information regarding file reference AB38/2122 Chernobyl Accident](https://assets.publishing.service.gov.uk/media/5e9595c286650c2dcc99a9d1/FOI2019-08634.pdf)
125. [Unconventional options for plutonium disposition - INIS-IAEA](https://inis.iaea.org/records/qfky5-jbz98/files/27041662.pdf?download=1)
126. [dounreay fast reactor: Topics by Science.gov](https://www.science.gov/topicpages/d/dounreay+fast+reactor.html)
127. [Nuclear Power Plants and Sustainability by Timo Martti Heikki](https://skemman.is/bitstream/1946/7712/1/nuclearpowerplantsandsustainability.pdf)
128. [An Information-Physics Post-Mortem of Chernobyl and 2 the Modern](https://zenodo.org/records/20283007/files/The%20Speed%20of%20the%20Calculations%20An%20Information-Physics%20Post-Mortem%20of%20Chernobyl%20and%20the%20Modern%20Reactor%20Fleet.pdf?download=1)
129. [Nuclear Energy - R.Murray (2000).pdf](http://depni.sinp.msu.ru/~hatta/spool/books/Nuclear%20Energy%20-%20R.Murray%20(2000).pdf)
130. [The World Nuclear Industry Status Report 2016 (HTML)](https://www.worldnuclearreport.org/The-World-Nuclear-Industry-Status-Report-2016-HTML)
131. [Dyatlov on A.P. Aleksandrov, V.P. Volkov (and V.L. Ivanov) [part 1]](https://www.reddit.com/r/chernobyl/comments/yefemm/dyatlov_on_ap_aleksandrov_vp_volkov_and_vl_ivanov/)
132. [Planning, Management and Organizational Aspects of the](https://www-pub.iaea.org/MTCD/Publications/PDF/TE-1702_web.pdf)
133. [Imanaka T. - Kyoto University Research Information Repository](https://repository.kulib.kyoto-u.ac.jp/bitstreams/7d3031fc-2f36-4ba5-bf54-430f97ecdc63/download)
134. [Effective Nuclear Regulatory Systems](https://www-pub.iaea.org/MTCD/Publications/PDF/Pub1272_web.pdf)
135. [Chernobyl: The Safety Test — What Really Happened](https://www.vastblueinnovations.com/editorial/what-really-happened/chernobyl)
136. [Chernobyl (Miniseries) | CRV Science Wiki](https://crvscience.com/wiki/chernobyl-miniseries)
137. [Chernobyl Nuclear Power Plant Unit 4 Before the Explosion](https://en.topwar.ru/273944-4-blok-chajes-pered-vzryvom-poslednie-rokovye-shagi-ili-pochemu-nikto-ne-hotel-skazat-stop.html)
138. [Loss Prevention Bulletin - IChemE](https://www.icheme.org/media/1278/lpb251_digimag.pdf)
139. [10.1007/978 3 319 50343 1 | PDF | Nuclear Power | Nuclear Reactor](https://www.scribd.com/document/379166958/10-1007-2F978-3-319-50343-1)
140. [Many investigators believe that the second explosion took place in](https://www.reddit.com/r/chernobyl/comments/e8drdm/many_investigators_believe_that_the_second/)
141. [Paper Puts Forward New Hypothesis On Chernobyl Explosions](https://www.nucnet.org/news/paper-puts-forward-new-hypothesis-on-chernobyl-explosions)
142. [New Study Rewrites First Seconds of Chernobyl Accident - Sci.News](https://www.sci.news/physics/new-study-first-seconds-chernobyl-accident-05452.html)

## How we checked it


Every engineering dimension, physics parameter, timestamp, and casualty figure used in this investigation was checked against primary international safety assessments, technical reactor manuals, and peer-reviewed nuclear physics papers.

| Claim Checked | Result | Primary Source |
|---|---|---|
| RBMK-1000 Unit 4 active core measured 11.8 m in diameter by 7.0 m tall, with ~1,700 tonnes of graphite blocks, 1,661 fuel channels (1,659 fueled), and 211 boron-carbide control rods (187 top-entry, 24 bottom-entry shortened rods). | **Confirmed.** Rated at 3,200 MWt / 1,000 MWe gross; average burnup on April 26, 1986 was 10.3 MWd/kg. | [IAEA INSAG-7 (1992)](https://www-pub.iaea.org/MTcd/publications/PDF/Pub913e_web.pdf) |
| Unit 4's positive void coefficient climbed to +4.5 to +4.7 beta at nominal power and reached +5.0 beta or higher under low-power, high-burnup, low-margin conditions (versus a negative void coefficient in Western PWR/BWR reactors). | **Confirmed.** A fresh core with 211 fixed absorbers started at -0.22 beta, but removing fixed absorbers at 10.3 MWd/kg burnup drove the void coefficient strongly positive and turned the overall fast power coefficient positive, breaching Soviet safety rule OPB-82 §2.2.2. | [IAEA INSAG-7 (1992)](https://www-pub.iaea.org/MTcd/publications/PDF/Pub913e_web.pdf) |
| Top-entry control rods (other than the 12 global automatic rods) carried a 4.5 m graphite displacer suspended by a 1.25 m telescopic linkage, leaving a 1.25 m water column at the bottom of the 7.0 m core when fully withdrawn. | **Confirmed.** At an insertion speed of 0.4 m/s (18 to 20 seconds full stroke), the first ~3.1 seconds of descent pushed graphite into the bottom 1.25 m water column, expelling neutron-absorbing water before the boron-carbide absorber could counter it. | [IAEA INSAG-7 (1992)](https://www-pub.iaea.org/MTcd/publications/PDF/Pub913e_web.pdf) |
| The 9-to-10-hour Kiev electrical grid delay at 50% power (1,600 MWt) poisoned the core with xenon-135. | **Corrected.** Holding steady at 1,600 MWt from ~13:05 to 23:10 allowed xenon-135 to equilibrate downward and let the Operating Reactivity Margin recover toward ~26 rods. Acute xenon poisoning began only after 23:10, especially after the 00:28 drop from ~500 MWt to 30 MWt; the real effect of the delay was pushing the test onto the midnight crew. | [IAEA INSAG-7 (1992)](https://www-pub.iaea.org/MTcd/publications/PDF/Pub913e_web.pdf) |
| Only 6 to 8 physical control rods remained inside the core at 01:22:30. | **Corrected.** Operating Reactivity Margin (ORM) measures reactivity worth in equivalent fully inserted manual rods, not a count of physical rods. Post-accident SKALA tape reconstruction showed 47 physical rods partially inserted into the top of the core (37 of them less than 1.5 m deep), whose combined low-worth effect equaled 6 to 8 fully inserted manual rods—below the 15-rod minimum. | [IAEA INSAG-7 Annex II (1992)](https://www-pub.iaea.org/MTcd/publications/PDF/Pub913e_web.pdf) |
| Operators pressed AZ-5 at 01:23:40 in a panic to stop a runaway explosion already in progress. | **Corrected.** DREG telemetry logged zero warning or emergency alarms during the 36-second turbine coast-down (01:23:04 to 01:23:40). Shift supervisor Alexander Akimov ordered a routine full shutdown at the end of the test using AZ-5, which was also the normal full-shutdown button; the violent power surge began only after AZ-5 was pressed. | [World Nuclear Association — Sequence of Events](https://world-nuclear.org/information-library/appendices/chernobyl-accident-appendix-1-sequence-of-events) |
| DREG-3 power recorders saturated above 530 MWt at 01:23:43, and peak thermal power surged to at least 100 times nominal output (≥320 GWt). | **Confirmed (with nuance).** Direct telemetry ended at DREG-3's 530 MWt ceiling at 01:23:43; higher figures (such as 33,000 MWt or 300+ GWt) come from post-accident neutronic modeling rather than a live control-room meter reading. | [De Geer, Persson & Rodhe, Nuclear Technology (2018)](https://www.tandfonline.com/doi/full/10.1080/00295450.2017.1384269) |
| The Upper Biological Shield (Scheme E / "Elena") weighed 1,000 tonnes versus 2,000 tonnes. | **Reconciled.** Both figures appear in engineering literature because they count different boundaries: ~1,000 tonnes is a simplified early estimate of the bare cover plate, 1,594 tonnes is the filled shield drum alone, and ~2,000 tonnes includes the filled drum plus attached upper floor plates and hundreds of welded coolant standpipes. | [De Geer, Persson & Rodhe, Nuclear Technology (2018)](https://www.tandfonline.com/doi/full/10.1080/00295450.2017.1384269) |
| Two explosions occurred ~2.7 to 3 seconds apart: a steam explosion followed by a hydrogen/second steam blast, versus a localized nuclear jet followed by a steam explosion. | **Confirmed as active scientific distinction.** The IAEA/UNSCEAR consensus models an initial core-wide steam explosion followed by a hydrogen-air or secondary steam explosion. A peer-reviewed 2017/2018 study by De Geer, Persson, and Rodhe proposed an initial localized ~75-ton-TNT thermal-neutron fizzle lofting fresh xenon isotopes to 2.5–3.0 km, followed 2.7 seconds later by the main steam explosion; this remains a peer-reviewed alternative hypothesis, not consensus, and neither model involves a nuclear-weapon detonation. | [De Geer, Persson & Rodhe, Nuclear Technology (2018)](https://www.tandfonline.com/doi/full/10.1080/00295450.2017.1384269) |
| The positive scram effect had already been discovered in late 1983 at Ignalina Unit 1 and Chernobyl Unit 4, and acknowledged by NIKIET in February 1984, before the accident. | **Confirmed.** Following the 1975 Leningrad Unit 1 channel rupture and the late-1983 Ignalina/Chernobyl startup observations, NIKIET Letter No. 050-01/1-120 (February 2, 1984) acknowledged the effect, but hardware fixes were not installed at Unit 4 and operators were never warned. | [IAEA INSAG-7 (1992)](https://www-pub.iaea.org/MTcd/publications/PDF/Pub913e_web.pdf) |
| Post-Chernobyl RBMK retrofits reduced the void coefficient from +4.5 beta to +0.7 beta, eliminated the bottom water gap, raised fuel enrichment to 2.4%–2.5%, and added a 24-rod fast-acting emergency shutdown system (BAZ) inserting in under 2.5 seconds. | **Confirmed.** Eighty fixed absorbers, higher ORM limits (43–48 rods), redesigned telescopic displacers, a 700 MWt minimum operating floor, and the 1.8–2.5 second BAZ scram eliminated the positive scram hazard on surviving RBMK units. | [World Nuclear Association — RBMK Reactors](https://world-nuclear.org/information-library/appendices/rbmk-reactors) |
| Verified acute fatalities totaled 30 (2 immediate trauma deaths plus 28 early deaths from Acute Radiation Syndrome among 134 confirmed ARS cases), with >6,000 childhood/adolescent thyroid cancer cases observed. | **Confirmed.** UNSCEAR 2008 Annex D also recorded 19 later deaths (1987–2006) among the 106 ARS survivors from varied causes, and declined to publish a point projection for low-dose population cancer deaths (the 2006 Chernobyl Forum estimated ~4,000 excess deaths among the 605,000 most exposed people). | [UNSCEAR 2008 Report, Volume II, Annex D](https://www.unscear.org/unscear/uploads/documents/publications/UNSCEAR_2008_Annex-D-CORR.pdf) |
