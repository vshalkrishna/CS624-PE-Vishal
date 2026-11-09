# Input

The app has no typed input. The profile details (an image, a name, an occupation, and a short description) are written in the code. In Part 2, the input is the user tapping a card: each tap tells the app which of the six cards to expand or shrink.

# Process

Part 1 builds on the HOS05 Profile Card and adds three Text components. Each has its own StyleSheet style: a bold white name with a text shadow, a bold occupation with a bottom border, and an italic description with side margins. In Part 2 the card becomes a reusable ProfileCard component that gets its data through props. App.js keeps an array of six profiles in state, each with a showThumbnail flag. Tapping a card flips that flag with setState. The container uses flexbox (flexDirection: row and flexWrap: wrap), so the cards line up and wrap onto new rows. Thumbnails use transform: scale(0.5).

# Output

Part 1 shows one finished Profile Card. Part 2 shows six cards as thumbnails, and the tapped card expands to full size.

## Screenshots

**Part 1**

![Part 1](PE04-Part1-Profile-Card.jpg)

**Part 2**

| Before expand | After tapping a thumbnail |
|---|---|
| ![Before](PE04-Part2-Before-Expand.jpg) | ![Expanded](PE04-Part2-Expanded.jpg) |
