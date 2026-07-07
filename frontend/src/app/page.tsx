'use client';

import { useRouter } from 'next/navigation';
import { LandingPage } from '@/screens/landing/LandingPage';

export default function Home() {
  const router = useRouter();
  return <LandingPage onStart={() => router.push('/chat')} />;
}
