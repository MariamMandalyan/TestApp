import { Text, View } from "react-native";
import { Icons } from "../../assets/icons";
import { PrimaryButton } from "../primaryButton/primaryButton";
import { styles } from "./emptyState.style";

type EmptyStateProps = {
  onPress?: () => void;
  text: string;
  buttonTitle?: string;
};

export const EmptyState = ({ onPress, text, buttonTitle = "На главную" }: EmptyStateProps) => {
  return (
    <View style={styles.container}>
      <Icons.Sticker />
      <Text style={styles.text}>{text}</Text>
      <PrimaryButton title={buttonTitle} onPress={onPress} />
    </View>
  );
};
