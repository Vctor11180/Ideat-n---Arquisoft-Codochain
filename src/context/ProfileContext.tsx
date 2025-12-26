import React, { createContext, useContext, useState, useEffect } from 'react';
import type { UserProfile } from '../types';
import { Storage } from '../utils/storage';

interface ProfileContextType {
  profile: UserProfile;
  setProfile: (profile: UserProfile) => void;
  walletAddress: string | null;
  setWalletAddress: (address: string) => void;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfileState] = useState<UserProfile>(Storage.getProfile());
  const [walletAddress, setWalletAddressState] = useState<string | null>(Storage.getWalletAddress());

  const setProfile = (newProfile: UserProfile) => {
    Storage.setProfile(newProfile);
    setProfileState(newProfile);
  };

  const setWalletAddress = (address: string) => {
    Storage.setWalletAddress(address);
    setWalletAddressState(address);
  };

  useEffect(() => {
    // Sincronizar con localStorage
    const handleStorageChange = () => {
      setProfileState(Storage.getProfile());
      setWalletAddressState(Storage.getWalletAddress());
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <ProfileContext.Provider value={{ profile, setProfile, walletAddress, setWalletAddress }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (context === undefined) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
}

