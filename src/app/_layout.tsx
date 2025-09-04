import { Slot } from 'expo-router';
import AppLayout from '../components/AppLayout/AppLayout';

export default function RootLayout() {
  return (
    <AppLayout>
      <Slot />
    </AppLayout>
  );
}
