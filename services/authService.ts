/**
 * @fileoverview Authentication service for API interactions
 * @author Auth Dashboard App
 * @version 1.0.0
 * @description Handles user data fetching from external APIs with error handling
 */

import { User, RandomUserResponse } from '@/types/auth';

/**
 * Authentication service object containing API methods
 * @namespace authService
 */
export const authService = {
  /**
   * Fetches user data from the Random User API
   * 
   * Makes a GET request to https://randomuser.me/api/?results=1&nat=us
   * and returns the first user from the response.
   * 
   * @async
   * @returns {Promise<User>} User data object
   * @throws {Error} When API request fails or returns invalid data
   * 
   * @example
   * ```tsx
   * try {
   *   const user = await authService.fetchUser();
   *   console.log('User fetched:', user.name.first);
   * } catch (error) {
   *   console.error('Failed to fetch user:', error.message);
   * }
   * ```
   */
  async fetchUser(): Promise<User> {
    try {
      const response = await fetch('https://randomuser.me/api/?results=1&nat=us');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: RandomUserResponse = await response.json();
      
      if (!data.results || data.results.length === 0) {
        throw new Error('No user data received');
      }
      
      return data.results[0];
    } catch (error) {
      console.error('Error fetching user:', error);
      throw new Error('Failed to fetch user data');
    }
  }
}; 