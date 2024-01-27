import {View, Text, Image, FlatList} from 'react-native';
import React from 'react';
import ComponentHeader from '../componentHeader';
import CarouselCard from '../../card/carouselCard';
import {styles} from './style';
import TradingTweetAvatar from '../../../assets/svg/trading-tweet-avatar.svg';
import tweetBanner from '../../../assets/png/tweetBanner.png';
import Send from '../../../assets/svg/send.svg';
import Button from '../../button';

const TrendingTweetSection = () => {
  const renderItem = () => (
    <CarouselCard type="normal" style={styles.cardContainer}>
      <View style={styles.header}>
        <View style={styles.userNameContainer}>
          <Button type="none">
            <TradingTweetAvatar />
          </Button>
          <View style={styles.textContainer}>
            <Text style={styles.title}>@MantaNetwork</Text>
            <Text style={styles.subText}>28dec, 2023</Text>
          </View>
        </View>
        <Send />
      </View>
      <View>
        <Text style={styles.subText}>
          Leaderboard Reveal and NFT Rewards Explained 🎁 {'\n'}Two weeks of
          #NewParadigm: $380m TVL, 102k+ participants. Wrapping up in early
          January with a huge 50M $MANTA token distribution. Learn more 👇
        </Text>
      </View>
      <Image source={tweetBanner} width={100} />
    </CarouselCard>
  );
  return (
    <View>
      <ComponentHeader isHeader={false} subText="Trending tweets" />
      <FlatList
        data={[1, 2, 3, 4, 5]}
        renderItem={renderItem}
        horizontal
        showsHorizontalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{width: 20}} />}
        style={{marginTop: 20}}
      />
    </View>
  );
};

export default TrendingTweetSection;
