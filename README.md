# SERVIQO

**Local Services. Trusted Professionals.**

Serviqo is a cross-platform mobile application MVP built with **Expo**, **React Native**, **TypeScript**, and **Expo Router**. It models a local home-services marketplace for **Moga, Punjab**, connecting customers with electricians, plumbers, carpenters, AC technicians, cleaners, mechanics, and other professionals.

> **Demo Data Notice:** This MVP runs **100% locally using sample dummy data and AsyncStorage**. It does **not** connect to any backend server, Firebase, MongoDB, payment gateway, maps API, or real authentication. All professionals, ratings, reviews, bookings, offers, and earnings are illustrative sample data only.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | React Native `0.88.2` · Expo SDK `58` |
| Language | TypeScript (strict mode) |
| Navigation | Expo Router (file-based tabs & stack routes) |
| Styling | NativeWind v4 + Theme tokens (Light / Dark / System) |
| Icons | Lucide React Native |
| Animations | React Native Reanimated v4 & Gesture Handler |
| Local Persistence | `@react-native-async-storage/async-storage` |
| State Management | React Context (`AppContext`) behind service interfaces |

---

## Features

### Customer Experience
- **Home Dashboard**: Greeting, Moga area selector, quick search bar, promotional demo banners, 11 service categories, popular professionals, recommended services, and nearby pros.
- **Explore & Search**: Search by provider name, category, service, or Moga area; sort by nearest, top rated, price, or popularity; filter by minimum rating, max price, area, and availability.
- **Category Browsing**: Dedicated screen per category with rating, price, and availability filters.
- **Provider Details**: Profile summary, verification badge (sample), experience & job stats, selectable services with ₹ prices, portfolio gallery, reviews, favorite toggle, and **Book Now** bar.
- **Complete Booking Flow**:
  1. Select service
  2. Pick a date (next 7 days)
  3. Choose a time slot
  4. Pick a saved address or enter a new Moga address
  5. Add optional instructions
  6. Review estimated bill (service charge + ₹49 visiting fee)
  7. Confirm booking and view success screen
- **Bookings Management**: Upcoming, Completed, and Cancelled tabs with detail view, cancel action, and demo completion toggle.
- **Favorites**: Save and remove providers with persistence across app restarts.
- **Profile & Settings**: Edit demo profile, manage saved Moga addresses, switch light/dark/system theme, toggle demo banners, reset all sample data, and switch roles.

### Service Provider Experience
- **Dashboard**: Availability switch (synced with Customer search), total bookings, pending requests, completed jobs, average rating, demo earnings, and active incoming requests.
- **Booking Requests**: View Incoming, In Progress, and History tabs; **Accept**, **Reject**, **Start Job**, and **Complete Job** actions.
- **Services Management**: Add, edit, and delete services and ₹ pricing (changes immediately reflect on the Customer side).
- **Earnings Dashboard**: Completed demo earnings summary, upcoming value, weekly sample bar chart, and completed job history.
- **Availability Management**: Toggle availability, select working days, and set start/end hours.

### Built-in Demo Role Switcher
Switch instantly between **Customer** and **Provider** modes from **Profile → Demo Role Switcher** (or **Settings**) — no login required. Both modes share the same local state and storage, so booking a provider in Customer mode immediately appears in Provider mode (`prov-001`, *Gurpreet Singh Gill*).

---

## Sample Data Included

- **11 Service Categories**: Electrician, Plumber, Carpenter, AC Repair, Appliance Repair, Painter, Cleaner, Mechanic, Salon & Beauty, Pest Control, Packers & Movers.
- **22 Service Providers**: Realistic Indian names, ₹ INR pricing, ratings, experience, distances, services, sample portfolios, and reviews across Moga areas (Model Town, Civil Lines, Gill Road, Baghapurana Road, Ferozepur Road, Dutt Road, Partap Road, Majestic Road, Guru Ram Das Nagar, Jawahar Nagar, Kothe Bagga, Ghal Kalan, Dharamkot Road, and Main Market).
- **Offline-Safe Images**: `SmartImage` automatically falls back to styled initials when an image cannot load.

---

## Project Structure

```text
serviqo/
├── app/
│   ├── (customer)/          # Customer tabs: Home, Explore, Bookings, Favorites, Profile
│   ├── (provider)/          # Provider tabs: Dashboard, Bookings, Services, Earnings, Profile
│   ├── booking/             # new.tsx, success.tsx, [id].tsx
│   ├── category/            # [slug].tsx
│   ├── profile/             # edit.tsx, addresses.tsx, settings.tsx, availability.tsx
│   ├── provider/            # [id].tsx
│   ├── _layout.tsx          # Root Stack + GestureHandler, SafeArea, AppProvider
│   └── index.tsx            # Role-based redirect to (customer) or (provider)
├── components/              # Reusable UI (ProviderCard, BookingCard, SmartImage, etc.)
├── constants/               # theme.ts (brand colors/light/dark) & config.ts
├── contexts/                # AppContext.tsx (shared state + persistence hydration)
├── data/                    # mockCategories, mockProviders, mockReviews, mockBookings, mockData
├── hooks/                   # useTheme.ts
├── services/                # providerService, bookingService, favoriteService, storageService
├── storage/                 # AsyncStorage wrapper (IStorageService)
├── types/                   # TypeScript interfaces and types
└── utils/                   # INR formatting, date helpers, status metadata, ID generator
```

---

## Getting Started

### Prerequisites
- Node.js 18+ (tested with Node `v24.14.1`)
- npm
- For iOS: macOS with Xcode and an iOS Simulator (with Expo Go matching SDK 58)
- For Android: Android Studio Emulator or physical device with Expo Go

### Install & Run

```bash
# Install dependencies (if cloning fresh)
npm install

# Start Metro dev server
npm start

# Or launch directly on a target platform
npm run ios
npm run android
npm run web
```

### Type Check

```bash
npx tsc --noEmit
```

---

## Local Persistence Keys (`AsyncStorage`)

| Key | Stores |
| --- | --- |
| `@serviqo/bookings_v1` | All customer & provider bookings |
| `@serviqo/favorites_v1` | Saved favorite provider IDs |
| `@serviqo/providers_v1` | Provider catalog, availability & custom services |
| `@serviqo/customer_profile_v1` | Customer profile & saved addresses |
| `@serviqo/provider_profile_v1` | Active provider profile & working schedule |
| `@serviqo/user_role_v1` | Selected role (`customer` \| `provider`) |
| `@serviqo/preferences_v1` | Theme mode, selected Moga area, banner toggles |

To restore the default sample data at any time, open **Profile → App Settings & Theme → Reset Sample Demo Data**.

---

## Testing Checklist

1. Browse categories, banners, popular, and nearby pros on **Home**.
2. Search by name/service/area and apply price, rating, and availability filters in **Explore**.
3. Open a provider profile, toggle the favorite heart, reload the app, and confirm it persists in **Favorites**.
4. Complete a booking from **Book Now** through the confirmation screen.
5. Switch to **Provider** mode in **Profile**, confirm the booking appears under **Bookings → Incoming**, and **Accept → Start Job → Complete Job**.
6. Add, edit, and delete a service in **Provider → Services** and confirm the update appears in **Customer** mode.
7. Toggle **Available / Offline** and update working days/hours under **Provider → Profile → Availability**.
8. Switch between **Light**, **Dark**, and **System** themes in **Settings**.

---

## Future Backend Integration

All data access is abstracted behind service interfaces inside `services/` so UI screens never depend directly on mock files:

- `services/providerService.ts` (`IProviderService`) → swap with REST/GraphQL provider & catalog APIs
- `services/bookingService.ts` (`IBookingService`) → swap with booking, payment (e.g., Razorpay), and Socket.IO status APIs
- `services/favoriteService.ts` (`IFavoriteService`) → swap with user favorites endpoint
- `storage/storageService.ts` (`IStorageService`) → retain for local caching / tokens

Planned integrations: Node.js + Express, MongoDB, real OTP authentication, Google Maps, Razorpay, Socket.IO, and push notifications.

---

## Notes & Troubleshooting

- **`babel.config.js`**: Resolves `babel-preset-expo` from `expo`'s nested `node_modules` and configures `react-native-worklets/plugin` for Reanimated 4.x. This avoids requiring a separate top-level `babel-preset-expo` install.
- **Reinstalling packages**: Because of an upstream `react`/`react-dom` peer mismatch inside `expo-router`'s `@radix-ui/*` dependencies, use `npx expo install <pkg>` or `npm install --legacy-peer-deps` if npm reports an `ERESOLVE` error.
- **Expo Go version**: SDK 58 requires Expo Go **58.x** on iOS/Android simulators.
