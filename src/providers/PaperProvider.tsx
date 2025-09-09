import * as React from 'react';
import { Provider as PaperProvider } from 'react-native-paper';

export default function AppPaperProvider({ children }) {
  return <PaperProvider>{children}</PaperProvider>;
}
