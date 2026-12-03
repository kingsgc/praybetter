import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';
import { AD_UNITS } from '../constants/adConfig';

interface BannerAdComponentProps {
    size?: BannerAdSize;
}

export const BannerAdComponent: React.FC<BannerAdComponentProps> = ({
    size = BannerAdSize.ANCHORED_ADAPTIVE_BANNER
}) => {
    const [adLoaded, setAdLoaded] = useState(false);
    const [adError, setAdError] = useState(false);

    return (
        <View style={[styles.container, !adLoaded && styles.hidden]}>
            <BannerAd
                unitId={AD_UNITS.banner}
                size={size}
                requestOptions={{
                    requestNonPersonalizedAdsOnly: false,
                }}
                onAdLoaded={() => {
                    setAdLoaded(true);
                    setAdError(false);
                }}
                onAdFailedToLoad={(error) => {
                    console.log('Banner ad failed to load:', error);
                    setAdError(true);
                    setAdLoaded(false);
                }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 10,
        backgroundColor: 'transparent',
    },
    hidden: {
        height: 0,
        overflow: 'hidden',
    },
});
