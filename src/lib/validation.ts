// Simple checks for form input. They catch obvious mistakes only.
// Once a form is connected to a real destination, the server must validate again,
// because anyone can bypass the browser.

export const isBlank = (value: string): boolean => value.trim() === ''

export const isEmail = (value: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
