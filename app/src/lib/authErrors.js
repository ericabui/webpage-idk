// Turns the messages Supabase sends back into plain words for the page.
export function friendlyAuthError(error) {
  const message = (error?.message ?? '').toLowerCase()

  if (message.includes('invalid login credentials')) {
    return "That email and password don't match. Check them and try again."
  }
  if (message.includes('already registered') || message.includes('already exists')) {
    return 'An account with this email already exists. Try signing in instead.'
  }
  if (message.includes('password should be at least')) {
    return 'Your password needs at least 6 characters.'
  }
  if (message.includes('email not confirmed')) {
    return 'Please confirm your email first. Look for the email we sent you and click the link in it.'
  }
  if (message.includes('for security purposes')) {
    return 'That was a few tries too quickly. Please wait a minute and try again.'
  }
  if (message.includes('unable to validate email')) {
    return "That email address doesn't look right. Check it and try again."
  }
  if (message.includes('rate limit') || message.includes('too many')) {
    return 'Too many tries just now. Please wait a minute and try again.'
  }
  return 'Something went wrong. Please try again.'
}
