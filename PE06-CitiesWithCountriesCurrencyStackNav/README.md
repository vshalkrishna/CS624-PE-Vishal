# Input

On the AddCountry tab the user enters a country name and its main currency. After tapping a country on the Countries screen, the user can add more currencies, each with a name and a short note such as whether it is used there. The Cities tabs still take cities and their locations.

# Process

App.js keeps the cities and countries arrays in state and passes them, with functions that update them, to every screen. A bottom tab navigator holds four tabs. CitiesNav and CountriesNav are each a stack navigator, so tapping an item pushes a detail screen with a back arrow. Each new country starts with an empty currencies list. When a currency is submitted, addCurrency finds the country by its id and adds the currency to that country only, so state changes without editing the old array.

# Output

The CountriesNav tab lists countries with their main currency. The Country screen shows that country's currencies with their notes, or a "No currencies" message when the list is empty.

## Screenshots

| Initial screen | AddCountry | Countries stack | Country stack |
|---|---|---|---|
| ![](screenshots/1-Initial-Four-Tabs.jpg) | ![](screenshots/2-AddCountry-Tab.jpg) | ![](screenshots/3-Countries-Stack.jpg) | ![](screenshots/4-Country-Stack-Currencies.jpg) |
