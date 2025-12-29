import { useState, useEffect } from 'react';

const ONBOARDING_KEY = 'hasSeenOnboarding';

export const useHasSeenOnboarding = () => {
  const [hasSeen, setHasSeen] = useState<boolean | null>(null);

  useEffect(() => {
    const seen = localStorage.getItem(ONBOARDING_KEY);
    if (seen === null) {
      // Si c'est la première fois, l'utilisateur n'a pas encore vu le guide
      setHasSeen(false);
    } else {
      setHasSeen(true);
    }
  }, []);

  const markAsSeen = () => {
    localStorage.setItem(ONBOARDING_KEY, 'true');
    setHasSeen(true);
  };

  return { hasSeen, markAsSeen };
};