import {View, Text, FlatList} from 'react-native';
import React from 'react';
import ComponentHeader from '../componentHeader';
import CarouselCard from '../../card/carouselCard';
import Button from '../../button';
import Refer from '../../../assets/svg/refer.svg';
import {XpCard} from '../../card/xpCard';
import {styles} from './style';
import {data} from './data';

const RewardsSection = () => {
  const renderItem = (color: any) => (
    <CarouselCard
      colors={color}
      style={{paddingHorizontal: 10, gap: 40}}
      locations={[0, 5, 0]}>
      <View style={styles.header}>
        <Button type="none">
          <Refer />
        </Button>
        <View style={styles.textContainer}>
          <Text style={styles.title}>Refer to Earn</Text>
          <Text style={styles.subText}>Invite your friends {'\n'} to earn</Text>
        </View>
        <XpCard
          xp="125 XP"
          buttonStyle={styles.buttonStyle}
          xpStyle={{color: '#fff'}}
        />
      </View>
      <View style={[styles.header]}>
        <Text style={styles.subText}>3/5 remaining</Text>
        <Text style={styles.title}>Share now</Text>
      </View>
    </CarouselCard>
  );
  return (
    <View>
      <ComponentHeader
        subText="Explore ecosystems and earn rewards"
        isHeader={false}
      />
      <FlatList
        data={data}
        renderItem={({item}) => renderItem(item.colors)}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{width: 20}} />}
        style={{marginTop: 20}}
      />
    </View>
  );
};

export default RewardsSection;
