import { test } from '@playwright/test';
import { SignUpPage } from '../pages/SignUpPage';
 
test.describe('Sign Up Functionality', () => {
  test('Envío inválido - passwords no coinciden', async ({ page }) => {       // se crea un objeto conla pagina del test 
    const signUpPage = new SignUpPage(page);

    await signUpPage.goto();
    await signUpPage.fillSignUpForm({
      phone: '1234567890',
      email: `test${Date.now()}@example.com`,        // se llenan los campos del formulario con datos validos excepto el password de confirmacion que es diferente al password
      username: `testuser${Date.now()}`,
      firstName: 'Test',
      lastName: 'User',
      password: 'password123',
      passwordConfirmation: 'password124',
    });
    await signUpPage.clickSignUp();                 // se hace cipk en el boton de sign up

    await signUpPage.verifyErrorMessage('Passwords do not match');     // se verifica que se muestre el mensaje de error correspondiente a passwords que no coinciden
  });
});