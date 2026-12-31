# CyberPulseUY — Guía de publicación

Este documento describe el procedimiento para crear, verificar y
publicar contenido en el observatorio de ciberseguridad CyberPulseUY.

## 1. Principios editoriales

Toda publicación debe procurar cumplir los siguientes principios:

- Veracidad de la información.
- Trazabilidad de las fuentes.
- Neutralidad y objetividad.
- Separación entre hechos confirmados e hipótesis.
- Respeto por la privacidad de las personas afectadas.
- Actualización de información cuando existan nuevas evidencias.

No publicar credenciales, datos personales expuestos ni información
sensible que pueda perjudicar a terceros.

## 2. Categorías disponibles

| Categoría | Identificador | Prefijo | Plantilla |
|---|---|---|---|
| Incidentes | incidents | INC | incident.json |
| Herramientas | tools | TOOL | tool.json |
| Noticias | news | NEWS | news.json |
| Análisis | analysis | ANA | analysis.json |
| Prevención | prevention | PREV | prevention.json |

## 3. Estructura de archivos

Cada publicación se almacena en un archivo JSON independiente.

```text
src/data/publications/
├── incidents/
├── tools/
├── news/
├── analysis/
└── prevention/
```

Las plantillas se encuentran en la carpeta `templates/`.

El sistema detecta automáticamente los archivos JSON ubicados
dentro de las carpetas de categorías.

## 4. Convención de identificadores

Formato recomendado:

```text
PREFIJO-AAAA-NNN
```

Ejemplos:

```text
INC-2026-001
TOOL-2026-001
NEWS-2026-001
ANA-2026-001
PREV-2026-001
```

Reglas:

- Cada identificador debe ser único.
- El nombre del archivo debe coincidir con el identificador.
- La numeración es independiente por categoría y año.
- Los identificadores publicados deben permanecer estables.
- No reutilizar identificadores de publicaciones eliminadas.

## 5. Crear una publicación

Crear una rama de trabajo desde una versión actualizada de main.

```powershell
git switch main
git pull --ff-only origin main
git switch -c content/inc-2026-002
```

Comprobar que el identificador elegido esté disponible.

Ejemplo para crear un incidente:

```powershell
New-Item -ItemType Directory -Force -Path .\src\data\publications\incidents
```

```powershell
Copy-Item .\templates\incident.json .\src\data\publications\incidents\INC-2026-002.json -Confirm
```

Completar el archivo generado conservando la estructura de la
plantilla.

## 6. Campos generales

| Campo | Tipo | Obligatorio |
|---|---|---|
| id | string | Sí |
| title | string | Sí |
| category | string | Sí |
| date | string | Sí |
| summary | string | Sí |
| content | string | No |
| tags | array | Sí |
| recommendations | array | Según categoría |
| sources | array | Según categoría |
| relatedPublications | array | No |

Las fechas deben utilizar el formato `YYYY-MM-DD`.

En incidentes, el campo `date` representa la fecha del último
comunicado analizado.

Las publicaciones se ordenan automáticamente de más reciente
a más antigua según este campo.

## 7. Clasificación de gravedad

CyberPulseUY utiliza una clasificación editorial de gravedad.

| Identificador | Nivel | Criterio orientativo |
|---|---|---|
| critical | Crítica | Consecuencias graves o generalizadas, especialmente sobre servicios esenciales. |
| high | Alta | Impacto considerable sobre información sensible, organizaciones o usuarios. |
| medium | Media | Afectación relevante de alcance limitado. |
| low | Baja | Afectación menor y de alcance reducido. |
| unassessed | Sin evaluar | Evidencia insuficiente para determinar la gravedad. |

Estos criterios son orientativos y están sujetos a revisión.

La clasificación debe considerar:

- Sensibilidad de la información.
- Alcance de la afectación.
- Cantidad de personas potencialmente afectadas.
- Consecuencias operativas.
- Duración del incidente.
- Evidencia disponible.

La cantidad de afectados por sí sola no determina la gravedad.

Toda gravedad asignada requiere una justificación.

Ejemplo:

```json
"severity": {
  "level": "unassessed",
  "justification": "La información pública disponible no permite determinar la gravedad.",
  "assessedBy": "CyberPulseUY"
}
```

La evaluación editorial debe distinguirse de cualquier clasificación
oficial realizada por organismos o entidades involucradas.

## 8. Análisis de impacto CIA

Se evalúan tres dimensiones de seguridad de la información.

| Campo | Dimensión |
|---|---|
| confidentiality | Confidencialidad |
| integrity | Integridad |
| availability | Disponibilidad |

Estados disponibles:

| Identificador | Significado |
|---|---|
| confirmed | Afectación confirmada |
| potential | Afectación potencial |
| noImpactReported | Sin afectación reportada |
| unknown | Evidencia insuficiente |

Los estados distintos de `unknown` requieren una descripción.

La ausencia de evidencia no implica que una afectación haya sido
descartada.

## 9. Personas potencialmente afectadas

El campo `potentiallyAffectedUsersMax` representa el límite superior
de personas potencialmente afectadas según la información disponible.

Ejemplos:

- `null` indica que la cantidad es desconocida.
- `0` indica que existe evidencia que respalda una cantidad de cero.
- `163` indica un máximo potencial de 163 personas.

No utilizar cantidades potenciales como cifras confirmadas.

## 10. Cronología

Registrar acontecimientos relevantes con fechas y descripciones
verificables.

```json
"timeline": [
  {
    "date": "2026-05-15",
    "description": "La organización publica un comunicado oficial."
  }
]
```

Distinguir entre la fecha del incidente, su detección y su
comunicación pública.

Cuando no existan acontecimientos documentados, utilizar un
array vacío.

## 11. Hechos confirmados e información no confirmada

Utilizar `confirmedFacts` para información respaldada por evidencia.

Utilizar `unconfirmedInformation` para aspectos pendientes de
confirmación.

No atribuir responsabilidades, técnicas de ataque o filtraciones
sin evidencia suficiente.

## 12. Fuentes consultadas

Todo incidente debe incluir al menos una fuente.

Se recomienda priorizar:

1. Comunicados oficiales.
2. Organismos públicos y autoridades competentes.
3. Informes técnicos verificables.
4. Medios periodísticos confiables.

Ejemplo ilustrativo:

```json
"sources": [
  {
    "name": "Comunicado oficial",
    "date": "2026-05-15",
    "url": "https://example.com/comunicado"
  }
]
```

El nombre y la URL son obligatorios.

La fecha puede omitirse cuando la fuente no la indique.

El validador comprueba el formato de los enlaces. La revisión
editorial debe verificar su disponibilidad, procedencia y contenido.

## 13. Recomendaciones

Las recomendaciones deben ser pertinentes, comprensibles y
proporcionales al riesgo identificado.

```json
"recommendations": [
  "Revisar periódicamente los permisos de acceso.",
  "Mantener actualizados los sistemas."
]
```

Distinguir las recomendaciones destinadas a organizaciones de
aquellas dirigidas a usuarios particulares.

## 14. Validaciones y pruebas

Antes de publicar, ejecutar desde la raíz del proyecto:

```powershell
npm.cmd run validate
npm.cmd run lint
npm.cmd run test
npm.cmd run build
```

| Comando | Función |
|---|---|
| npm.cmd run validate | Verificar los datos |
| npm.cmd run lint | Analizar el código |
| npm.cmd run test | Ejecutar las pruebas automatizadas |
| npm.cmd run build | Validar y compilar el proyecto |
| npm.cmd run dev | Iniciar el servidor local |
| npm.cmd run preview | Previsualizar la compilación |

Las validaciones generales se aplican a todas las categorías.

Actualmente los incidentes cuentan con validaciones adicionales
y componentes de detalle específicos.

Las otras categorías disponen de plantillas iniciales y requieren
desarrollo adicional para representar todos sus campos específicos.

## 15. Revisión visual

Antes de publicar, comprobar:

- [ ] El título y resumen son correctos.
- [ ] La categoría corresponde al contenido.
- [ ] La publicación aparece en el orden esperado.
- [ ] El enlace al detalle funciona.
- [ ] Las fechas son correctas.
- [ ] Las fuentes son accesibles.
- [ ] La gravedad está justificada cuando corresponde.
- [ ] La visualización en dispositivos móviles es adecuada.
- [ ] No existen errores en la consola.
- [ ] No se incluyen datos sensibles ni contenido ficticio.

## 16. Publicación mediante Git

Revisar los cambios:

```powershell
git status
```

Preparar exclusivamente los archivos correspondientes a la
publicación.

```powershell
git add .\src\data\publications\incidents\INC-2026-002.json
git diff --staged
```

Guardar los cambios:

```powershell
git commit -m "content: add incident INC-2026-002"
```

Subir la rama correspondiente:

```powershell
git push -u origin content/inc-2026-002
```

Crear un Pull Request hacia main y revisar las comprobaciones
automatizadas antes de integrarlo.

Una vez integrado, comprobar el despliegue en GitHub Actions
y revisar la publicación en el sitio público.

## 17. Actualizar publicaciones existentes

Cuando aparezca información nueva:

- Conservar el identificador original.
- Incorporar las nuevas fuentes.
- Actualizar la cronología cuando corresponda.
- Revisar el análisis de impacto.
- Reevaluar la gravedad si existe nueva evidencia.
- Actualizar la fecha según el criterio editorial de la categoría.
- Ejecutar nuevamente todas las verificaciones.

## 18. Mantenimiento del documento

Este manual debe actualizarse cuando se incorporen nuevas
categorías, campos, validaciones o procedimientos editoriales.