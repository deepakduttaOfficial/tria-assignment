import {View, Text, FlatList} from 'react-native';
import React from 'react';
import {HomeScreenFc} from '../../../navigation/stack-param-list';
import {BodyContainer} from '../../../components/card/bodyContainer';
import BalanceSection from '../../../components/homeComponents/balanceSection';
import ExploreSection from '../../../components/homeComponents/exploreSection';
import RewardsSection from '../../../components/homeComponents/rewardsSection';
import TweetSection from '../../../components/homeComponents/tweetsSection';
import TrendingTweetSection from '../../../components/homeComponents/trendingTweetSection';
import GainerSection from '../../../components/homeComponents/gainersSection';

export const HomeScreen: any = () => {
  const component = [
    BalanceSection,
    ExploreSection,
    RewardsSection,
    TweetSection,
    TrendingTweetSection,
    GainerSection
  ];
  return (
    <BodyContainer style={{paddingBottom: 50}}>
      <FlatList
        data={component}
        renderItem={({item: Component}) => <Component />}
        keyExtractor={(item, index) => index.toString()}
        ItemSeparatorComponent={() => <View style={{height: 50}} />}
        showsVerticalScrollIndicator={false}
      />
    </BodyContainer>
  );
};
