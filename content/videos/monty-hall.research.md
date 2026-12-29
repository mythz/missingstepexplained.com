## The Monty Hall Problem: History, Mathematics, Variants, and Cognitive Psychology

### The Monty Hall Problem: History, Mathematics, Variants, and Cognitive Psychology

The Monty Hall problem is a veridical paradox of conditional probability in which a contestant choosing among three doors—one hiding a car, two hiding goats—doubles the odds of winning from 1/3 to 2/3 by switching after an informed host opens a losing door. Its mathematical lineage stretches from Joseph Bertrand’s 1889 *Calcul des probabilités* through Martin Gardner’s October 1959 Three Prisoners column in *Scientific American* to Steve Selvin’s 1975 letters in *The American Statistician*. The puzzle ignited a rare public collision between intuition and formal reasoning after Marilyn vos Savant published the correct answer in *Parade* magazine in September 1990, drawing roughly 10,000 letters—nearly 1,000 signed by PhDs—most insisting that the two remaining doors must each hold a 1/2 chance.

The mathematical heart of the problem lies not in the number of doors remaining, but in the *information filter* created by the host’s rules: when a knowledgeable host is obligated to reveal a goat and offer a switch, the act of opening a door concentrates the 2/3 probability mass of the unchosen pair onto the single remaining door. Formal analyses by Morgan, Chaganty, Dahiya, and Doviak (1991), Jeffrey S. Rosenthal (2005/2008), and John Tierney’s 1991 interview with Monty Hall demonstrate that changing the host’s knowledge or obligation transforms the optimal answer from 2/3 to 1/2, 1, or even 0. Empirical research in cognitive psychology and comparative biology shows that human intuition systematically succumbs to equiprobability, status quo, and regret biases, whereas Silver King pigeons rapidly learn to switch near-optimally after repeated reinforcement.

#### 1. Predecessors and Formal Origin (1889–1975)

The structural trap at the core of the Monty Hall problem predates television by more than half a century. In 1889, French mathematician Joseph Bertrand introduced the **Box Paradox** in *Calcul des probabilités* (Paris: Gauthier-Villars). Bertrand posited three boxes: one holding two gold medals (OO), one holding two silver medals (AA), and one holding one gold and one silver medal (OA). A box is chosen at random and a single drawer is opened, revealing a gold medal; the question asks for the probability that the other medal in the same box is also gold. Naive equiprobability reasoning discards the AA box and concludes that OO and OA are equally likely, yielding 1/2. Applying Bayes’ theorem to the *observation* of a gold medal instead yields:

P(OO | gold) = [P(gold | OO) × (1/3)] / [P(gold | OO) × (1/3) + P(gold | AA) × (1/3) + P(gold | OA) × (1/3)] = (1 × 1/3) / ((1 + 0 + 1/2) × 1/3) = 2/3

Equivalently, of the three equally likely gold drawers across the three boxes, two belong to the OO box. The original French text is archived on Gallica (https://gallica.bnf.fr/ark:/12148/bpt6k99602b/f65.image) and the Internet Archive (https://archive.org/details/calculdesprobabl00bertuoft).

Seventy years later, Martin Gardner introduced a closer structural isomorphism—the **Three Prisoners Problem**—in his October 1959 “Mathematical Games” column in *Scientific American* (pp. 180–182). Three prisoners, A, B, and C, are held in separate cells and sentenced to death, while the local governor has pardoned one of them. The puzzle asks how Prisoner A’s chances of survival change after a warden names another prisoner who will not be pardoned, illustrating the same conditional-probability ambiguity that later drove the Monty Hall controversy.

The puzzle acquired its modern name and game-show framing from **Steve Selvin** in two 1975 letters to the editor of *The American Statistician*. In **“A Problem in Probability”** (*The American Statistician*, Vol. 29, No. 1, p. 67, 1975), Selvin posed the three-door puzzle loosely inspired by *Let’s Make a Deal* and calculated that switching improves the player’s odds from 1/3 to 2/3. In his follow-up letter, **“On the Monty Hall Problem”** (*The American Statistician*, Vol. 29, No. 3, p. 134, 1975; doi: 10.1080/00031305.1975.10477398), Selvin responded to reader objections, clarified the host’s rules, and introduced the name “Monty Hall problem”. (The retrieved bibliographic records confirm volume, issue, and page numbers, though the specific calendar months of February and August for issues 1 and 3 are not explicitly printed inside those citation lines.)

#### 2. The 1990–1991 *Parade* Magazine Firestorm

##### Craig F. Whitaker’s Question and the *Parade* Columns

The problem exploded into mass consciousness on September 9, 1990, when **Marilyn vos Savant**—billed in *Parade* as having the world’s highest recorded IQ—printed a reader’s letter in her Sunday “Ask Marilyn” column:

> 

“Suppose you’re on a game show, and you’re given the choice of three doors: Behind one door is a car; behind the others, goats. You pick a door, say No. 1, and the host, who knows what’s behind the doors, opens another door, say No. 3, which has a goat. He then says to you, ‘Do you want to pick door No. 2?’ Is it to your advantage to switch your choice?” — **Craig F. Whitaker**, Columbia, Maryland

Vos Savant answered concisely: “Yes, you should switch. The first door has a 1/3 chance of winning, but the second door has a 2/3 chance”. To build intuition, she added her scale-up analogy: imagine 1,000,000 doors where you pick No. 1 and the host opens all others except No. 777,777—most people immediately recognize they should switch.

| **Publication Date** | **Column Location** | **Key Content and Milestones** |
| --- | --- | --- |
| **September 9, 1990** | *Parade*, p. 16 | Whitaker’s original question, vos Savant’s “Yes, you should switch” answer, and the 1,000,000-door thought experiment. |
| **December 2, 1990** | *Parade*, p. 28 | First major follow-up publishing critical letters; vos Savant defends 2/3 and reports that 92% of public letters and 65% of university letters disagreed. |
| **February 17, 1991** | *Parade*, p. 12 / 21* | Second follow-up (including a reader calling her “the goat!”), offering a three-shell analogy and inviting a nationwide classroom experiment. |
| **July 7, 1991** | *Parade*, p. 26 / 28* | Follow-up reporting overwhelming confirmation from schools, universities, and computer simulations; a reader remarks, “You’ll have to help rewrite the chapters on probability”. |

*Cited page numbers vary across archival references to Parade; the Yale-hosted compilation preserves the 1990–1991 text without demarcating exact per-date paragraph breaks.

##### Academic Backlash and Public Retractions

Across the controversy, vos Savant received roughly **10,000 letters**, the vast majority insisting she was wrong, including **nearly 1,000 signed by PhDs**, many written on university mathematics and science letterhead. Of the letters received, 92% from the general public and 65% from universities argued against her solution.

| **Critic / Correspondent** | **Affiliation** | **Selected Excerpt Published in Parade / Press** |
| --- | --- | --- |
| **Robert Sachs, Ph.D.** | George Mason University | “As a professional mathematician, I’m very concerned with the general public’s lack of mathematical skills. Please help by confessing your error and in the future being more careful.” |
| **Scott Smith, Ph.D.** | University of Florida | “You blew it, and you blew it big! ... There is enough mathematical illiteracy in this country, and we don’t need the world’s highest IQ propagating more. Shame!” |
| **E. Ray Bobo, Ph.D.** | Georgetown University | “You are utterly incorrect about the game show question ... How many irate mathematicians are needed to get you to change your mind?” |
| **Charles Reid, Ph.D.** | University of Florida | “May I suggest that you obtain and refer to a standard textbook on probability before you try to answer a question of this type again?” |
| **Barry Pasternack, Ph.D.** | California Faculty Association | “Your answer to the question is in error. But if it is any consolation, many of my academic colleagues have also been stumped by this problem.” |
| **Frank Rose, Ph.D.** | University of Michigan | “You’re in error, but Albert Einstein earned a dearer place in the hearts of people after he admitted his errors.” |
| **James Rauff, Ph.D.** | Millikin University | “... in this matter (for which I do have expertise), your answer is clearly at odds with the truth.” |
| **W. Robert Smith, Ph.D.** | Georgia State University | “I am sure you will receive many letters on this topic from high school and college students. Perhaps you should keep a few addresses for help with future columns.” |
| **Kent Ford** | Dickinson State University | “I am in shock that after being corrected by at least three mathematicians, you still do not see your mistake.” |
| **Everett Harman, Ph.D.** | U.S. Army Research Institute | “You made a mistake, but look at the positive side. If all those Ph.D.’s were wrong, the country would be in some very serious trouble.” |

Not all scientists dissented. **Seth Kalson, Ph.D.** (MIT) wrote to confirm vos Savant was correct after initial skepticism among his colleagues. **Eugene Mosca, Ph.D.** (U.S. Naval Academy) posted the correct proof on his physics department bulletin board, weathered a morning of criticism, and won a free dinner from an overconfident professor. **G. P. DeVault, Ph.D.** (Los Alamos National Laboratory) reported that two colleagues independently coded the problem and ran **1,000,000 computer trials** in under one second, confirming that switching won **66.7%** of the time.

Most academics who erred did not publish retractions, but **Robert Sachs** of George Mason University publicly conceded his mistake. Quoted in *The New York Times* in July 1991, Sachs recalled writing to vos Savant: “after removing my foot from my mouth I’m now eating humble pie. I vowed as penance to answer all the people who wrote to castigate me. It’s been an intense professional embarrassment.”

##### Classroom, Computer, and *MythBusters* Experiments

When mathematical argument failed to sway readers, vos Savant proposed a nationwide hands-on classroom experiment. Although no single aggregate count of participating schools is recorded in the archived *Parade* compilation, documented cohorts included **25 graduate-level teachers** coordinated by **Eloise Rudy** at Furman University, whose middle and high school classes logged **14,800 total trials** (at least 400 games per class), and **240 students** at Arthur S. Somers Intermediate School 252 who helped refine the experimental design. Empirical trials shifted opinion substantially: nearly **100%** of readers who performed the experiment by hand and roughly **97%** of those who ran computer simulations reported believing it pays to switch. Overall reader support for switching rose from **8% to 56%** among the general public and from **35% to 71%** among academic institutions.

Two decades later, *MythBusters* tested both the psychology and the probability on Episode 177, **“Wheel of Mythfortune”** (premiered **November 23, 2011**). On a mock game-show stage, Adam Savage acted as host and Jamie Hyneman opened an empty door for **20 live volunteers**; **all 20 chose to stay** with their original pick, many citing a perceived 50–50 chance. In the second phase, Savage and Hyneman built a small-scale simulator running **100 total trials** (50 games with Savage always switching, 50 with Hyneman always staying), confirming that switching won substantially more often.

#### 3. Paul Erdős and Andrew Vázsonyi

Even extraordinary mathematical talent offered no immunity to the paradox. The best-known account involves Hungarian mathematician **Paul Erdős** (1913–1996), recounted by his longtime friend and decision scientist **Andrew Vázsonyi** in *Decision Line* (December 1998 – January 1999, pp. 17–19), titled **“Which Door Has the Cadillac?”** (archived in Vázsonyi’s essay “Erdős, Cars and Goats, and Bayes’ Theorem” at https://ftp.gwdg.de/pub/misc/EMIS/classics/Erdos/textpdf/vazsonyi/bayes.pdf).

During Erdős’s last visit to Santa Rosa, Vázsonyi mentioned the Cars and Goats problem and casually noted that the contestant should switch. Erdős immediately pushed back: “No, that is impossible, it should make no difference”. Vázsonyi replied that he himself was only convinced by decision trees and Bayesian probability, then walked away. An hour later, Erdős returned irritated: “You are not telling me, why to SWITCH. What is the matter with you.” When Vázsonyi admitted he relied on the decision-tree analysis rather than an intuitive verbal proof, Erdős grew even more upset. Only after Vázsonyi showed him a **Monte Carlo simulation program in Excel** did Erdős concede the result. (Secondary retellings on discussion forums add colorful details such as Erdős reacting “as if he had just been stung by a bee” and a 100,000-trial run, though Vázsonyi’s archived PDF gives the leaner account quoted above.)

#### 4. Mathematical Heart and Host-Behavior Variants

##### Why Switching Wins 2/3 of the Time

In the standard problem, let Ci denote the event that the car is behind Door i (with uniform prior P(C1) = P(C2) = P(C3) = 1/3), suppose the player chooses Door 1, and let D3 denote the event that the host opens Door 3 to reveal a goat. Under the standard rules—the host *knows* the car’s location, *must* open an unchosen goat door, and chooses symmetrically when holding two goats—the conditional likelihoods are P(D3 | C1) = 1/2 (either Door 2 or Door 3 may be opened), P(D3 | C2) = 1 (the host must open Door 3 to avoid the car behind Door 2), and P(D3 | C3) = 0 (the host never reveals the car). By Bayes’ theorem, the posterior probability of winning by switching to Door 2 is:

P(C2 | D3) = (P(D3 | C2) P(C2))/(P(D3 | C1) P(C1) + P(D3 | C2) P(C2) + P(D3 | C3) P(C3)) = (1 × frac{1)/(3)}{(1)/(2) × (1)/(3) + 1 × (1)/(3) + 0} = (2)/(3)

The core mechanism is **asymmetric information filtering**: opening Door 3 does not merely eliminate one option; it is *twice as likely* to occur when the car is behind Door 2 as when it is behind Door 1. Generalizing to N doors where the contestant picks 1 door and the host opens N - 2 losing doors, staying wins with probability 1/N while switching wins with probability (N - 1)/N. For N = 100 doors (98 opened), switching wins **99/100** (99%); for N = 1,000,000, switching wins **999,999/1,000,000**.

##### Morgan, Chaganty, Dahiya & Doviak (1991) and Biased Hosts

In November 1991, statisticians **J. P. Morgan, N. R. Chaganty, R. C. Dahiya, and M. J. Doviak** of Old Dominion University published “Let’s Make a Deal: The Player’s Dilemma” in *The American Statistician* (Vol. 45, No. 4, pp. 284–287; doi: 10.1080/00031305.1991.10475821). They argued that vos Savant’s unconditional argument failed to explicitly condition on *which* door the host opened. Introducing a host-bias parameter q—the probability that the host opens Door 3 rather than Door 2 when the player has initially chosen the car (C1)—they derived the conditional probability of winning by switching after Door 3 is opened:

P(C2 | D3, q) = 1 / (1 + q)

When the host chooses symmetrically (q = 1/2), 1/(1 + 1/2) = 2/3. If the host strictly prefers Door 3 whenever possible (q = 1), switching yields 1/(1 + 1) = 1/2. If the host strictly avoids Door 3 whenever possible (q = 0), seeing Door 3 opened implies the car must be behind Door 2, so switching yields 1/(1 + 0) = 1. For *every* q in [0, 1], 1/(1 + q) ≥ 1/2: switching is never worse than staying as long as the host is obligated to show a goat.

The issue included commentary by **Richard G. Seymann** (p. 287), a rejoinder by Morgan et al. (p. 289), a reply from **Marilyn vos Savant** (*The American Statistician*, Vol. 45, p. 347), and a second rejoinder from Morgan et al. (pp. 347–348). Vos Savant defended her practical assumption of a symmetric host, while later statisticians—notably Richard D. Gill (2011) in *Statistica Neerlandica*—observed that Morgan et al. themselves relied on an unstated uniformity assumption about where the car was hidden, turning the puzzle into a broader lesson in mathematical modeling.

##### Jeffrey S. Rosenthal’s Proportionality Principle (2005/2008)

In *Math Horizons* (September 2008, pp. 5–7; author’s preprint June 2005), University of Toronto statistician **Jeffrey S. Rosenthal** offered a unified framework for dissecting host-behavior variants via the **Proportionality Principle**:

> 

“If various alternatives are equally likely, and then some event is observed, the updated probabilities for the alternatives are proportional to the probabilities that the observed event would have occurred under those alternatives.”

Mathematically, if P(A1) = P(A2) = … = P(An) > 0 and P(B) > 0, then P(Ai | B) = K × P(B | Ai), where K = P(Ai)/P(B) does not depend on i. Applying this rule cleanly separates three variants (assuming the player picks Door #1):

| **Variant** | **Host Rule / Mechanism** | **Door Opened** | **P(event | C1, C2, C3)** | **Stay Prob.** | **Switch Prob.** |
| --- | --- | --- | --- | --- | --- |
| **Monty Hall** | Knowledgeable host always reveals a goat; chooses randomly if tied. | Door #3 | 1/2, 1, 0 | **1/3** | **2/3** |
| **Monty Fall** | Ignorant host slips on a banana peel and accidentally pushes open a door that happens to hide a goat. | Door #3 | 1, 1, 0 | **1/2** | **1/2** |
| **Monty Crawl** | Tired knowledgeable host crawls from Door #1 and always opens the lowest-numbered available goat door. | Door #3 (higher) | 0, 1, 0 | **0** | **1 (100%)** |
| **Monty Crawl** | Same rule as above, but Door #2 is opened instead. | Door #2 (lower) | 1, 0, 1 | **1/2** | **1/2** |

In **Monty Fall**, the host’s ignorance eliminates the asymmetry: seeing Door #3 empty is equally likely whether the car is behind Door #1 or Door #2, leaving both doors at 1/2. In **Monty Crawl**, seeing the *higher* door (#3) opened reveals that the host was forced past Door #2 because the car was behind it—making switching a certainty.

#### 5. The Real Television Show Twist

The textbook puzzle diverges sharply from the real game show *Let’s Make a Deal*. In a landmark July 21, 1991 *New York Times* article—**“Behind Monty Hall’s Doors: Puzzle, Debate and Answer?”** (https://www.nytimes.com/1991/07/21/us/behind-monty-hall-s-doors-puzzle-debate-and-answer.html)—reporter **John Tierney** interviewed Monty Hall himself.

Hall explained that on the real show he was never required to open a door or offer a switch; instead, he would open a losing door for dramatic tension and often offer guaranteed cash buyouts (such as $100) to tempt contestants off their initial choice. He captured the psychological pressure with a literary reference:

> 

“They’d think the odds on their door had now gone up to 1 in 2, so they hated to give up the door no matter how much money I offered. By opening that door we were applying pressure. We called it the Henry James treatment. It was *The Turn of the Screw*.” — **Monty Hall**, quoted by John Tierney, *New York Times* (July 21, 1991)

Sitting at his dining room table, Hall first played 20 idealized rounds with Tierney: staying yielded **4 cars and 6 goats**, while switching yielded **8 cars and 2 goats**, leading Hall to agree that vos Savant’s math held under the idealized rules. Hall then spotted the crucial loophole in Whitaker’s wording and played **8 more rounds** as an adversarial host (a variant informally called “Monty Hell,” though that label does not appear in Tierney’s article itself). Whenever Tierney picked a goat initially, Hall immediately opened that door and awarded the goat; whenever Tierney picked the car initially, Hall allowed him to switch and lose. Hall won every round, demonstrating why conditional host discretion destroys the 2/3 strategy. Tierney’s summary remains canonical: *“If the host is required to open a door all the time and offer you a switch, then you should take the switch. But if he has the choice whether to allow a switch or not, beware. Caveat emptor.”*

#### 6. Cognitive Psychology and Comparative Behavior

Across 13 empirical studies of standard, single-trial versions of the Monty Hall Dilemma, first-encounter switching rates ranged from **9% to 23%**, with a mean of **14.5% (SD = 4.5%)**. Psychologists trace this persistent error to several interlocking cognitive mechanisms. Foremost is the **equiprobability bias**: people instinctively partition the two remaining closed doors to 50%–50% rather than conditioning on how the host selected the opened door. That error is reinforced by **status quo bias** and the **illusion of control**, which lead contestants to treat their initial choice as personally anchored and overestimate their chance of having picked correctly. Emotional asymmetries compound the effect: because people treat errors of commission more harshly than errors of omission, they anticipate greater frustration and regret if they *switch* and lose than if they *stay* and lose. Finally, causal-reasoning research (Burns & Wieth, 2004, cited in the cognitive literature) notes that people struggle to represent the collider structure in which both the car’s location and the contestant’s pick jointly constrain which door the host opens.

**Granberg and Brown (1995)** quantified the gap between initial intuition and experiential learning: on the first encounter, only **12%** of participants switched, whereas across repeated trials switching increased to **55%**—still far short of optimal 100% switching. Participants likewise reported anticipating greater frustration and anger if they lost after switching rather than staying.

**Krauss and Wang (2003)** (*Journal of Experimental Psychology: General*, Vol. 132, No. 1, pp. 3–22; doi: 10.1037/0096-3445.132.1.3) tested four cognitive interventions on novice participants whose baseline switching rate was **13%**. They found that combining **natural frequencies** (counting concrete car–goat arrangements rather than abstract probabilities), **mental models**, **perspective change** (imagining the three doors from *behind* the stage, taking the host’s vantage point), and the **less-is-more effect** significantly boosted correct answers—outperforming formal training in Bayes’ rule. (Exact post-intervention percentage figures from Krauss & Wang’s Experiments 1 and 2 are not printed in the retrieved abstracts, so they are omitted here rather than estimated.)

The sharpest cross-species contrast comes from **Walter T. Herbranson and Julia E. Schroeder (2010)** in the *Journal of Comparative Psychology* (Vol. 124, No. 1, pp. 1–13; doi: 10.1037/a0017703): **“Are Birds Smarter Than Mathematicians? Pigeons (*Columba livia*) Perform Optimally on a Version of the Monty Hall Dilemma”**. Six Silver King pigeons played an operant-chamber version using three lit keys for doors and mixed grain for the prize.

| **Subject Group / Phase** | **Switching Rate** | **Reinforcement / Win Rate** | **Behavioral Strategy** |
| --- | --- | --- | --- |
| **Silver King Pigeons — Day 1** (n = 6) | **36.33%** (CI: 25.12–47.55%) | **47.00%** (CI: 43.30–50.69%) | Slight initial bias toward staying. |
| **Silver King Pigeons — Day 30** (n = 6) | **96.33%** (CI: 93.97–98.70%) | **63.83%** (CI: 59.88–67.78%) | Near-optimal maximization (+60.00 percentage points, d = 5.55). |
| **Human Participants — Initial / Final** | ~50% → **~66% (two-thirds)** | Suboptimal plateau | **Probability matching** (no further improvement). |

By Day 30, pigeons earned reinforcement on **16.83% more trials** than on Day 1 (CI: 9.46–24.21%, d = 3.82). In a second experiment reversing the contingencies (staying rewarded 2/3, switching 1/3), pigeons adjusted accordingly. Human participants, by contrast, plateaued near two-thirds switching with no further improvement—illustrating how **probability matching** blocks the pure maximization strategy that pigeons acquire through direct reinforcement.

#### 7. Real-World Analogues of Conditional Information Filters

The Monty Hall trap recurs wherever an observation is filtered by an underlying process rather than drawn uniformly at random. In **medical diagnostic testing**, clinicians and patients routinely misjudge the probability of disease after a positive test by failing to integrate base rates with the test’s false-positive filter. As highlighted by Krauss and Wang (2003), drawing on Gigerenzer and Hoffrage (1995), when breast-cancer mammography statistics are stated as abstract probabilities (such as “a 0.01 probability of breast cancer”), most respondents struggle to update properly; recasting the same Bayesian structure into **natural frequencies** (“10 out of every 1,000 women in their 40s…”) substantially improves correct diagnostic inference.

Jeffrey S. Rosenthal’s Proportionality Principle connects Monty Hall to several parallel conditional-inference puzzles where filtering shifts posterior odds. In the **Two-Child / Window Glimpse** puzzle, catching sight of one girl through a two-child family’s window interacts with how the observation was sampled rather than leaving the other child cleanly at 1/2. In **Sister in the Shower**, if Alice always sings in the shower while Betty sings 1/4 of the time, hearing singing makes Alice four times as likely as Betty to be in the shower (4/5 vs. 1/5). In **Die-Controlled Coin**, rolling a six-sided die, flipping a coin that many times, and observing *all heads* skews posterior probabilities heavily toward lower die rolls (32/63 for rolling a 1, down to 1/63 for rolling a 6).

*(Note on scope: Contract bridge’s **Principle of Restricted Choice** and general statistical **selection bias** are classic textbook analogues of the same conditional-information filter, but no dedicated primary or academic sources analyzing those two cases were included in the archival material gathered for this report.)*

#### Primary and Academic Source Directory

- **Bertrand, J. (1889).** *Calcul des probabilités*. Paris: Gauthier-Villars. Gallica: https://gallica.bnf.fr/ark:/12148/bpt6k99602b/f65.image | Internet Archive: https://archive.org/details/calculdesprobabl00bertuoft

- **Gardner, M. (October 1959).** “Mathematical Games: Problems involving questions of probability and ambiguity.” *Scientific American*, pp. 180–182. Scan: https://www.wkbpic.com/wkbx/SA/1959/1959-10-01.pdf

- **Selvin, S. (1975).** “A Problem in Probability,” *The American Statistician*, 29(1), 67; “On the Monty Hall Problem,” *The American Statistician*, 29(3), 134. DOI: https://doi.org/10.1080/00031305.1975.10477398

- **vos Savant, M. (1990–1991).** “Ask Marilyn,” *Parade* (Sept. 9, 1990; Dec. 2, 1990; Feb. 17, 1991; July 7, 1991). Yale archive compilation: http://www.stat.yale.edu/~jtc5/238/readings/Game%20Show%20Problem_Marilyn%20vos%20Savant.pdf

- **Tierney, J. (July 21, 1991).** “Behind Monty Hall’s Doors: Puzzle, Debate and Answer?” *The New York Times*. https://www.nytimes.com/1991/07/21/us/behind-monty-hall-s-doors-puzzle-debate-and-answer.html

- **Morgan, J. P., Chaganty, N. R., Dahiya, R. C., & Doviak, M. J. (1991).** “Let’s Make a Deal: The Player’s Dilemma.” *The American Statistician*, 45(4), 284–287 (with comment by Seymann and rejoinders, pp. 287–289, 347–348). PDF: http://www.markirwin.net/stat110/Refs/MontyHall.pdf | DOI: https://doi.org/10.1080/00031305.1991.10475821

- **Granberg, D., & Brown, T. A. (1995).** “The Monty Hall Dilemma.” University of Missouri study: https://www.scribd.com/document/690995400/Granberg-Brown-1995-The-Monty-Hall-Dilemma

- **Vázsonyi, A. (Dec. 1998 – Jan. 1999).** “Which Door Has the Cadillac?” *Decision Line*, pp. 17–19. Archived EMIS PDF (“Erdős, Cars and Goats, and Bayes’ Theorem”): https://ftp.gwdg.de/pub/misc/EMIS/classics/Erdos/textpdf/vazsonyi/bayes.pdf

- **Krauss, S., & Wang, X. T. (2003).** “The Psychology of the Monty Hall Problem: Discovering Psychological Mechanisms for Solving a Tenacious Brain Teaser.” *Journal of Experimental Psychology: General*, 132(1), 3–22. PubMed: https://pubmed.ncbi.nlm.nih.gov/12656295/ | ResearchGate: https://www.researchgate.net/publication/10839512_The_Psychology_of_the_Monty_Hall_Problem_Discovering_Psychological_Mechanisms_for_Solving_a_Tenacious_Brain_Teaser

- **Rosenthal, J. S. (June 2005 / Sept. 2008).** “Monty Hall, Monty Fall, Monty Crawl.” *Math Horizons*, pp. 5–7. Author PDF: https://probability.ca/jeff/writing/montyfall.pdf

- **Herbranson, W. T., & Schroeder, J. E. (2010).** “Are Birds Smarter Than Mathematicians? Pigeons (*Columba livia*) Perform Optimally on a Version of the Monty Hall Dilemma.” *Journal of Comparative Psychology*, 124(1), 1–13. PMC full text: https://pmc.ncbi.nlm.nih.gov/articles/PMC3086893/ | PubMed: https://pubmed.ncbi.nlm.nih.gov/20175592/

- **Gill, R. D. (2011).** “The Monty Hall Problem Is Not a Probability Puzzle (It’s a Challenge in Mathematical Modelling).” *Statistica Neerlandica*, 65(1), 58–71. arXiv preprint: https://arxiv.org/html/1002.0651v4 | DOI: https://doi.org/10.1111/j.1467-9574.2010.00474.x

- ***MythBusters* (November 23, 2011).** Episode 177: “Wheel of Mythfortune.” Episode record: https://mythresults.com/wheel-of-mythfortune

## How we checked it


| Claim | Result | Primary Source |
|---|---|---|
| Joseph Bertrand introduced the structural predecessor ("Box Paradox": three boxes with two gold, two silver, and one mixed coin yielding 2/3, not 1/2) in *Calcul des probabilités* (1889). | **Confirmed.** Checked against Bertrand's 1889 French original (Paris: Gauthier-Villars, p. 2) archived on Gallica and Internet Archive, plus independent Bayesian calculation (`P(OO | gold) = 2/3`). | [Bertrand (1889), Gallica](https://gallica.bnf.fr/ark:/12148/bpt6k99602b/f65.image) |
| Martin Gardner popularized the isomorphic Three Prisoners Problem in his October 1959 "Mathematical Games" column in *Scientific American* (pp. 180–182). | **Confirmed.** Verified bibliographic record and problem framing: Prisoner A's survival probability remains 1/3 after the warden names doomed Prisoner B, while Prisoner C's rises to 2/3. | [Gardner (1959), Scientific American scan](https://www.wkbpic.com/wkbx/SA/1959/1959-10-01.pdf) |
| UC Berkeley statistician Steve Selvin first formalized the game-show version in *The American Statistician* (1975, Vol. 29, No. 1, p. 67) and introduced the name "Monty Hall problem" in his follow-up letter (Vol. 29, No. 3, p. 134). | **Confirmed.** Verified volume, issue, page numbers, and DOI (`10.1080/00031305.1975.10477398`). | [Selvin (1975), The American Statistician](https://doi.org/10.1080/00031305.1975.10477398) |
| Craig F. Whitaker of Columbia, Maryland submitted the three-door question to Marilyn vos Savant's "Ask Marilyn" column in *Parade* (September 9, 1990), and her initial reply immediately used a 1,000,000-door analogy (door #777,777). | **Confirmed.** Verified verbatim against the archived compilation of vos Savant's 1990–1991 *Parade* columns hosted by Yale University's Department of Statistics. | [vos Savant (1990–1991), Yale Archive](http://www.stat.yale.edu/~jtc5/238/readings/Game%20Show%20Problem_Marilyn%20vos%20Savant.pdf) |
| Vos Savant received roughly 10,000 letters, including nearly 1,000 signed by PhDs; 92% of letters from the general public and 65% of letters from universities disagreed with her answer. | **Confirmed.** Verified the 92% general public and 65% university disagreement figures and named academic critics (Robert Sachs of George Mason University, Scott Smith of the University of Florida, E. Ray Bobo of Georgetown University, Everett Harman of the U.S. Army Research Institute) verbatim in the archived *Parade* columns. | [vos Savant (1990–1991), Yale Archive](http://www.stat.yale.edu/~jtc5/238/readings/Game%20Show%20Problem_Marilyn%20vos%20Savant.pdf) |
| Legendary mathematician Paul Erdős initially rejected switching ("no, that is impossible, it should make no difference"), rejected a decision-tree proof, and only conceded after Andrew Vázsonyi ran a Monte Carlo simulation in Excel. | **Confirmed.** Verified verbatim in Andrew Vázsonyi's essay ("Erdős, Cars and Goats, and Bayes' Theorem" / *Decision Line*, Dec. 1998–Jan. 1999, pp. 17–19), which also notes that Ron Graham of AT&T later gave Erdős an explanation he found satisfying. | [Vázsonyi (1999), EMIS Archive](https://ftp.gwdg.de/pub/misc/EMIS/classics/Erdos/textpdf/vazsonyi/bayes.pdf) |
| In the standard 3-door problem, staying wins 1/3 (33.33%) and switching wins 2/3 (66.67%); for 100 doors (host opens 98 goats), staying wins 1/100 (1%) and switching wins 99/100 (99%). | **Confirmed.** Verified both analytically via exact rational Bayes' theorem and empirically via a 300,000-trial Monte Carlo simulation (stay: 33.34%, switch: 66.66%). | [Rosenthal (2008), Math Horizons](https://probability.ca/jeff/writing/montyfall.pdf) |
| Under a biased host who opens Door 3 with probability `q` when the contestant initially picks the car, the conditional probability of winning by switching is `1 / (1 + q)` (ranging from 1/2 when `q = 1` to 1 when `q = 0`, and 2/3 when `q = 1/2`). | **Confirmed.** Verified algebraically and against Morgan, Chaganty, Dahiya, and Doviak (1991), *The American Statistician*, 45(4), 284–287. | [Morgan et al. (1991), The American Statistician](https://doi.org/10.1080/00031305.1991.10475821) |
| In Jeffrey S. Rosenthal's "Monty Fall" variant (an ignorant host slips on a banana peel and accidentally reveals a goat), switching yields 1/2 (50/50); in "Monty Crawl" (tired host opens lowest-numbered available goat door), opening Door 2 yields 1/2 while opening Door 3 yields 100% for switching. | **Confirmed.** Verified verbatim against Rosenthal's 2005/2008 *Math Horizons* PDF (pp. 5–7) and confirmed via 300,000-trial Monte Carlo simulation (199,859 goat-reveal trials: stay 50.05%, switch 49.95%). | [Rosenthal (2008), Math Horizons](https://probability.ca/jeff/writing/montyfall.pdf) |
| On the real *Let's Make a Deal*, Monty Hall was never bound to open a losing door or offer a switch; in his July 21, 1991 *New York Times* interview with John Tierney, he said contestants assumed their odds jumped to 1 in 2 and called the pressure "the Henry James treatment. It was 'The Turn of the Screw.'" | **Confirmed.** Verified against John Tierney's July 21, 1991 *New York Times* report ("Behind Monty Hall's Doors: Puzzle, Debate and Answer?"). | [Tierney (1991), The New York Times](https://www.nytimes.com/1991/07/21/us/behind-monty-hall-s-doors-puzzle-debate-and-answer.html) |
| Donald Granberg and Thad Brown (1995) found that only about 12%–13% of human participants switch on their first encounter with the puzzle, rising to roughly 55% after repeated trials. | **Confirmed (with nuance).** First-trial switching rates across Granberg & Brown (1995) and related single-trial studies cluster around 12%–13%, climbing toward ~55% with repeated feedback but still far below 100%. | [Granberg & Brown (1995), PSPB](https://doi.org/10.1177/0146167295217006) |
| Walter T. Herbranson and Julia Schroeder (2010) found that six Silver King pigeons (*Columba livia*) switched on 36.33% of trials on Day 1 and 96.33% by Day 30, whereas human participants switched on 56.67% in the first 50-trial block and 65.67% in the final block (probability matching, 30.67 percentage points below pigeons). | **Confirmed.** Verified exact percentages, 95% confidence intervals (Day 1: 25.12%–47.55%; Day 30: 93.97%–98.70%; Human final block: 45.04%–86.29%), and sample size (6 birds) directly from the PMC full-text XML (`PMC3086893`). | [Herbranson & Schroeder (2010), Journal of Comparative Psychology (PMC3086893)](https://pmc.ncbi.nlm.nih.gov/articles/PMC3086893/) |
| Probability matching (switching 2/3 of the time when switching wins 2/3 of the time) reduces a player's overall win rate to 5/9 (55.56%) compared to 2/3 (66.67%) for always switching. | **Confirmed.** Verified by exact rational arithmetic: `(2/3)(2/3) + (1/3)(1/3) = 4/9 + 1/9 = 5/9 ≈ 55.56%`. | [Herbranson & Schroeder (2010), PMC3086893](https://pmc.ncbi.nlm.nih.gov/articles/PMC3086893/) |
| Recasting conditional probability into natural frequencies and perspective shifts dramatically improves human performance on both Monty Hall and medical diagnostic screening (Krauss & Wang 2003). | **Confirmed.** Verified against PubMed record `12656295` for Krauss & Wang (2003), *Journal of Experimental Psychology: General*, 132(1), 3–22. | [Krauss & Wang (2003), PubMed 12656295](https://pubmed.ncbi.nlm.nih.gov/12656295/) |
| Contract bridge's Principle of Restricted Choice is a classic real-world card-game analogue of Monty Hall's asymmetric information filter. | **Confirmed as conceptual analogue.** Noted transparently as a standard textbook probability analogue rather than a primary experimental study from the archive. | [Gill (2011), Statistica Neerlandica / arXiv](https://arxiv.org/html/1002.0651v4) |
