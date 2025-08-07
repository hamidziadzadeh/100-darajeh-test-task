/**
 * @fileoverview Reusable Button component with multiple variants and loading states
 * @author Auth Dashboard App
 * @version 1.0.0
 * @description A flexible button component that supports different variants, sizes, and loading states
 */

import React, { forwardRef } from 'react';
import styles from './Button.module.scss';

/**
 * Props interface for the Button component
 * @interface ButtonProps
 * @extends React.ButtonHTMLAttributes<HTMLButtonElement>
 */
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button variant - primary or secondary */
  variant?: 'primary' | 'secondary';
  /** Button size - small, medium, or large */
  size?: 'sm' | 'md' | 'lg';
  /** Whether to show loading spinner */
  isLoading?: boolean;
  /** Button content */
  children: React.ReactNode;
}

/**
 * Button component with forwardRef support and multiple variants
 * 
 * @param props - Button component props
 * @param ref - Forwarded ref to the button element
 * @returns JSX.Element - Rendered button component
 * 
 * @example
 * ```tsx
 * <Button
 *   variant="primary"
 *   size="md"
 *   isLoading={isLoading}
 *   onClick={handleClick}
 * >
 *   ورود
 * </Button>
 * ```
 */
const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    variant = 'primary', 
    size = 'md', 
    isLoading = false, 
    children, 
    className = '', 
    disabled,
    ...props 
  }, ref) => {
    return (
      <button
        ref={ref}
        className={`${styles.button} ${styles[variant]} ${styles[size]} ${className}`}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && (
          <div className={styles.spinner}>
            <div className={styles.spinnerInner}></div>
          </div>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button; 