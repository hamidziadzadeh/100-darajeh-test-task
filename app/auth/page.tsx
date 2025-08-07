/**
 * @fileoverview Authentication page component with phone number validation
 * @author Auth Dashboard App
 * @version 1.0.0
 * @description Handles user login with Iranian phone number validation and API integration
 */

'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { useAuth } from '@/contexts/AuthContext';
import { authService } from '@/services/authService';
import { phoneSchema, PhoneFormData } from '@/lib/validation';
import styles from './page.module.scss';

/**
 * Authentication page component
 * 
 * Features:
 * - Phone number validation for Iranian mobile numbers
 * - Real-time form validation using Zod
 * - Loading states during API calls
 * - Error handling for failed requests
 * - Automatic redirect to dashboard on successful login
 * 
 * @returns JSX.Element - Rendered authentication page
 */
export default function AuthPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');

  /**
   * React Hook Form configuration with Zod validation
   */
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PhoneFormData>({
    resolver: zodResolver(phoneSchema),
  });

  /**
   * Form submission handler
   * 
   * Fetches user data from API and redirects to dashboard on success
   * 
   * @param data - Form data containing phone number
   */
  const onSubmit = async (data: PhoneFormData) => {
    setIsLoading(true);
    setError('');

    try {
      const user = await authService.fetchUser();
      login(user);
      router.push('/dashboard');
    } catch (err) {
      setError('خطا در ورود. لطفاً دوباره تلاش کنید.');
      console.error('Login error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h1 className={styles.title}>خوش آمدید</h1>
          <p className={styles.subtitle}>
            لطفاً شماره تلفن خود را وارد کنید
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <Input
            label="شماره تلفن"
            placeholder="09XXXXXXXXX"
            error={errors.phone?.message}
            {...register('phone')}
          />

          {error && <div className={styles.error}>{error}</div>}

          <Button
            type="submit"
            isLoading={isLoading}
            className={styles.submitButton}
          >
            {isLoading ? 'در حال ورود...' : 'ورود'}
          </Button>
        </form>

        <div className={styles.help}>
          <p>شماره موبایل ایرانی معتبر وارد کنید (۱۱ رقم که با "۰۹" شروع شود)</p>
        </div>
      </div>
    </div>
  );
} 