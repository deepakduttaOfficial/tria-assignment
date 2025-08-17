import {View, Text} from 'react-native';
import React from 'react';
import {styles} from './style';
import QRsmall from '../../../assets/svg/QR-small.svg';
import Hide from '../../../assets/svg/hide.svg';
import BalanceCard  from '../../card/balanceCard';
import Buy from '../../../assets/svg/Buy.svg';
import Send from '../../../assets/svg/money-send.svg';
import Convert from '../../../assets/svg/convert.svg';

const BalanceSection = () => {
  return (
    <View style={styles.container}>
      <View style={styles.balanceContainer}>
        <View style={styles.balance}>
          <View>
            <Text style={styles.balanceText}>Balance</Text>
            <Text style={styles.balanceAmount}>
              $2881.25 <Hide />
            </Text>
          </View>
          <QRsmall />
        </View>
        <Text style={styles.successText}>
          $12.11 (+2.5%) <Text style={styles.successTextDay}>{" "}Today</Text>
        </Text>
      </View>
      <View style={styles.cardContainer}>
        <BalanceCard text='Buy' icon={<Buy/>}/>
        <BalanceCard text='Send' icon={<Send/>}/>
        <BalanceCard text='Convert' icon={<Convert/>}/>
      </View>
    </View>
  );
};

export default BalanceSection;
