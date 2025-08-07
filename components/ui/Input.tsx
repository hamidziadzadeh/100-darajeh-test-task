/**
 * @fileoverview Reusable Input component with forwardRef support and accessibility features
 * @author Auth Dashboard App
 * @version 1.0.0
 * @description A flexible input component that supports labels, error states, and RTL layout
 */

import React, { forwardRef } from 'react';
import styles from './Input.module.scss';

/**
 * Props interface for the Input component
 * @interface InputProps
 * @extends React.InputHTMLAttributes<HTMLInputElement>
 */
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Optional label text to display above the input */
  label?: string;
  /** Error message to display below the input */
  error?: string;
  /** Additional CSS classes to apply */
  className?: string;
}

/**
 * Input component with forwardRef support for proper TypeScript integration
 * 
 * @param props - Input component props
 * @param ref - Forwarded ref to the input element
 * @returns JSX.Element - Rendered input component
 * 
 * @example
 * ```tsx
 * <Input
 *   label="شماره تلفن"
 *   placeholder="09XXXXXXXXX"
 *   error={errors.phone?.message}
 *   {...register('phone')}
 * />
 * ```
 */
const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className={`${styles.inputWrapper} ${className}`}>
        {label && (
          <label htmlFor={props.id} className={styles.label}>
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`${styles.input} ${error ? styles.error : ''}`}
          {...props}
        />
        {error && <span className={styles.errorMessage}>{error}</span>}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input; 