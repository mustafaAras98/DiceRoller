import { Slot } from 'expo-router';
import AppLayout from '../components/AppLayout/AppLayout';

import '../../global.css';

export default function RootLayout() {
  return (
    <AppLayout>
      <Slot />
    </AppLayout>
  );
}
