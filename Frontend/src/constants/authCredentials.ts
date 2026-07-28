/**
 * authCredentials.ts — Valid login credentials for authentication.
 *
 * Why: Centralises all valid username/password pairs in one place.
 *      In a real app this would be a backend API call, but for this
 *      demo we validate against this list.
 */

export interface Credential {
  username: string;
  password: string;
  role: string;
}

export const validCredentials: Credential[] = [
  { username: "admin", password: "123456", role: "Admin" },
  { username: "teacher1", password: "123456", role: "Teacher" },
  { username: "student1", password: "123456", role: "Student" },
  { username: "parent1", password: "123456", role: "Parent" },
  { username: "accountant", password: "123456", role: "Accountant" },
  { username: "librarian", password: "123456", role: "Librarian" },
  { username: "receptionist", password: "123456", role: "Receptionist" },
];

/**
 * Validates credentials against the known list.
 * Returns the matched credential on success, or null on failure.
 */
export function validateCredentials(
  username: string,
  password: string
): Credential | null {
  return (
    validCredentials.find(
      (c) => c.username === username && c.password === password
    ) ?? null
  );
}
