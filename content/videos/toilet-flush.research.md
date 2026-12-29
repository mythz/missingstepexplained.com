## Why Adding Water Empties a Gravity Siphonic Toilet

### Why Adding Water Empties a Gravity Siphonic Toilet

Pouring water into a gravity siphonic toilet empties the bowl because a rapid surge fills the curved exit pipe—the trapway—displacing air and priming a gravity-driven siphon that pulls the bowl's contents over an internal dam (the weir) [1]. Adding water slowly fails to create that liquid seal in the descending leg and merely trickles excess volume over the weir [2]. Once primed, the falling water column lowers pressure inside the upper bend below atmospheric pressure, so ambient air pressure on the bowl surface drives evacuation until air enters the trapway, breaks the siphon, and tank refill restores the water seal [1].

#### Mechanics: Weir, Pour Rate, Priming, and Air Break

The trapway behind the bowl climbs over a crest—the crown weir—before descending to the drain [2]. At equilibrium, this weir retains a standing water seal separating the room from sewer gases; both ASME A112.19.2 and EN 997 mandate a minimum seal depth of 50 mm (2 in.) [7].

Whether added water empties the bowl depends on inflow rate relative to weir discharge capacity [2]. During a slow pour, water rises slightly above the weir and spills down the far side as an open-channel trickle; air remains continuous through the trapway, so suction never builds and the bowl stays at its resting level [2]. During a fast pour (or a normal tank flush, typically assisted by a bottom siphon jet), water enters faster than it can trickle away, completely submerging the trapway cross-section and flooding the descending leg [1].

This sealed liquid column primes the siphon. By Bernoulli's principle, ideal siphon exit velocity depends on the elevation drop h_C from the bowl surface to the drain outlet, v_C = √(2gh_C), provided apex pressure remains high enough to avoid cavitation [3]. As gravity accelerates the falling column, apex pressure drops below atmospheric pressure, pulling water and waste up over the weir [1]. When the bowl drops low enough to uncover the trapway inlet, an air break occurs: air rushes in (creating the final gulp), equalizes pressure, and terminates siphonic pull [1]. Double-trap designs use an aspirator port to admit air quietly before gurgling occurs [12]. After the break, tank refill water routed through the overflow tube refills the bowl to weir height [4].

#### Experimental, Simulation, and Patent Evidence

Published experiments and multiphase simulations show that siphon priming hinges on trapway geometry, inflow rate, and negative pressure. In a Volume of Fluid (VOF) CFD study (realizable k-ε turbulence model) validated by physical experiments on a 5.5 L jet-siphonic toilet with a 50 mm minimum water seal, Ge et al. (2020) recorded peak mass flow rates of 2.0–2.5 kg/s across the trapway apex over a 0–7 s flush [14]. Varying six shape parameters one at a time, performance peaked at a 48° climbing angle, 45 mm arc width, 210 mm arc height, 90 mm climbing width, 30 mm climbing height, and a 50 mm pipe diameter (optimal range: 50–53 mm, without continued improvement at larger bores under fixed water volume) [14]. Because parameters were varied individually rather than across all 32,400 combinations, global optimality remains untested [14].

A July 2025 non-peer-reviewed preprint simulating a 4.8 L low-consumption toilet reported peak siphon action at 5.0 s: OpenFOAM predicted −3,680 Pa and 2.98 m/s, whereas ANSYS Fluent predicted −5,283 Pa and 4.76 m/s (21.99% average velocity discrepancy), illustrating solver sensitivity in transient two-phase modeling [16]. Earlier siphon-drainage piping tests using diffusion semiconductor pressure sensors measured full-flow pressure losses at 15, 25, and 30 L/min and running-water discharges at 4, 8, and 10 L/min, distinguishing intermittent 4 L/min flow into accumulation, initial siphon, and termination phases [18]. Comparing trap geometries, Zaied (2018) reported that a fixed-trapway toilet failed to establish a steady siphon with a 5 kg inflow, whereas a flexible trapway flushed stably with 4 kg [19]. In a separate hypobaric-chamber experiment on a 1.5 m siphon, lowering ambient pressure to about 0.18 atm produced a waterfall-like break downstream of the apex; further depressurization split the siphon into two barometric columns, demonstrating atmospheric pressure's hydrostatic role alongside molecular cohesion in hydrodynamic flow [20].

Patent US9487941B2 details how direct-jetted gravity siphonic toilets maintain priming at reduced flush volumes (≤6.0 L, preferably ≤4.8 L) [21]. One specified configuration pairs 32 rim outlet ports of ~3 mm diameter (~0.49 in² total) with a single 30 mm jet outlet port (~1.1 in²), constrained by area relationships including Apm > 1.5⋅(Ajop + Arop) and Arip > 2.5⋅Arop [21]. Sustaining pressurized rim flow for at least 1 s produces a rim pressure-time integral exceeding 3 in. H₂O·s during a ~4.8 L flush (and >5 in. H₂O·s in preferred embodiments) [21].

#### Siphonic vs. Washdown Contrast

Washdown toilets omit priming altogether, clearing waste by gravity and rim-water momentum [1]. No independent head-to-head benchmark comparing noise decibels or blockage rates was found; figures below reflect manufacturer/trade specifications alongside plumbing standards [1].

| Feature | Gravity Siphonic | Washdown |
|---|---|---|
| Clearing mechanism | Vacuum suction (primed siphon) [1] | Gravity and water momentum [1] |
| Trapway bore | Narrow, curved S-trap (50–54 mm; vendor spec) [11] | Short, steep, wide (89–100 mm; vendor spec) [11] |
| Water seal minimum | ≥50 mm (2 in.) [7] | ≥50 mm (2 in.) [7] |
| Water spot area | Larger (70%+ of bowl; vendor claim) [11] | Smaller; more dry ceramic [1] |
| Typical flush volume | 4.8–6.0 L full flush [1] | 3.0/4.5 L or 3.0/6.0 L dual flush [1] |
| Clog risk & acoustics | Moderate; 55–60 dB (vendor claim) [11] | Low; 70–75 dB (vendor claim) [11] |
| Typical rough-in | 250–305 mm floor S-trap [11] | 180 mm wall P-trap or S-trap [11] |

A narrower siphonic bore accelerates priming and sustains vacuum, trading some clog tolerance for quieter operation and a larger odor-blocking water spot [1].

#### References

1. Ge, X., Wang, H., Li, Z., Liu, S., Tong, X., Pu, J., & Dong, Q. (2020). Study on the Influence of Toilet Siphon Pipe Shape on Flushing Performance. J. Eng. Technol. Sci., 52(6), 779–797. https://www.researchgate.net/publication/347414090_Study_on_the_Influence_of_Toilet_Siphon_Pipe_Shape_on_Flushing_Performance

2. Preprints.org Manuscript 202507.1579 (2025, not peer-reviewed). Hydraulic Validation of a 4.8L Low-Consumption Toilet. https://www.preprints.org/manuscript/202507.1579

3. PMC3994459. Hypobaric Chamber Siphon Experiment. https://pmc.ncbi.nlm.nih.gov/articles/PMC3994459/

4. Characteristics Values of Siphon Drainage Piping. CIB11907.pdf. https://www.irbnet.de/daten/iconda/CIB11907.pdf

5. Zaied, R. A. (2018). Development of Water Saving Toilet-Flushing Mechanisms. Applied Water Science, 8(2). https://www.researchgate.net/publication/324168512_Development_of_water_saving_toilet-flushing_mechanisms

6. U.S. Patent US9487941B2. High Performance Toilets Capable of Operation at Reduced Flush Volumes. https://patents.google.com/patent/US9487941B2/en

7. Wikipedia. Siphon (Bernoulli equation). https://en.wikipedia.org/wiki/Siphon

8. Chengda. Siphonic vs Washdown Toilet: What's the Difference? https://www.gdchengda.hk/blog/siphonic-vs-washdown-toilet/

9. Yile Bathrooms. Siphonic vs. Washdown Smart Toilet. https://www.yilebathrooms.com/siphonic-vs-washdown-smart-toilet/

10. InfraLens. IS 2558 Part 1 / ASME A112.19.2 / EN 997 Comparison. https://infralens.in/code/IS-2558-Part-1-1985

#### Numbered citations

1. [Siphonic vs Washdown Toilet: What's the Difference? - Chengda](https://www.gdchengda.hk/blog/siphonic-vs-washdown-toilet/)

2. [Why Does a Bucket of Water Flush a Toilet Only If You Pour It Fast?](https://www.youtube.com/shorts/ELdNJru5r_0)

3. [Siphon - Wikipedia](https://en.wikipedia.org/wiki/Siphon)

4. [Plumbing Terms and Definitions Guide | PDF | Sanitary Sewer - Scribd](https://www.scribd.com/document/427852843/Bu-Plumbing)

5. [Toilet water refills with brown water after flushing (does not ... - Quora](https://www.quora.com/Toilet-water-refills-with-brown-water-after-flushing-does-not-really-smell-Hand-wash-faucet-nearby-also-brown-water-but-only-a-tiny-stream-comes-out-now-Bathtub-lets-out-brown-water-but-seems-to-be-more-dilute-What)

6. [Plumbing Engineering Design Handbook V1 | PDF | Business - Scribd](https://www.scribd.com/document/368104990/Plumbing-Engineering-Design-Handbook-V1)

7. [Siphonic Jet vs. Tornado Rimless Flushing Guide | JETMAN](https://jetmanbath.com/siphonic-jet-vs-tornado-rimless-flushing-toilet-design/)

8. [IS 2558 Part 1:1985 · Vitreous China Water Closets (Indian Type)](https://infralens.in/code/IS-2558-Part-1-1985)

9. [NACS international SANITARY WASHDOWN WATER CLOSET PANS](https://www.scribd.com/document/1096735104/NACS-international-SANITARY-WASHDOWN-WATER-CLOSET-PANS)

10. [Why Can a Bucket Flush a Toilet With No Tank? - YouTube](https://www.youtube.com/shorts/Uvet6SnliyU)

11. [Siphonic vs. Washdown Smart Toilet: The Ultimate B2B Sourcing](https://www.yilebathrooms.com/siphonic-vs-washdown-smart-toilet/)

12. [Flush toilet - Wikipedia](https://en.wikipedia.org/wiki/Flush_toilet)

13. [Pienta, Gretchen(Eds.)-ASPE Plumbineering Dictionary | PDF - Scribd](https://www.scribd.com/document/372210012/Pienta-Gretchen-Eds-ASPE-Plumbineering-Dictionary-The-Comprehensive-Resource-of-Plumbing-Engineering-Terminology-for-Engineers-Designers-And-Co)

14. [Study on the Influence of Toilet Siphon Pipe Shape on Flushing Performance](https://www.researchgate.net/publication/347414090_Study_on_the_Influence_of_Toilet_Siphon_Pipe_Shape_on_Flushing_Performance)

15. [Study on the Influence of Toilet Siphon Pipe Shape on Flushing](https://journal-itb.org/jets/volumes/2020/52/issues/6/study-on-the-influence-of-toilet-siphon-pipe-shape-on-flushing-performance.html)

16. [Hydraulic Performance Validation of a 4.8L Low-Consumption Toilet](https://www.preprints.org/manuscript/202507.1579)

17. [Hydraulic Performance Validation of a 4.8L Low-Consumption Toilet](https://www.preprints.org/manuscript/202507.1579/download/final_file)

18. [F4) Experimental Studies on Flow Characteristics of Siphon](https://www.irbnet.de/daten/iconda/CIB11907.pdf)

19. [(PDF) Development of water saving toilet-flushing mechanisms](https://www.researchgate.net/publication/324168512_Development_of_water_saving_toilet-flushing_mechanisms)

20. [Exploring the boundary between a siphon and barometer in a ... - PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC3994459/)

21. [High performance toilets capable of operation at reduced flush](https://patents.google.com/patent/US9487941B2/en)

## How we checked it

| Claim | Result | Evidence |
|---|---|---|
| The spill level and the level at siphon break can differ. | **Confirmed.** A siphonic flush can draw water well below the weir. A washdown design carries waste over it directly. | [Gravity designs, paragraphs 7–8](https://patents.google.com/patent/CA2735002A1/en) |
| Slow additions can spill without flushing. | **Confirmed.** The first spill still has room for air. The lecture illustrates how a stronger flow closes that path. | [University of Hong Kong](https://www.physics.hku.hk/~phys1055/lectures/chap02.html) |
| The descending passage must be completely free of air. | **Corrected.** Enough air must leave to establish siphonic flow. No zero-bubble requirement is specified. | [Trapway operation](https://patents.google.com/patent/CA2735002A1/en) |
| The net drop drives flow in a primed hose. | **Confirmed.** The height difference supplies energy for the flow. A flushing bowl has changing levels and losses. | [Siphon analysis](https://www.physics.hku.hk/~phys1055/lectures/chap02.html) |
| The final gulp admits air and ends the siphon. | **Confirmed.** The air break interrupts the draw from the bowl. Water past the crest can still drain. | [Flush termination](https://patents.google.com/patent/US20210140162A1/en) |
| A separate refill restores the pool. | **Confirmed.** One design supplies the bowl through an overflow tube. | [Fill tube and valve](https://patents.google.com/patent/US20160289937A1/en) |
| The test rig established the best diameter at 50–53 mm. | **Corrected.** Figure 8 reports a simulated range for one design. Page 793 lists the physical comparisons, which excluded diameter. The experiments did use 5.5 litres and 100 balls. | [Original study](https://journals.itb.ac.id/index.php/jets/article/download/11676/5210) |
| The patent gives 32 rim ports and one 30 mm jet outlet. | **Confirmed.** These are dimensions for the examples in the patent. | [Experimental fixtures](https://patents.google.com/patent/US9487941B2/en) |
| The stated rim area follows from the stated diameter. | **Corrected.** At exactly 3 mm each, 32 circular holes total about 0.35 square inches. The patent gives approximate dimensions and quotes 0.49 square inches. The count alone cannot resolve that discrepancy. | [Port dimensions](https://patents.google.com/patent/US9487941B2/en) |
| Siphonic toilets consistently run quieter and clog more often. | **Unverified.** The geometry study measures ball removal and flow. It supplies no matched acoustic or household clog comparison. | [Measured outcomes](https://journals.itb.ac.id/index.php/jets/article/download/11676/5210) |
