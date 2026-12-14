A QR code can be scratched, stained or missing a whole patch, and your phone still reads it. That seems impossible: how can a scanner recover information that is no longer on the page? The answer is that the code was built, before it was ever printed, to carry evidence about its own contents.

## Built for a factory

The QR code was developed at Denso in Japan, in a project led by the engineer [Masahiro Hara](https://www.aist.go.jp/pdf/aist_e/synthesiology_e/vol12_no1/vol12_01_p19_p28.pdf). Work began in 1992 and the code was introduced in 1994. QR stands for Quick Response. The demand came from manufacturing: car-parts makers needed to track more information about each component than a linear barcode could hold, in a small space, including Japanese characters, and to read it fast on a busy production line. Labels on parts get read at angles, and get dirty.

Industry used QR codes long before consumers did. The code became an ISO/IEC standard in 2000, and [phones that could read it went on sale in 2002](https://www.denso-wave.com/en/system/qr/qr30th/).

## Finding the code

A linear barcode only varies in one direction. A square matrix stores information across and down, so the reader first has to find the square in a cluttered picture and work out which way up it is.

The development team studied leaflets, magazines and packaging to find a shape that rarely occurs by chance. They chose the three large nested squares in the corners. A line through the centre of each crosses dark, light, dark, light and dark bands in the proportions 1:1:3:1:1, the same in either direction. The [scanner looks for that ratio](https://www.denso-wave.com/en/technology/vol1.html), not a fixed size, so it works whether the code fills the frame or a corner of it. Three such targets fix the code's position, scale and orientation.

Between them run timing patterns, rows of alternating dark and light cells that work like a ruler built into the print. Larger codes add small alignment targets to help map a distorted grid. A clear margin, the quiet zone, should run four cells wide around the whole code. Standard QR codes come in [40 versions](https://www.qrcode.com/en/about/version.html), from 21 × 21 cells up to 177 × 177.

## From cells to bytes

Once the reader has the grid, it estimates the centre of each cell and decides whether it is dark or light. Then it reads the cells in a fixed path: starting at the bottom right, it zigzags up and down through pairs of columns, moving left, skipping the finder patterns and other reserved areas.

Small reserved areas around the finders hold the format information: the error-correction level and which of eight masks was applied. It is stored twice. A mask is a rule that flips selected cells to avoid large blank areas or patterns that look like finders. The scanner applies the same rule again to undo it, like laying a stencil over the grid and flipping the cells under its holes twice.

The reader then groups the bits, eight at a time, into codewords, or bytes. Some carry the message, along with instructions about how to read it. The rest are extra bytes for error correction.

## Common misconceptions

- **"A QR code can lose 30% of its area and still work."** The published figures, about [7%, 15%, 25% and 30% for levels L, M, Q and H](https://www.qrcode.com/en/about/error_correction.html), are approximate shares of codewords that can be restored, not a guaranteed share of the printed area.
- **"The damage just needs to be small."** What counts is how many bytes are corrupted. A patch can be small on paper but cross the boundaries of many bytes along the reading path, or large but fall within a few.
- **"The scanner notices the missing patch."** A white mark often looks just like ordinary light cells. The reader samples it confidently and gets a plausible but wrong value. The decoder has to work out both where the errors are and what they should be.
- **"More protection is free."** The code has a fixed number of codewords for its size. More error-correction bytes leave fewer for data, or need a bigger code.

## The missing step: extra bytes that tie the block together

Lay out three cards, 4, 7 and 9, and below them a fourth card with their sum, 20. The fourth card adds nothing new while all three are visible. But cover the middle card, and 20 − 4 − 9 tells you it was 7.

That works when you know which card is missing. Harder is a card that has been changed but still looks normal. So add a second check: a weighted total, counting the first card once, the second twice and the third three times: 4 + 14 + 27 = 45. Now suppose the cards read 4, 5 and 9. The plain sum is 18, short by 2. The weighted sum is 41, short by 4. Four divided by two is two, so the second card is wrong, and it is short by 2: the original was 7. Two independent checks found both the position of the error and its size.

A QR code does the same thing with more powerful arithmetic. Before it is printed, the encoder computes extra bytes from the message using [Reed–Solomon codes](https://doi.org/10.1137/0108018), published by Irving Reed and Gustave Solomon in 1960. Together, the data and the error-correction bytes must satisfy a set of mathematical relationships. When a damaged code is read, the decoder checks those relationships. The ways they fail, called syndromes, reveal where the wrong bytes are and how to fix them, as long as enough of the block survives. The healthy parts of the code tell the decoder about the parts that went wrong.

## A fixed budget

The correction has a limit, and it is counted in bytes. Finding an error whose position is unknown costs twice as much of the budget as fixing one at a known position. The smallest code, Version 1 at level Q, holds [26 codewords](https://www.iso.org/standard/18004) in one block, 13 for data and 13 for error correction, and can correct up to six wrong codewords.

Here's what that means in practice. Take a Version 1, level Q code that says STILL HERE, and paint two different white patches on it, each covering 36 cells and changing exactly 17 dark cells. The first patch happens to corrupt six codewords; the second, shifted one cell to the right, corrupts seven. Read with the [ZXing-C++ decoder](https://github.com/zxing-cpp/zxing-cpp/blob/master/core/src/qrcode/QRDecoder.cpp), the first code still returns STILL HERE. The second fails its checksum. Similar damage on paper, one byte apart in the budget.

A QR code survives damage because it was designed not to need all of itself. The corner targets help find the square, and the extra bytes rebuild what was lost inside it.
