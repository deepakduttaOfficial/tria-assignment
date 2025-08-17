import {View, Text, FlatList} from 'react-native';
import React from 'react';
import ComponentHeader from '../componentHeader';

import {styles} from './style';
import {data} from './data';

const TweetSection = () => {
  const renderItem = (props: any) => {
    return (
      <View style={styles.tweetCard}>
        <props.avatar />
        <Text style={styles.subText}>{props.name}</Text>
      </View>
    );
  };
  return (
    <View>
      <ComponentHeader
        title="Web3 in tweets"
        subText="People who know the best"
        isButton={false}
      />
      <FlatList
        data={[...data, ...data]}
        renderItem={({item}) => renderItem(item)}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{marginTop: 20}}
      />
    </View>
  );
};

export default TweetSection;
