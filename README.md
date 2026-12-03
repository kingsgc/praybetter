# Pray Better - Islamic Prayer Companion App

A beautifully designed Islamic prayer companion app with a calming emerald green theme and soft gold accents. This app helps Muslims track their prayers, improve khushu' (concentration), and deepen their connection with Allah.

## Features

### 🕌 Home Tab
- Welcome message: "Assalamu Alaikum"
- Circular "Today's Prayer Progress" tracker
- Quick action cards: Khushu' Booster, Micro Lessons, Motivation Mode, Du'a Library
- Daily Hadith/Qur'an reflection card (swipeable)
- Banner ad space at bottom

### ⏰ Prayers Tab
- Prayer cards for Fajr, Zuhr, Asr, Maghrib, Isha
- Step-by-step prayer guides with Arabic + transliteration + meaning
- Common mistakes & corrections
- Khushu' improvement tips
- Weekly prayer tracker grid (local data only)

### ⚙️ Settings Tab
- Theme selector: Light / Dark / Night
- Notification settings (adhan tone, vibration, timing)
- Saved Duas
- Achievement badges (local, no account)
- Rate App, Share App, About, Privacy

## Design Principles

- **No login required** - Completely anonymous usage
- **Calming emerald green** color scheme with soft gold accents
- **Rounded cards** and modern typography
- **Subtle Islamic geometric patterns**
- **Premium Islamic aesthetics** with soft shadows, elegant gradients, and smooth animations
- **Balanced white space** for a clean, uncluttered experience

## Technology Stack

- **Expo/React Native** for cross-platform mobile development
- **TypeScript** for type safety
- **expo-router** for file-based navigation
- **React Navigation** for tab navigation

## Folder Structure

```
app/
├── (tabs)/           # Tab navigator screens
│   ├── _layout.tsx   # Tab navigation layout
│   ├── home.tsx      # Home screen
│   ├── prayers.tsx   # Prayers screen
│   └── settings.tsx  # Settings screen
├── constants/        # Color and theme constants
├── utils/            # Utility functions and shared styles
├── _layout.tsx       # Root layout
└── index.tsx         # Entry point
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npx expo start
   ```

3. Run on your preferred platform:
   - Press `a` to run on Android
   - Press `i` to run on iOS
   - Press `w` to run on Web

## Development

This project uses file-based routing with Expo Router. To add new screens:
1. Create a new `.tsx` file in the appropriate directory
2. The route will automatically be generated based on the file name

## Design Elements

- **Colors**: Primary emerald green (`#059669`), soft gold accents (`#F59E0B`)
- **Typography**: Clean, modern fonts with appropriate hierarchy
- **Layout**: Rounded corners (16-20px radius), ample white space, consistent padding
- **Patterns**: Subtle Islamic geometric patterns in backgrounds and dividers

## Privacy

This app stores all data locally on your device. No personal information is collected or transmitted.