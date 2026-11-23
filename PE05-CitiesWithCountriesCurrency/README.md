# Input

The user types a country name and its currency on the AddCountry tab, then taps Add Country. The app also keeps the original Cities features: a city and its country are entered on the AddCity tab, and locations are added inside each city.

# Process

App.js holds all the data in state: a cities array and a countries array. It passes that data and the functions that change it (addCity, addLocation, addCountry) down to each screen. A bottom tab navigator from React Navigation connects four tabs: Cities, AddCity, Countries, and AddCountry. The Cities tab uses a stack navigator so a city can open its detail screen. When a country is submitted, AddCountry checks both fields aren't empty, adds the country to state, clears the form, and switches to the Countries tab.

# Output

The Countries tab lists each saved country with its currency underneath, or shows "No saved countries!" when the list is empty.

## Screenshots

| Countries (empty) | AddCountry | Countries list |
|---|---|---|
| ![](screenshots/2-Countries-Empty.jpg) | ![](screenshots/3-AddCountry-USA.jpg) | ![](screenshots/5-Countries-List.jpg) |

| Initial screen | Adding Korea | Cities list |
|---|---|---|
| ![](screenshots/1-Initial-Cities.jpg) | ![](screenshots/4-AddCountry-Korea.jpg) | ![](screenshots/6-Cities-List.jpg) |
