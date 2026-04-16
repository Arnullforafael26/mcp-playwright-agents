import { Page, expect } from '@playwright/test';

export class SignUpPage {
  private page: Page;
  private readonly url = 'https://testing.geekqa.net/public_html/public/index.php/SignUp';

  // Localizadores
  readonly phoneNumberInput = 'input[name="phone_number"]';
  readonly emailInput = 'input[name="newemail"]';
  readonly usernameInput = 'input[name="newusername"]';
  readonly firstNameInput = 'input[name="first_name"]';
  readonly lastNameInput = 'input[name="last_name"]';
  readonly passwordInput = 'input[name="password"]';
  readonly passwordConfirmInput = 'input[name="password_confirmation"]';
  readonly signUpButton = 'button:has-text("Sign Up")';

  constructor(page: Page) {
    this.page = page;
  }

  // Navegación
  async goto() {
    await this.page.goto(this.url);
  }

  // Acciones - Llenar campos individuales
  async fillPhoneNumber(phone: string) {
    await this.page.fill(this.phoneNumberInput, phone);
  }

  async fillEmail(email: string) {
    await this.page.fill(this.emailInput, email);
  }

  async fillUsername(username: string) {
    await this.page.fill(this.usernameInput, username);
  }

  async fillFirstName(firstName: string) {
    await this.page.fill(this.firstNameInput, firstName);
  }

  async fillLastName(lastName: string) {
    await this.page.fill(this.lastNameInput, lastName);
  }

  async fillPassword(password: string) {
    await this.page.fill(this.passwordInput, password);
  }

  async fillPasswordConfirmation(password: string) {
    await this.page.fill(this.passwordConfirmInput, password);
  }

  async clickSignUp() {
    await this.page.getByRole('button', { name: 'Sign Up' }).click();
  }

  // Método helper para llenar múltiples campos
  async fillSignUpForm(data: {
    phone: string;
    email: string;
    username: string;
    firstName: string;
    lastName: string;
    password: string;
    passwordConfirmation?: string;
  }) {
    await this.fillPhoneNumber(data.phone);
    await this.fillEmail(data.email);
    await this.fillUsername(data.username);
    await this.fillFirstName(data.firstName);
    await this.fillLastName(data.lastName);
    await this.fillPassword(data.password);
    await this.fillPasswordConfirmation(data.passwordConfirmation || data.password);
  }

  // Verificaciones
  async verifyRegistrationSuccess() {
    await expect(this.page).toHaveURL(/.*public_html\/public\/index\.php/);
    await expect(this.page.getByText('My Account')).toBeVisible();
  }

  async verifyErrorMessage(message: string) {
    await expect(this.page.locator(`text=${message}`)).toBeVisible();
  }

  async verifyRequiredFieldError() {
    await expect(this.page.locator('text=This field is required')).toBeVisible();
  }
}
