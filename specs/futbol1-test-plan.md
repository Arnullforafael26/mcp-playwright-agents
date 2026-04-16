# Futbol1 Test Plan

## Application Overview

Plan de pruebas de funcionalidad y robustez para https://futbol1.geekqa.net/. La aplicación es una experiencia de explorador de fútbol con sincronización de datos en tiempo real y contenido de votación de equipos Gigantes.

## Test Scenarios

### 1. Exploración y funcionalidad principal

**Seed:** `tests/seed.spec.ts`

#### 1.1. Cargar la página principal y verificar elementos estáticos

**File:** `tests/exploration/load-main-page.spec.ts`

**Steps:**
  1. Navegar a https://futbol1.geekqa.net/
    - expect: La URL debe ser https://futbol1.geekqa.net
    - expect: El título del documento debe ser 'ChampionsLeague Europa'
    - expect: H1 visible con texto 'EliteFootball'
    - expect: Texto visible 'Champions & Libertadores World Explorer'
  2. Validar elementos de estado inicial
    - expect: Se muestra indicador de carga 'SINCRONIZANDO CON EL SERVIDOR...'
    - expect: Se muestra contador de votos (ej. '0 GIGANTES • 0 VOTOS TOTALES' o valores dinámicos)

#### 1.2. Ver flujo de datos tras sincronización

**File:** `tests/exploration/data-sync.spec.ts`

**Steps:**
  1. Esperar hasta que desaparezca el mensaje 'SINCRONIZANDO CON EL SERVIDOR...' (timeout 30s)
    - expect: El estado de carga debe retirarse
    - expect: Debe aparecer lista de Gigantes / equipos / candidatos con al menos un elemento activo
  2. Verificar que las métricas de votos se actualicen
    - expect: El texto de votos debe mostrar número mayor o igual a 0 y cambiar tras evento de datos válido

#### 1.3. Manejo de error de servidor o red

**File:** `tests/exploration/network-error.spec.ts`

**Steps:**
  1. Simular desconexión de red o rechazo de endpoint API usando rutas intermedias
    - expect: Mostrar mensaje de error apropiado o estado fallback persistente
    - expect: No debe caer la app ni quedar bloqueada indefinidamente
  2. Restablecer conexión y recargar
    - expect: La app debe intentar reintentar y llegar a estado sincronizado o reintentar con éxito

#### 1.4. Navegación y controles interactivos de paginación

**File:** `tests/exploration/pagination.spec.ts`

**Steps:**
  1. Identificar botones o controles de paginación en la UI
    - expect: Botones numerados (1, 2, 3) u otros elementos de navigation deben ser visibles
  2. Hacer clic en cada página y verificar el contenido
    - expect: El contenido principal se actualiza al cambiar páginas
    - expect: No se produce salto a blanco o error JS

#### 1.5. Pruebas de responsive y accesibilidad básica

**File:** `tests/exploration/responsive-accessibility.spec.ts`

**Steps:**
  1. Redimensionar viewport a móvil (375x667) y tableta (768x1024)
    - expect: Encabezados y contenido siguen legibles y no se pierde información esencial
    - expect: Botones y enlaces accesibles
  2. Ejecutar scanner de accesibilidad (role/aria, contraste)
    - expect: No deben existir errores críticos de accesibilidad (missing aria, contrast < 4.5)
