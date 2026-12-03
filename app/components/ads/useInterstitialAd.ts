import { useCallback, useEffect, useState } from 'react';
import { AdEventType, InterstitialAd } from 'react-native-google-mobile-ads';

const adUnitId = 'ca-app-pub-6687316362787087/7381173247';

const interstitial = InterstitialAd.createForAdRequest(adUnitId, {
    requestNonPersonalizedAdsOnly: true,
} as RequestOptions); // Cast to AdRequestOptions to avoid type issues if versions mismatch slightly

export const useInterstitialAd = () => {
    const [loaded, setLoaded] = useState(false);
    const [closed, setClosed] = useState(false);

    useEffect(() => {
        const unsubscribeLoaded = interstitial.addAdEventListener(AdEventType.LOADED, () => {
            setLoaded(true);
            setClosed(false);
        });

        const unsubscribeClosed = interstitial.addAdEventListener(AdEventType.CLOSED, () => {
            setLoaded(false);
            setClosed(true);
            interstitial.load(); // Preload the next ad
        });

        const unsubscribeError = interstitial.addAdEventListener(AdEventType.ERROR, (error) => {
            console.warn('Interstitial Ad Error:', error);
            setLoaded(false);
        });

        // Start loading the interstitial straight away
        interstitial.load();

        // Unsubscribe from events on unmount
        return () => {
            unsubscribeLoaded();
            unsubscribeClosed();
            unsubscribeError();
        };
    }, []);

    const showInterstitial = useCallback(() => {
        if (loaded) {
            interstitial.show();
        } else {
            console.log('Interstitial ad not loaded yet');
        }
    }, [loaded]);

    return {
        isLoaded: loaded,
        isClosed: closed,
        showInterstitial,
    };
};
