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
