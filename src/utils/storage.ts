// Utilidades para localStorage

import type { UserProfile } from '../types';

export const Storage = {
  getProfile(): UserProfile {
    return (localStorage.getItem('userProfile') as UserProfile) || null;
  },

  setProfile(profile: UserProfile): void {
    if (profile) {
      localStorage.setItem('userProfile', profile);
    } else {
      localStorage.removeItem('userProfile');
    }
  },

  getWalletAddress(): string | null {
    return localStorage.getItem('walletAddress');
  },

  setWalletAddress(address: string): void {
    localStorage.setItem('walletAddress', address);
  },

  isGuestMode(): boolean {
    return localStorage.getItem('guestMode') === 'true';
  },

  setGuestMode(isGuest: boolean): void {
    localStorage.setItem('guestMode', isGuest.toString());
  },

  clear(): void {
    localStorage.clear();
  },
};

