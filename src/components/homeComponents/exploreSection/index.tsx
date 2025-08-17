import {View, Text, ScrollView, FlatList} from 'react-native';
import React from 'react';
import ComponentHeader from '../componentHeader';
import {styles} from './style';
import CarouselCard from '../../card/carouselCard';
import ExploreAvatar from '../../../assets/svg/exploreAvatar.svg';
import {XpCard} from '../../card/xpCard';

import ExploreAppCard from '../../card/exploreAppCard';
import { appDataIconData, data } from './data';

const ExploreSection = () => {
  const renderItem = (colors: Array<string>) => {
    return (
      <CarouselCard style={styles.cardContainer} colors={colors}>
        <View style={styles.header}>
          <View style={styles.headerTextContainer}>
            <Text style={styles.title}>Manta network</Text>
            <XpCard
              buttonStyle={styles.xpButtonStye}
              xp="58 Rewards"
              xpStyle={styles.xpTextStyle}
            />
          </View>
          <ExploreAvatar />
        </View>
        <View>
          <Text style={styles.bodyTitle}>EXPLORE APPS</Text>
          <ScrollView
            style={styles.appList}
            horizontal
            showsHorizontalScrollIndicator={false}>
            {[...appDataIconData, ...appDataIconData].map((item, index) => (
              <ExploreAppCard
                key={index}
                style={{backgroundColor: item.bgColor, marginRight: 10}}>
                <item.Icon />
              </ExploreAppCard>
            ))}
          </ScrollView>
        </View>
      </CarouselCard>
    );
  };
  return (
    <View>
      <ComponentHeader
        title="Quests"
        xpText="200 XP in Quests"
        subText="Explore ecosystems and earn rewards"
      />

      <FlatList
        data={data}
        renderItem={({item}) => renderItem(item.colors)}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => index.toString()}
        ItemSeparatorComponent={() => <View style={{width: 20}} />}
      />
    </View>
  );
};

export default ExploreSection;
