import React from 'react';
import { Button, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BannerAdComponent } from './components/ads/BannerAd';
import { useInterstitialAd } from './components/ads/useInterstitialAd';
import { useRewardedAd } from './components/ads/useRewardedAd';

export default function TestAdsScreen() {
    const { isLoaded: isInterstitialLoaded, showInterstitial } = useInterstitialAd();
    const { isLoaded: isRewardedLoaded, isRewardEarned, showRewarded } = useRewardedAd();

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.header}>AdMob Test Screen</Text>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Banner Ad</Text>
                <BannerAdComponent />
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Interstitial Ad</Text>
                <Text>Status: {isInterstitialLoaded ? 'Loaded' : 'Loading...'}</Text>
                <Button
                    title="Show Interstitial"
                    onPress={showInterstitial}
                    disabled={!isInterstitialLoaded}
                />
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Rewarded Ad</Text>
                <Text>Status: {isRewardedLoaded ? 'Loaded' : 'Loading...'}</Text>
                <Text>Reward Earned: {isRewardEarned ? 'Yes' : 'No'}</Text>
                <Button
                    title="Show Rewarded"
                    onPress={showRewarded}
                    disabled={!isRewardedLoaded}
                />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        alignItems: 'center',
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        marginTop: 40,
    },
    section: {
        width: '100%',
        marginBottom: 30,
        padding: 10,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        alignItems: 'center',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 10,
    },
});
