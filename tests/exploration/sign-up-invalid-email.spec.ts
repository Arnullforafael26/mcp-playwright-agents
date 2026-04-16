import { test } from '@playwright/test';
import { SignUpPage } from '../pages/SignUpPage';

test.describe('Sign Up Functionality', () => {
  test('Envío inválido - email malformado', async ({ page }) => {
    const signUpPage = new SignUpPage(page);

    await signUpPage.goto();
    await signUpPage.fillSignUpForm({
      phone: '1234567890',
      email: 'invalidemail',
      username: 'testuser',
      firstName: 'Test',
      lastName: 'User',
      password: 'password123',
    });
    await signUpPage.clickSignUp();

    await signUpPage.verifyErrorMessage('Invalid email');
  });
});