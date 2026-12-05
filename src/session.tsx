import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { analytics } from './analytics';

export type User = { id: string; name: string; email: string };

/** Stands in for your sign-in. Use your own user ids: the ones your server knows people by. */
export const DEMO_USER: User = { id: 'demo-user-1', name: 'Alex Demo', email: 'alex@example.com' };

const STORAGE_KEY = 'session.user';

type Session = {
  user: User | null;
  signIn(user: User): void;
  signOut(): void;
};

const SessionContext = createContext<Session | null>(null);

/**
 * Who is signed in, kept on the device. Harkstar remembers who is signed in across launches too, so
 * the app's session and the library's must stay in step: restore yours at launch and identify again,
 * and reset the library whenever you sign someone out.
 */
export function SessionProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // At launch, while signed in: identify again, as Harkstar's guide asks, so traits stay current.
  useEffect(() => {
    void AsyncStorage.getItem(STORAGE_KEY).then((saved) => {
      if (!saved) return;
      const restored = JSON.parse(saved) as User;
      setUser(restored);
      analytics.signedIn(restored);
    });
  }, []);

  const session = useMemo<Session>(
    () => ({
      user,
      signIn(next) {
        setUser(next);
        void AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        analytics.signedIn(next);
      },
      signOut() {
        setUser(null);
        void AsyncStorage.removeItem(STORAGE_KEY);
        analytics.signedOut();
      },
    }),
    [user],
  );

  return <SessionContext.Provider value={session}>{children}</SessionContext.Provider>;
}

export function useSession(): Session {
  const session = useContext(SessionContext);
  if (!session) throw new Error('useSession must be used inside <SessionProvider>');
  return session;
}
