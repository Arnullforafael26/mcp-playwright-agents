import { test } from '@playwright/test';
import { SignUpPage } from '../pages/SignUpPage';

test.describe('Sign Up Functionality', () => {
  test('Envío válido', async ({ page }) => {
    const signUpPage = new SignUpPage(page);

    // Arrange
    await signUpPage.goto();
    const uniqueSuffix = Date.now();

    // Act
    await signUpPage.fillSignUpForm({
      phone: '1234567890',
      email: `test${uniqueSuffix}@example.com`,
      username: `testuser${uniqueSuffix}`,
      firstName: 'Test',
      lastName: 'User',
      password: 'password123',
    });
    await signUpPage.clickSignUp();

    // Assert
    await signUpPage.verifyRegistrationSuccess();
  });
});
