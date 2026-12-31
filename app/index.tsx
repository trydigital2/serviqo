import React from 'react';
import { Redirect } from 'expo-router';
import { useApp } from '../contexts/AppContext';

export default function Index() {
  const { role } = useApp();
  if (role === 'provider') {
    return <Redirect href="/(provider)" />;
  }
  return <Redirect href="/(customer)" />;
}
