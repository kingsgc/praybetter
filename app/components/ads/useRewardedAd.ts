import { useCallback, useEffect, useState } from 'react';
import { RewardedAd, RewardedAdEventType } from 'react-native-google-mobile-ads';

const adUnitId = 'ca-app-pub-6687316362787087/3181566602';

const rewarded = RewardedAd.createForAdRequest(adUnitId, {
    requestNonPersonalizedAdsOnly: true,
} as RequestOptions);

export const useRewardedAd = () => {
    const [loaded, setLoaded] = useState(false);
    const [rewardEarned, setRewardEarned] = useState(false);

    useEffect(() => {
        const unsubscribeLoaded = rewarded.addAdEventListener(RewardedAdEventType.LOADED, () => {
            setLoaded(true);
            setRewardEarned(false);
        });

        const unsubscribeEarned = rewarded.addAdEventListener(
            RewardedAdEventType.EARNED_REWARD,
            (reward) => {
                console.log('User earned reward of ', reward);
                setRewardEarned(true);
            },
        );

        const unsubscribeClosed = rewarded.addAdEventListener(RewardedAdEventType.CLOSED, () => {
            setLoaded(false);
            rewarded.load(); // Preload next one
        });

        const unsubscribeError = rewarded.addAdEventListener(RewardedAdEventType.ERROR, (error) => {
            console.warn('Rewarded Ad Error:', error);
            setLoaded(false);
        });

        rewarded.load();

        return () => {
            unsubscribeLoaded();
            unsubscribeEarned();
            unsubscribeClosed();
            unsubscribeError();
        };
    }, []);

    const showRewarded = useCallback(() => {
        if (loaded) {
            rewarded.show();
        } else {
            console.log('Rewarded ad not loaded yet');
        }
    }, [loaded]);

    return {
        isLoaded: loaded,
        isRewardEarned: rewardEarned,
        showRewarded,
    };
};
