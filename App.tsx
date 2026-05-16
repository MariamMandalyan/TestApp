import { StatusBar } from 'expo-status-bar';
import { QueryClientProvider } from "@tanstack/react-query";
import { View } from "react-native";
import { PaperProvider, MD3LightTheme, configureFonts } from "react-native-paper";
import {
  useFonts,
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_700Bold,
} from "@expo-google-fonts/poppins";
import { queryClient } from './src/queryClient';
import { RootStackNavigator } from './src/navigation';

const App = () => {
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  const paperTheme = {
    ...MD3LightTheme,
    fonts: configureFonts({
      config: {
        displayLarge: { fontFamily: "Poppins_700Bold", fontWeight: "700" },
        displayMedium: { fontFamily: "Poppins_700Bold", fontWeight: "700" },
        displaySmall: { fontFamily: "Poppins_700Bold", fontWeight: "700" },
        headlineLarge: { fontFamily: "Poppins_700Bold", fontWeight: "700" },
        headlineMedium: { fontFamily: "Poppins_700Bold", fontWeight: "700" },
        headlineSmall: { fontFamily: "Poppins_700Bold", fontWeight: "700" },
        titleLarge: { fontFamily: "Poppins_500Medium", fontWeight: "500" },
        titleMedium: { fontFamily: "Poppins_500Medium", fontWeight: "500" },
        titleSmall: { fontFamily: "Poppins_500Medium", fontWeight: "500" },
        bodyLarge: { fontFamily: "Poppins_400Regular", fontWeight: "400" },
        bodyMedium: { fontFamily: "Poppins_400Regular", fontWeight: "400" },
        bodySmall: { fontFamily: "Poppins_400Regular", fontWeight: "400" },
        labelLarge: { fontFamily: "Poppins_500Medium", fontWeight: "500" },
        labelMedium: { fontFamily: "Poppins_500Medium", fontWeight: "500" },
        labelSmall: { fontFamily: "Poppins_500Medium", fontWeight: "500" },
      },
    }),
  };

  return (
    <QueryClientProvider client={queryClient}>
      <PaperProvider theme={paperTheme}>
        <View style={{ flex: 1, }}>
          <StatusBar style="auto" hidden={true} />
          <RootStackNavigator />
        </View>
      </PaperProvider>
    </QueryClientProvider>
  );
};

export default App;
