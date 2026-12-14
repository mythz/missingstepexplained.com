Put 23 random people in a room. A year has 365 days, so 23 people cover barely 6% of the calendar. Yet the chance that two of them share a birthday is already just over 50%. At 70 people it is 99.9%.

This is the birthday paradox. It isn't a contradiction, just a true result that feels wrong. The same arithmetic decides how long cryptographic fingerprints must be, and it once caused alarm in a DNA lab.

## It works on real people

At the [2014 FIFA World Cup](https://www.bbc.co.uk/programmes/b046j082), every one of the 32 teams had a squad of exactly 23 players. If intuition were right, almost no team should have contained a shared birthday. In fact 16 of the 32 did, exactly half, close to the predicted 50.7%. Brazil's Hulk and Paulinho were both born on 25 July.

The 45 people who have been US president are another example. With 45 people, the chance of a shared birthday is about 94%, and James K. Polk and Warren G. Harding were both born on 2 November, 70 years apart.

## Where the puzzle came from

The historian of mathematics David Singmaster traced the 23-person puzzle to the British mathematician [Harold Davenport, around 1927](https://en.wikipedia.org/wiki/Birthday_problem). Davenport assumed something so neat must already be well known and never published it. It appeared in print, credited to him, in 1939, in the 11th edition of W. W. Rouse Ball's *Mathematical Recreations and Essays*. In the same year Richard von Mises published a formal paper on this kind of coincidence problem.

## Why intuition says 183

Asked how many people you need for a 50% chance of a shared birthday, most people say about 183, half of 365, or perhaps 80 to 100. Almost nobody says 23.

Without noticing, the mind swaps the question. Instead of "do any two people here share a birthday?" it asks "does anyone here share **my** birthday?" Those sound almost the same, but they are very different.

If your birthday is 14 October and there are 22 other people in the room, each of them has a 364 in 365 chance of missing it. The chance that all 22 miss is 364/365 multiplied by itself 22 times, about 94%. So there is only about a 6% chance that someone matches you. Your intuition is right, for your own birthday.

How many other people would it take to give a 50% chance that someone shares your birthday? The answer is 253. Remember that number.

## Common misconceptions

- **"You need about half of 365 people."** That would be true if everyone had to match one fixed date. They don't.
- **"23 people gives a 50% chance that someone shares my birthday."** For your own birthday, 23 people give only about 6%.
- **"Real birthdays aren't evenly spread, so the result fails in practice."** The opposite. In 1973 [D. M. Bloom proved](https://mathworld.wolfram.com/BirthdayProblem.html) that an even spread of birthdays gives the lowest chance of a match. Any clustering, such as more births in September, makes matches more likely. Even counting 29 February as a full extra day only lowers the figure for 23 people from 50.73% to 50.63%.

## The missing step: count pairs, not people

Imagine people entering an empty room, each shaking hands with everyone already inside. Every handshake is one chance for two people to discover a shared birthday.

The second person makes 1 handshake. The third makes 2 more, for 3 in total. The fourth adds 3, for 6. By ten people there are 45 pairs, by twenty, 190. When the 23rd person enters and shakes 22 hands, the room holds 23 × 22 ÷ 2 = **253 pairs**.

That is the same 253. To get 253 chances of a match against your own birthday you need 253 other people. When any two people can match, 23 people are enough.

The exact calculation turns the question round. Picture a theatre with 365 seats, one for each day, with people sitting in the seat for their birthday. The first person always finds an empty seat. The second has a 364/365 chance, the third 363/365, and so on until the 23rd has 343/365. Multiply all 23 chances together and you get 0.4927: a 49.27% chance that everyone gets their own seat. So the chance of at least one shared birthday is **50.73%**.

Because pairs grow roughly as the square of the number of people, the chance rises steeply:

| People | Pairs | Chance of a shared birthday |
|---|---|---|
| 10 | 45 | 11.7% |
| 20 | 190 | 41.1% |
| 23 | 253 | 50.7% |
| 30 | 435 | 70.6% |
| 40 | 780 | 89.1% |
| 50 | 1,225 | 97.0% |
| 57 | 1,596 | 99.0% |
| 70 | 2,415 | 99.9% |

In that room of 70, the chance that someone shares your own birthday is still only about 17%.

## The square-root law

Nothing here depends on calendars. Draw items at random from N equally likely possibilities, and you reach a 50% chance that any two match after about 1.18 × √N draws. For 365 days that gives 22.5, so 23 people. For a million possibilities you need only about 1,177 draws, and for a billion about 37,233. Make the pool a million times bigger and you need only a thousand times more draws.

## Cryptography: the birthday attack

In 1979 Gideon Yuval published a short paper with the title [How to Swindle Rabin](https://doi.org/10.1080/0161-117991854025). Digital signatures are often applied to a hash, a short fixed-length fingerprint of a document. To forge one, an attacker needs two different documents with the same hash.

Matching one fixed document is like matching your own birthday, and for a 64-bit hash it is hopeless. Yuval's attacker instead writes an innocent contract and a fraudulent one, then makes billions of invisible variations of each, such as an extra space or "shall" for "will". With 2^64 possible hashes, a 50% chance of a match between some innocent and some fraudulent version takes only about 5 billion tries. The victim signs the innocent version, and the signature fits the fraudulent one too.

The lesson became a rule of security: against collisions, an n-bit hash gives at most n/2 bits of security. SHA-1's 160 bits give a birthday bound of 2^80. In 2017, researchers from CWI Amsterdam and Google, combining weaknesses in SHA-1 with this bound, [published two different PDF files with the same SHA-1 hash](https://shattered.io/). That is why modern systems use SHA-256: even halved by the birthday bound, 2^128 is out of reach.

## The DNA database scare

In 2001 an analyst in Arizona's state crime lab, Kathryn Troyer, found two unrelated offenders whose DNA profiles matched at 9 of the 13 standard markers, a partial match juries had often been told was extremely rare. A later all-pairs search of the database's 65,493 profiles found [122 pairs matching at 9 markers](https://scholarship.law.cornell.edu/cjlpp/vol19/iss1/4/).

It looked as if the statistics were broken. They weren't. Comparing one crime-scene sample with one suspect is like matching your own birthday. Comparing every profile with every other is the birthday problem: 65,493 profiles make more than 2.1 billion pairs, and with [715 ways to choose 9 markers from 13](https://www.schneier.com/blog/archives/2008/07/the_birthday_pa.html), a hundred or so partial matches is what the arithmetic predicts.

The same thing explains everyday coincidences. Meeting someone from your home town on a flight feels like one in a million because you judge that one person on that one day. You forget the huge web of possible pairs: everyone you know, every day, every trip. When any two threads can cross, matches arrive at the square root of the possibilities, not halfway. So when a coincidence stops you, count the pairs, not the people.
