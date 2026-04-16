# Sign Up Test Plan

## Application Overview

Explorar la funcionalidad de sign-up en https://testing.geekqa.net/, enfocándose en identificar el formulario de registro, validar campos requeridos, probar envíos válidos e inválidos, y verificar mensajes de error o éxito.

## Test Scenarios

### 1. Sign Up Functionality

**Seed:** `tests/seed.spec.ts`

#### 1.1. Validar campos requeridos

**File:** `tests/exploration/sign-up-required-fields.spec.ts`

**Steps:**
  1. Intentar enviar el formulario sin llenar ningún campo
    - expect: Mostrar mensajes de error para campos vacíos

#### 1.2. Envío inválido - email malformado

**File:** `tests/exploration/sign-up-invalid-email.spec.ts`

**Steps:**
  1. Llenar email con formato inválido y enviar
    - expect: Mostrar mensaje de error 'Invalid email'

#### 1.3. Envío inválido - passwords no coinciden

**File:** `tests/exploration/sign-up-passwords-mismatch.spec.ts`

**Steps:**
  1. Llenar passwords diferentes y enviar
    - expect: Mostrar mensaje de error 'Passwords do not match'

#### 1.4. Envío válido

**File:** `tests/exploration/sign-up-valid.spec.ts`

**Steps:**
  1. Llenar todos los campos válidamente y enviar
    - expect: Mostrar mensaje de éxito 'Registration successful'
