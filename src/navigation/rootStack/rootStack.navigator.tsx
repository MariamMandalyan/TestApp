import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ErrorModalScreen, PostDetailScreen, PostsScreen } from "../../screens";
import type { RootStackParamList } from "./rootStack.types";

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootStackNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Posts"
        screenOptions={{ headerShown: false, animation: "fade" }}

      >
        <Stack.Screen name="Posts" component={PostsScreen} />
        <Stack.Screen name="PostDetail" component={PostDetailScreen} />
        <Stack.Screen
          name="ErrorModal"
          component={ErrorModalScreen}
          options={{ presentation: "modal", }}


        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
