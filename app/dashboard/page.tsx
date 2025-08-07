/**
 * @fileoverview Dashboard page component with user information display
 * @author Auth Dashboard App
 * @version 1.0.0
 * @description Protected dashboard page that displays user information and provides logout functionality
 */

'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Button from '@/components/ui/Button';
import styles from './page.module.scss';

/**
 * Dashboard page component
 * 
 * Features:
 * - Protected route (redirects to /auth if not authenticated)
 * - Displays user information from API
 * - Profile picture display with hover effects
 * - Logout functionality
 * - Responsive grid layout
 * - Loading states during authentication check
 * 
 * @returns JSX.Element - Rendered dashboard page or null if redirecting
 */
export default function DashboardPage() {
  const router = useRouter();
  const { user, logout, isLoading } = useAuth();

  /**
   * Redirect to authentication page if user is not authenticated
   */
  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/auth');
    }
  }, [user, isLoading, router]);

  /**
   * Handle logout action
   * 
   * Clears user data and redirects to authentication page
   */
  const handleLogout = () => {
    logout();
    router.push('/auth');
  };

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>در حال بارگذاری...</p>
        </div>
      </div>
    );
  }

  // Return null if not authenticated (will redirect)
  if (!user) {
    return null;
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.welcome}>
          <h1 className={styles.title}>خوش آمدید به داشبورد</h1>
          <p className={styles.subtitle}>
            سلام، {user.name.first} {user.name.last}!
          </p>
        </div>
        <Button onClick={handleLogout} variant="secondary" size="sm">
          خروج
        </Button>
      </div>

      <div className={styles.content}>
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>اطلاعات کاربر</h2>
          <div className={styles.userInfo}>
            <div className={styles.infoRow}>
              <span className={styles.label}>نام:</span>
              <span className={styles.value}>
                {user.name.title} {user.name.first} {user.name.last}
              </span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.label}>ایمیل:</span>
              <span className={styles.value}>{user.email}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.label}>تلفن:</span>
              <span className={styles.value}>{user.phone}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.label}>موقعیت:</span>
              <span className={styles.value}>
                {user.location.city}، {user.location.country}
              </span>
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <h2 className={styles.cardTitle}>عکس پروفایل</h2>
          <div className={styles.avatar}>
            <img 
              src={user.picture.large} 
              alt={`${user.name.first} ${user.name.last}`}
              className={styles.avatarImage}
            />
          </div>
        </div>
      </div>
    </div>
  );
} 