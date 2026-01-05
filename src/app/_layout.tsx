import { Slot } from 'expo-router';
import AppLayout from '../components/AppLayout/AppLayout';

import '../../global.css';

import { AudioProvider } from '../context/AudioContext';

export default function RootLayout() {
  return (
    <AudioProvider>
      <AppLayout>
        <Slot />
      </AppLayout>
    </AudioProvider>
  );
}
