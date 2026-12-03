import { AdEventType, InterstitialAd } from 'react-native-google-mobile-ads';
import { AD_CONFIG, AD_UNITS } from '../constants/adConfig';

class InterstitialAdManager {
    private static instance: InterstitialAdManager;
    private interstitialAd: InterstitialAd | null = null;
    private lastAdShownTime: number = 0;
    private adLoaded: boolean = false;

    private constructor() {
        this.loadAd();
    }

    public static getInstance(): InterstitialAdManager {
        if (!InterstitialAdManager.instance) {
            InterstitialAdManager.instance = new InterstitialAdManager();
        }
        return InterstitialAdManager.instance;
    }

    private loadAd() {
        this.interstitialAd = InterstitialAd.createForAdRequest(AD_UNITS.interstitial, {
            requestNonPersonalizedAdsOnly: false,
        });

        this.interstitialAd.addAdEventListener(AdEventType.LOADED, () => {
            this.adLoaded = true;
            console.log('Interstitial ad loaded');
        });

        this.interstitialAd.addAdEventListener(AdEventType.ERROR, (error) => {
            console.log('Interstitial ad error:', error);
            this.adLoaded = false;
        });

        this.interstitialAd.addAdEventListener(AdEventType.CLOSED, () => {
            this.adLoaded = false;
            // Reload ad for next time
            this.loadAd();
        });

        this.interstitialAd.load();
    }

    public async showAd(): Promise<boolean> {
        const now = Date.now();
        const timeSinceLastAd = now - this.lastAdShownTime;

        // Check frequency capping
        if (timeSinceLastAd < AD_CONFIG.interstitialFrequencyCap) {
            console.log('Interstitial ad frequency cap active, skipping ad');
            return false;
        }

        if (!this.adLoaded || !this.interstitialAd) {
            console.log('Interstitial ad not loaded yet');
            return false;
        }

        try {
            await this.interstitialAd.show();
            this.lastAdShownTime = now;
            return true;
        } catch (error) {
            console.log('Error showing interstitial ad:', error);
            return false;
        }
    }

    public isAdReady(): boolean {
        return this.adLoaded;
    }
}

export default InterstitialAdManager;
