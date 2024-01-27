import {View, Text, FlatList} from 'react-native';
import React from 'react';
import ComponentHeader from '../componentHeader';
import Button from '../../button';

import {styles} from './style';
import {Gainer, data} from './data';

const GainerSection = () => {
  const renderItem = ({id, Icon, max, min, name, subText}: Gainer) => {
    return (
      <View style={styles.cardContainer}>
        <View style={styles.firstSection}>
          <Text>{id}.</Text>
          <View style={styles.textImageContainer}>
            <Icon />
            <View style={styles.textContainer}>
              <Text style={styles.title}>{name}</Text>
              <Text style={styles.subText}>{subText}</Text>
            </View>
          </View>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.title}>{max}</Text>
          <Text style={styles.successText}>{min}</Text>
        </View>
      </View>
    );
  };
  return (
    <View>
      <ComponentHeader
        title="Top Gainers"
        isButton={false}
        buttonComponent={<Button type="link">view more</Button>}
      />
      <FlatList
        data={data}
        renderItem={({item}) => renderItem(item)}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default GainerSection;
