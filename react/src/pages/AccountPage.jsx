import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, KeyRound, LogOut, ShieldCheck, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { PasswordInput } from '../components/common/PasswordInput';
import { TiltCard } from '../components/common/TiltCard';

const INPUT_CLASS =
  'w-full rounded-xl border border-zinc-700/80 bg-canvas px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-brand';

export function AccountPage() {
  const { user, isAdmin, updateProfile, changePassword, logout } = useAuth();

  const [profileForm, setProfileForm] = useState({
    f_name: user?.f_name || '',
    l_name: user?.l_name || '',
  });
  const [profileMsg, setProfileMsg] = useState({ type: 'idle', text: '' });
  const [savingProfile, setSavingProfile] = useState(false);

  const [pwdForm, setPwdForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [pwdMsg, setPwdMsg] = useState({ type: 'idle', text: '' });
  const [savingPwd, setSavingPwd] = useState(false);

  async function handleProfileSubmit(e) {
    e.preventDefault();
    setProfileMsg({ type: 'idle', text: '' });

    if (!profileForm.f_name.trim() || !profileForm.l_name.trim()) {
      setProfileMsg({ type: 'error', text: 'First name and last name are required.' });
      return;
    }

    setSavingProfile(true);
    try {
      await updateProfile({
        f_name: profileForm.f_name.trim(),
        l_name: profileForm.l_name.trim(),
      });
      setProfileMsg({ type: 'success', text: 'Profile updated successfully.' });
    } catch (err) {
      setProfileMsg({ type: 'error', text: err.message || 'Could not update profile.' });
    } finally {
      setSavingProfile(false);
    }
  }

  async function handlePasswordSubmit(e) {
    e.preventDefault();
    setPwdMsg({ type: 'idle', text: '' });

    if (!pwdForm.currentPassword) {
      setPwdMsg({ type: 'error', text: 'Please enter your current password.' });
      return;
    }
    if (pwdForm.newPassword.length < 8 || pwdForm.newPassword.length > 128) {
      setPwdMsg({ type: 'error', text: 'New password must be between 8 and 128 characters.' });
      return;
    }
    if (pwdForm.newPassword !== pwdForm.confirmPassword) {
      setPwdMsg({ type: 'error', text: 'New passwords do not match.' });
      return;
    }

    setSavingPwd(true);
    try {
      await changePassword({
        currentPassword: pwdForm.currentPassword,
        newPassword: pwdForm.newPassword,
      });
      setPwdForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setPwdMsg({ type: 'success', text: 'Password updated successfully.' });
    } catch (err) {
      setPwdMsg({ type: 'error', text: err.message || 'Failed to update password.' });
    } finally {
      setSavingPwd(false);
    }
  }

  const createdDate = user?.created ? new Date(user.created).toLocaleString() : '—';

  return (
    <div className="min-h-screen bg-canvas text-white">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800/80 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Authenticated Session
            </p>
            <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
              {user?.f_name} {user?.l_name}
            </h1>
            <p className="mt-1 text-xs text-muted">{user?.email}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {isAdmin && (
              <Link
                to="/admin"
                className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-white shadow-md shadow-brand/25 transition hover:bg-brand-bright"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Admin Control Center</span>
              </Link>
            )}
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-surface px-4 py-2 text-xs font-semibold text-zinc-200 transition hover:border-rose-500/60 hover:text-rose-300"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Account Details Summary */}
        <TiltCard maxTilt={2.5} className="mt-8 rounded-2xl border border-zinc-800/90 bg-surface p-6">
          <div className="relative z-10 grid gap-4 text-xs sm:grid-cols-2 md:grid-cols-3">
            <div>
              <p className="uppercase tracking-wider text-zinc-500">User ID</p>
              <p className="mt-1 font-mono text-zinc-200 break-all">{user?.id}</p>
            </div>
            <div>
              <p className="uppercase tracking-wider text-zinc-500">Role</p>
              <span className="mt-1 inline-block rounded-full border border-brand/35 bg-brand/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase text-orange-300">
                {user?.role}
              </span>
            </div>
            <div>
              <p className="uppercase tracking-wider text-zinc-500">Created</p>
              <p className="mt-1 text-zinc-200">{createdDate}</p>
            </div>
          </div>
        </TiltCard>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {/* Edit Profile */}
          <form
            onSubmit={handleProfileSubmit}
            noValidate
            className="space-y-4 rounded-2xl border border-zinc-800/90 bg-surface p-6"
          >
            <h2 className="flex items-center gap-2 text-lg font-bold text-white">
              <User className="h-4 w-4 text-brand" />
              <span>Profile Details</span>
            </h2>

            <div>
              <label htmlFor="acc-fname" className="mb-1.5 block text-xs font-medium text-zinc-300">
                First Name
              </label>
              <input
                id="acc-fname"
                type="text"
                required
                value={profileForm.f_name}
                onChange={(e) => setProfileForm((p) => ({ ...p, f_name: e.target.value }))}
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label htmlFor="acc-lname" className="mb-1.5 block text-xs font-medium text-zinc-300">
                Last Name
              </label>
              <input
                id="acc-lname"
                type="text"
                required
                value={profileForm.l_name}
                onChange={(e) => setProfileForm((p) => ({ ...p, l_name: e.target.value }))}
                className={INPUT_CLASS}
              />
            </div>

            {profileMsg.text && (
              <p
                role="status"
                className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs ${
                  profileMsg.type === 'success'
                    ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
                    : 'border-rose-500/35 bg-rose-500/10 text-rose-300'
                }`}
              >
                {profileMsg.type === 'success' && <Check className="h-3.5 w-3.5" />}
                <span>{profileMsg.text}</span>
              </p>
            )}

            <button
              type="submit"
              disabled={savingProfile}
              className="w-full rounded-xl bg-brand py-2.5 text-sm font-semibold text-white shadow-md shadow-brand/25 transition hover:bg-brand-bright disabled:opacity-60"
            >
              {savingProfile ? 'Saving...' : 'Save Profile'}
            </button>
          </form>

          {/* Change Password */}
          <form
            onSubmit={handlePasswordSubmit}
            noValidate
            className="space-y-4 rounded-2xl border border-zinc-800/90 bg-surface p-6"
          >
            <h2 className="flex items-center gap-2 text-lg font-bold text-white">
              <KeyRound className="h-4 w-4 text-brand" />
              <span>Change Password</span>
            </h2>

            <div>
              <label htmlFor="acc-curpwd" className="mb-1.5 block text-xs font-medium text-zinc-300">
                Current Password
              </label>
              <PasswordInput
                id="acc-curpwd"
                required
                value={pwdForm.currentPassword}
                onChange={(e) => setPwdForm((p) => ({ ...p, currentPassword: e.target.value }))}
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label htmlFor="acc-newpwd" className="mb-1.5 block text-xs font-medium text-zinc-300">
                New Password (min 8 characters)
              </label>
              <PasswordInput
                id="acc-newpwd"
                required
                minLength={8}
                value={pwdForm.newPassword}
                onChange={(e) => setPwdForm((p) => ({ ...p, newPassword: e.target.value }))}
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label htmlFor="acc-confpwd" className="mb-1.5 block text-xs font-medium text-zinc-300">
                Confirm New Password
              </label>
              <PasswordInput
                id="acc-confpwd"
                required
                minLength={8}
                value={pwdForm.confirmPassword}
                onChange={(e) => setPwdForm((p) => ({ ...p, confirmPassword: e.target.value }))}
                className={INPUT_CLASS}
              />
            </div>

            {pwdMsg.text && (
              <p
                role="status"
                className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs ${
                  pwdMsg.type === 'success'
                    ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
                    : 'border-rose-500/35 bg-rose-500/10 text-rose-300'
                }`}
              >
                {pwdMsg.type === 'success' && <Check className="h-3.5 w-3.5" />}
                <span>{pwdMsg.text}</span>
              </p>
            )}

            <button
              type="submit"
              disabled={savingPwd}
              className="w-full rounded-xl border border-brand/50 bg-brand/15 py-2.5 text-sm font-semibold text-orange-300 transition hover:bg-brand hover:text-white disabled:opacity-60"
            >
              {savingPwd ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}
