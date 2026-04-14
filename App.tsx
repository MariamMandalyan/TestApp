import { StatusBar } from 'expo-status-bar';
import { QueryClientProvider } from "@tanstack/react-query";
import { SafeAreaView } from "react-native-safe-area-context";
import { queryClient } from './src/queryClient';
import { RootStackNavigator } from './src/navigation';

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar style="auto" hidden={false} />
        <RootStackNavigator />
      </SafeAreaView>
    </QueryClientProvider>
  );
};

export default App;
