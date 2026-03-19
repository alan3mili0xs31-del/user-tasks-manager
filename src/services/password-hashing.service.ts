import bcrypt from 'bcrypt';

export class PasswordHasher {
  /**
   * Hashes a password using 10 round of salt.
   * @param password
   * @returns Password hashed.
   */
  async hash(password: string) {
    return bcrypt.hash(password, 10);
  }

  /**
   * Verifies if password and hash matches.
   * @param password
   * @param hash
   * @returns True if both matches and false if not.
   */
  async verify(password: string, hash: string) {
    return bcrypt.compare(password, hash);
  }
}
