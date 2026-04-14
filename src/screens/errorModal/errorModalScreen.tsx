import { View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../navigation/rootStack/rootStack.types";
import { EmptyState } from "../../components/emptyState/emptyState";
import { styles } from "./errorModal.style";

export const ErrorModalScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View style={styles.container}>
      <EmptyState
        text="По вашему запросу ничего не найдено"
        buttonTitle="На главную"
        onPress={() => navigation.goBack()}
      />
    </View>
  );
};
