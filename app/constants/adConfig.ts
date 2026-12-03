// AdMob Configuration
// This file contains all ad unit IDs and configuration for Google AdMob

// Test Ad Unit IDs (for development and emulator testing)
// These are official Google test ad units that always return test ads
export const TEST_AD_UNITS = {
    banner: 'ca-app-pub-3940256099942544/6300978111',
    interstitial: 'ca-app-pub-3940256099942544/1033173712',
    rewarded: 'ca-app-pub-3940256099942544/5224354917',
};

// Production Ad Unit IDs (replace with your actual AdMob ad unit IDs)
// TODO: Replace these with your real AdMob ad unit IDs from AdMob dashboard
export const PRODUCTION_AD_UNITS = {
    banner: 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY', // Replace with your banner ad unit ID
    interstitial: 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY', // Replace with your interstitial ad unit ID
    rewarded: 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY', // Replace with your rewarded ad unit ID
};

// Use test ads in development, production ads in production
const __DEV__ = process.env.NODE_ENV !== 'production';

export const AD_UNITS = __DEV__ ? TEST_AD_UNITS : PRODUCTION_AD_UNITS;

// Ad Configuration
export const AD_CONFIG = {
    // Frequency capping for interstitial ads (in milliseconds)
    interstitialFrequencyCap: 3 * 60 * 1000, // 3 minutes

    // Maximum number of ad requests per session
    maxAdRequestsPerSession: 50,

    // Ad refresh rate for banner ads (in milliseconds)
    bannerRefreshRate: 60 * 1000, // 60 seconds

    // Enable test ads (set to false in production)
    enableTestAds: __DEV__,
};

// Ad Placement Rules
export const AD_PLACEMENT_RULES = {
    // Screens where ads should NOT be shown
    excludedScreens: [
        '/prayers', // No ads on prayer tracking screen
        '/home/khushu-booster', // No ads during spiritual exercises
    ],

    // Minimum time between interstitial ads (in milliseconds)
    minTimeBetweenInterstitials: 3 * 60 * 1000, // 3 minutes
};
