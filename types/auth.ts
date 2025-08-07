/**
 * @fileoverview TypeScript interfaces for authentication and user data
 * @author Auth Dashboard App
 * @version 1.0.0
 * @description Defines type-safe interfaces for user data and authentication context
 */

/**
 * User data structure matching the Random User API response
 * @interface User
 */
export interface User {
  /** User's gender (male/female) */
  gender: string;
  /** User's name information */
  name: {
    /** Title (Mr, Mrs, etc.) */
    title: string;
    /** First name */
    first: string;
    /** Last name */
    last: string;
  };
  /** User's location information */
  location: {
    /** Street address */
    street: {
      /** Street number */
      number: number;
      /** Street name */
      name: string;
    };
    /** City name */
    city: string;
    /** State/province */
    state: string;
    /** Country name */
    country: string;
    /** Postal code */
    postcode: string;
    /** Geographic coordinates */
    coordinates: {
      /** Latitude */
      latitude: string;
      /** Longitude */
      longitude: string;
    };
    /** Timezone information */
    timezone: {
      /** Timezone offset */
      offset: string;
      /** Timezone description */
      description: string;
    };
  };
  /** User's email address */
  email: string;
  /** Login credentials (for demo purposes) */
  login: {
    /** Unique user ID */
    uuid: string;
    /** Username */
    username: string;
    /** Password (hashed) */
    password: string;
    /** Salt for password hashing */
    salt: string;
    /** MD5 hash */
    md5: string;
    /** SHA1 hash */
    sha1: string;
    /** SHA256 hash */
    sha256: string;
  };
  /** Date of birth information */
  dob: {
    /** Birth date in ISO format */
    date: string;
    /** Age in years */
    age: number;
  };
  /** Registration information */
  registered: {
    /** Registration date in ISO format */
    date: string;
    /** Years since registration */
    age: number;
  };
  /** Phone number */
  phone: string;
  /** Mobile number */
  cell: string;
  /** National ID information */
  id: {
    /** ID type */
    name: string;
    /** ID value */
    value: string;
  };
  /** Profile picture URLs */
  picture: {
    /** Large profile picture */
    large: string;
    /** Medium profile picture */
    medium: string;
    /** Thumbnail profile picture */
    thumbnail: string;
  };
  /** Nationality */
  nat: string;
}

/**
 * Response structure from the Random User API
 * @interface RandomUserResponse
 */
export interface RandomUserResponse {
  /** Array of user objects */
  results: User[];
  /** API response metadata */
  info: {
    /** API seed value */
    seed: string;
    /** Number of results requested */
    results: number;
    /** Current page number */
    page: number;
    /** API version */
    version: string;
  };
}

/**
 * Authentication context type for React Context
 * @interface AuthContextType
 */
export interface AuthContextType {
  /** Current user data or null if not authenticated */
  user: User | null;
  /** Function to log in a user */
  login: (user: User) => void;
  /** Function to log out the current user */
  logout: () => void;
  /** Whether the authentication state is loading */
  isLoading: boolean;
} 