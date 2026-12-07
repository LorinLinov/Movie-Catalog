# React Native – Exam Project

## Links for install

[EAS Link](https://expo.dev/accounts/lorin_linov/projects/movie-catalog/builds/9d9654a1-247f-4657-a954-94e5d506bf8d)
Link-https://expo.dev/accounts/lorin_linov/projects/movie-catalog/builds/9d9654a1-247f-4657-a954-94e5d506bf8d

## Functional Guide - Template

## 1. Project Overview

**Application Name:** Movie Catalog

**Application Category / Topic:** Movies

**Main Purpose (2–4 sentences):**

Movie Catalog is a mobile application where registered users browse a shared catalog of movies and keep it up to date. The Home screen highlights the top-rated titles, the Catalog screen lists every movie in a two-column grid, and a details page shows the poster, genre, release year, director, duration, rating and description. Authenticated users can add new movies (with a poster picked from their device gallery) and edit or delete the movies they created, while their session is stored securely on the device so they stay signed in between launches.

**Tech stack:** React Native (Expo), React Navigation (native stack + bottom tabs), Axios, Supabase (Auth + PostgreSQL REST API), Expo SecureStore, Expo Image Picker.

## 2. User Access & Permissions

### Guest (Not Authenticated)

An unauthenticated user can only reach the authentication flow:

- **Available screens or actions:**
  - **Login** – sign in with email and password.
  - **Register** – create an account with name, email, password and password confirmation.
  - Switch between the two screens using the links at the bottom of each form.
- The root navigator mounts only the authentication stack for guests, so the catalog, details, forms and profile are not accessible until the user signs in.

### Authenticated User

A logged-in user gets access to the full application:

- **Main sections / tabs:** four bottom tabs – **Home**, **Catalog**, **Add Movie** and **Profile**.
- **Details screens:** **Details** (full movie information, opened from Home, Catalog or Profile) and **Edit** (reachable from the Details screen of a movie the user owns).
- **Create / Edit / Delete actions:**
  - **Create** – any authenticated user can add a movie (Add Movie tab, or the "+" button on the Catalog screen).
  - **Edit / Delete** – available only to the owner of a movie (`movie.owner_Id === user.id`). The Edit and Delete buttons are shown on the Details screen only for the owner, and deleting asks for confirmation first.
  - **Logout** – available from the Profile tab.

## 3. Authentication & Session Handling

### Authentication Flow

1. **App start** – `index.js` registers `App`, which wraps the tree in `SafeAreaProvider` and `AuthProvider` and renders `RootNavigator`. `AuthProvider` keeps the user in a custom `useSecureState("auth", null)` hook, which immediately tries to load a previously saved user from the device's secure storage. While this happens, `RootNavigator` shows a full-screen loading indicator (about 300 ms).
2. **Checking authentication status** – `AuthProvider` exposes `isAuthenticated = !!user` through `AuthContext` (consumed with the `useAuth()` hook). `RootNavigator` reads it and renders `MainTabs` when it is `true` and `AuthNavigator` when it is `false`.
3. **Successful login or registration**
   - *Login* sends the email and password to Supabase Auth (`POST /auth/v1/token?grant_type=password`).
   - *Registration* sends the email and password to `POST /auth/v1/signup`; the name is stored as user metadata.
   - In both cases the returned user object is saved in the auth state (and therefore in secure storage), `isAuthenticated` becomes `true`, and the root navigator automatically switches from the Login/Register stack to the main tabs (Home).
4. **Logout** – the **Logout** button on the Profile screen calls `POST /auth/v1/logout` and then sets the user to `null`. The stored entry is deleted from secure storage, `isAuthenticated` becomes `false`, and the app returns to the Login screen.

### Session Persistence

- **How is the user session stored?** The authenticated user object returned by Supabase (id, email, `user_metadata.name`, creation date, …) is serialized to JSON and saved with `expo-secure-store` (encrypted native storage – iOS Keychain / Android Keystore) under the key `auth`. The custom `useSecureState` hook saves it every time the state changes and deletes the key when the user logs out.
- **How is automatic login handled after app restart?** On launch `useSecureState` reads the `auth` key, parses the JSON and restores `user` in `AuthProvider`. Because `isAuthenticated` is derived from `user`, a restored user means `RootNavigator` opens the main tabs straight away and the Login screen is skipped. If nothing is stored, the app starts on the Login screen.

## 4. Navigation Structure

### Root Navigation Logic

- **How is navigation split between authenticated and unauthenticated users?** A single `NavigationContainer` lives in `RootNavigator`, and the navigator it renders depends on the authentication state: `isAuthenticated ? <MainTabs /> : <AuthNavigator />`.
- Because the switch is driven by state, no manual redirects are needed: logging in or registering mounts the main app, logging out mounts the auth stack, and guests can never navigate "back" into protected screens.

### Main Navigation

**Number and type of main sections (e.g. Tabs):** 4 bottom tabs (`@react-navigation/bottom-tabs`) for authenticated users, plus a 2-screen native stack (Login, Register) for guests.

| Tab | Screen / Navigator | Purpose |
|---|---|---|
| Home (`HomeTab`) | `HomeScreen` | Greeting and "Recommended" top-rated movies |
| Catalog (`CatalogTab`) | `MovieNavigator` (nested stack) | Browse all movies, open details, edit, add |
| Add Movie (`AddTab`) | `AddScreen` | Create a new movie |
| Profile (`ProfileTab`) | `ProfileScreen` | Account info, "My Movies", logout |

- Tab icons come from Ionicons (`home`, `film`, `add`, `person`).
- Pressing the Catalog tab always returns to the Catalog list (custom `tabPress` listener), even if the user was deep inside the stack.
- The tab navigator's own header is hidden for the Catalog tab, because the nested stack provides its own header.

### Nested Navigation

- **Is there nested navigation (e.g. Stack inside a Tab)?** Yes – the Catalog tab contains a native stack navigator (`MovieNavigator`).
- **What type of screens are included?** `Catalog` (list screen), `Details` (detail screen driven by route params), `Add` (form, opened from the "+" button) and `Edit` (form pre-filled with existing data).
- Other tabs navigate into this stack with nested params, e.g. `navigation.navigate('CatalogTab', { screen: 'Details', params: { movieId } })`.

## 5. List → Details Flow

### List / Overview Screen

- **What type of data is displayed?** Movie records loaded from the backend – poster image, title, genre, release year and rating (star icons plus a numeric `x/10` value).
  - **Catalog** (main list): all movies in a two-column grid (`FlatList` with `numColumns={2}`) of `MovieComponent` cards.
  - **Home:** a horizontal "Recommended" list with the 5 top-rated movies.
  - **Profile:** a "My Movies" grid with the movies created by the current user.
- **How does the user interact with the list?** Tap a card to open its details; pull down to refresh; the lists also reload automatically every time the screen regains focus (`useFocusEffect`). On the Catalog screen, authenticated users also see a floating "+" button that opens the Add Movie form.

### Details Screen

- **How is navigation triggered?** By tapping a movie card: `navigation.navigate('Details', { movieId: item.id })` from the Catalog list, and `navigation.navigate('CatalogTab', { screen: 'Details', params: { movieId } })` from Home and Profile.
- **What data is received via route parameters?** Only the movie identifier – `movieId`. The Details screen uses it to request the full record from the backend (`GET /movies?id=eq.<movieId>`) and shows poster, title, genre, year, director, duration (formatted as `Xh Ym`), rating stars and description. The owner also gets **Edit** and **Delete** buttons; the Edit screen receives the same `movieId` param.

## 6. Data Source & Backend

### Backend Type

- [ ] Simulated backend (MockAPI / DummyJSON)
- [x] Real backend (Firebase or equivalent) – **Supabase**

- **Authentication** – Supabase Auth (email + password) through its REST API (`/auth/v1`: `token`, `signup`, `logout`).
- **Database** – PostgreSQL table `movies`, accessed through Supabase's auto-generated REST API (`/rest/v1/movies`).
- **HTTP client** – Axios instances created in `src/api/api.js` (`api`, `auth`, `storage`); `src/api/authApi.js` and `src/api/moviesApi.js` wrap the individual calls.
- **Configuration** – the Supabase project URL and publishable key are read from the `.env` file through the `EXPO_PUBLIC_API_URL` and `EXPO_PUBLIC_API_KEY` variables.
- **`movies` table fields:** `id`, `title`, `description`, `release_year`, `duration_minutes`, `rating`, `genre`, `image`, `director`, `owner_Id` (the id of the Supabase user who created the movie – used for "My Movies" and ownership checks).

## 7. Data Operations (CRUD)

All four operations are implemented against the `movies` table in `src/api/moviesApi.js`.

### Read (GET)

- **Where is data fetched and displayed?**
  - `getMovies()` → `GET /movies` – Home ("Recommended": top 5 by rating) and Catalog (all movies).
  - `getMovieById(id)` → `GET /movies?id=eq.<id>` – Details screen and Edit screen (to pre-fill the form).
  - `getMoviesByOwner(ownerId)` → `GET /movies?owner_Id=eq.<ownerId>` – Profile screen ("My Movies").

### Create (POST)

- **How does the user create new data?** The user opens the **Add Movie** form (Add Movie tab or the "+" button on Catalog), fills in the fields, optionally picks a poster image, and presses **Save Movie**.
- `createMovie()` → `POST /movies` sends `title`, `description`, `release_year`, `duration_minutes`, `rating`, `genre`, `image`, `director` and `owner_Id` (the current user's id). Optional fields get defaults: description "No description available.", director "Unknown", duration `0`.
- Afterwards the app navigates to Catalog, which reloads on focus, so the new movie appears in the list.

### Update / Delete (Mutation)

- **Which operation is implemented (Update and/or Delete)?** **Both**, and both are available only to the owner of the movie.
  - **Update** – the Edit screen (opened from Details) shows a pre-filled form; saving calls `updateMovie()` → `PATCH /movies?id=eq.<id>` and returns the user to the movie's Details screen.
  - **Delete** – the Delete button on Details opens a confirmation alert (Cancel / Delete); confirming calls `deleteMovie()` → `DELETE /movies?id=eq.<id>` and sends the user back to the Catalog.
- **How is the UI updated after the change?** Catalog, Home and Profile re-fetch their data every time they regain focus (`useFocusEffect`), so created, edited and deleted movies are reflected immediately without restarting the app. Pull-to-refresh is also available, and the Details screen loads the movie by id from the backend.

## 8. Forms & Validation

### Forms Used

9. List all forms in the application:

   - **Login** (`LoginScreen`) – email, password.
   - **Register** (`RegisterScreen`) – name, email, password, confirm password.
   - **Add Movie** (`AddScreen`) – title, year, genre (select list), director, duration (minutes), rating (slider), description, poster image (image picker).
   - **Edit Movie** (`EditScreen`) – the same fields as Add Movie, pre-filled with the current values loaded from the backend.

### Validation Rules

Validation runs when a form is submitted. Text inputs show a red border and an error message under the field, the Add/Edit forms also show a summary message at the top, and each error disappears as soon as the user edits the field.

- **Email** (Login, Register) – required; must match an email pattern (`text@domain.tld`, no spaces).
- **Name** (Register) – required; blank or whitespace-only values are rejected.
- **Password** *(multiple rules)* – Login: required. Register: required **and** at least 6 characters.
- **Confirm Password** (Register) – required; must be identical to Password.
- **Title** (Add / Edit Movie) – required.
- **Year** *(multiple rules)* (Add / Edit Movie) – required, must be a whole number, and must be between 1888 and the current year + 5.
- **Genre** (Add / Edit Movie) – required; chosen from a fixed list of 13 genres (Action, Adventure, Animation, Comedy, Crime, Documentary, Drama, Fantasy, Horror, Mystery, Romance, Sci-Fi, Thriller). A missing genre triggers the form's error message.
- **Duration** (Add / Edit Movie) – optional; if filled in, it must be a positive number.
- **Rating** (Add / Edit Movie) – a slider limited to 0–10 in steps of 0.1, so an out-of-range value cannot be entered.

## 10. Native Device Features

### Used Native Feature(s)

- [x] **Camera / Image Picker** – Image Picker (`expo-image-picker`, device photo library)
- [ ] Location / Maps
- [ ] Biometrics
- [ ] Sensors

In addition, the user session is kept in the device's encrypted storage with `expo-secure-store` (see section 3).

### Usage Description

- **Where is it used?** In the **Add Movie** and **Edit Movie** forms, in the "Poster Image" section.
- **What functionality does it provide?**
  - Tapping **Pick an Image** (or **Change Image**) first asks for permission to access the media library (`requestMediaLibraryPermissionsAsync`). If the permission is denied, an alert explains that it is required.
  - When permission is granted, the device gallery opens (`launchImageLibraryAsync`). The chosen picture is shown immediately as a preview, and its URI is saved in the movie's `image` field, so it appears as the poster on the cards and on the Details screen.
  - The permission text is configured in `app.json` through the `expo-image-picker` config plugin.

## 11. Typical User Flow

1. The user opens the app. After a short loading screen, a new user lands on the **Login** screen and taps **Register**; a returning user with a saved session goes straight to the Home tab.
2. The user fills in name, email, password and password confirmation (all validated), taps **Register**, and is signed in automatically – the app opens the **Home** tab with a greeting and the top-rated "Recommended" movies.
3. The user opens the **Catalog** tab, scrolls through the grid of movies (pull-to-refresh reloads it) and taps a movie to see its **Details**.
4. The user adds a movie: taps the "+" button (or the **Add Movie** tab), fills in title, year, genre and the other fields, picks a poster from the gallery and taps **Save Movie**. The Catalog reloads and shows the new movie.
5. On the **Details** screen of their own movie, the user taps **Edit** to change the data and save it, or taps **Delete** and confirms the dialog. The lists update when the user returns to them.
6. In the **Profile** tab, the user checks their account info and "My Movies", and finally taps **Logout**, which returns the app to the Login screen.

## 12. Error & Edge Case Handling

### Authentication errors

- Client-side validation stops empty or malformed input before any request is sent, with messages shown under the inputs.
- **Login:** if the credentials are rejected, the form shows "Invalid email or password" at the top.
- **Register:** password mismatch and too-short passwords are caught by validation first; if sign-up itself fails, an error message is displayed at the top of the form.
- `AuthProvider` additionally refuses empty name, email or password values before calling the API.
- Form errors are cleared as soon as the user edits the affected field.

### Network or data errors

- Requests that load data (Home, Catalog, Profile, Details, Edit) and save data (Add, Edit) are wrapped in `try/catch`, so a failed request does not crash the app; errors are logged and the UI falls back to a message or an empty state.
- Loading indicators are shown while Home and Catalog load data, and the Edit screen shows "Loading..." until the movie is fetched. Save buttons switch to "Saving..." and are disabled to prevent double submission.
- Failed saves show a message in the form: "Failed to create movie." (Add) and the error message or "Failed to save changes." (Edit). The Edit screen shows "Failed to load movie details." if the movie cannot be loaded.
- If a movie cannot be loaded or does not exist, the Details screen displays "The movie was not found."
- Home, Catalog and Profile support pull-to-refresh, so the user can retry loading after a failure.
- Deleting a movie requires confirmation, and logging out clears the local session even if the logout request fails.
- If gallery permission is denied, an alert explains that it is needed for picking an image.

### Empty or missing data states

- Empty lists show friendly messages: "No movies found." (Catalog), "No movies available." (Home) and "You haven't added any movies yet." (Profile).
- Optional movie fields fall back to defaults when saving: description "No description available.", director "Unknown".
- A movie without a poster is still displayed – the image area simply shows the theme's placeholder background.
- A missing user name falls back to "User" in the Home greeting and "Your Profile" on the Profile screen; "Member since" is shown only when the account creation date is available.
