import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ErrorModalScreen, LoginScreen, PostDetailScreen, PostsScreen, RegistrationScreen, WelcomeScreen } from "../../screens";
import type { RootStackParamList } from "./rootStack.types";

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootStackNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{ headerShown: false, animation: "slide_from_right" }}

      >
        <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ animation: "fade" }} />
        <Stack.Screen name="Login" component={LoginScreen} options={{ animation: "fade_from_bottom" }} />
        <Stack.Screen name="Registration" component={RegistrationScreen} options={{ animation: "fade_from_bottom" }} />
        <Stack.Screen name="Posts" component={PostsScreen} />
        <Stack.Screen name="PostDetail" component={PostDetailScreen} />
        <Stack.Screen
          name="ErrorModal"
          component={ErrorModalScreen}
          options={{ presentation: "modal", animation: "slide_from_bottom" }}


        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
