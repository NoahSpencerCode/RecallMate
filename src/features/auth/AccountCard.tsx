import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { Text } from '@/components/Text';
import { useToast } from '@/components/Toast';
import { friendlyError } from '@/lib/errors';
import { supabase } from '@/lib/supabase';
import { spacing } from '@/theme';

import { signOut as signOutOfThisDevice, useAuth } from './AuthProvider';

/** Signed-in email, sign out, delete account, and the tucked-away reset. Last card on Today. */
export function AccountCard() {
  const { user } = useAuth();
  const toast = useToast();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  async function signOut() {
    setSigningOut(true);
    // Just this device, and it works offline (say, on a library computer).
    await signOutOfThisDevice();
    setSigningOut(false);
  }

  async function deleteAccount() {
    setDeleting(true);
    const { error } = await supabase.rpc('delete_account');
    if (error) {
      setDeleting(false);
      setConfirmDelete(false);
      toast({ tone: 'error', message: friendlyError(error) });
      return;
    }
    toast({ tone: 'info', icon: 'account-remove-outline', message: 'Your account and all its cards have been deleted.' });
    await signOutOfThisDevice();
  }

  return (
    <>
      <Card>
        <Text variant="subheading" accessibilityRole="header">
          Account
        </Text>
        <Text variant="small" tone="muted" style={styles.email}>
          Signed in as {user?.email}
        </Text>
        <View style={styles.actions}>
          <Button title="Sign out" variant="secondary" size="md" icon="logout" loading={signingOut} onPress={signOut} />
          <Button title="Delete account" variant="dangerGhost" size="md" icon="delete-outline" onPress={() => setConfirmDelete(true)} />
        </View>
        <Button
          title="Reset account…"
          variant="ghost"
          size="sm"
          icon="restart"
          accessibilityLabel="Reset account: erase all cards and start fresh"
          onPress={() => router.push('/account/reset')}
          style={styles.resetLink}
        />
      </Card>

      <ConfirmDialog
        visible={confirmDelete}
        title="Delete your account?"
        message="This permanently deletes your account, every card and all review history. It can’t be undone."
        confirmLabel="Delete forever"
        icon="account-remove-outline"
        loading={deleting}
        onConfirm={deleteAccount}
        onCancel={() => setConfirmDelete(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  email: { marginTop: 2, marginBottom: spacing.lg },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  resetLink: { alignSelf: 'flex-start', marginTop: spacing.md },
});
