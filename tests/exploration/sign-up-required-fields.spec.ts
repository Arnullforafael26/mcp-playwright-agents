import { test } from '@playwright/test';
import { SignUpPage } from '../pages/SignUpPage';

test.describe('Sign Up Functionality', () => {
  test('Validar campos requeridos', async ({ page }) => {
    const signUpPage = new SignUpPage(page);

    await signUpPage.goto();
    // No llenar ningún campo, solo hacer click en Sign Up
    await signUpPage.clickSignUp();

    await signUpPage.verifyRequiredFieldError();
  });
});