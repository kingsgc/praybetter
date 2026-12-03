import React from 'react';
import { View } from 'react-native';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';

const adUnitId = 'ca-app-pub-6687316362787087/7312383307';

type Props = {
    size?: BannerAdSize;
};

export const BannerAdComponent = ({ size = BannerAdSize.ANCHORED_ADAPTIVE_BANNER }: Props) => {
    return (
        <View style={{ alignItems: 'center', marginVertical: 10 }}>
            {/* 
         Note: If the app is not linked to AdMob or the ad unit ID is invalid, 
         this might not show ads. Ensure the AdMob account is set up correctly.
      */}
            <BannerAd
                unitId={adUnitId}
                size={size}
                requestOptions={{
                    requestNonPersonalizedAdsOnly: true,
                }}
                onAdLoaded={() => {
                    // console.log('Banner Ad Loaded');
                }}
                onAdFailedToLoad={(error) => {
                    console.warn('Banner Ad Failed to Load:', error);
                }}
            />
        </View>
    );
};
