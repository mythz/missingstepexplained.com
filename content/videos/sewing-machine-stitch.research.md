## How a Rotary-Hook Sewing Machine Makes a Lockstitch: Mechanical, Topological, and Historical Research Report

### How a Rotary-Hook Sewing Machine Makes a Lockstitch: Mechanical, Topological, and Historical Research Report

Watch a sewing machine run and you immediately hit a mechanical paradox: the needle plunges straight down through the cloth and pulls straight back out, staying bolted to the machine head and tethered to a spool on top. Unlike hand sewing—where the eye sits at the blunt tail of the needle so you can pull the entire finite length of thread through the fabric on every pass—a sewing machine never carries the spool through the cloth. Yet somehow, out of a simple up-and-down jab, it produces a flat, symmetrical seam that looks identical on both faces and resists unraveling when tugged.

The resolution to that puzzle is the **two-thread straight lockstitch**, standardized internationally as **ISO 4915 Stitch Type 301** [[1]](#source-card-01). Rather than pulling one thread completely through the fabric, the machine pairs an upper **needle thread** with a separate lower **bobbin thread** stored beneath the cloth [[2]](#source-card-01). On every stitch cycle, a **rotating hook** spinning twice per needle stroke catches a tiny bulge of upper thread beneath the fabric, stretches it into a wide lasso, and whips that loop completely around a **stationary, held bobbin case** containing a **freely turning bobbin** [[5]](#source-card-01). Once the upper loop clears the case restraint and encircles the lower thread, an overhead **take-up lever** yanks the slack back up, pulling the two interlaced threads tight until their crossing point sits hidden at the mid-plane of the fabric [[2]](#source-card-01).

For a general-audience video, two framing caveats belong up front. First, although technicians often quote hook-to-needle gaps or feed-dog heights as universal rules, primary manufacturer manuals from JUKI, Brother, and Singer show that exact clearances and rise distances are strictly **machine-, variant-, and needle-specific** [[6]](#source-card-02). Second, popular history routinely credits Elias Howe's 1846 patent with inventing the modern sewing machine, yet Howe's machine actually used a curved needle, a linear reciprocating boat shuttle, and a vertical pin-studded baster plate [[11]](#source-card-02). The continuous **rotary hook with a stationary bobbin** (1852) and the **four-motion feed dog** (1854) that define conventional machines today were patented by **Allen B. Wilson** [[5]](#source-card-02).

#### The Central Puzzle: Why Machine Sewing Cannot Copy Hand Sewing

Early sewing-machine inventors repeatedly stalled because they tried to build mechanical fingers that imitated a tailor's hand stitch, passing a needle and its trailing thread completely through the fabric and back again [[15]](#source-card-03). That approach creates an intractable problem for continuous machinery: a machine cannot feed continuously from a large spool if the spool itself must dive through every needle hole.

The conceptual leap that made mechanized sewing practical was abandoning hand-stitch imitation altogether [[15]](#source-card-04). By moving the eye from the blunt tail of the needle down to its sharp piercing point—within roughly 1/8 inch of the tip in Elias Howe's 1846 specification—the needle no longer needed to pass completely through the fabric [[12]](#source-card-04). It only had to poke through far enough to deliver a double strand of upper thread below the cloth, open a momentary loop, and retreat [[16]](#source-card-04). Because the upper thread stays tethered to its spool above the cloth, however, it cannot tie itself off alone without forming a single-thread chainstitch (such as ISO 4915 Type 101), which unravels easily if a loose end is pulled [[3]](#source-card-04).

To lock each stitch securely without cutting the upper thread or passing the upper spool through the cloth, the machine introduces a **second, compact thread supply underneath the fabric** [[2]](#source-card-05). In a **Type 301 lockstitch**, the upper loop must pass completely around that entire lower supply—not merely brush against its thread—so the lower thread ends up trapped inside the upper loop [[2]](#source-card-05). Because the lower bobbin is small and self-contained inside the machine bed, the upper loop can swallow it whole on every stitch while the upper spool remains undisturbed on top of the machine [[5]](#source-card-05). That architecture explains both the efficiency and the main trade-off of lockstitch machines: Type 301 uses less thread than chainstitch or overlock formations—an apparel-manufacturing guide citing Coats' 18-stitches-per-inch reference density lists roughly 2.5 inches of thread per inch of lockstitch seam—and delivers a flat, reversible seam on woven fabrics, at the cost of periodically stopping to refill the finite bobbin [[3]](#source-card-05).

#### Under the Throat Plate: Three Distinct Parts That Do Not Move Together

General-audience animations frequently blur the under-bed hardware into a single mysterious spinning cylinder. In reality, a conventional rotary-hook assembly separates three concentric components—each in a completely different state of motion—nested inside one another directly beneath the needle hole [[5]](#source-card-06):

| **Component** | **State of Motion** | **Primary Mechanical Role** | **Key Physical Features** |
| --- | --- | --- | --- |
| **Rotating Hook** | Spins continuously in one direction at **2 revolutions per stitch** (2:1 ratio to the upper main shaft) on conventional horizontal-axis double-rotation machines [[6]](#source-card-07). | Catches the needle-thread loop at the needle scarf, splits and expands the loop around the bobbin housing, and casts the loop off after encircling the lower thread [[5]](#source-card-07). | Sharp **hook blade point** (tip), curved raceway channel, and oil-lubricated bearing track [[10]](#source-card-07). |
| **Restrained Bobbin Case / Basket** (bobbin case base + removable bobbin case) | Held **rotationally stationary** inside the spinning hook raceway; never spins with the hook, though it sits with calibrated micro-clearances so thread can pass all around it [[5]](#source-card-07). | Shields the bobbin from the spinning hook, presents a smooth dome over which the upper loop glides, and sets lower-thread drag via a leaf tension spring [[7]](#source-card-07). | **Positioning finger** (or lug) resting inside a stationary notch on a position bracket or plate with a thread-escape gap; curved tension leaf spring and adjusting screw [[9]](#source-card-07). |
| **Bobbin** | Rides loosely inside the bobbin case and **rotates intermittently on demand** only when thread is pulled out during stitch tightening [[5]](#source-card-07). | Stores the finite lower thread supply and pays out a measured length of lower thread for each stitch without backlashing during high-speed stops or trimming [[20]](#source-card-07). | Flanged metal or plastic spool; the Brother S-7200 manual specifies loading it to turn **opposite to the rotary hook** when pulled (and checking arrow direction on the JUKI DDL-8700), often backed by an anti-spin or idling-prevention spring [[20]](#source-card-07). |

In conventional vertical-plane (horizontal-axis) rotary hooks—the architecture shared by industrial single-needle lockstitchers like the JUKI DDL-8700 and Brother S-7200B as well as classic domestic machines like the Singer Model 221 Featherweight and Singer 301—the rotating hook turns on a horizontal lower shaft [[6]](#source-card-08). Inside the hook's circular raceway rides the **bobbin case base** (often called the basket), restrained from spinning by a positioning finger resting inside a fixed notch or bracket [[9]](#source-card-08). A removable **bobbin case** holding the bobbin and its leaf tension spring locks onto the center post of that stationary base [[10]](#source-card-08). Top-loading domestic drop-in machines consolidate the restrained basket into a single horizontal cup held by retaining tabs, preserving the exact same three-part mechanical separation.

#### One Complete 360-Degree Stitch Cycle: Tracing Both Threads

A conventional rotary-hook machine forms one complete lockstitch per **360° revolution of the upper main shaft** (which drives the needle bar, take-up lever, and feed cams) while the lower **rotary hook completes 720° (two full revolutions)** [[6]](#source-card-09). The second hook revolution is not wasted motion: the first revolution catches and sweeps the upper loop around the bobbin case, while the second idling revolution gives the take-up lever time to pull the stitch tight and gives the feed dogs time to advance the cloth before the hook tip returns for the next needle plunge.

Tracing both the **upper needle thread** and the **lower bobbin thread** through one cycle breaks the stitch into five tightly timed mechanical stages:

1. **Needle Plunge and Asymmetric-Friction Loop Formation (Needle Down to Initial Rise):**
   As the needle descends through the fabric, the upper thread lies inside the **long groove** milled along one side of the needle blade (threading direction varies by machine—for example, right-to-left on the Singer 221 [[6]](#source-card-10)), which shelters the thread from snagging and abrasion against the cloth fibers [[7]](#source-card-10). The thread passes through the eye near the point and trails back to the previous stitch along the opposite side of the blade, which faces the hook and has only a **short groove** and a recessed cutout just above the eye called the **scarf** (or clearance cut) [[7]](#source-card-10). During descent, the take-up lever moves downward, feeding slack so the needle can push the doubled upper thread cleanly below the throat plate [[7]](#source-card-10). Once the needle reaches bottom dead center and **starts to rise**—by 1.8–2.2 mm on a Brother S-7200B or roughly 1/10 inch (~2.54 mm) on a Singer 221 [[6]](#source-card-10)—fabric friction holds the thread on the unprotected scarf side while the thread sheltered inside the long groove slides upward with the needle [[7]](#source-card-10). That friction asymmetry forces the slack thread on the scarf side to buckle outward into a firm, predictable **needle-thread loop** right beside the scarf [[6]](#source-card-10). Meanwhile, the lower bobbin thread remains stationary, stretched between the previous stitch in the cloth and the exit notch of the stationary bobbin case [[20]](#source-card-10).
2. **Hook Entry and Loop Expansion Around the Held Bobbin Case:**
   Precisely as the loop blooms beside the scarf, the sharp **hook blade point** sweeps past the needle's recessed scarf with a hair-thin lateral clearance—0.04–0.1 mm on a standard JUKI DDL-8700, approximately 0–0.05 mm on a Brother S-7200B, or 0.005 inch (roughly the thickness of ordinary note paper) on a Singer 221—positioned just above the top edge of the needle eye (0.5–0.7 mm on the Brother S-7200B; ~1/16 inch on the Singer 221) [[6]](#source-card-11). The scarf cutout allows that close approach without metal-on-metal contact [[7]](#source-card-11): as the JUKI DDL-8700 manual warns, setting the clearance too tight damages the hook blade point, whereas setting it too wide causes skipped stitches [[20]](#source-card-11). As the hook keeps turning, it splits the upper-thread loop into two legs: one leg travels behind the bobbin case along the hook's inner track while the other leg glides across the front dome of the stationary bobbin case [[5]](#source-card-11). Because the take-up lever is still near the bottom of its stroke, the hook easily draws slack from above to expand the loop wide enough to clear the bobbin case's full diameter [[5]](#source-card-11).
3. **Clearing the Restraint and Encircling the Lower Bobbin Thread:**
   Here is the moment viewers almost never grasp without a close-up: if the bobbin case is held stationary so it does not spin with the hook, how does the upper loop sweep all the way around it without slamming into whatever is holding it still? The answer is a **calibrated escape gap**. The stationary bobbin case base is prevented from spinning by a small **positioning finger** (lug) resting loosely inside a notch on a fixed position bracket or plate—leaving a specified clearance of **0.4–0.7 mm** (standard `-S` / `-3` models) or **0.6–1.1 mm** (`-5` heavy-duty models) between the hook and the bobbin-case holder position bracket on the Brother S-7200B [[9]](#source-card-12). As the spinning hook carries the enlarged loop past the bottom of the bobbin case and casts it off, the upper leg of the loop whips straight through that narrow clearance gap [[5]](#source-card-12). Because the lower bobbin thread emerges from the front center of the bobbin case and leads up through the throat plate to the previous stitch, sweeping one side of the upper loop behind the bobbin case and the other across the front completely **encircles the lower bobbin thread** [[2]](#source-card-12).
4. **Take-Up Lever Pull and Interlock Setting:**
   The moment the hook casts off the expanded loop beneath the bobbin case, the **thread take-up lever** accelerates sharply upward toward top dead center [[7]](#source-card-13). It reels in the large excess of upper thread wrapped around the bobbin case, collapsing the loop upward through the throat-plate slot [[7]](#source-card-13). As the shrinking upper loop snugs tightly around the lower bobbin thread, it tugs against the **bobbin-case tension leaf spring**, causing the loose bobbin to turn just enough to pay out one stitch's worth of fresh lower thread [[7]](#source-card-13). At the same time, the upper thread is resisted by the **upper tension discs** (and steadied during low-tension transitions by the small **thread take-up spring** / check spring) [[20]](#source-card-13). When upper disc tension and lower leaf-spring tension are balanced, the take-up lever pulls the interlaced crossing point—the **lock**—to the **mid-plane inside the fabric layers**, keeping both faces clean and symmetrical [[1]](#source-card-13). A textile-engineering lecture presentation notes that a given segment of upper thread does not lock immediately on its first pass; it travels up and down through the needle eye roughly 20–30 times before being permanently pulled into a finished stitch [[7]](#source-card-13).
5. **Four-Motion Feed-Dog Cloth Transport:**
   While the needle sits inside the cloth, the serrated **feed dogs** stay dropped safely beneath the throat plate so they cannot bend or break the needle [[10]](#source-card-14). Only after the needle rises clear of the fabric do the feed dogs execute their **four-motion cycle** (patented by Allen B. Wilson in 1854): rising through the throat-plate slots to press the underside of the fabric against the spring-loaded **presser foot**, sliding horizontally by one calibrated stitch length (up to 5 mm on a standard JUKI DDL-8700 or 6 stitches per inch [4.23 mm] on a Singer 221), dropping back below the plate, and returning forward underneath to reset [[10]](#source-card-14). On the JUKI DDL-8700, standard feed timing sets the descending top surface of the feed dog **flush with the throat plate** at the exact instant the top edge of the descending needle eye reaches the throat plate [[10]](#source-card-14). Advancing feed timing slightly earlier helps prevent uneven material feed, while delaying it slightly increases stitch tightness—though advancing or retarding the feed eccentric cam too far risks needle breakage [[20]](#source-card-14).

| **Cycle Stage** | **Upper Needle Thread** | **Lower Bobbin Thread** | **Active Mechanism** |
| --- | --- | --- | --- |
| **1. Descent & Loop Lift** | Protected in needle's long groove on way down; held by cloth friction on scarf side at start of rise, buckling into a loop [[7]](#source-card-15). | Stationary, stretched taut from bobbin-case exit notch up to prior stitch [[20]](#source-card-15). | Needle bar (down then up ~1.8–2.5 mm); take-up lever feeding slack [[6]](#source-card-15). |
| **2. Hook Entry & Expansion** | Hook point spears loop at scarf; loop splits and widens over front and back of stationary bobbin case [[5]](#source-card-15). | Remains anchored inside the expanding envelope of the upper loop [[5]](#source-card-15). | Rotary hook (Revolution 1 of 2) sweeping past needle with 0–0.17 mm clearance [[6]](#source-card-15). |
| **3. Restraint Clearance & Cast-Off** | Upper loop slips through the 0.4–1.1 mm positioning-bracket gap and casts off the hook, fully encircling the lower thread [[5]](#source-card-15). | Captured inside the closed upper loop; begins experiencing upward pull [[2]](#source-card-15). | Hook cast-off geometry + gapped bobbin-case holder position bracket [[5]](#source-card-15). |
| **4. Stitch Tightening (Setting)** | Excess loop slack yanked upward; balanced against upper tension discs to pull interlock into cloth center [[2]](#source-card-15). | Bobbin turns briefly against its leaf tension spring to pay out one stitch's worth of thread [[20]](#source-card-15). | Take-up lever rising sharply to peak; upper discs + bobbin tension spring [[7]](#source-card-15). |
| **5. Fabric Advance** | Anchored in newly set stitch; next segment drawn from upper spool as take-up lever peaks [[7]](#source-card-15). | Anchored in newly set stitch, advancing slightly with the fabric [[2]](#source-card-15). | Four-motion feed dogs rise, advance cloth while needle is clear, drop flush before next penetration [[10]](#source-card-15). |

#### A Plain-Language Topological Analogy and Where It Breaks Down

To explain the rotary hook clearly to a general audience, use the analogy of **lassoing a floating buoy** (or a magician passing a solid hoop around a levitating ball).

Imagine a spool of thread sealed inside a small pod (the bobbin case) that must stay upright beneath a table while a loop of string from above sweeps completely around its exterior. If you bolt that pod to the table with a solid mounting post, the trick becomes topologically impossible: any continuous loop sweeping around the pod hits the post and tangles. Instead, the sewing machine cradles the pod concentrically inside a spinning circular track—like an inner bearing race inside a ring—with **no unbroken fixed axle piercing the path of the loop**. To keep the pod from spinning with the track, a tiny bumper finger rests loosely inside a shallow notch on the pod's rim, leaving a hair-wide air gap. When the spinning hook stretches the upper thread into a lasso, one side of the loop glides across the front of the pod and the other glides behind its back. When the loop reaches the bumper finger, it slips straight through the air gap between the bumper and the notch. Because no solid tether blocks the sweep, the upper thread completely encircles the pod—trapping the lower thread emerging from the pod's center—without ever detaching from the upper spool.

That analogy delivers an instant visual breakthrough, **but a rigorous video should explicitly flag four places where the analogy breaks down**:

1. **A lockstitch is not a true topological knot.** Popular summaries often say a sewing machine "ties a knot inside the fabric" [[16]](#source-card-16). Strictly speaking, ISO 4915 Type 301 is a **mutual interlacing** (two threads wrapping 180° around one another), not a knot [[2]](#source-card-16). Neither thread is knotted to itself: if you remove the cloth or cut one strand and pull the intact strand straight, the intact thread pulls cleanly away with no knot left behind. The seam holds because fabric-fiber friction and balanced thread tension pin the interlaced crossing inside the cloth [[1]](#source-card-16).
2. **The bobbin case is not actually levitating in empty space.** Unlike a floating buoy, the bobbin case base is physically constrained in every direction by sliding metal-on-metal contact inside the hook raceway and by its positioning bracket [[5]](#source-card-17). The loop escapes only because every mechanical constraint along its path is either **sliding and open-edged** (the hook raceway) or **gapped** (the 0.4–1.1 mm bracket clearance on a Brother S-7200B) [[9]](#source-card-17). If lint, a metal burr, or a misadjusted bracket closes that gap, the thread jams or snaps immediately [[9]](#source-card-17).
3. **Geometry alone does not complete the stitch—dynamic tension does.** Sweeping a lasso around a buoy looks finished the instant the rope clears the bottom. Inside a sewing machine, casting the loop around the bobbin case merely leaves a loose puddle of thread under the throat plate. Without the **take-up lever** yanking that slack rapidly upward against tuned friction on both threads, the interlock never pulls into the fabric mid-plane [[3]](#source-card-18).
4. **The upper loop is not a closed, isolated ring.** Unlike a detached magician's hoop, one side of the needle-thread loop is anchored in the previous stitch while the other side slides continuously through the needle eye—passing back and forth through that eye roughly 20–30 times (per textile-engineering lecture notes) before finally locking into a seam [[7]](#source-card-19).

#### Worked Timing and Seam-Length Calculations at Documented Speeds

To give viewers a concrete feel for the speed of this choreography, we can pair two documented speeds from official manufacturer manuals: the modern industrial **JUKI DDL-8700** single-needle lockstitcher (**5,500 stitches per minute [sti/min]**, documented max stitch length **5.0 mm**) [[10]](#source-card-20) and the classic portable domestic **Singer Model 221 Featherweight** (**900–1,400 r.p.m.**, explicitly documented **2 hook revolutions per stitch**, max stitch length **6 stitches per inch [4.23 mm]**) [[6]](#source-card-20).

##### Worked Example: JUKI DDL-8700 at 5,500 sti/min

From Section 1 (*Specifications*, p. 1) of the [JUKI DDL-8700 Instruction Manual](https://www.juki.co.jp/industrial_j/download_j/manual_j/ddl8700/menu/ddl8700/pdf/instruction_eg.pdf), the standard DDL-8700 is rated for a maximum sewing speed of **5,500 sti/min** and a maximum stitch length of **5 mm** [[10]](#source-card-21). (Because the DDL-8700 p. 1 specifications table does not print the hook gear ratio, the hook-speed line below applies the standard 2:1 horizontal-axis double-rotation rotary hook ratio documented in the Singer 221 Service Manual and industrial lockstitch engineering texts [[6]](#source-card-21).)

1. **Stitch Frequency and Single-Cycle Period (360° Main Shaft):**

   At 5,500 stitches per minute, 5,500 ÷ 60 gives 91.67 stitches per second. Each cycle takes 1,000 ÷ 91.67 ≈ 10.91 ms. Dividing that by 360 gives 0.03030 ms (30.30 µs) per degree of main-shaft rotation.

2. **Rotary Hook Rotational Speed (Standard 2:1 Double-Rotation Hook Basis):**

   At two hook turns per stitch, 5,500 × 2 gives 11,000 rpm, or 183.33 revolutions per second. Each hook revolution takes 1,000 ÷ 183.33 ≈ 5.45 ms.

3. **Seam-Length Feed Rate (Documented Max Pitch vs. Typical Garment Pitches):**

   At 5,500 stitches per minute, the theoretical feed rate in metres per minute is 5,500 times the pitch in millimetres divided by 1,000. At 5.0 mm that gives 27.50 m/min (90.22 ft/min or 45.83 cm/s). At 2.5 mm (about 10.2 stitches per inch) it gives 13.75 m/min (45.11 ft/min or 22.92 cm/s). At 3.0 mm (about 8.5 stitches per inch) it gives 16.50 m/min (54.13 ft/min or 27.50 cm/s).

4. **Illustrative Phase-Window Durations (Explicitly Approximate):**

   Exact cam-phase angles vary by machine model and are not tabulated in degrees in the DDL-8700 instruction manual. Applying representative angular spans for a conventional 360° lockstitch cycle at 30.30 µs/deg provides an order-of-magnitude timing reference for high-speed video narration: initial needle rise from bottom dead center to hook entry (~20° main shaft) lasts **~0.61 ms**; hook loop capture and expansion around the bobbin case (~110° main shaft, or ~220° of hook rotation) lasts **~3.33 ms**; and feed-dog cloth transport while the needle is clear above the cloth (~140° main shaft) lasts **~4.24 ms**.

##### Benchmark Comparison: Industrial High-Speed vs. Vintage Domestic Portable

| **Metric** | **JUKI DDL-8700 (Industrial, Documented Max)** | **Singer Model 221 Featherweight (Domestic, Documented Max)** |
| --- | --- | --- |
| **Documented Speed** | 5,500 sti/min | 1,400 r.p.m. (documented range: 900–1,400 r.p.m.) |
| **Stitch Frequency** | 91.67 stitches/s | 23.33 stitches/s |
| **Complete Cycle Period (360°)** | 10.91 ms | 42.86 ms |
| **Rotary Hook Speed (2:1 ratio)** | 11,000 rpm (standard 2:1 basis) | 2,800 rpm (2 rev/stitch explicitly documented) |
| **Seam Rate at Documented Max Pitch** | 27.50 m/min (45.83 cm/s) at 5.0 mm | 5.93 m/min (9.88 cm/s) at 6 SPI (4.23 mm) |
| **Seam Rate at Typical 2.5 mm Pitch** | 13.75 m/min (22.92 cm/s) | 3.50 m/min (5.83 cm/s) |

Put into filmmaking terms, a single frame of standard 24 fps cinema film lasts **41.67 ms**. At full rated speed, a 1930s–1950s domestic Singer 221 Featherweight completes one entire lockstitch cycle in **42.86 ms**—almost exactly one cinema frame [[6]](#source-card-23). A modern industrial JUKI DDL-8700 running at 5,500 sti/min completes **nearly four entire lockstitches (3.82 cycles)** inside the duration of a single 24 fps frame [[10]](#source-card-23).

#### Machine-Specific Measurements Versus Universal Lockstitch Principles

Online explainers frequently quote a single technician's gauge number—such as "0.05 mm hook clearance" or "2 mm needle rise"—as if it applied to every sewing machine [[8]](#source-card-24). In practice, **universal lockstitch principles** dictate *what must happen* (the needle rises slightly to buckle a friction loop; the hook tip clears the needle scarf just above the eye without contact; the bobbin-case restraint maintains a thread-escape gap; the feed dogs move cloth only while the needle is clear), whereas **numerical settings are strictly model-, variant-, and needle-system-specific** [[6]](#source-card-24).

The table below separates exact measurements from three explicitly named manufacturer manuals:

| **Adjustment Parameter** | **JUKI DDL-8700 Series Instruction Manual** | **Brother S-7200B Service Manual** | **Singer Model 221 Featherweight (Service Manual Form 21325 / E.O. 603 & Adjusters Manual Form 18753)** |
| --- | --- | --- | --- |
| **Section, Page & Figures** | Sec. 1 (p. 1); Sec. 18–19 (p. 9); Sec. 20–22 (pp. 10–11); parts `1`–`5`, marker lines `A`–`D`. | Sec. 6-10 (p. 38 of 84); Figs. `2290M`, `2291M`, `2292M`, `2293M`, `3700M`. | Form 21325: pp. 6, 9, 10; Figs. `10`–`17`. Form 18753: pp. 22–24; Figs. `18`, `20`, `24`–`29`, `35`. |
| **Needle System** | `DB × 1` (#9–#18 std; #20–#23 H/L) or `DA × 1` (#9–#11 for 8700A) [[10]](#source-card-25). | Standard needle (bottom line) or `DA × 1` (third line from bottom); standard needle code not printed on p. 38 [[9]](#source-card-25). | Cat. `2020` (`15 × 1`), threaded right to left [[6]](#source-card-25). |
| **Needle Bar Rise to Hook Entry** | Indexed via needle-bar marker lines `B` (DB needle) or `D` (DA needle) aligned with lower bushing `3` (mm value not printed) [[10]](#source-card-25). | **1.8 mm** standard; **2.2 mm** for `-5` heavy-duty specifications [[9]](#source-card-25). | **~1/10 in (~2.54 mm)** from lowest point without timing mark (p. 9, Figs. 14–15) [[6]](#source-card-25). |
| **Hook Tip Height Above Needle Eye** | Indexed via needle-bar height marks `A` (DB) / `C` (DA) and timing marks `B` / `D` [[10]](#source-card-25). | **0.5–0.7 mm** above upper edge of needle eye [[9]](#source-card-25). | **~1/16 in (~1.59 mm)** above needle eye (p. 10, Fig. 17) [[6]](#source-card-25). |
| **Hook-to-Needle Lateral Clearance** | **0.04–0.1 mm** (DDL-8700 / 8700A); **0.06–0.17 mm** (DDL-8700H / 8700L) [[8]](#source-card-25). | **0–0.05 mm** (approximate) [[9]](#source-card-25). | **0.005 in (~0.127 mm)** ("thickness of ordinary note paper"; p. 10, Fig. 16) [[6]](#source-card-25). |
| **Bobbin Case Position Bracket / Finger Clearance** | Not numerically listed in the DDL-8700 Instruction Manual [[10]](#source-card-25). | **0.4–0.7 mm** (`-S` / `-3` models); **0.6–1.1 mm** (`-5` heavy-duty models; Fig. `2292M`) [[9]](#source-card-25). | Positioning finger `B` fits notch `A` (Form 18753, Fig. 18); numeric gap not published in either 221 manual [[6]](#source-card-25). |
| **Feed Dog Height Above Throat Plate** | **0.75–0.85 mm** (8700); **0.7–0.8 mm** (8700A); **0.95–1.05 mm** (8700H); **1.0–1.1 mm** (8700L) [[10]](#source-card-25). | Adjusted per material (not printed on p. 38 timing sheet) [[9]](#source-card-25). | **0.040 in (~1.02 mm)** above throat plate (p. 6, Figs. 10–12) [[6]](#source-card-25). |
| **Documented Max Sewing Speed** | **5,500 sti/min** (8700); **4,000 sti/min** (8700A/H/L pitch ≤ 5 mm); **3,200 sti/min** (8700L pitch ≥ 5 mm) [[10]](#source-card-25). | Not printed on p. 38 timing sheet [[9]](#source-card-25). | **900–1,400 r.p.m.** [[6]](#source-card-25). |

The heavy-duty variants illustrate the underlying thread mechanics clearly: thicker thread sewn through heavy materials needs wider escape clearance between the hook and the bobbin-case holder position bracket (rising from **0.4–0.7 mm** to **0.6–1.1 mm** on Brother S-7200B `-5` models) and taller feed-dog projection (rising from **0.7–0.8 mm** on the light-duty JUKI DDL-8700A to **1.0–1.1 mm** on the heavy-duty DDL-8700L) [[9]](#source-card-26).

#### Historical Verification: Elias Howe's 1846 Shuttle, Allen B. Wilson's Rotary Hook, and Unverified Myths

Separating **who patented the lockstitch principle** from **who engineered the rotary-hook mechanism** prevents one of the most common errors in popular engineering videos.

##### What Elias Howe's 1846 Machine Actually Built—and What His Patent Scope Covered

On **September 10, 1846**, **Elias Howe, Jr.** of Cambridge, Massachusetts received [U.S. Patent No. 4,750](https://patentimages.storage.googleapis.com/b7/7b/27/fde1b50e929a33/US4750.pdf) (*Improvement in Sewing-Machines*), the fifth U.S. sewing-machine patent overall and the first U.S. patent securing a two-thread lockstitch [[11]](#source-card-27). Both the original patent specification (pp. 1–3, Figs. 1–8) and two surviving museum objects—[Howe's 1846 Sewing Machine Patent Model](https://www.si.edu/object/1846-elias-howe-jrs-sewing-machine-patent-model%3Anmah_630930) at the Smithsonian National Museum of American History (ID `TE.T06050`, Catalog No. `T.6050`, Accession No. `48865`, metal, 12 in × 9 in × 11 in) and an early c. 1846 Lowell-made [Elias Howe Sewing Machine](https://collection.sciencemuseumgroup.org.uk/objects/co44744/sewing-machine-by-elias-howe) at the Science Museum Group in London (Object No. `1919-235`, brass and steel, 255 × 240 × 240 mm, 6.028 kg, brought to England by Amasa Howe and sold to William Frederick Thomas)—verify what Howe built and what he did not [[11]](#source-card-27).

Mechanically, Howe's 1846 design had no rotary hook, no straight vertical needle, and no horizontal feed dogs. It drove a **grooved, curved eye-pointed needle (`a`)** mounted on a vibrating pivoted arm (`G`), with the eye set roughly 1/8 inch from the pointed end (US 4,750, p. 1 and **Fig. 4**, showing needle `a` through cloth `f` throwing slack thread `e"`) [[11]](#source-card-28). To lock the loop, a **reciprocating boat shuttle (`K`)** carrying a small bobbin (`g`) slid linearly back and forth inside a horizontal shuttle box or trough (`I`), struck alternately by picker-staves (`J J`) driven by cam `L` (US 4,750, **Fig. 5** and **Fig. 7**)—forming a stitch in only one direction of travel [[11]](#source-card-28). Rather than resting flat on a table, two plies of cloth hung vertically on comb-like pointed wires (`d d`, spaced about 3/4 inch apart) projecting from a metal **baster-plate (`H`)** drilled with rack holes (`m m`) engaged by a pinion (US 4,750, **Fig. 6**) [[11]](#source-card-28). The operator could sew only straight seams as long as the plate before stopping to unpin, reset, and re-impale the cloth [[11]](#source-card-28).

Why, then, did Howe collect royalties estimated by the Smithsonian at roughly **$4,000 a week for nearly thirteen years** from manufacturers whose machines looked nothing like his baster-plate contraption [[30]](#source-card-29)? The answer lies in the gap between Howe's specific mechanical embodiment and the **broad legal scope upheld by federal courts** [[11]](#source-card-29). Although Claim 1 of US 4,750 described forming a seam with a curved needle on a vibrating arm plus a bobbin-carrying shuttle passing between the needle and its thread [[12]](#source-card-29), courts upheld Howe's claim broadly to control the fundamental combination of an **eye-pointed needle and a shuttle** forming a two-thread lockstitch—even on machines using **Isaac Singer's** straight vertical needle and horizontal cloth support (U.S. Patent No. 8,294, 1851) [[11]](#source-card-29).

When competing manufacturers tried to invalidate Howe's patent by pointing to **Walter Hunt's** unpatented **1833–1834 lockstitch sewing machine**, both the Patent Office and federal courts ruled for Howe [[15]](#source-card-30). As documented in the Smithsonian National Museum of American History's record for [Walter Hunt's 1854 Patent Model](https://www.si.edu/object/1854-walter-hunts-patent-model-sewing-machine%3Anmah_1070410) (ID `TE.T07781`, Catalog No. `T07781.000`, Accession No. `139439`, U.S. Patent No. 11,161), the Patent Office acknowledged Hunt's prior invention after he applied retroactively in April 1853, but denied him a patent on the original lockstitch because he had failed to patent it before Howe [[15]](#source-card-30). Federal litigation—including *Hunt v. Howe* (decided in the Circuit Court of the District of Columbia in February 1855, documented in NBER Working Paper 15061) and *Howe v. Underwood* (1854, summarized by Classic Patents)—confirmed that Hunt had abandoned his early machine and left Howe's patent intact [[16]](#source-card-30). Still, Howe's license alone could not build a commercially viable machine [[31]](#source-card-30). On **October 24, 1856**, Howe, Singer, Wheeler & Wilson, and Grover & Baker signed the **Albany Agreement**, pooling nine complementary patents into the **Sewing Machine Combination** (also called the Sewing Machine Trust)—the first major industrial patent pool in the United States, which operated until the last foundational patents expired on May 8, 1877 [[11]](#source-card-30).

##### How Allen B. Wilson Engineered the Stationary-Bobbin Rotary Hook and Four-Motion Feed

The direct mechanical ancestor of the conventional rotary-hook sewing machine was engineered by **Allen Benjamin Wilson**, a former cabinetmaker who partnered with Nathaniel Wheeler to establish the **Wheeler & Wilson Manufacturing Company** [[13]](#source-card-31). Wilson reached the modern rotary-hook architecture through four documented patent milestones:

1. **Double-Pointed Reciprocating Shuttle (U.S. Patent No. 7,776, November 12, 1850):** Wilson first improved on one-way shuttles with a double-pointed shuttle that formed a lockstitch on both forward and return strokes, submitting a black-painted wooden patent model (secondary accounts note he later relinquished his interest in US 7,776 to avoid litigation) [[13]](#source-card-32).
2. **First Rotary Hook with a *Reciprocating* Bobbin ([U.S. Patent No. 8,296](https://patents.google.com/patent/US8296), August 12, 1851):** Seeking continuous rotary speed with less vibration, Wilson patented a notched screw-thread **rotating hook (`g`)** on the end of a hollow lathe-mandrel (**Fig. 4** and **Fig. 5** of US 8,296) that caught and widened the needle-thread loop—but he still used an internal piston (`F`) to shuttle a traveling bobbin (`E`) back and forth onto a stationary mandrel (`I`) through the loop [[13]](#source-card-33).
3. **Rotary Hook with a *Stationary* Bobbin ([U.S. Patent No. 9,041](https://patents.google.com/patent/US9041A/en), June 15, 1852):** To eliminate reciprocating-bobbin mechanics and avoid patent conflicts, Wilson redesigned the concave disk (`E`) carrying rotating hook `a` (with chamfer `b` and recess `c`, shown in **Fig. 3** and **Fig. 4** of US 9,041) so that a thin, double-convex lace-style **bobbin (`F`, Fig. 5)** rested **stationarily** in the disk's concavity, retained loosely by ring `G` on adjustable forked rod `H` [[5]](#source-card-34). Wilson's single claim defines the exact topology still running in rotary-hook machines today: extending the needle-thread loop with a rotating hook and passing it completely over a stationary bobbin to interlace the two threads [[5]](#source-card-34). The Smithsonian holds [Wilson's 1852 Patent Model](https://www.si.edu/object/1852-allen-wilsons-patent-model-sewing-machine%3Anmah_1071023) for US 9,041 (ID `TE.T06055`, Catalog No. `T06055.000`, Accession No. `48865`, metal machine with wood bobbin)—an actual commercial Wheeler & Wilson machine submitted to the Patent Office [[13]](#source-card-34).
4. **The Four-Motion Feed Dog ([U.S. Patent No. 12,116](https://patents.google.com/patent/US12116), December 19, 1854):** Completing the modern lockstitch layout, Wilson patented a notched spring **feed-bar (`S` / `k`, Fig. 1 and Fig. 2)** driven by cam prominence `m` to lift into the cloth, push laterally forward across plate `Q` to advance one stitch, drop free of the cloth, and snap back via spring `n`—the four-motion feed that anchored the 1856 patent pool alongside Singer's horizontal surface patent until 1877 [[14]](#source-card-35).

##### Unverified Historical Claims and Archival Caveats to Flag in Scripts

Popular video scripts frequently repeat three historical distortions that should be explicitly separated from verified archival evidence.

First is the famous anecdote of **Elias Howe's "cannibal-spear" nightmare**—the claim that in 1845 Howe dreamed of being captured by cannibals or natives who threatened to boil or spear him unless he built a working sewing machine within 24 hours, waking up with the breakthrough after noticing holes near the tips of their spears [[35]](#source-card-36). No primary documentation in Howe's 1846 patent specification or the Smithsonian catalog records reviewed here corroborates this story [[11]](#source-card-36). Engineering historian John H. Lienhard (University of Houston, *The Engines of Our Ingenuity*, Episode 1868) traces the printed tale to a 20th-century secondary compilation—Waldemar Kaempffert, ed., *A Popular History of American Invention*, Vol. II (1924), p. 385 [[40]](#source-card-36). Moreover, Walter Hunt had already built an eye-pointed-needle lockstitch machine in 1833–1834, more than a decade before Howe's supposed 1845 dream [[15]](#source-card-36). If mentioned in a video, the dream should be clearly labeled as unverified folklore rather than documented history.

Second is the compressed myth that **"Elias Howe invented the modern rotary-hook sewing machine."** As primary patents and museum artifacts demonstrate, Howe patented a curved-needle, reciprocating-shuttle, vertical-baster-plate lockstitcher, whereas Allen B. Wilson patented the stationary-bobbin rotary hook (1852) and four-motion feed dog (1854), and Isaac Singer popularized the straight vertical needle over a horizontal cloth table (1851) [[5]](#source-card-37).

Third, on-screen title cards should avoid repeating two minor **secondary date discrepancies** that contradict the official patent records. The Smithsonian's catalog page for Walter Hunt's 1854 model mistakenly prints "May 27, 1846" for Howe's Patent No. 4,750 [[15]](#source-card-38), whereas the official US 4,750 patent PDF and the Smithsonian's own Howe patent-model page confirm **September 10, 1846** [[11]](#source-card-38). Similarly, Wikipedia's timeline of U.S. inventions prints "December 18, 1854" for Allen B. Wilson's U.S. Patent No. 12,116 [[33]](#source-card-38), whereas the official patent record confirms **December 19, 1854** [[14]](#source-card-38).

#### Source cards attached to the report

##### Source card 01

- Industrial stitch types | Thread consumption & ISO 4915 — <https://www.amann.com/knowledgehub/learn/deep-dives/sewing-seam-technology/industrial-stitch-types/>

- Stitch Drawing Top View As Sewn Bottom View As Sewn ISO 4915 — <https://www.amefird.com/wp-content/uploads/2009/10/Stitch-Type-Matrix.pdf>

- Journal of Textile Engineering and Fashion Technology — <https://www.opastpublishers.com/open-access-articles/industrial-sewing-stitch-classification-a-technical-review-aligned-with-iso-4915-and-astm-d6193-standards.pdf>

##### Source card 02

- ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf — <https://ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf>

- Sewing Machine Rotary Hook: How It Works & Examples | FIRGELLI — <https://www.firgelliauto.com/blogs/mechanisms/sewing-machine-rotary-hook>

- Adjusting The Needle And Rotary Hook Timing - Brother S-7200B — <https://www.manualslib.com/manual/442002/Brother-S-7200b.html?page=38>

- DDL-8700 INSTRUCTION MANUAL (ENGLISH) - JUKI — <https://www.juki.co.jp/industrial_j/download_j/manual_j/ddl8700/menu/ddl8700/pdf/instruction_eg.pdf>

- 1846 - Elias Howe Jr.'s Sewing Machine Patent Model — <https://www.si.edu/object/1846-elias-howe-jrs-sewing-machine-patent-model%3Anmah_630930>

##### Source card 03

- si.edu/object/1854-walter-hunts-patent-model-sewing-machine%3Anmah_1070410 — <https://www.si.edu/object/1854-walter-hunts-patent-model-sewing-machine%3Anmah_1070410>

- Howe's Lockstitch Sewing Machine - Classic Patents — <https://classic-patents.com/patents/us-4750-howe-sewing-machine>

##### Source card 04

- si.edu/object/1854-walter-hunts-patent-model-sewing-machine%3Anmah_1070410 — <https://www.si.edu/object/1854-walter-hunts-patent-model-sewing-machine%3Anmah_1070410>

- Howe's Lockstitch Sewing Machine - Classic Patents — <https://classic-patents.com/patents/us-4750-howe-sewing-machine>

- ?. 22/22. Sering-?zc?ize. - Googleapis.com — <https://patentimages.storage.googleapis.com/b7/7b/27/fde1b50e929a33/US4750.pdf>

##### Source card 05

- Stitch Drawing Top View As Sewn Bottom View As Sewn ISO 4915 — <https://www.amefird.com/wp-content/uploads/2009/10/Stitch-Type-Matrix.pdf>

- Journal of Textile Engineering and Fashion Technology — <https://www.opastpublishers.com/open-access-articles/industrial-sewing-stitch-classification-a-technical-review-aligned-with-iso-4915-and-astm-d6193-standards.pdf>

- Garment Assembly Guide: Seams, Stitches And Tech Packs — <https://mypacklove.com/blogs/label/garment-assembly-guide-seams-stitches-and-tech-packs>

- patents.google.com/patent/US9041A/en — <https://patents.google.com/patent/US9041A/en>

##### Source card 06

- patents.google.com/patent/US9041A/en — <https://patents.google.com/patent/US9041A/en>

- ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf — <https://ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf>

- Adjusting The Needle And Rotary Hook Timing - Brother S-7200B — <https://www.manualslib.com/manual/442002/Brother-S-7200b.html?page=38>

- JUKI DDL-8700 Industrial Sewing Machine Instruction Manual — <https://device.report/manual/16108003>

- ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-adjusters-manual.pdf — <https://ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-adjusters-manual.pdf>

##### Source card 07

- ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf — <https://ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf>

- Overview of Sewing Machine Components | PDF - Scribd — <https://www.scribd.com/presentation/334082137/Spme-III-Ppt>

- patents.google.com/patent/US9041A/en — <https://patents.google.com/patent/US9041A/en>

- DDL-8700 INSTRUCTION MANUAL (ENGLISH) - JUKI — <https://www.juki.co.jp/industrial_j/download_j/manual_j/ddl8700/menu/ddl8700/pdf/instruction_eg.pdf>

##### Source card 08

- ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf — <https://ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf>

- Overview of Sewing Machine Components | PDF - Scribd — <https://www.scribd.com/presentation/334082137/Spme-III-Ppt>

- About the Singer 301 — <http://www.singer301.com/about/default.html>

- Singer 221-1 Service Manual Guide | PDF | Sewing Machine - Scribd — <https://www.scribd.com/document/356771184/singer-feather-weight-221-service-manual>

- Adjusting The Needle And Rotary Hook Timing - Brother S-7200B — <https://www.manualslib.com/manual/442002/Brother-S-7200b.html?page=38>

##### Source card 09

- ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf — <https://ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf>

- Overview of Sewing Machine Components | PDF - Scribd — <https://www.scribd.com/presentation/334082137/Spme-III-Ppt>

##### Source card 10

- ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf — <https://ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf>

- Singer 221-1 Service Manual Guide | PDF | Sewing Machine - Scribd — <https://www.scribd.com/document/356771184/singer-feather-weight-221-service-manual>

- Overview of Sewing Machine Components | PDF - Scribd — <https://www.scribd.com/presentation/334082137/Spme-III-Ppt>

- Bangladesh RMG Sector Overview and Training | PDF - Scribd — <https://www.scribd.com/document/876273663/Report-1-Manja-Rdl-SONGSODITO-1>

- Sewing Machines and Processes - Yordan Kyosev | PDF - Scribd — <https://www.scribd.com/document/1010845072/OceanofPDF-com-Sewing-Machines-and-Processes-Yordan-Kyosev>

##### Source card 11

- ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf — <https://ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf>

- Adjusting The Needle And Rotary Hook Timing - Brother S-7200B — <https://www.manualslib.com/manual/442002/Brother-S-7200b.html?page=38>

- DDL-8700 INSTRUCTION MANUAL (ENGLISH) - JUKI — <https://www.juki.co.jp/industrial_j/download_j/manual_j/ddl8700/menu/ddl8700/pdf/instruction_eg.pdf>

- Overview of Sewing Machine Components | PDF - Scribd — <https://www.scribd.com/presentation/334082137/Spme-III-Ppt>

- Sewing Machines and Processes - Yordan Kyosev | PDF - Scribd — <https://www.scribd.com/document/1010845072/OceanofPDF-com-Sewing-Machines-and-Processes-Yordan-Kyosev>

##### Source card 12

- Adjusting The Needle And Rotary Hook Timing - Brother S-7200B — <https://www.manualslib.com/manual/442002/Brother-S-7200b.html?page=38>

- ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-adjusters-manual.pdf — <https://ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-adjusters-manual.pdf>

- patents.google.com/patent/US9041A/en — <https://patents.google.com/patent/US9041A/en>

- Stitch Drawing Top View As Sewn Bottom View As Sewn ISO 4915 — <https://www.amefird.com/wp-content/uploads/2009/10/Stitch-Type-Matrix.pdf>

##### Source card 13

- Overview of Sewing Machine Components | PDF - Scribd — <https://www.scribd.com/presentation/334082137/Spme-III-Ppt>

- JUKI DDL-8700 Industrial Sewing Machine Instruction Manual — <https://device.report/manual/16108003>

- Brother S-7200C Service Manual download pdf — <https://brother.manymanuals.com/sewing-machines/s-7200c/service-manual-38021>

- Industrial stitch types | Thread consumption & ISO 4915 — <https://www.amann.com/knowledgehub/learn/deep-dives/sewing-seam-technology/industrial-stitch-types/>

- Stitch Drawing Top View As Sewn Bottom View As Sewn ISO 4915 — <https://www.amefird.com/wp-content/uploads/2009/10/Stitch-Type-Matrix.pdf>

##### Source card 14

- DDL-8700 INSTRUCTION MANUAL (ENGLISH) - JUKI — <https://www.juki.co.jp/industrial_j/download_j/manual_j/ddl8700/menu/ddl8700/pdf/instruction_eg.pdf>

- JUKI DDL-8700 Industrial Sewing Machine Instruction Manual — <https://device.report/manual/16108003>

- patents.google.com/patent/US12116 — <https://patents.google.com/patent/US12116>

- Singer 221-1 Service Manual Guide | PDF | Sewing Machine - Scribd — <https://www.scribd.com/document/356771184/singer-feather-weight-221-service-manual>

##### Source card 15

- Overview of Sewing Machine Components | PDF - Scribd — <https://www.scribd.com/presentation/334082137/Spme-III-Ppt>

- Bangladesh RMG Sector Overview and Training | PDF - Scribd — <https://www.scribd.com/document/876273663/Report-1-Manja-Rdl-SONGSODITO-1>

- Sewing Machines and Processes - Yordan Kyosev | PDF - Scribd — <https://www.scribd.com/document/1010845072/OceanofPDF-com-Sewing-Machines-and-Processes-Yordan-Kyosev>

- JUKI DDL-8700 Industrial Sewing Machine Instruction Manual — <https://device.report/manual/16108003>

- ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf — <https://ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf>

##### Source card 16

- Howe's Lockstitch Sewing Machine - Classic Patents — <https://classic-patents.com/patents/us-4750-howe-sewing-machine>

- Stitch Drawing Top View As Sewn Bottom View As Sewn ISO 4915 — <https://www.amefird.com/wp-content/uploads/2009/10/Stitch-Type-Matrix.pdf>

- Different kind of stitches - Textile School — <https://www.textileschool.com/291/different-kind-of-stitches/>

- Industrial stitch types | Thread consumption & ISO 4915 — <https://www.amann.com/knowledgehub/learn/deep-dives/sewing-seam-technology/industrial-stitch-types/>

- Journal of Textile Engineering and Fashion Technology — <https://www.opastpublishers.com/open-access-articles/industrial-sewing-stitch-classification-a-technical-review-aligned-with-iso-4915-and-astm-d6193-standards.pdf>

##### Source card 17

- patents.google.com/patent/US9041A/en — <https://patents.google.com/patent/US9041A/en>

- Adjusting The Needle And Rotary Hook Timing - Brother S-7200B — <https://www.manualslib.com/manual/442002/Brother-S-7200b.html?page=38>

- ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-adjusters-manual.pdf — <https://ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-adjusters-manual.pdf>

- Brother S-7200C Service Manual download pdf — <https://brother.manymanuals.com/sewing-machines/s-7200c/service-manual-38021>

##### Source card 18

- Journal of Textile Engineering and Fashion Technology — <https://www.opastpublishers.com/open-access-articles/industrial-sewing-stitch-classification-a-technical-review-aligned-with-iso-4915-and-astm-d6193-standards.pdf>

- Overview of Sewing Machine Components | PDF - Scribd — <https://www.scribd.com/presentation/334082137/Spme-III-Ppt>

- JUKI DDL-8700 Industrial Sewing Machine Instruction Manual — <https://device.report/manual/16108003>

##### Source card 19

- Overview of Sewing Machine Components | PDF - Scribd — <https://www.scribd.com/presentation/334082137/Spme-III-Ppt>

##### Source card 20

- DDL-8700 INSTRUCTION MANUAL (ENGLISH) - JUKI — <https://www.juki.co.jp/industrial_j/download_j/manual_j/ddl8700/menu/ddl8700/pdf/instruction_eg.pdf>

- ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf — <https://ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf>

- Singer 221-1 Service Manual Guide | PDF | Sewing Machine - Scribd — <https://www.scribd.com/document/356771184/singer-feather-weight-221-service-manual>

##### Source card 21

- DDL-8700 INSTRUCTION MANUAL (ENGLISH) - JUKI — <https://www.juki.co.jp/industrial_j/download_j/manual_j/ddl8700/menu/ddl8700/pdf/instruction_eg.pdf>

- ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf — <https://ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf>

- Overview of Sewing Machine Components | PDF - Scribd — <https://www.scribd.com/presentation/334082137/Spme-III-Ppt>

##### Source card 22

- DDL-8700 INSTRUCTION MANUAL (ENGLISH) - JUKI — <https://www.juki.co.jp/industrial_j/download_j/manual_j/ddl8700/menu/ddl8700/pdf/instruction_eg.pdf>

- ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf — <https://ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf>

- Singer 221-1 Service Manual Guide | PDF | Sewing Machine - Scribd — <https://www.scribd.com/document/356771184/singer-feather-weight-221-service-manual>

##### Source card 23

- ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf — <https://ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf>

- Singer 221-1 Service Manual Guide | PDF | Sewing Machine - Scribd — <https://www.scribd.com/document/356771184/singer-feather-weight-221-service-manual>

- DDL-8700 INSTRUCTION MANUAL (ENGLISH) - JUKI — <https://www.juki.co.jp/industrial_j/download_j/manual_j/ddl8700/menu/ddl8700/pdf/instruction_eg.pdf>

##### Source card 24

- Sewing Machine Rotary Hook: How It Works & Examples | FIRGELLI — <https://www.firgelliauto.com/blogs/mechanisms/sewing-machine-rotary-hook>

- ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf — <https://ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf>

- Adjusting The Needle And Rotary Hook Timing - Brother S-7200B — <https://www.manualslib.com/manual/442002/Brother-S-7200b.html?page=38>

- DDL-8700 INSTRUCTION MANUAL (ENGLISH) - JUKI — <https://www.juki.co.jp/industrial_j/download_j/manual_j/ddl8700/menu/ddl8700/pdf/instruction_eg.pdf>

##### Source card 25

- DDL-8700 INSTRUCTION MANUAL (ENGLISH) - JUKI — <https://www.juki.co.jp/industrial_j/download_j/manual_j/ddl8700/menu/ddl8700/pdf/instruction_eg.pdf>

- Adjusting The Needle And Rotary Hook Timing - Brother S-7200B — <https://www.manualslib.com/manual/442002/Brother-S-7200b.html?page=38>

- ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf — <https://ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf>

- ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-adjusters-manual.pdf — <https://ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-adjusters-manual.pdf>

##### Source card 26

- Adjusting The Needle And Rotary Hook Timing - Brother S-7200B — <https://www.manualslib.com/manual/442002/Brother-S-7200b.html?page=38>

- DDL-8700 INSTRUCTION MANUAL (ENGLISH) - JUKI — <https://www.juki.co.jp/industrial_j/download_j/manual_j/ddl8700/menu/ddl8700/pdf/instruction_eg.pdf>

##### Source card 27

- 1846 - Elias Howe Jr.'s Sewing Machine Patent Model — <https://www.si.edu/object/1846-elias-howe-jrs-sewing-machine-patent-model%3Anmah_630930>

- ?. 22/22. Sering-?zc?ize. - Googleapis.com — <https://patentimages.storage.googleapis.com/b7/7b/27/fde1b50e929a33/US4750.pdf>

- Elias Howe Invents the Sewing Machine - History of Information — <https://www.historyofinformation.com/detail.php?id=5333>

##### Source card 28

- 1846 - Elias Howe Jr.'s Sewing Machine Patent Model — <https://www.si.edu/object/1846-elias-howe-jrs-sewing-machine-patent-model%3Anmah_630930>

- ?. 22/22. Sering-?zc?ize. - Googleapis.com — <https://patentimages.storage.googleapis.com/b7/7b/27/fde1b50e929a33/US4750.pdf>

- 1852 - Allen Wilson's Patent Model of a Sewing Machine — <https://www.si.edu/object/1852-allen-wilsons-patent-model-sewing-machine%3Anmah_1071023>

##### Source card 29

- Elias Howe | Smithsonian Institution — <https://www.si.edu/object/yt_p7PmVIlcqV4>

- 1846 - Elias Howe Jr.'s Sewing Machine Patent Model — <https://www.si.edu/object/1846-elias-howe-jrs-sewing-machine-patent-model%3Anmah_630930>

- Howe's Lockstitch Sewing Machine - Classic Patents — <https://classic-patents.com/patents/us-4750-howe-sewing-machine>

- ?. 22/22. Sering-?zc?ize. - Googleapis.com — <https://patentimages.storage.googleapis.com/b7/7b/27/fde1b50e929a33/US4750.pdf>

##### Source card 30

- si.edu/object/1854-walter-hunts-patent-model-sewing-machine%3Anmah_1070410 — <https://www.si.edu/object/1854-walter-hunts-patent-model-sewing-machine%3Anmah_1070410>

- Howe's Lockstitch Sewing Machine - Classic Patents — <https://classic-patents.com/patents/us-4750-howe-sewing-machine>

- NBER WORKING PAPER SERIES DO PATENT POOLS — <https://www.nber.org/system/files/working_papers/w15061/w15061.pdf>

##### Source card 31

- 1852 - Allen Wilson's Patent Model of a Sewing Machine — <https://www.si.edu/object/1852-allen-wilsons-patent-model-sewing-machine%3Anmah_1071023>

##### Source card 32

- 1852 - Allen Wilson's Patent Model of a Sewing Machine — <https://www.si.edu/object/1852-allen-wilsons-patent-model-sewing-machine%3Anmah_1071023>

- Timeline of United States inventions (before 1890) - Wikipedia — <https://en.wikipedia.org/wiki/Timeline_of_United_States_inventions_(before_1890)>

##### Source card 33

- 1852 - Allen Wilson's Patent Model of a Sewing Machine — <https://www.si.edu/object/1852-allen-wilsons-patent-model-sewing-machine%3Anmah_1071023>

- Timeline of United States inventions (before 1890) - Wikipedia — <https://en.wikipedia.org/wiki/Timeline_of_United_States_inventions_(before_1890)>

- patents.google.com/patent/US8296 — <https://patents.google.com/patent/US8296>

##### Source card 34

- patents.google.com/patent/US9041A/en — <https://patents.google.com/patent/US9041A/en>

- 1852 - Allen Wilson's Patent Model of a Sewing Machine — <https://www.si.edu/object/1852-allen-wilsons-patent-model-sewing-machine%3Anmah_1071023>

##### Source card 35

- patents.google.com/patent/US12116 — <https://patents.google.com/patent/US12116>

- NBER WORKING PAPER SERIES DO PATENT POOLS — <https://www.nber.org/system/files/working_papers/w15061/w15061.pdf>

##### Source card 36

- Dreams: The Surprising Origin of 7 Creative Triumphs — <https://www.culturefrontier.com/dreams-the-surprising-origin-of-7-creative-triumphs/>

- 94 Interesting Dream Facts (2025) | FactRetriever.com — <https://www.factretriever.com/dream-facts>

- 13 world-changing ideas that came from dreams (literally) — <https://www.readersdigest.com.au/true-stories-lifestyle/history/13-world-changing-ideas-came-dreams-literally>

- To what extent does the dream influence the creative process? — <https://journals.ub.uni-heidelberg.de/index.php/IJoDR/article/download/13099/pdf_69/27730>

- Dream On Dreamers - Getting the Most Out of Dream Time — <https://heysigmund.com/dream-on-dreamers-getting-the-most-out-of-dream-time/>

##### Source card 37

- patents.google.com/patent/US9041A/en — <https://patents.google.com/patent/US9041A/en>

- 1846 - Elias Howe Jr.'s Sewing Machine Patent Model — <https://www.si.edu/object/1846-elias-howe-jrs-sewing-machine-patent-model%3Anmah_630930>

- ?. 22/22. Sering-?zc?ize. - Googleapis.com — <https://patentimages.storage.googleapis.com/b7/7b/27/fde1b50e929a33/US4750.pdf>

- 1852 - Allen Wilson's Patent Model of a Sewing Machine — <https://www.si.edu/object/1852-allen-wilsons-patent-model-sewing-machine%3Anmah_1071023>

- patents.google.com/patent/US12116 — <https://patents.google.com/patent/US12116>

##### Source card 38

- si.edu/object/1854-walter-hunts-patent-model-sewing-machine%3Anmah_1070410 — <https://www.si.edu/object/1854-walter-hunts-patent-model-sewing-machine%3Anmah_1070410>

- 1846 - Elias Howe Jr.'s Sewing Machine Patent Model — <https://www.si.edu/object/1846-elias-howe-jrs-sewing-machine-patent-model%3Anmah_630930>

- ?. 22/22. Sering-?zc?ize. - Googleapis.com — <https://patentimages.storage.googleapis.com/b7/7b/27/fde1b50e929a33/US4750.pdf>

- Timeline of United States inventions (before 1890) - Wikipedia — <https://en.wikipedia.org/wiki/Timeline_of_United_States_inventions_(before_1890)>

- patents.google.com/patent/US12116 — <https://patents.google.com/patent/US12116>

#### Numbered Source List

1. JUKI Corporation, *DDL-8700 Instruction Manual* (Sec. 1 *Specifications*, p. 1; Sec. 9 *Setting the Bobbin into the Bobbin Case*, p. 5; Sec. 18 *Needle-to-Hook Relationship* & Sec. 19 *Height of the Feed Dog*, p. 9; Sec. 20–22 *Tilt and Feed Timing*, pp. 10–11): <https://www.juki.co.jp/industrial_j/download_j/manual_j/ddl8700/menu/ddl8700/pdf/instruction_eg.pdf>
2. JUKI Corporation, *DDL-8700 Instruction Manual* (Full HTML text mirror covering bobbin threading, thread tension, take-up spring, hook clearance failure modes, and feed timing advance/delay): <https://device.report/manual/16108003>
3. JUKI Corporation, *DDL-8700-7 Engineer's Manual* (Manualzz table of contents, p. 61 *Bobbin Case with an Idling Prevention Spring*): <https://manualzz.com/doc/html/7456556/juki-ddl-8700-7-engineer-s-manual>
4. Brother Industries, Ltd., *Brother S-7200B Service Manual* (Sec. 6-10 *Adjusting the needle and rotary hook timing*, p. 38 of 84, Figs. 2290M, 2291M, 2292M, 2293M, 3700M): <https://www.manualslib.com/manual/442002/Brother-S-7200b.html?page=38>
5. Brother Industries, Ltd., *Brother S-7200A / S-7200C Service Manual* (Bobbin rotation opposite rotary hook, anti-spin spring, take-up spring tension p. 29): <https://brother.manymanuals.com/sewing-machines/s-7200c/service-manual-38021>
6. The Singer Manufacturing Company, *Service Manual for Singer Model 221 Featherweight* (Supplement to Form 21325 / Form E.O. 603 (1055), pp. 6, 9, 10, Figs. 10–17): <https://ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-sevice-manual.pdf>
7. The Singer Manufacturing Company, *Singer 221-1 Service Manual Guide* (Scribd mirror confirming 6 SPI max stitch length, 900–1,400 r.p.m., 2 hook revolutions per stitch, right-to-left threading): <https://www.scribd.com/document/356771184/singer-feather-weight-221-service-manual>
8. The Singer Manufacturing Company, *Adjusters Manual for Singer Portable Machine 221-1 Lock Stitch* (Form 18753, pp. 22–24, Figs. 18, 20, 24–29, 35): <https://ismacs.net/singer_sewing_machine_company/manuals/singer-model-221-featherweight-adjusters-manual.pdf>
9. Elias Howe, Jr., *Improvement in Sewing-Machines*, U.S. Patent No. 4,750, granted September 10, 1846 (pp. 1–3, Figs. 1–8, Claims 1–5): <https://patentimages.storage.googleapis.com/b7/7b/27/fde1b50e929a33/US4750.pdf>
10. Allen B. Wilson, *Improvement in Sewing-Machines*, U.S. Patent No. 8,296, granted August 12, 1851 (Figs. 1–5, Claims 1–2): <https://patents.google.com/patent/US8296>
11. Allen B. Wilson, *Improvement in Sewing-Machines*, U.S. Patent No. 9,041, granted June 15, 1852 (Figs. 1–6, Claim): <https://patents.google.com/patent/US9041A/en>
12. Allen B. Wilson, *Improvement in Sewing-Machines*, U.S. Patent No. 12,116, granted December 19, 1854 (Figs. 1–2, Claim): <https://patents.google.com/patent/US12116>
13. Smithsonian National Museum of American History, *1846 – Elias Howe Jr.'s Sewing Machine Patent Model* (ID `TE.T06050`, Catalog No. `T.6050`, Accession No. `48865`, Patent No. `004750`): <https://www.si.edu/object/1846-elias-howe-jrs-sewing-machine-patent-model%3Anmah_630930>
14. Smithsonian National Museum of American History, *Elias Howe* ("Men of Progress" exhibition record noting estimated $4,000/week royalties for nearly thirteen years): <https://www.si.edu/object/yt_p7PmVIlcqV4>
15. Science Museum Group Collection (UK), *Sewing Machine by Elias Howe, circa 1846* (Object No. `1919-235`, Lowell, MA): <https://collection.sciencemuseumgroup.org.uk/objects/co44744/sewing-machine-by-elias-howe>
16. Smithsonian National Museum of American History, *1852 – Allen Wilson's Patent Model of a Sewing Machine* (ID `TE.T06055`, Catalog No. `T06055.000`, Accession No. `48865`, Patent No. `009041`): <https://www.si.edu/object/1852-allen-wilsons-patent-model-sewing-machine%3Anmah_1071023>
17. Smithsonian National Museum of American History, *1854 – Walter Hunt's Patent Model of a Sewing Machine* (ID `TE.T07781`, Catalog No. `T07781.000`, Accession No. `139439`, Patent No. `11,161`): <https://www.si.edu/object/1854-walter-hunts-patent-model-sewing-machine%3Anmah_1070410>
18. Ryan Lampe & Petra Moser, *Do Patent Pools Encourage Innovation? Evidence from the 19th-Century Sewing Machine Industry*, NBER Working Paper No. 15061 (Albany Agreement Oct. 24, 1856; *Hunt v. Howe*, Feb. 1855): <https://www.nber.org/system/files/working_papers/w15061/w15061.pdf>
19. Classic Patents, *Howe's Lockstitch Sewing Machine (US 4,750)* (Summary of *Howe v. Underwood*, 1854, and the Sewing Machine Combination): <https://classic-patents.com/patents/us-4750-howe-sewing-machine>
20. *History of Sewing* (ResearchGate chapter excerpt noting Isaac Singer's U.S. Patent No. 8,294 in 1851 and straight vs. curved needle): <https://www.researchgate.net/publication/393207656_History_of_Sewing>
21. History of Information, *Elias Howe Invents the Sewing Machine* (U.S. Patent No. 4,750 overview): <https://www.historyofinformation.com/detail.php?id=5333>
22. American & Efird, Inc., *Stitch Type Matrix* (ISO 4915 Type 301 Lockstitch definition): <https://www.amefird.com/wp-content/uploads/2009/10/Stitch-Type-Matrix.pdf>
23. AMANN Group, *Industrial Stitch Types (ISO 4915)* (Stitch classification and thread balance): <https://www.amann.com/knowledgehub/learn/deep-dives/sewing-seam-technology/industrial-stitch-types/>
24. OPast Publishers, *Industrial Sewing Stitch Classification: A Technical Review Aligned with ISO 4915 and ASTM D6193 Standards* (Class 300 / Type 301 structure and properties): <https://www.opastpublishers.com/open-access-articles/industrial-sewing-stitch-classification-a-technical-review-aligned-with-iso-4915-and-astm-d6193-standards.pdf>
25. Packlove, *Garment Assembly Guide: Seams, Stitches, and Tech Packs* (ISO 4915 Type 301 vs. Type 101 chainstitch): <https://mypacklove.com/blogs/label/garment-assembly-guide-seams-stitches-and-tech-packs>
26. Maker's Row, *Types of Stitches* (Apparel-manufacturing guide citing Coats' 2.5 thread consumption ratio at 18 SPI for Type 301): <https://makersrow.com/blog/types-of-stitches/>
27. Textile School, *Different Kind of Stitches* (Interlacing definition for ISO 4915 Stitch Type 301): <https://www.textileschool.com/291/different-kind-of-stitches/>
28. Singer301.com, *About the Singer 301* (Horizontal-axis vertical rotary hook, Type 301 lockstitch characteristics): <http://www.singer301.com/about/default.html>
29. Firgelli Automations, *Sewing Machine Rotary Hook* (Note that JUKI DDL-8700 hook-to-needle clearances are model-specific rather than universal): <https://www.firgelliauto.com/blogs/mechanisms/sewing-machine-rotary-hook>
30. *Apparel Manufacturing Technology* (PDF excerpt on needle scarf / clearance cut and loop formation): <https://dl.ojocv.gov.et/admin_/book/Apparel%20manufacturing%20technology%20%28%20PDFDrive%20%29.pdf>
31. Yordan Kyosev, *Sewing Machines and Processes* (Scribd excerpt on needle long groove friction protection and scarf loop catching): <https://www.scribd.com/document/1010845072/OceanofPDF-com-Sewing-Machines-and-Processes-Yordan-Kyosev>
32. *SPME-III* Textile Engineering Lecture Slides (Scribd presentation on horizontal-axis double-rotation hooks, long groove, short groove, scarf, 20–30 passes through needle eye, and take-up lever function): <https://www.scribd.com/presentation/334082137/Spme-III-Ppt>
33. *Report 1: Sewing Machine Needles* (Scribd excerpt on needle long groove and scarf geometry): <https://www.scribd.com/document/876273663/Report-1-Manja-Rdl-SONGSODITO-1>
34. John H. Lienhard, *The Engines of Our Ingenuity*, Episode 1868 (University of Houston; citing Waldemar Kaempffert, ed., *A Popular History of American Invention*, Vol. II, 1924, p. 385 for the Elias Howe dream anecdote): <https://engines.egr.uh.edu/episode/1868>
35. International Journal of Dream Research (Heidelberg University Libraries; citing popular retelling of Elias Howe's spear nightmare): <https://journals.ub.uni-heidelberg.de/index.php/IJoDR/article/download/13099/pdf_69/27730>
36. Culture Frontier, *Dreams: The Surprising Origin of 7 Creative Triumphs* (Popular-media retelling of Howe cannibal-spear anecdote): <https://www.culturefrontier.com/dreams-the-surprising-origin-of-7-creative-triumphs/>
37. Fact Retriever, *Dream Facts* (Popular-media retelling of Howe spear nightmare): <https://www.factretriever.com/dream-facts>
38. Reader's Digest Australia, *13 World-Changing Ideas That Came from Dreams* (Popular-media retelling of Howe spear nightmare): <https://www.readersdigest.com.au/true-stories-lifestyle/history/13-world-changing-ideas-came-dreams-literally>
39. Hey Sigmund, *Dream On, Dreamers* (Popular-media retelling of Howe spear nightmare): <https://heysigmund.com/dream-on-dreamers-getting-the-most-out-of-dream-time/>
40. Wikipedia, *Timeline of United States Inventions (before 1890)* (Secondary timeline illustrating Wilson's 1850 US 7,776 shuttle and the Dec. 18 vs. Dec. 19, 1854 date discrepancy for US 12,116): <https://en.wikipedia.org/wiki/Timeline_of_United_States_inventions_(before_1890)>

## How we checked it


The full report retains the generated wording, tables and bibliography. The inline numbers link to the corresponding source-card groups displayed in the report. These groups can contain several links, and their numbers differ from those in the generated bibliography. Only the claims checked below inform the narration files.

| Report claim | Result | Primary or authoritative check |
|---|---|---|
| The straight two-thread lockstitch is type 301. A single-thread chain stitch uses one thread and loops through the preceding stitch. | **Confirmed.** The episode compares the thread paths and omits general claims about seam strength or how readily a seam unravels. | [ISO 4915 catalog record](https://www.iso.org/standard/10932.html), [American & Efird stitch matrix](https://www.amefird.com/wp-content/uploads/2009/10/Stitch-Type-Matrix.pdf), [Coats diagrams](https://www.coats.com/en/info-hub/basic-stitch-types/) |
| An eye near the point lets the machine present a folded length of thread below the work. The long groove protects the thread and the scarf clears the hook. | **Confirmed.** The anatomy and its consequences are visible in the needle maker’s diagrams. | [SCHMETZ anatomy](https://www.schmetz.com/en/household-needles/knowledge/needle-anatomy/) |
| The loop opens on the needle's initial rise while the upper thread supply allows slack. Friction against the fabric helps produce that opening. | **Confirmed.** Singer figures 6 and 7 show the early rise and hook entry. The thread-control patent describes workpiece friction and slack in the same phase. | [Singer 206K25 printed p. 8](https://www.supsew.com/download/Singer/Singer%20206K25%20Service%20Manual.pdf#page=6), [US3040681A, fig. 2 and description](https://patents.google.com/patent/US3040681A/en) |
| The hook approaches the rising needle, catches the loop and enlarges it around the carrier. The upper thread passes around the held assembly and surrounds the lower thread before cast-off and take-up. | **Confirmed.** Singer shows the sequence in four stages. The loop-taker patent distinguishes the moving hook from the restrained carrier. | [Singer 206K25, figs. 6–9](https://www.supsew.com/download/Singer/Singer%20206K25%20Service%20Manual.pdf#page=6), [US4601250A](https://patents.google.com/patent/US4601250A/en), [US3693565A, claim 1](https://patents.google.com/patent/US3693565A/en) |
| The bobbin is free to turn inside the held assembly to pay out lower thread. A spring controls the lower supply’s payout resistance. | **Confirmed.** The lower spool and its held case have separate mechanical roles. The episode leaves the exact phase and direction of bobbin motion model-specific. | [US20240392485A1, fig. 4 and description](https://patents.google.com/patent/US20240392485A1/en), [Singer 206K25, figs. 6–9 and lower tension description](https://www.supsew.com/download/Singer/Singer%20206K25%20Service%20Manual.pdf#page=6) |
| A fixed restraint needs an escape route for the loop. The report explains this as a calibrated gap. | **Corrected for scope.** A thread passage is required. Some designs provide controlled small movement at the restraint, at the moment the thread passes. The episode includes both possibilities and omits the Brother-specific values. | [US2830550A, description of the opening problem](https://patents.google.com/patent/US2830550A/en), [US4691650A, restraining parts and thread passage](https://patents.google.com/patent/US4691650A/en) |
| The take-up lever retracts the upper loop and balanced thread tensions place the interlock near the middle. | **Confirmed.** Too much upper tension can draw lower thread to the face. Too little can leave upper thread on the underside. | [Singer 206K25, figs. 8–15](https://www.supsew.com/download/Singer/Singer%20206K25%20Service%20Manual.pdf#page=6), [Brother operator manual, printed p. 21](https://www.brother-usa.com/-/media/brother/product-catalog-media/documents/2020/08/19/09/09/um_cs_8072_pc_2800_en_192.pdf#page=23) |
| Feed dogs rise, transport the work, drop and return. The report says the entire feed-dog cycle waits until the needle clears the material. | **Corrected.** The fabric advances between penetrations in the conventional drop-feed example. Rise, fall and return have their own phase relations. The JUKI manual aligns the descending dog and the top of the descending needle eye at the plate. Singer checks the end of feed against the start of the take-up lever's descent. The episode leaves room for these model-specific overlaps. | [JUKI §21](https://www.juki.co.jp/industrial_j/download_j/manual_j/ddl8700/menu/ddl8700/pdf/instruction_eg.pdf#page=12), [Singer 206K25, printed p. 33](https://www.supsew.com/download/Singer/Singer%20206K25%20Service%20Manual.pdf#page=18), [Wilson feed patent](https://patents.google.com/patent/US12116A/en) |
| The standard DDL-8700 hook-to-needle setting has 0.04–0.1 mm of clearance. | **Confirmed.** The range applies to the reference setup. H/L variants have 0.06–0.17 mm. The sources distinguish clearance from rise distance or catch duration. | [JUKI §18](https://www.juki.co.jp/industrial_j/download_j/manual_j/ddl8700/menu/ddl8700/pdf/instruction_eg.pdf#page=11) |
| At its stated maximum of 5,500 stitches/minute the standard DDL-8700 completes a full stitch in about 10.9 ms. | **Confirmed.** 60,000 ms divided by 5,500 gives 10.91 ms, or 91.67 stitches/s. The 2.5 mm pitch example is a separate illustration of length. | [JUKI product specification, DDL-8700 column](https://www.juki.co.jp/industrial_e/products_e/apparel_e/1needle_lock_e/detail.php?cd=DDL-8700_E) |
| Rotary hooks make two turns for each stitch and the DDL-8700 therefore reaches 11,000 hook rpm. | **Unverified for the cited JUKI model.** Two turns per stitch are documented on particular arrangements. The JUKI sources checked establish stitch speed and a full-rotary hook but do not give that gearing. The episode uses stitch frequency alone. | [US6047653A, detailed description](https://patents.google.com/patent/US6047653A/en), [JUKI product specifications](https://www.juki.co.jp/industrial_e/products_e/apparel_e/1needle_lock_e/detail.php?cd=DDL-8700_E) |
| An individual upper thread segment makes roughly 20–30 passes through the needle eye before it is locked into the seam. | **Unverified.** The report points to lecture slides. The manuals and patents checked establish the thread path and cycle. They do not give a count that would transfer across differing cloth thickness and stitches. This claim is omitted. | [Singer 206K25, stitch formation](https://www.supsew.com/download/Singer/Singer%20206K25%20Service%20Manual.pdf#page=6) |
| Howe's patent 4,750 dates to September 10, 1846. It uses a curved, eye-pointed needle, a reciprocating shuttle carrying lower thread and a pinned support holding the cloth upright. | **Confirmed.** The patent and the object record agree. The narration limits the history to the documented design and date. | [Original Howe patent](https://patents.google.com/patent/US4750A/en), [1846 Smithsonian model](https://americanhistory.si.edu/collections/object/nmah_630930) |
| The report discusses the dream anecdote, Hunt’s priority and later litigation. | **Unverified or outside the episode’s scope.** The 1846 patent describes a device, and the original object shows how it works. The narration omits the dream, priority, litigation and royalty figures. | [Howe patent](https://patents.google.com/patent/US4750A/en), [Smithsonian model](https://americanhistory.si.edu/collections/object/nmah_630930), [Wilson’s later rotary-hook patent](https://patents.google.com/patent/US9041A/en) |

The ribbon-and-reel analogy is an original model for the verified crossing. It illustrates the path around the lower supply. The mechanical supports, thread friction and timed take-up are covered separately in the narration sources.
