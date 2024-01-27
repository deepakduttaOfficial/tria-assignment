import {Text, View, ViewStyle} from 'react-native';
import {styles} from './style';

interface BalanceCardProps {
  style?: ViewStyle | Array<ViewStyle | undefined | null>;
  text?: string;
  icon?: React.ReactNode;
}
const BalanceCard: React.FC<BalanceCardProps> = ({
  style,
  text,
  icon,
}) => {
  return (
    <View style={[styles.cardContainer, style]}>
      {icon}
      <Text style={styles.text}>{text}</Text>
    </View>
  );
};

export default BalanceCard;