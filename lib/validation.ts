/**
 * @fileoverview Zod validation schemas for form validation
 * @author Auth Dashboard App
 * @version 1.0.0
 * @description Defines type-safe validation schemas for form inputs
 */

import { z } from 'zod';

/**
 * Phone number validation schema for Iranian mobile numbers
 * 
 * Validates that the phone number:
 * - Is not empty
 * - Is exactly 11 digits
 * - Starts with "09" (Iranian mobile prefix)
 * 
 * @example
 * ```tsx
 * const result = phoneSchema.safeParse({ phone: "09123456789" });
 * if (result.success) {
 *   console.log("Valid phone number");
 * } else {
 *   console.log("Invalid phone number:", result.error.message);
 * }
 * ```
 */
export const phoneSchema = z.object({
  phone: z
    .string()
    .min(1, 'شماره تلفن الزامی است')
    .regex(/^09\d{9}$/, 'شماره تلفن باید ۱۱ رقم باشد و با "۰۹" شروع شود')
});

/**
 * TypeScript type inferred from the phone schema
 * @typedef {z.infer<typeof phoneSchema>} PhoneFormData
 */
export type PhoneFormData = z.infer<typeof phoneSchema>; 