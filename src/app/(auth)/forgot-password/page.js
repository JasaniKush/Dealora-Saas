'use client';

import { useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import Link from 'next/link';
import styles from '@/app/(auth)/login/Login.module.css';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const supabase = createClient();

  const handleReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/settings/password`,
      });

      if (resetError) {
        setError(resetError.message);
        setLoading(false);
        return;
      }

      setMessage('Password reset link sent! Please check your email inbox.');
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.authWrapper}>
      <div className={styles.authCard}>
        <div className={styles.header}>
          <Link href="/login" className={styles.logo}>
            <img src="/logo.png" alt="Dealora" width="48" height="48" />
          </Link>
          <h1>Reset Password</h1>
          <p>Enter your email and we'll send you a link to reset your password.</p>
        </div>

        {error && <div className={styles.errorAlert}>{error}</div>}
        {message && <div style={{ 
          padding: '12px', 
          backgroundColor: '#dcfce7', 
          color: '#166534', 
          borderRadius: '8px', 
          marginBottom: '20px',
          fontSize: '0.9rem',
          textAlign: 'center'
        }}>{message}</div>}

        {!message && (
          <form className={styles.form} onSubmit={handleReset}>
            <div className={styles.inputGroup}>
              <label htmlFor="email">Email Address</label>
              <input 
                type="email" 
                id="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@agency.com" 
                required 
              />
            </div>

            <button type="submit" className={styles.submitBtn} disabled={loading}>
              {loading ? 'Sending link...' : 'Send Reset Link →'}
            </button>
          </form>
        )}

        <div className={styles.footer}>
          Remember your password? <Link href="/login">Back to sign in</Link>
        </div>
      </div>
    </div>
  );
}
