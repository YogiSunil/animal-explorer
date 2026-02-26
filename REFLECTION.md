# Reflection

## Why did the favorite disappear after reload?
Favorites disappear after reload if they only exist in Redux memory. A full app restart resets in-memory state, so favorites must be saved to AsyncStorage and then loaded (hydrated) on app launch.

## Should we persist the animals list? Why or why not?
Usually no. The animals list is server state that is easy to fetch again, can become stale quickly, and should refresh from the API. Persisting it can show outdated data and add complexity.

## Should we persist loading state?
No. Loading is temporary UI state for the current request. Persisting it across launches can produce incorrect UI (for example, showing a loading indicator when no request is currently running).

## Difference between server state and local user state
Server state is remote data fetched from an API (the dog image list). Local user state is user-specific app data and preferences managed on-device (favorites).

## What part felt most confusing?
Keeping async flows clear across thunk status changes, pull-to-refresh, and persistence timing (save on change vs restore on startup) was the trickiest part.

## Most important concept for my final project
Separating server state from local user state, then persisting only what should survive restarts, is the most important architecture pattern to carry into the final project.

---

# ACS 3340 — Theming Reflection

## What improved after adding theme tokens?
Changing colors and spacing became centralized in one place (`theme.js`) instead of editing many style objects. The app is easier to maintain because visual decisions are no longer duplicated across screens.

## What improved after adding ThemeContext?
Screens no longer import `lightTheme` directly. They read whatever theme the provider gives, so switching between light and dark updates the whole app automatically.

## Which tokens were most useful?
`colors`, `spacing`, and `radius` were used the most. `typography` and `borderWidths` also helped remove repeated literals and keep card/button styles consistent.

## What still feels repetitive?
Some layout structures (card + image + actions) are repeated between screens. A future improvement would be extracting shared UI components while still consuming the same theme tokens.

## What happened when one color changed in theme.js?
All connected UI updated in one pass: screen backgrounds, card surfaces, text, buttons, and navigation (header/tab bar). This showed why token-driven styling scales better.

## What broke in dark mode (and why)?
Initially, nothing changed when the system theme stayed light because the app followed `useColorScheme()`. Adding a manual override toggle made theme switching visible even without changing device settings.

## Where should theme state live?
At the app root, near `NavigationContainer`, then shared through `ThemeContext.Provider`. This keeps theme decisions global and consistent for all screens and navigation UI.
