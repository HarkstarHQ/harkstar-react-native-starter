import Harkstar from '@harkstar/react-native';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { DEMO_USER, useSession } from '@/session';
import { ui } from '@/theme';

export default function AccountScreen() {
  const { user, signIn, signOut } = useSession();
  const [anonymousId, setAnonymousId] = useState<string | null>(null);

  // This install's anonymous id: how your server names a guest — someone not signed in — to send
  // them a push or mute a category. A new one after every sign-out, so ask again then.
  useEffect(() => {
    void Harkstar.anonymousId().then(setAnonymousId);
  }, [user]);

  return (
    <ScrollView style={ui.page} contentContainerStyle={ui.content}>
      <View style={ui.card}>
        <Text style={ui.heading}>Signed in</Text>
        {user ? (
          <>
            <Text style={ui.strong}>{user.name}</Text>
            <Text style={ui.hint}>
              {user.email} · user id {user.id}
            </Text>
            <Pressable style={ui.secondaryButton} onPress={signOut}>
              <Text style={ui.secondaryButtonText}>Sign out</Text>
            </Pressable>
          </>
        ) : (
          <>
            <Text style={ui.body}>
              You're a guest. Everything you do is still tracked, and becomes yours when you sign in.
            </Text>
            <Pressable style={ui.button} onPress={() => signIn(DEMO_USER)}>
              <Text style={ui.buttonText}>Sign in as {DEMO_USER.name}</Text>
            </Pressable>
          </>
        )}
      </View>

      <View style={ui.card}>
        <Text style={ui.heading}>This install</Text>
        <Text style={ui.hint}>Anonymous id</Text>
        <Text style={ui.body} selectable>
          {anonymousId ?? '…'}
        </Text>
        <Text style={ui.hint}>Harkstar library {Harkstar.version}</Text>
        <Pressable style={ui.secondaryButton} onPress={() => Harkstar.flush()}>
          <Text style={ui.secondaryButtonText}>Send queued events now</Text>
        </Pressable>
        <Text style={ui.hint}>
          Events go out in batches every few seconds. Send them now to see them in the dashboard's
          Events page straight away.
        </Text>
      </View>
    </ScrollView>
  );
}
