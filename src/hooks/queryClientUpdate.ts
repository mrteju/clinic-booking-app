import { useEffect } from 'react';
import { AppState } from 'react-native';
import { useNetworkState } from 'expo-network';
import { focusManager, onlineManager } from '@tanstack/react-query';

export const useQueryClientUpdate = () => {
  const { currentState } = AppState;
  const { isInternetReachable } = useNetworkState();
  useEffect(() => {
    focusManager.setFocused(currentState === 'active');
  }, [currentState]);
  useEffect(() => {
    onlineManager.setOnline(!!isInternetReachable);
  }, [isInternetReachable]);
};
