# Input

The application uses three fixed strings as its input: my full name, my degree program, and my school. No typing, network connection, or database is needed. After installing the project dependencies with `npm install`, running `npm start` tells Expo to load the app. Use `npm run web` for a browser preview.

# Process

Expo registers the App function as the entry point. React Native creates one container View that contains exactly three Text elements, one for each input string. StyleSheet defines the layout and appearance separately from the content. The View fills the available screen and centers the text horizontally and vertically. Horizontal padding keeps longer lines away from the screen edges on narrow devices.

# Output

The screen shows Vishal Krishna Kumar, M.S. in Computer Science (Data Science), and City University of Seattle on separate rows. Black text contrasts with the yellow background. The display stays the same each time the app opens.
