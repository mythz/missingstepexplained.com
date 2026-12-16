## How Domestic Induction Cooktops Transfer Energy Across Glass-Ceramic

A domestic induction cooktop heats food by turning the base of the cooking vessel itself into the heating element rather than warming the stovetop surface. Beneath a low-expansion glass-ceramic plate, power electronics rectify household alternating current (AC) and drive a high-frequency current through a flat copper spiral coil, producing an oscillating magnetic field that passes through the electrically insulating glass-ceramic without heating it directly. When a compatible metal pan sits on top, that changing magnetic flux induces circulating electric currents—known as eddy currents—within a thin layer on the underside of the pan base, where electrical resistance dissipates energy as Joule heat, supplemented in ferromagnetic cookware by magnetic hysteresis losses. From that heated underside skin, thermal energy conducts upward through the pan floor into the food while a substantial fraction also conducts and radiates downward back into the glass-ceramic, warming the cooking zone only indirectly. [1][r1] [2][r2] [3][r3] [4][r4]

This electromagnetic pathway explains the practical physics and material constraints of induction cooking. Because induced voltage depends on the time rate of change of magnetic flux rather than static magnetism, a stationary permanent magnet cannot deliver steady heating; a kitchen magnet test instead checks whether the pan floor is ferromagnetic enough to concentrate induced currents near the surface and raise effective electrical resistance. Non-magnetic metals such as bare aluminum or annealed austenitic stainless steel exhibit too little high-frequency reflected resistance to absorb meaningful power on conventional burners, requiring either clad multi-layer bases or specialized "all-metal" inverter circuits. While government tests show that bypassing intermediate burner-to-pan transfer enables higher energy-transfer efficiency than radiant electric or gas cooktops, actual cooking efficiency still varies with vessel material, base flatness, pan-to-glass heat loss, and coil-to-pot size matching. [5][r5] [6][r6] [7][r7] [8][r8] [9][r9]

#### The Switching Circuit and Planar Coil Assembly

Energy transfer begins at the wall supply, where mains AC passes through an electromagnetic interference (EMI) filter and, in safety-interlocked designs, a mains isolation relay before entering a full-bridge diode rectifier. The rectifier converts line-frequency AC into a direct-current (DC) bus—either smoothed by a bulk capacitor or lightly filtered to follow the rectified line waveform—that feeds a resonant inverter built with insulated gate bipolar transistors (IGBTs) and antiparallel diodes. Driving power switches hard at tens of kilohertz would cause severe switching heat losses; therefore, designers pair the induction coil inductance (L) with resonant film capacitors (C) so the switches turn on or off near zero voltage or zero current (soft switching). [1][r1] [10][r10] [2][r2] [3][r3]

Two resonant inverter architectures dominate residential induction cooktops, reflecting different trade-offs between component cost, power range, and control method: [2][r2] [11][r11] [12][r12]

| **Topology** | **Switch Configuration & Typical Use** | **Power Control Strategy** | **Documented Frequency & Power Details** |
| --- | --- | --- | --- |
| Single-Switch Quasi-Resonant (SSQR / QR Flyback) | 1 IGBT switch; favored in lower-cost, lower-power single-burner units (common in Asian markets) | Switch on-time (T_ON) is fixed for a target power level while off-time (T_OFF) is set by L-C tank resonance; alternates between RL and RLC modes and requires closed-loop timing control rather than simple frequency control | Operated at 20–40 kHz in a simplified hob design and typically 25–30 kHz in an onsemi boost QR test unit; maximum power bounded by switch breakdown voltage |
| Half-Bridge Series Resonant (HBSR) | 2 IGBT switches (high-side and low-side) with antiparallel diodes; standard in mid-to-high-power multi-burner hobs (common in European markets) | Switching frequency (f_sw) is swept above the L-C resonant frequency (f_0) at roughly 50% duty cycle minus dead time; raising f_sw increases tank impedance and reduces power | Typically 20–70 kHz in an onsemi test hob, with modern IGBT resonant converters approaching 100 kHz; standard domestic range cited as 50–3,000 W |

[2][r2] [13][r13] [12][r12]

In both topologies, designers avoid switching below 20 kHz so electromagnetic forces and cooling-fan or coil vibrations remain above the threshold of human hearing, while upper frequency limits are set by IGBT switching losses and electromagnetic compatibility rules. In a half-bridge unit, reducing output below 10% of rated power can require raising the switching frequency to more than twice the resonant frequency. Early solid-state induction cooking faced steep semiconductor frequency bottlenecks; while W. C. Moreland's 1973 paper in *IEEE Transactions on Industry Applications* (Vol. IA-9, No. 1, pp. 81–85) is widely cited in the engineering literature as a foundational account of early domestic induction range development, its full original technical text was not accessible for direct verification here, so no unverified historical performance claims are drawn from it. [10][r10] [14][r14] [11][r11] [12][r12]

From the inverter, high-frequency current flows into a flat spiral ("pancake") copper coil mounted directly underneath the glass-ceramic surface. Rather than solid wire, commercial inductors typically employ Litz wire—a bundle of thin, individually insulated copper strands twisted in parallel—to minimize high-frequency skin-effect and proximity-effect heating inside the coil itself. Because uniformly wound coils can concentrate magnetic flux in a narrow ring and create hot spots on a pan floor, variable turn-pitch windings vary spacing across the radius to spread the magnetic field more evenly. Radial ferrite cores beneath the copper turns guide magnetic flux upward toward the cookware rather than downward into the appliance chassis, while an aluminum plate below the ferrites cools the cores and shields underlying control boards, assisted by a cooling fan. [2][r2] [15][r15] [16][r16] [17][r17] [18][r18]

#### Across the Glass-Ceramic via Changing Magnetic flux

High-frequency current in the planar coil establishes a rapidly alternating magnetic field directed upward across the air gap and glass-ceramic plate (Ampère's law). Inside the metal pan base, Faraday's law of induction states that any time-varying magnetic flux Φ_B = ∫_S B · n̂ dA threading a conducting path induces an electromotive force (EMF), [2][r2] [19][r19]



ε = −dΦ_B/dt



(or -N dΦ_B/dt across an N-turn loop), which drives an electric field and circulating current inside the metal. The negative sign represents Lenz's law: the induced current creates its own magnetic field opposing the change in applied flux, ensuring energy conservation by forcing the inverter to supply real electrical work against that magnetic opposition. [20][r20] [5][r5] [6][r6] [21][r21] [22][r22]

This derivative relationship explains why a stationary permanent magnet alone cannot supply steady heating. In Michael Faraday's 1831 experiments, a bar magnet held motionless near a conducting loop produced zero current; current appeared only when relative motion changed the linked magnetic flux. Similarly, a permanent magnet resting beneath a stationary pot produces a constant field where dΦ_B/dt = 0, inducing zero EMF, zero eddy current, and no cyclic magnetization reversal. Even Léon Foucault's 1865 demonstration of eddy-current heating required mechanically spinning a copper disc between permanent magnet poles so each segment experienced changing flux. A domestic induction cooktop achieves that continuous flux change electronically without moving parts. [5][r5] [23][r23] [6][r6] [24][r24]

For the magnetic field to cross from coil to pan without warming the stovetop itself, the separating plate uses a low-expansion lithium aluminosilicate (LAS) glass-ceramic—typically composed of 58–75% SiO₂, 18–25% Al₂O₃, 3–6% Li₂O, and 2–6% TiO₂ + ZrO₂ nucleating agents. Technical glass-ceramics possess very high electrical volume resistivity and low dielectric loss factors (generally well below 0.01 at 1 MHz and 20 °C), so alternating magnetic fields pass through them with negligible eddy-current or dielectric dissipation. Equally important, their near-zero coefficient of thermal expansion allows the thin plate to withstand sharp local temperature differences and thermal shock without cracking. [25][r25] [26][r26] [27][r27] [4][r4] [28][r28]

At the circuit level, the coil, glass-ceramic gap, and vessel behave like an air-core transformer. The multi-turn copper coil serves as the primary winding, while the continuous metal pan base acts as a single shorted secondary turn loaded by its own internal loss resistance. Because the coil-to-pan turns ratio steps voltage down, a modest induced EMF drives a large circulating current inside the vessel bottom. From the inverter's terminals, the pan appears as a reflected resistance and modified inductance in series with the coil—parameters governed by switching frequency, pan-to-coil distance, and the vessel's conductivity and magnetic permeability. [2][r2] [29][r29] [22][r22]

#### Eddy-Current Heating, Magnetic Hysteresis, and Pan Detection

Three distinct electromagnetic processes occur inside or alongside the cookware base and are frequently confused in everyday explanations: eddy-current heating, magnetic hysteresis, and pan detection.

| **Process** | **Physical Mechanism** | **Cookware Requirement** | **Role in Domestic Cooktops** |
| --- | --- | --- | --- |
| Eddy-current (Joule) heating | Changing magnetic flux induces circulating currents concentrated in a thin surface skin; metal resistance converts current into I²R heat | Any electrical conductor, though effective heat absorption at cooktop frequencies depends on skin depth and resistivity | Primary heat-generation mechanism in domestic induction cookware |
| Magnetic hysteresis | Rapidly reversing magnetic fields flip internal magnetic domains; magnetic friction dissipates heat proportional to the material's B-H loop | Ferromagnetic material (iron, carbon steel, ferritic stainless steel) below its Curie temperature | Auxiliary heating mechanism in magnetic pans; ceases completely above the Curie point |
| Pan detection | Controller probes the L-C tank with brief pulses or frequency/current sensing to measure energy damping and impedance shift | Evaluated actively by control firmware; absent or low-loss non-magnetic loads fail damping thresholds | Non-heating safety and control check that prevents full-power operation without a suitable pan |

[2][r2] [20][r20] [30][r30] [7][r7] [10][r10]

##### Eddy-Current Heating and the Skin Effect

Induced currents do not distribute evenly through the metal thickness of a pan base. Because circulating currents generate opposing fields deeper inside the conductor, current density is suppressed in the interior and reinforced along the bottom skin facing the coil. Under sinusoidal steady-state conditions in a uniform conductor, current density falls exponentially with depth d according to [2][r2] [31][r31]



J(d) = J_s exp(−d/δ)



where J_s is the surface current density and δ is the characteristic skin depth: [2][r2] [7][r7]



δ = √(ρ/(π f μ₀ μᵣ)) = √(2ρ/(ω μ))



Here ρ is electrical resistivity in Ω·m, f is magnetic field frequency (ω = 2π f), μ₀ = 4π × 10^(-7) H/m is free-space permeability, and μᵣ is the metal's relative magnetic permeability. Higher frequency or higher relative permeability compresses δ into a thinner conductive layer. Because sheet resistance scales inversely with conduction thickness (R_sheet = ρ/δ = √(π f μ₀ μᵣ ρ)), high permeability sharply increases the effective AC resistance seen by the circulating currents. [2][r2] [7][r7] [20][r20] [17][r17]

##### Magnetic Hysteresis and the Curie Point

In ferromagnetic cookware such as cast iron, carbon steel, and ferritic stainless steel, rapid field reversals also force microscopic magnetic domains to realign tens of thousands of times per second, converting magnetic domain friction into heat. Engineering studies of domestic induction cooktops identify eddy-current Joule heating as the main heat source and magnetic hysteresis as a lesser, supplementary contributor; however, because hysteresis loss depends strongly on alloy composition, magnetic flux density, and nonlinear saturation, no single universal percentage split applies across all pans and power levels. Moreover, hysteresis vanishes altogether—and μᵣ drops toward 1—if a metal heats past its Curie temperature, where thermal motion destroys ferromagnetic ordering. Appliance researchers have investigated specialized low-Curie-temperature ferromagnetic materials specifically to provide passive overtemperature protection that curbs induction coupling automatically above a target threshold. [20][r20] [22][r22] [30][r30] [7][r7] [10][r10]

##### Pan Detection

Pan detection generates negligible cooking heat; its job is to verify that a magnetically coupled vessel is present before and during power delivery. In microcontroller pulse-ringing detection—documented in Holtek Semiconductor Application Note HA0135E—the controller briefly triggers the IGBT and switches it off, letting the coil and resonant capacitor ring freely while a comparator counts zero-crossing oscillations. With no load (or a very low-loss non-magnetic load), energy remains trapped in the tank, producing prolonged free ringing (an oscillation period near 40 µs in Holtek's circuit) and a high pulse count. When a ferromagnetic pan sits above the coil, eddy-current and hysteresis absorption heavily damps the oscillation, collapsing the ringing duration practically to zero (while shifting the loaded period by roughly 45 µs relative to no load). In Holtek's firmware, the cooker pauses heating every 2 seconds to re-check damping and shuts down if 10 consecutive checks detect no pan. Half-bridge controllers similarly monitor high-frequency current sensors or sweep switching frequency downward toward resonance—or a 20 kHz limit, whichever occurs first—to confirm load coupling and measure transferred power, as described in U.S. Patent Application US20140014647A1. [32][r32] [33][r33] [10][r10]

#### Illustrative Skin-Depth Calculation Versus Measured Results

Comparing an idealized skin-depth calculation with laboratory impedance measurements illustrates why magnetic permeability—not bulk electrical resistivity—determines whether a metal heats effectively on a standard cooktop. The analytical calculation below assumes a linear, uniform conductor excited sinusoidally at an illustrative frequency of 25 kHz (selected inside the documented 20–40 kHz SSQR and 20–70 kHz HBSR operating bands); real ferromagnetic steels behave nonlinearly as magnetic flux and temperature vary, so these calculated figures are kept strictly separate from measured appliance test data. [10][r10] [12][r12] [3][r3] [7][r7] [22][r22]

For ferritic AISI 430 stainless steel, manufacturer property data list an electrical resistivity ρ = 0.60 × 10^(-6) Ω·m and a typical relative magnetic permeability μᵣ = 800 (spanning 600–1,100). Evaluating δ = √(ρ / (π f μ₀ μᵣ)) at f = 25,000 Hz gives π f μ₀ μᵣ ≈ 0.0987 × 800 = 78.96 H/(m·s), yielding a skin depth of roughly **0.087 mm** (0.074–0.101 mm across the 600–1,100 permeability range) and an effective sheet resistance R_sheet = ρ/δ ≈ 6.88 mΩ/sq. By contrast, industry cookware references citing thyssenkrupp datasheets and British Stainless Steel Association (BSSA SSAS 2.81) permeability data report a higher bulk resistivity for annealed austenitic AISI 304 stainless steel (ρ = 0.72 × 10^(-6) Ω·m), yet a relative permeability of only 1.003–1.05. Using a representative midpoint μᵣ = 1.02 at 25 kHz gives a skin depth of **2.67 mm** (2.64–2.70 mm across 1.003–1.05) and a sheet resistance of just **0.27 mΩ/sq**—more than 25 times lower than ferritic 430 stainless steel, even before accounting for the fact that 2.67 mm approaches or exceeds the thickness of many pan floors. [34][r34] [8][r8]

Laboratory bridge and time-domain measurements reported in onsemi Application Note AND9201/D (*The Effect of Pan Material in an Induction Cooker*, pp. 1–8) confirm this sharp contrast in working hardware: [10][r10]

| **Evaluation Type & Cookware** | **Key Calculated or Measured Finding** | **Source & Test Conditions** |
| --- | --- | --- |
| Illustrative calculation: Ferritic AISI 430 stainless steel | Skin depth ≈ 0.087 mm (0.074–0.101 mm); sheet resistance ≈ 6.88 mΩ/sq | Idealized 25 kHz linear calculation from ρ = 0.60 × 10⁻⁶ Ω·m, μ_r = 800 (600–1,100) |
| Illustrative calculation: Annealed austenitic AISI 304 stainless steel | Skin depth ≈ 2.67 mm (2.64–2.70 mm); sheet resistance ≈ 0.27 mΩ/sq | Idealized 25 kHz linear calculation from ρ = 0.72 × 10⁻⁶ Ω·m, μ_r = 1.02 (1.003–1.05) |
| Measured result: Cast iron pan | Equivalent series resistance = 3.2 Ω; very short tank ringing period (rapid energy absorption) | Measured at 30 kHz on HP inductance bridge and test hob (onsemi AND9201/D, pp. 2, 4, 6) |
| Measured result: Bare aluminum pan | Equivalent series resistance = 0.3 Ω; long ringing period (minimal heating; ~1 MHz needed to match cast iron resistance) | Measured at 30 kHz on HP inductance bridge and test hob (onsemi AND9201/D, pp. 2, 4, 6) |
| Measured result: Commercial stainless pans | Duxtop 304 (18/10) pan showed prolonged ringing (low loss); Midea 430 pan and 5-ply 430/Al/304 skillet (~6 mm base) damped rapidly | Time-domain tank waveforms across 5 pans (onsemi AND9201/D, Table 1 & Fig. 8, pp. 4, 6) |

[34][r34] [8][r8] [10][r10]

#### Magnet Tests, Stainless Steel Alloys, and Aluminum Solutions

Cooktop owner's manuals from manufacturers such as GE, Bosch, and Kenmore—as well as U.S. Department of Energy consumer guides—advise testing cookware by pressing a magnet against the bottom of the pan. That check verifies whether the outer base contains ferromagnetic material capable of compressing induced currents into a resistive skin and damping the inverter's resonant tank. Cookware metallurgy guides highlight two important nuances in the magnet test. First, the flat bottom center must attract the magnet, because cold-drawing a curved pot wall or rolling a rim can form small amounts of magnetic martensite—and handle welds often use 5–10% ferrite filler—producing a faint tug on the sides of a 304 stainless pot whose flat floor remains non-magnetic. Second, the ferromagnetic bottom must sit flat against the glass and meet minimum zone diameter limits (often cited around 127 mm / 5 in for standard burners) for reliable magnetic coupling and pan detection. [9][r9] [35][r35] [36][r36] [37][r37] [7][r7]

Why one stainless steel works while another fails comes down to crystal structure rather than iron content. Industry technical handbooks and datasheets show that both austenitic 304 and ferritic 430 are predominantly iron (~67–74% iron in 304 and ~80–83% in 430, per industry summaries citing thyssenkrupp datasheets). Nickel-free ferritic 430 ("18/0", 14–18% chromium) adopts a body-centered ferritic crystal structure that is strongly magnetic (typical μᵣ around 800, though high-sulfur free-machining 430F is non-magnetic). Adding nickel in austenitic 304 ("18/8" or "18/10", ~18% Cr, ~9% Ni) or 316L stabilizes a face-centered austenitic structure with superior corrosion resistance in acidic and salty foods, yet leaves annealed permeability near 1.003–1.05. [8][r8] [38][r38] [39][r39]

Aluminum presents a related but distinct problem: it is non-magnetic and highly conductive, giving an equivalent resistance of only 0.3 Ω at 30 kHz—roughly one-tenth of cast iron's 3.2 Ω in onsemi's bridge test. Raising bare aluminum's skin-effect resistance to match cast iron would require operating near 1 MHz, beyond the practical switching-loss limit of domestic IGBTs. Furthermore, inducing large currents in low-resistance, low-mass aluminum vessels creates strong opposing Lorentz/Lenz forces capable of levitating or rattling the pan on the cooktop. [7][r7] [10][r10] [40][r40]

| **Cookware or System Approach** | **Thermal Conductivity (W/(m·K))** | **Linear Thermal Expansion (10⁻⁶ /K)** | **Induction Behavior & Engineering Trade-Off** |
| --- | --- | --- | --- |
| Cast iron / Carbon steel | 50.2 (carbon steel, per industry comparison) | — | Monolithic ferromagnetic material; heats strongly via eddy currents and hysteresis with high equivalent resistance |
| Ferritic 430 stainless steel (18/0) | 23.9 (at 100 °C) to 25 | 10.4 (at 100 °C) to 10.5 | Magnetic outer receptor (μᵣ ≈ 600–1,100); spreads heat poorly compared with aluminum or copper and is prone to pitting in saltwater environments |
| Austenitic 304 stainless steel (18/8, 18/10) | 16.2 (per industry comparison) | 17.2 (per industry comparison) | Non-magnetic when annealed (μᵣ ≈ 1.003–1.05); ineffective alone on standard cooktops, so used as the corrosion-resistant cooking interior in clad cookware |
| Multi-ply clad cookware (e.g., 430 / Al / 304 or 5-ply) | 205 (Al core) or 385 (Cu core, per industry comparison) | ~24 (Al, per industry comparison) | Outer 430 (or inner carbon-steel ply) absorbs magnetic energy while thick aluminum or copper core distributes heat evenly and 304 interior resists food corrosion; bonding layers must accommodate >2× expansion mismatch |
| Specialized "all-metal" induction cooktops | Applies to bare aluminum or copper pots | — | Uses third-harmonic excitation (3 f_sw), reconfigurable LCL resonant tanks, or double-layer coils to couple power into low-resistance non-magnetic pans while monitoring frequency shifts against pan levitation |

[8][r8] [10][r10] [34][r34]

Cookware manufacturers and power-electronics designers therefore enable aluminum through two distinct mechanisms. In **clad cookware**, aluminum never serves as the magnetic heater; instead, it compensates for stainless steel's low thermal conductivity by spreading heat generated in a bonded outer 430 stainless or carbon-steel layer across the pan bottom and sidewalls, beneath a corrosion-resistant 304 interior. Because aluminum expands more than twice as much per kelvin as 430 stainless steel, multi-ply skillets use specialized aluminum-alloy or stainless bonding layers (as documented in the 5-ply skillet dissected in onsemi AND9201/D, p. 4) to prevent delamination. By contrast, **all-metal induction cooktops** modify the power electronics beneath the glass to heat bare aluminum directly—either by driving non-ferromagnetic loads at the third harmonic of the inverter switching frequency, or by reconfiguring the resonant circuit into an LCL T-network (sometimes with double-layer coils) that multiplies coil current into low-resistance loads. Laboratory prototypes of these all-metal topologies have reported system efficiencies of 91.05% (in a 1 kW dual-resonant prototype) and 90.46% induction efficiency at 932 W (in a double-layer coil test) on aluminum vessels, alongside frequency-monitoring safeguards to prevent light aluminum pots from levitating. [8][r8] [41][r41] [42][r42] [10][r10]

#### Thermal Transfer to the Food and Back Into the Glass-Ceramic

Once induced currents and hysteresis warm the underside skin of the cookware, heat divides along two competing thermal paths: upward into the cooking surface and food, and downward back into the glass-ceramic. Upward conduction through the base (and lateral spreading through any aluminum or copper core) warms the interior floor, transferring energy by conduction into solid foods or by natural and forced convection into liquids. Finite-element thermal modeling by Cabeza-Gil et al. (2020; 2022) highlights an inherent thermal trade-off: vessels with higher thermal conductivity reach steady-state temperature uniformity more quickly, yet consume more total input energy over the cooking process. [43][r43] [44][r44] [8][r8] [45][r45] [41][r41]

At the same time, the hot pan bottom transfers heat backward into the glass-ceramic plate via direct solid-to-solid contact conduction, conduction across microscopic air pockets, and infrared radiation. Because LAS glass-ceramics have low thermal conductivity—ranging generally from 0.5 to 5.5 W/(m·K), with an industry panel guide citing ~1.6 W/(m·K) from SCHOTT CERAN HIGHTRANS® eco technical notes—heat returned from the pot stays concentrated beneath the cooking zone rather than spreading across the countertop. Even so, it heats the glass enough that owner's manuals include residual heat indicators warning users not to touch recently used zones. In Cabeza-Gil et al.'s numerical simulations, more than 80% of total heat losses during the initial transient warm-up phase flow from the vessel into the glass, whereas convection and radiation from the pan's exposed base and sidewalls dominate once steady state is reached. Counterintuitively, a slightly concave pan bottom can improve thermal efficiency by trapping a thin insulating air layer against glass conduction, provided the air gap remains small enough not to weaken magnetic coupling. [43][r43] [44][r44] [45][r45] [4][r4] [46][r46]

Backward heating of the glass-ceramic also complicates closed-loop temperature control. As the glass warms, it emits thermal infrared radiation of its own while attenuating transmission above roughly 5 µm—overlapping the 3,000 nm-plus thermal emission spectrum of cookware operating at 50–240 °C. Because an under-glass infrared sensor sees four combined radiation paths (direct pan emission, direct glass emission, and two pan-glass reflection paths), precision temperature-controlled hobs pair optical sensing with a negative-temperature-coefficient (NTC) thermistor pressed directly against the underside of the glass-ceramic. [44][r44]

Across the entire appliance, generating heat directly inside the pan base avoids the large convective air and burner losses inherent to open gas flames and radiant coils. Standardized energy-transfer testing cited from the U.S. Department of Energy / Lawrence Berkeley National Laboratory 1998 Technical Support Document (Table 1.7, p. 1-22) placed induction cooktop efficiency at **84%**, compared with **74%** for smooth-top non-induction electric elements (reported as 71% in some electric-coil/hotplate summaries citing the same 1998 DOE study) and **40%** for gas burners. A 2014 assessment by the Electric Power Research Institute (EPRI) noted that induction cooktops can reach up to 90% efficiency under optimal test conditions, while emphasizing that standard test procedures do not measure efficiency penalties caused by mismatched pot sizes and that cooking accounts for a small fraction of total household energy use. To standardize appliance comparisons going forward, the U.S. Department of Energy's January 2024 Direct Final Rule adopts an Integrated Annual Energy Consumption (IAEC) metric based on IEC 60350-2 (10 CFR Part 430, Subpart B, Appendix I1), capping electric smooth-element cooking tops at **207 kWh/year** effective January 31, 2028. [1][r1] [47][r47] [2][r2] [48][r48]

#### Bibliography

1. onsemi, *AND9166/D Application Note: Induction Cooking Everything You Need to Know*, Rev. 2, Oct. 2014, https://www.onsemi.com/pub/collateral/and9166-d.pdf [2][r2]
2. onsemi, *AND9201/D Application Note: The Effect of Pan Material in an Induction Cooker*, Jan. 2015, https://people.ee.ethz.ch/~mzahner/PPS-Magnetfelder/material/Literatur%20diverses/AN9201_Induction_cooker_pan_material.PDF (excerpts also indexed at) [10][r10]
3. "A Simplified Design Method for Quasi-Resonant Inverter Used in Induction Hob," *Electronics*, Vol. 12, No. 19, 4145, 2023, https://www.mdpi.com/2079-9292/12/19/4145 and full-text excerpt at https://www.researchgate.net/publication/374726079_A_Simplified_Design_Method_for_Quasi_Resonant_Inverter_Used_in_Induction_Hob [13][r13] [12][r12]
4. F. Zungor et al., "Design Methodology of Series Resonant Half Bridge Inverter for Induction Cooker," *IEEE Access*, Vol. 11, pp. 135479+, 2023, https://www.researchgate.net/publication/376103263_Design_Methodology_of_Series_Resonant_Half_Bridge_Inverter_for_Induction_Cooker [11][r11]
5. "Practical DC Induction Cooker Design," *Proceedings of the 27th SMART-iSTEAMS-IEEE MINTT Conference*, 2021, https://www.scribd.com/document/918995493/Practical-DC-Induction-Cooker-Design [16][r16]
6. "Induction Heating Coil Designs for Full-Flexi, All-Metal, and Standard Induction Cookers," *Applied Sciences*, Vol. 14, No. 17, 7996, 2024, https://www.mdpi.com/2076-3417/14/17/7996 [3][r3]
7. "Simple resistance calculation in litz-wire planar windings" (cited in TechRxiv preprint), https://www.techrxiv.org/doi/pdf/10.36227/techrxiv.176532042.20030167 [17][r17]
8. "Electromagnetic modeling and analysis of multimaterial cookware for domestic induction heating," ResearchGate record, https://www.researchgate.net/publication/372636227_Electromagnetic_modeling_and_analysis_of_multimaterial_cookware_for_domestic_induction_heating [7][r7]
9. Tutorgum, "HSC Physics: Induction Heating," https://tutorgum.com/learn/resources/hsc-physics-induction-heating/ [20][r20]
10. MIT Induction Cooktop Design Report, https://www.scribd.com/document/894122657/Mit-Induction-Cooktop [22][r22]
11. University of Illinois Urbana-Champaign thesis, Chapter 2 ("The Induction Heating Process," citing Léon Foucault, 1865), https://ryz.ece.illinois.edu/pdf/sm_thesis.pdf [24][r24]
12. Kanger Glass, "How Should OEMs Specify Heat-Resistant Induction Cooker Glass Panels?" (citing SCHOTT CERAN HIGHTRANS® eco technical notes), https://kangerglass.com/blog/how-should-oems-specify-heat-resistant-induction-cooker-glass-panels/ [46][r46]
13. Holtek Semiconductor, *HA0135E: Using the HT45R38 for Pan Detection in Induction Cookers*, https://www.scribd.com/document/421155037/ic [32][r32]
14. U.S. Patent Application US20140014647A1, *Induction Cooktop Pan Sensing*, https://patentimages.storage.googleapis.com/4f/b6/c9/ddfb66345b986a/US20140014647A1.pdf [33][r33]
15. STMicroelectronics, *Single Plate Induction Cooker Application Note (ST7FLITE09Y0)*, https://www.mikrocontroller.net/attachment/102477/Kochfeld.pdf [1][r1]
16. University of British Columbia SEEDS Library, *Evaluation of Induction Stovetops (APSC 262)*, https://sustain.ubc.ca/sites/default/files/seedslibrary/APSC%20262%20Induction%20Stovetops%20DAW.pdf [41][r41]
17. STMicroelectronics, *AN4713: Induction Cooking — IGBTs in Resonant Converters*, https://www.st.com/resource/en/application_note/an4713-induction-cooking--igbts-in-resonant-converters-stmicroelectronics.pdf [47][r47]
18. Toshiba Electronic Devices & Storage Corporation, *Approaches to Induction Heating (TCM0542)*, https://toshiba.semicon-storage.com/content/dam/toshiba-ss-v3/master/en/semiconductor/design-development/innovationcentre/whitepapers/TCM0542_GT20N135SRA.pdf [29][r29]
19. "All-Metal Domestic Induction Heating Using Single-Frequency Double-Layer Coils," ResearchGate, https://www.researchgate.net/publication/328991531_All-Metal_Domestic_Induction_Heating_Using_Single-Frequency_Double-Layer_Coils [49][r49]
20. "Resonant Inverter Topology for All-Metal Domestic Induction Heating," IEEE Xplore / ResearchGate, https://www.researchgate.net/publication/224292887_Resonant_Inverter_Topology_for_All-Metal_Domestic_Induction_Heating [40][r40]
21. "A Dual-Resonant Topology-Reconfigurable Inverter for All-Metal Induction Heating," 2022, https://www.scribd.com/document/1063987016/A-Dual-Resonant-Topology-Reconfigurable-Inverter-for-All-Metal-Induction-Heating2022 [50][r50]
22. "Advances in Induction Heating," *Electronics*, Vol. 13, 4913, 2024, https://artefacts-discovery.researcher.life/full_text/DA-2/51/511855a397d039b0a569ad392790c2d4/full_text/d13141e8b9e52011ff7f8f5aff9dda6b.pdf [31][r31]
23. A. Calonaci, *Resonant Converters for All-Metal Induction Cooking: Analysis, Modelling and Simulations*, Politecnico di Milano thesis, https://www.politesi.polimi.it/retrieve/a81cb05b-3c04-616b-e053-1605fe0a889a/Resonant%20converters%20for%20all%20metal%20induction%20cooking%20analysis%2C%20modelling%20and%20simulations%2CAlberto%20Calonaci.pdf [51][r51]
24. UfamCooks, "Is Stainless Steel Induction Compatible? Magnetic Guide" (citing thyssenkrupp 304/430 datasheets and BSSA SSAS 2.81), https://ufamcooks.com/is-stainless-steel-induction-compatible-magnetic-guide/ [8][r8]
25. Cookware Multi-Layer Construction Guide, https://world.taobao.com/lang/en-us/shopping-guide/2016393779660980224.htm [52][r52]
26. Enze Manufacturing, *430 Stainless Steel Technical Properties Datasheet*, https://www.enzemfg.com/430-stainless-steel/ [34][r34]
27. "Laminated Cookware and Skin Depth in Induction Heating," DiVA Portal thesis, https://www.diva-portal.org/smash/get/diva2:1584296/FULLTEXT01.pdf [42][r42]
28. World Stainless, *Ferritic Stainless Steels*, pp. 5, 8–9, 11, https://worldstainless.org/wp-content/uploads/2025/12/Ferritic_Stainless_Steels.pdf [38][r38]
29. Atlas Steels, *Technical Handbook of Stainless Steels*, Aug. 2021, https://atlassteels.com.au/wp-content/uploads/2021/08/Atlas-Steels-Technical-Handbook-of-Stainless-Steels-12-08-21.pdf [39][r39]
30. U.S. Department of Energy, *Energy Conservation Program: Energy Conservation Standards for Consumer Conventional Cooking Products*, Direct Final Rule and NOPR, Jan. 2024, https://www.energy.gov/sites/default/files/2024-01/cooking-products-ecs-dfr.pdf and https://energy.gov/sites/default/files/2024-01/cooking-products-ecs-nopr.pdf [53][r53] [54][r54]
31. "Induction Heating," *IJSREM*, Vol. 10, Issue 05, May 2026, https://ijsrem.com/download/induction-heating/fulltext.pdf [30][r30]
32. "In-Situ Real-Time Magnetometry and Curie-Temperature Induction Heating," University of Bath doctoral thesis, https://researchportal.bath.ac.uk/files/345020353/291116574_Redacted.pdf [55][r55]
33. "Induction Heating Principle and Application," *IJAREEIE*, 2015, https://www.ijareeie.com/upload/2015/ncreee/23_PID151.pdf [19][r19]
34. "Induction Cooking," Czech Technical University thesis, https://dspace.cvut.cz/server/api/core/bitstreams/bf0cfa25-ee5e-4d4d-9feb-86b69e02976f/content [56][r56]
35. SCHOTT AG, *Technical Glasses: Physical and Technical Properties*, https://www.scribd.com/document/603016430/390768-Row-Schott-Technical-Glasses-View-2020-04-14 and https://www.scribd.com/document/479100857/data-sheet-schott-pdf [26][r26] [25][r25]
36. U.S. Commission of Fine Arts presentation (thermal shock properties of low-expansion glass-ceramic), Sept. 2024, https://cfa.gov/system/files/meeting-materials/1-CFA-19SEP24-1-NPS-Fallen%20Journ%20Mem-pres%26appx.pdf [57][r57]
37. MIT OpenCourseWare, *8.02T Electricity and Magnetism, Chapter 10: Faraday's Law of Induction*, Spring 2005, https://ocw.mit.edu/courses/8-02t-electricity-and-magnetism-spring-2005/724a162b8c03487f5faae202b395fadd_cha10faraday_law.pdf [5][r5]
38. Physics LibreTexts, *22.1: Magnetic flux, Induction, and Faraday's Law*, https://phys.libretexts.org/Bookshelves/University_Physics/Physics_(Boundless)/22%3A_Induction_AC_Circuits_and_Electrical_Technologies/22.1%3A_Magnetic_Flux_Induction_and_Faradays_Law [23][r23]
39. OpenStax, *University Physics Volume 2*, Chapter 13 Summary ("Electromagnetic Induction"), https://openstax.org/books/university-physics-volume-2/pages/13-summary [6][r6]
40. Physics LibreTexts, *23.7: Electromagnetic Induction Summary*, https://phys.libretexts.org/Bookshelves/University_Physics/Book%3A_Introductory_Physics_-*Building_Models_to_Describe_Our_World*(Martin_Neary_Rinaldo_and_Woodman)/23%3A_Electromagnetic_Induction/23.07%3A_Summary [58][r58]
41. MIT OpenCourseWare, *8.02 Physics II: Experiment 9 — Faraday's Law of Induction*, Spring 2007, https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2007/summary_w09d2-2.pdf [21][r21]
42. "Novel Variable Turn-Pitch Coil for Induction Cooker," *IJSREM* / ResearchGate, https://ijsrem.com/download/induction-cooker/fulltext.pdf and https://www.researchgate.net/publication/224585986_Heating_performance_improvement_and_field_study_of_the_induction_cooker [15][r15] [59][r59]
43. "Adaptive Observers Applied to Pan Temperature Control of Induction Hobs," ResearchGate, https://www.researchgate.net/publication/224460105_Adaptive_Observers_Applied_to_Pan_Temperature_Control_of_Induction_Hobs [18][r18]
44. I. Cabeza-Gil, B. Calvo, et al., "Thermal analysis of a cooking pan with a power control induction system," *Applied Thermal Engineering*, Vol. 180, 115789, 2020, https://www.researchgate.net/publication/343276820_Thermal_analysis_of_a_cooking_pan_with_a_power_control_induction_system [45][r45]
45. GE Appliances, *Electric Range Owner's Manual (49-8545)*, https://www.geappliances.com/content/older-pdfs/49-8545.PDF [9][r9]
46. BSH / Bosch Home Appliances, *Induction Cooktop User Manual (9000230808_A)*, https://media3.bosch-home.com/Documents/9000230808_A.pdf [35][r35]
47. Bosch, *PVQ811H26E Induction Hob Owner's Manual*, Section 5.6 ("Residual heat indicator," p. 11), https://manuals.plus/bosch/pvq811h26e-induction-hob-with-integrated-ventilation-system-manual [60][r60]
48. Kenmore / Sears PartsDirect, *Induction Range Use & Care Manual (1405151L)*, https://c.searspartsdirect.com/mmh/lis_pdf/OWNM/1405151L.pdf [36][r36]
49. Bosch / Lowe's Use and Care Guide, https://pdf.lowes.com/useandcareguides/825225866183_use.pdf [61][r61]
50. W. C. Moreland, "The Induction Range: Its Performance and Its Development Problems," *IEEE Transactions on Industry Applications*, Vol. IA-9, No. 1, pp. 81–85, Jan./Feb. 1973 (bibliographic citation via PMC7077651 and Dergipark), https://pmc.ncbi.nlm.nih.gov/articles/PMC7077651/ and https://dergipark.org.tr/en/pub/ijaet/article/438128 [62][r62] [63][r63]
51. I. Cabeza-Gil et al., numerical thermal analysis of cooking pan and glass-ceramic heat transfer, *Mathematics*, Vol. 10, No. 5, 802, 2022, https://www.mdpi.com/2227-7390/10/5/802 [43][r43]
52. "Radiation Heat Measurement and Dynamic Glass-Ceramic Thermal Modeling for Temperature-Controlled Induction Hobs," PubMed Central (PMC11723203), https://pmc.ncbi.nlm.nih.gov/articles/PMC11723203/ [44][r44]
53. S. Llorente et al., "Self-Adaptive Overtemperature Protection Materials for Safety-Centric Domestic Induction Heating Applications," ResearchGate profile, https://www.researchgate.net/profile/Sergio-Llorente [64][r64]
54. "Crystal structure and wave-transparent properties of lithium aluminum silicate glass-ceramics," ResearchGate, https://www.researchgate.net/publication/324767795_Crystal_structure_and_wave-transparent_properties_of_lithium_aluminum_silicate_glass-ceramics [28][r28]
55. "Glass-Ceramics," technical handbook chapter, https://www.scribd.com/document/521221478/Glass-Ceramics [4][r4]
56. "Lithium-Aluminosilicate (LAS) Glass-Ceramics: A Review of Recent Progress," https://www.scribd.com/document/811488932/3-Lithium-aluminosilicate-LAS-glass-ceramics-a-review-of-recent-progress-1-1 [27][r27]
57. "Lithium aluminium silicate–based low–coefficient of thermal expansion materials," *Ceramics International*, Vol. 49, No. 8, Feb. 2023, https://www.researchgate.net/publication/368427090_Lithium_aluminium_silicate-based_low-coefficient_of_thermal_expansion_materials_obtained_by_colloidal_and_low-temperature_approaches [65][r65]
58. A. Wilson, "Safe, All-Electric Induction Cooking: Try It at Home" (citing LBNL/DOE 1998 TSD Table 1.7, p. 1-22), BuildingGreen, https://www.buildinggreen.com/news-article/safe-all-electric-induction-cooking-try-home [48][r48]
59. M. Sweeney, J. Dols, B. Fortenbery, and F. Sharp, "Induction Cooking Technology Design and Assessment," Electric Power Research Institute (EPRI), *2014 ACEEE Summer Study on Energy Efficiency in Buildings*, pp. 9-370–9-378, https://www.aceee.org/wp-content/uploads/proceedings-1980-2020/2014/9-702.pdf (abstract also at https://www.semanticscholar.org/paper/Induction-Cooking-Technology-Design-and-Assessment-Sweeney-Dols/46c3e02d5a8eb3768ec61bb2d779129021d8c836) [14][r14] [66][r66]
60. UltraFlex Power Technologies, "Efficiency of Induction Heating" (citing LBNL/DOE 1998 TSD), https://ultraflexpower.com/learn-about-induction-heating/efficiency-of-induction-heating/ [67][r67]
61. Electrical and Mechanical Services Department (EMSD), Hong Kong SAR, "Energy Saving Tips For Home" (citing U.S. DOE figures), https://www.emsd.gov.hk/energyland/en/faq/tips_for_home.html [68][r68]
62. EMWorks, "Induction Heating Engineers Empower Chefs," https://www.emworks.com/blog/induction-heating/induction-heating-engineers-empower-chefs-1 [69][r69]
63. U.S. Department of Energy, "Making the Switch to Induction Stoves or Cooktops," May 11, 2023, https://www.energy.gov/articles/making-switch-induction-stoves-or-cooktops [37][r37]
64. "How Induction Heating Works" (low-voltage high-current pan heating), onsemi *AND9166/D* snippet, https://www.onsemi.com/pub/collateral/and9166-d.pdf (identical document to Entry 1) [2][r2]
65. "Inductor-Workpiece Analytical Model" (Litz wire, skin depth, and heat distribution), https://www.onsemi.com/pub/collateral/and9166-d.pdf and (see Entry 1) [2][r2]

#### Numbered sources

1. A single plate induction cooker with the ST7FLITE09Y0 — <https://www.mikrocontroller.net/attachment/102477/Kochfeld.pdf>
2. and9166-d.pdf - onsemi — <https://www.onsemi.com/pub/collateral/and9166-d.pdf>
3. Induction Coil Design Considerations for High-Frequency Domestic — <https://www.mdpi.com/2076-3417/14/17/7996>
4. Properties of Glass-Ceramics | PDF - Scribd — <https://www.scribd.com/document/521221478/Glass-Ceramics>
5. Chapter 10, Faraday's Law of Induction — <https://ocw.mit.edu/courses/8-02t-electricity-and-magnetism-spring-2005/724a162b8c03487f5faae202b395fadd_cha10faraday_law.pdf>
6. Ch. 13 Summary - University Physics Volume 2 | OpenStax — <https://openstax.org/books/university-physics-volume-2/pages/13-summary>
7. Electromagnetic Modeling and Analysis of Multimaterial Cookware — <https://www.researchgate.net/publication/372636227_Electromagnetic_modeling_and_analysis_of_multimaterial_cookware_for_domestic_induction_heating>
8. Does Stainless Steel Work on Induction? Magnet & Base Check — <https://ufamcooks.com/is-stainless-steel-induction-compatible-magnetic-guide/>
9. Use and Care &Installation Guide - GE Appliances — <https://www.geappliances.com/content/older-pdfs/49-8545.PDF>
10. AND9201/D The Effect of Pan Material in an Induction Cooker — <https://people.ee.ethz.ch/~mzahner/PPS-Magnetfelder/material/Literatur%20diverses/AN9201_Induction_cooker_pan_material.PDF>
11. (PDF) Design Methodology of Series Resonant Half Bridge Inverter — <https://www.researchgate.net/publication/376103263_Design_Methodology_of_Series_Resonant_Half_Bridge_Inverter_for_Induction_Cooker>
12. A Simplified Design Method for Quasi Resonant Inverter Used in — <https://www.researchgate.net/publication/374726079_A_Simplified_Design_Method_for_Quasi_Resonant_Inverter_Used_in_Induction_Hob>
13. A Simplified Design Method for Quasi-Resonant Inverter Used in — <https://www.mdpi.com/2079-9292/12/19/4145>
14. Induction Cooking Technology Design and Assessment - ACEEE — <https://www.aceee.org/wp-content/uploads/proceedings-1980-2020/2014/9-702.pdf>
15. Induction Cooker — <https://ijsrem.com/download/induction-cooker/fulltext.pdf>
16. Understanding DC in Induction Stoves | PDF | Inductor - Scribd — <https://www.scribd.com/document/918995493/Practical-DC-Induction-Cooker-Design>
17. Distributed Tank Circuit for Wider Reach of Air-Cooled Induction — <https://www.techrxiv.org/doi/pdf/10.36227/techrxiv.176532042.20030167>
18. Adaptive Observers Applied to Pan Temperature Control of — <https://www.researchgate.net/publication/224460105_Adaptive_Observers_Applied_to_Pan_Temperature_Control_of_Induction_Hobs>
19. Power Tracking of Resonant Inverter with Soft-Switching Over Full — <https://www.ijareeie.com/upload/2015/ncreee/23_PID151.pdf>
20. Induction Heating: How Eddy Currents Produce Heat - tutorgum — <https://tutorgum.com/learn/resources/hsc-physics-induction-heating/>
21. Faraday's Law; Mutual Inductance — <https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2007/summary_w09d2-2.pdf>
22. Battery-Powered Induction Stove Design | PDF | Inductor | Resonance — <https://www.scribd.com/document/894122657/Mit-Induction-Cooktop>
23. 22.1: Magnetic flux, Induction, and Faraday's Law - Physics LibreTexts — <https://phys.libretexts.org/Bookshelves/University_Physics/Physics_(Boundless)/22%3A_Induction_AC_Circuits_and_Electrical_Technologies/22.1%3A_Magnetic_Flux_Induction_and_Faradays_Law>
24. A Generalized Approach to Planar Induction Heating Magnetics — <https://ryz.ece.illinois.edu/pdf/sm_thesis.pdf>
25. Data Sheet Schott PDF | PDF | Glasses | Sodium Hydroxide - Scribd — <https://www.scribd.com/document/479100857/data-sheet-schott-pdf>
26. Row Schott Technical Glasses View 2020-04-14 | PDF - Scribd — <https://www.scribd.com/document/603016430/390768-Row-Schott-Technical-Glasses-View-2020-04-14>
27. Advances in Lithium Aluminosilicate Glass-Ceramics | PDF - Scribd — <https://www.scribd.com/document/811488932/3-Lithium-aluminosilicate-LAS-glass-ceramics-a-review-of-recent-progress-1-1>
28. Crystal structure and wave-transparent properties of lithium — <https://www.researchgate.net/publication/324767795_Crystal_structure_and_wave-transparent_properties_of_lithium_aluminum_silicate_glass-ceramics>
29. Induction Heating: the technology driving efficiency in home cooking — <https://toshiba.semicon-storage.com/content/dam/toshiba-ss-v3/master/en/semiconductor/design-development/innovationcentre/whitepapers/TCM0542_GT20N135SRA.pdf>
30. Induction Heating — <https://ijsrem.com/download/induction-heating/fulltext.pdf>
31. Research Status and Applications of Dual-Frequency Induction — <https://artefacts-discovery.researcher.life/full_text/DA-2/51/511855a397d039b0a569ad392790c2d4/full_text/d13141e8b9e52011ff7f8f5aff9dda6b.pdf>
32. HT45R38 Pan Detection in Induction Cookers | PDF - Scribd — <https://www.scribd.com/document/421155037/ic>
33. US 2014/0014647 A1 INDUCTION - Googleapis.com — <https://patentimages.storage.googleapis.com/4f/b6/c9/ddfb66345b986a/US20140014647A1.pdf>
34. A Comprehensive Guide to 430 Stainless Steel — <https://www.enzemfg.com/430-stainless-steel/>
35. Cooktop - BSH CDN Service — <https://media3.bosch-home.com/Documents/9000230808_A.pdf>
36. ' BOSCH - Sears Parts Direct — <https://c.searspartsdirect.com/mmh/lis_pdf/OWNM/1405151L.pdf>
37. Making the Switch to Induction Stoves or Cooktops — <https://www.energy.gov/articles/making-switch-induction-stoves-or-cooktops>
38. Ferritic Stainless Steels | Worldstainless — <https://worldstainless.org/wp-content/uploads/2025/12/Ferritic_Stainless_Steels.pdf>
39. Atlas Steels Technical Handbook of Stainless Steels — <https://atlassteels.com.au/wp-content/uploads/2021/08/Atlas-Steels-Technical-Handbook-of-Stainless-Steels-12-08-21.pdf>
40. Resonant Inverter Topology for All-Metal Domestic Induction Heating — <https://www.researchgate.net/publication/224292887_Resonant_Inverter_Topology_for_All-Metal_Domestic_Induction_Heating>
41. APSC 262 Induction Stovetops DAW.pdf - sustain.ubc.ca | — <https://sustain.ubc.ca/sites/default/files/seedslibrary/APSC%20262%20Induction%20Stovetops%20DAW.pdf>
42. Next Generation Kettle - DiVA portal — <https://www.diva-portal.org/smash/get/diva2:1584296/FULLTEXT01.pdf>
43. A Combined Experimental-Numerical Investigation of the Thermal — <https://www.mdpi.com/2227-7390/10/5/802>
44. A New Approach for Infrared Temperature Measurement Sensor — <https://pmc.ncbi.nlm.nih.gov/articles/PMC11723203/>
45. Thermal analysis of a cooking pan with a power control induction — <https://www.researchgate.net/publication/343276820_Thermal_analysis_of_a_cooking_pan_with_a_power_control_induction_system>
46. Heat Resistant Induction Cooker Glass Panels: OEM Specs | KANGER — <https://kangerglass.com/blog/how-should-oems-specify-heat-resistant-induction-cooker-glass-panels/>
47. Induction cooking: IGBTs in resonant converters - STMicroelectronics — <https://www.st.com/resource/en/application_note/an4713-induction-cooking--igbts-in-resonant-converters-stmicroelectronics.pdf>
48. Safe, All-Electric "Induction" Cooking: Try This At Home — <https://www.buildinggreen.com/news-article/safe-all-electric-induction-cooking-try-home>
49. All-Metal Domestic Induction Heating Using Single-Frequency — <https://www.researchgate.net/publication/328991531_All-Metal_Domestic_Induction_Heating_Using_Single-Frequency_Double-Layer_Coils>
50. A Dual-Resonant Topology-Reconfigurable Inverter For All-Metal — <https://www.scribd.com/document/1063987016/A-Dual-Resonant-Topology-Reconfigurable-Inverter-for-All-Metal-Induction-Heating2022>
51. resonant converter for all metal induction cookers - POLITesi — <https://www.politesi.polimi.it/retrieve/a81cb05b-3c04-616b-e053-1605fe0a889a/Resonant%20converters%20for%20all%20metal%20induction%20cooking%20analysis%2C%20modelling%20and%20simulations%2CAlberto%20Calonaci.pdf>
52. Induction Myths, Steel Grades & Local Warranty Guide - Taobao — <https://world.taobao.com/lang/en-us/shopping-guide/2016393779660980224.htm>
53. Consumer Conventional Cooking Products - Department of Energy — <https://www.energy.gov/sites/default/files/2024-01/cooking-products-ecs-dfr.pdf>
54. Consumer Conventional Cooking Products - Department of Energy — <https://energy.gov/sites/default/files/2024-01/cooking-products-ecs-nopr.pdf>
55. Development of In-situ Power and Temperature Measurements — <https://researchportal.bath.ac.uk/files/345020353/291116574_Redacted.pdf>
56. 2022 Darshil Patel — <https://dspace.cvut.cz/server/api/core/bitstreams/bf0cfa25-ee5e-4d4d-9feb-86b69e02976f/content>
57. Fallen Journalists Memorial - Commission of Fine Arts — <https://cfa.gov/system/files/meeting-materials/1-CFA-19SEP24-1-NPS-Fallen%20Journ%20Mem-pres%26appx.pdf>
58. 23.7: Summary - Physics LibreTexts — <https://phys.libretexts.org/Bookshelves/University_Physics/Book%3A_Introductory_Physics_-_Building_Models_to_Describe_Our_World_(Martin_Neary_Rinaldo_and_Woodman)/23%3A_Electromagnetic_Induction/23.07%3A_Summary>
59. Heating performance improvement and field study of the induction — <https://www.researchgate.net/publication/224585986_Heating_performance_improvement_and_field_study_of_the_induction_cooker>
60. BOSCH PVQ811H26E Induction Hob With Integrated Ventilation — <https://manuals.plus/bosch/pvq811h26e-induction-hob-with-integrated-ventilation-system-manual>
61. Cooktop — <https://pdf.lowes.com/useandcareguides/825225866183_use.pdf>
62. Enhancing the Low-Frequency Induction Heating Effect of Magnetic — <https://pmc.ncbi.nlm.nih.gov/articles/PMC7077651/>
63. A Novel Glow Plug Design to Improve Heating Capability via — <https://dergipark.org.tr/en/pub/ijaet/article/438128>
64. Sergio LLORENTE | PhD Engineering | BSH | Research profile — <https://www.researchgate.net/profile/Sergio-Llorente>
65. Lithium aluminium silicate–based low–coefficient of thermal — <https://www.researchgate.net/publication/368427090_Lithium_aluminium_silicate-based_low-coefficient_of_thermal_expansion_materials_obtained_by_colloidal_and_low-temperature_approaches>
66. [PDF] Induction Cooking Technology Design and Assessment — <https://www.semanticscholar.org/paper/Induction-Cooking-Technology-Design-and-Assessment-Sweeney-Dols/46c3e02d5a8eb3768ec61bb2d779129021d8c836>
67. Efficiency of Induction Heating - UltraFlex Power Technologies — <https://ultraflexpower.com/learn-about-induction-heating/efficiency-of-induction-heating/>
68. Energyland - Frequently Ask Questions — <https://www.emsd.gov.hk/energyland/en/faq/tips_for_home.html>
69. Induction Heating and Cooking FEA Joule Effect Simulation Analysis — <https://www.emworks.com/blog/induction-heating/induction-heating-engineers-empower-chefs-1>

[r1]: <https://www.mikrocontroller.net/attachment/102477/Kochfeld.pdf>
[r2]: <https://www.onsemi.com/pub/collateral/and9166-d.pdf>
[r3]: <https://www.mdpi.com/2076-3417/14/17/7996>
[r4]: <https://www.scribd.com/document/521221478/Glass-Ceramics>
[r5]: <https://ocw.mit.edu/courses/8-02t-electricity-and-magnetism-spring-2005/724a162b8c03487f5faae202b395fadd_cha10faraday_law.pdf>
[r6]: <https://openstax.org/books/university-physics-volume-2/pages/13-summary>
[r7]: <https://www.researchgate.net/publication/372636227_Electromagnetic_modeling_and_analysis_of_multimaterial_cookware_for_domestic_induction_heating>
[r8]: <https://ufamcooks.com/is-stainless-steel-induction-compatible-magnetic-guide/>
[r9]: <https://www.geappliances.com/content/older-pdfs/49-8545.PDF>
[r10]: <https://people.ee.ethz.ch/~mzahner/PPS-Magnetfelder/material/Literatur%20diverses/AN9201_Induction_cooker_pan_material.PDF>
[r11]: <https://www.researchgate.net/publication/376103263_Design_Methodology_of_Series_Resonant_Half_Bridge_Inverter_for_Induction_Cooker>
[r12]: <https://www.researchgate.net/publication/374726079_A_Simplified_Design_Method_for_Quasi_Resonant_Inverter_Used_in_Induction_Hob>
[r13]: <https://www.mdpi.com/2079-9292/12/19/4145>
[r14]: <https://www.aceee.org/wp-content/uploads/proceedings-1980-2020/2014/9-702.pdf>
[r15]: <https://ijsrem.com/download/induction-cooker/fulltext.pdf>
[r16]: <https://www.scribd.com/document/918995493/Practical-DC-Induction-Cooker-Design>
[r17]: <https://www.techrxiv.org/doi/pdf/10.36227/techrxiv.176532042.20030167>
[r18]: <https://www.researchgate.net/publication/224460105_Adaptive_Observers_Applied_to_Pan_Temperature_Control_of_Induction_Hobs>
[r19]: <https://www.ijareeie.com/upload/2015/ncreee/23_PID151.pdf>
[r20]: <https://tutorgum.com/learn/resources/hsc-physics-induction-heating/>
[r21]: <https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2007/summary_w09d2-2.pdf>
[r22]: <https://www.scribd.com/document/894122657/Mit-Induction-Cooktop>
[r23]: <https://phys.libretexts.org/Bookshelves/University_Physics/Physics_(Boundless)/22%3A_Induction_AC_Circuits_and_Electrical_Technologies/22.1%3A_Magnetic_Flux_Induction_and_Faradays_Law>
[r24]: <https://ryz.ece.illinois.edu/pdf/sm_thesis.pdf>
[r25]: <https://www.scribd.com/document/479100857/data-sheet-schott-pdf>
[r26]: <https://www.scribd.com/document/603016430/390768-Row-Schott-Technical-Glasses-View-2020-04-14>
[r27]: <https://www.scribd.com/document/811488932/3-Lithium-aluminosilicate-LAS-glass-ceramics-a-review-of-recent-progress-1-1>
[r28]: <https://www.researchgate.net/publication/324767795_Crystal_structure_and_wave-transparent_properties_of_lithium_aluminum_silicate_glass-ceramics>
[r29]: <https://toshiba.semicon-storage.com/content/dam/toshiba-ss-v3/master/en/semiconductor/design-development/innovationcentre/whitepapers/TCM0542_GT20N135SRA.pdf>
[r30]: <https://ijsrem.com/download/induction-heating/fulltext.pdf>
[r31]: <https://artefacts-discovery.researcher.life/full_text/DA-2/51/511855a397d039b0a569ad392790c2d4/full_text/d13141e8b9e52011ff7f8f5aff9dda6b.pdf>
[r32]: <https://www.scribd.com/document/421155037/ic>
[r33]: <https://patentimages.storage.googleapis.com/4f/b6/c9/ddfb66345b986a/US20140014647A1.pdf>
[r34]: <https://www.enzemfg.com/430-stainless-steel/>
[r35]: <https://media3.bosch-home.com/Documents/9000230808_A.pdf>
[r36]: <https://c.searspartsdirect.com/mmh/lis_pdf/OWNM/1405151L.pdf>
[r37]: <https://www.energy.gov/articles/making-switch-induction-stoves-or-cooktops>
[r38]: <https://worldstainless.org/wp-content/uploads/2025/12/Ferritic_Stainless_Steels.pdf>
[r39]: <https://atlassteels.com.au/wp-content/uploads/2021/08/Atlas-Steels-Technical-Handbook-of-Stainless-Steels-12-08-21.pdf>
[r40]: <https://www.researchgate.net/publication/224292887_Resonant_Inverter_Topology_for_All-Metal_Domestic_Induction_Heating>
[r41]: <https://sustain.ubc.ca/sites/default/files/seedslibrary/APSC%20262%20Induction%20Stovetops%20DAW.pdf>
[r42]: <https://www.diva-portal.org/smash/get/diva2:1584296/FULLTEXT01.pdf>
[r43]: <https://www.mdpi.com/2227-7390/10/5/802>
[r44]: <https://pmc.ncbi.nlm.nih.gov/articles/PMC11723203/>
[r45]: <https://www.researchgate.net/publication/343276820_Thermal_analysis_of_a_cooking_pan_with_a_power_control_induction_system>
[r46]: <https://kangerglass.com/blog/how-should-oems-specify-heat-resistant-induction-cooker-glass-panels/>
[r47]: <https://www.st.com/resource/en/application_note/an4713-induction-cooking--igbts-in-resonant-converters-stmicroelectronics.pdf>
[r48]: <https://www.buildinggreen.com/news-article/safe-all-electric-induction-cooking-try-home>
[r49]: <https://www.researchgate.net/publication/328991531_All-Metal_Domestic_Induction_Heating_Using_Single-Frequency_Double-Layer_Coils>
[r50]: <https://www.scribd.com/document/1063987016/A-Dual-Resonant-Topology-Reconfigurable-Inverter-for-All-Metal-Induction-Heating2022>
[r51]: <https://www.politesi.polimi.it/retrieve/a81cb05b-3c04-616b-e053-1605fe0a889a/Resonant%20converters%20for%20all%20metal%20induction%20cooking%20analysis%2C%20modelling%20and%20simulations%2CAlberto%20Calonaci.pdf>
[r52]: <https://world.taobao.com/lang/en-us/shopping-guide/2016393779660980224.htm>
[r53]: <https://www.energy.gov/sites/default/files/2024-01/cooking-products-ecs-dfr.pdf>
[r54]: <https://energy.gov/sites/default/files/2024-01/cooking-products-ecs-nopr.pdf>
[r55]: <https://researchportal.bath.ac.uk/files/345020353/291116574_Redacted.pdf>
[r56]: <https://dspace.cvut.cz/server/api/core/bitstreams/bf0cfa25-ee5e-4d4d-9feb-86b69e02976f/content>
[r57]: <https://cfa.gov/system/files/meeting-materials/1-CFA-19SEP24-1-NPS-Fallen%20Journ%20Mem-pres%26appx.pdf>
[r58]: <https://phys.libretexts.org/Bookshelves/University_Physics/Book%3A_Introductory_Physics_-_Building_Models_to_Describe_Our_World_(Martin_Neary_Rinaldo_and_Woodman)/23%3A_Electromagnetic_Induction/23.07%3A_Summary>
[r59]: <https://www.researchgate.net/publication/224585986_Heating_performance_improvement_and_field_study_of_the_induction_cooker>
[r60]: <https://manuals.plus/bosch/pvq811h26e-induction-hob-with-integrated-ventilation-system-manual>
[r61]: <https://pdf.lowes.com/useandcareguides/825225866183_use.pdf>
[r62]: <https://pmc.ncbi.nlm.nih.gov/articles/PMC7077651/>
[r63]: <https://dergipark.org.tr/en/pub/ijaet/article/438128>
[r64]: <https://www.researchgate.net/profile/Sergio-Llorente>
[r65]: <https://www.researchgate.net/publication/368427090_Lithium_aluminium_silicate-based_low-coefficient_of_thermal_expansion_materials_obtained_by_colloidal_and_low-temperature_approaches>
[r66]: <https://www.semanticscholar.org/paper/Induction-Cooking-Technology-Design-and-Assessment-Sweeney-Dols/46c3e02d5a8eb3768ec61bb2d779129021d8c836>
[r67]: <https://ultraflexpower.com/learn-about-induction-heating/efficiency-of-induction-heating/>
[r68]: <https://www.emsd.gov.hk/energyland/en/faq/tips_for_home.html>
[r69]: <https://www.emworks.com/blog/induction-heating/induction-heating-engineers-empower-chefs-1>

## How we checked it


| Claim | Finding | Evidence |
| --- | --- | --- |
| Energy can pass from coil to cookware across a glass-ceramic slab. | **Confirmed.** A 1974 patent places the two parts on either side of a glass-ceramic top, about 5 mm thick in its example. The electrical circuit uses a work coil and a separate conducting vessel. | [US 3,806,688, Figure 2](https://patents.google.com/patent/US3806688A/en) |
| A stationary permanent magnet cannot sustain heating in a stationary pan. | **Confirmed.** Continued induction requires changing magnetic flux. A steady flux through a fixed path gives zero induced voltage around that path. | [OpenStax, Faraday’s law](https://openstax.org/books/university-physics-volume-2/pages/13-1-faradays-law) |
| Eddy currents can circulate in solid metal. | **Confirmed.** The solid pendulum plate supports larger loops than the slotted plate in the textbook demonstration. The cooking assessment describes resistive heating in the cookware itself. | [OpenStax, Figure 23.12](https://openstax.org/books/college-physics-2e/pages/23-4-eddy-currents-and-magnetic-damping) · [EPRI, page 9-370](https://media3.bsh-group.com/Documents/29006976_induction_cooking_tech_design_assessment.pdf#page=1) |
| Conventional cookers discussed in the EPRI assessment typically switch at 25–50 kHz. | **Confirmed.** EPRI states the range as typical. It varies with design and operating conditions. | [EPRI, page 9-370](https://media3.bsh-group.com/Documents/29006976_induction_cooking_tech_design_assessment.pdf#page=1) |
| A household magnet can help identify a suitable base. | **Confirmed with conditions.** The size and alignment of the cookware affect detection. Some stainless bases respond differently, and layers can change the result. | [GE owner’s manual](https://images.salsify.com/image/upload/s--EJoTSkgi--/bc4fc21d228f4f141fb6a27017aa64e1d06ccc6e.pdf) · [GE troubleshooting](https://products.geappliances.com/appliance/gea-support-search-content?contentId=34462) · [Panasonic cookware guide](https://sumai.panasonic.jp/ihcook/guide/usable-pot-pan.html) |
| Aluminum can spread heat behind a magnetic heating layer. | **Confirmed.** The 1976 laminate patent assigns lateral heat spreading to a high-thermal-conductivity layer and gives aluminum as an example. | [US 3,966,426, Figures 1–3](https://patents.google.com/patent/US3966426A/en) |
| Some cooktop circuits detect a pan from the way the load affects the coil. | **Confirmed.** The Infineon design senses a change in current phase relative to voltage and specifies a 10-second detection window before shutdown. | [Infineon, section 3.3.3](https://www.infineon.com/assets/row/public/documents/24/44/infineon-ug-2024-05-smart-induction-cooktop-usermanual-en.pdf#page=53) |
| Some specialized induction zones can heat suitable bare copper and aluminum. | **Confirmed.** Panasonic lists both in the all-metal column and specifies a 2.6 kW limit where applicable, with exceptions at 2.5 kW. | [Panasonic cookware guide](https://sumai.panasonic.jp/ihcook/guide/usable-pot-pan.html) |
| The glass can become hot after the pan heats. | **Confirmed.** The heated cookware can transfer heat back into the surface. | [GE Appliances, induction surface heat](https://products.geappliances.com/appliance/gea-support-search-content?contentId=000062467) |
| Half a kilogram of water needs about 125 kJ to warm by 60 °C. | **Confirmed as a calculation.** Using approximately 4.18 kJ per kg per degree gives 125.4 kJ before accounting for the pan or other heat paths. | [OpenStax, section 1.4](https://openstax.org/books/university-physics-volume-2/pages/1-4-heat-transfer-specific-heat-and-calorimetry) |
| Magnetization cycling can add hysteresis heating in a ferromagnetic pan. | **Confirmed.** It is an additional loss mechanism alongside resistive heating by eddy currents. The two contributions depend on the material and operating conditions. | [Amrhein’s engineering thesis, introduction](https://vtechworks.lib.vt.edu/bitstream/handle/10919/77400/Amrhein_AA_T_2015.pdf?isAllowed=y&sequence=1#page=6) |
| The EPRI assessment established 90% cooking efficiency under optimal test conditions. | **Corrected.** EPRI attributed the 90% figure to vendor claims. Table 2’s two induction cookers measured 74.9–77.6% across the reported settings and vessel sizes. The table also illustrates why a single number cannot describe every setup. | [EPRI, pages 9-371 and 9-372](https://media3.bsh-group.com/Documents/29006976_induction_cooking_tech_design_assessment.pdf#page=2) |
| More than 80% of early modeled heat losses went into the glass. | **Confirmed for the modeled tests.** The denominator is losses during warm-up. It does not include the energy that heats the vessel. The study distinguishes those losses from the balance after the vessel reaches its target temperature. | [Cabeza-Gil and colleagues, sections 3.1 and 4](https://www.mdpi.com/2227-7390/10/5/802#sec3-mathematics-10-00802) |
| A pulse-counting design can use the coil’s response to detect cookware. | **Confirmed for the Holtek example.** The application note checks every 2 seconds and terminates heating after 10 consecutive missed detections. This is a separate method from the Infineon current-phase design. | [Holtek, application note HA0135E, pages 2–3](https://application-notes.digchip.com/044/44-34002.pdf#page=2) |
