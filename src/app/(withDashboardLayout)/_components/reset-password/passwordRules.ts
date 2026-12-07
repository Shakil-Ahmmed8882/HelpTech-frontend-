export interface PasswordCriteria {
  length: boolean;
  number: boolean;
  uppercase: boolean;
  symbol: boolean;
}

export const getPasswordCriteria = (password: string): PasswordCriteria => ({
  length: password.trim().length >= 6,
  number: /\d/.test(password),
  uppercase: /[A-Z]/.test(password),
  symbol: /[^A-Za-z0-9]/.test(password),
});
