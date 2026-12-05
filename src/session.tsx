import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

import { analytics } from './analytics';

export type User = { id: string; name: string; email: string };

/** Stands in for your sign-in. Use your own user ids: the ones your server knows people by. */
export const DEMO_USER: User = { id: 'demo-user-1', name: 'Alex Demo', email: 'alex@example.com' };

type Session = {
  user: User | null;
  signIn(user: User): void;
  signOut(): void;
};

const SessionContext = createContext<Session | null>(null);

/**
 * Who is signed in, in memory, so a fresh launch starts signed out. A real app restores its session
 * at launch, and calls `analytics.signedIn` then as well.
 */
export function SessionProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const session = useMemo<Session>(
    () => ({
      user,
      signIn(next) {
        setUser(next);
        analytics.signedIn(next);
      },
      signOut() {
        setUser(null);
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
