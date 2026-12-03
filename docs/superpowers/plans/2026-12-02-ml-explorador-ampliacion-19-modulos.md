# Plan de implementación para ampliar el explorador de ML a 19 módulos

**Estado:** implementación completada en rama aislada; revisión técnica lista. Publicación no autorizada.
**Fecha:** 2 de diciembre de 2026, America/Bogota.
**Base inspeccionada:** versión publicada `c3222be`, posterior a `154d72e`.
**Objetivo:** incorporar Isolation Forest y mezclas gaussianas, y ampliar Regresión lineal, DBSCAN y Gradient Boosting dentro del explorador existente. Conservar sus ocho pestañas, simulaciones, glosario, ejercicios ejecutables y enlaces.

La ampliación debe enseñar cinco diferencias: regularizar coeficientes, aislar anomalías, asignar pertenencias probabilísticas, agrupar con densidades distintas y entrenar boosting con histogramas. El resultado será un explorador de **19 módulos principales**, con variantes dentro de tres módulos existentes. No se creará otro piloto ni una aplicación paralela.

## 1. Alcance y decisiones principales

| Incorporación | Ubicación | Resultado visible |
|---|---|---|
| Ridge, Lasso y Elastic Net | Regresión lineal | Comparación con mínimos cuadrados, coeficientes y error de validación |
| Isolation Forest | Nuevo módulo no supervisado | Aislamiento de observaciones y separación entre puntuación y alarma |
| Gaussian Mixture Models, GMM | Nuevo módulo no supervisado | Componentes gaussianos y pertenencias probabilísticas mediante EM |
| HDBSCAN | Variante de DBSCAN | Comparación de agrupaciones con densidades distintas |
| Gradient Boosting por histogramas | Variante de Gradient Boosting | Agrupación de valores en intervalos y comparación con boosting clásico |

Decisiones de alcance:

- Mantener exactamente ocho pestañas. Las variantes se eligen mediante un selector compacto, sin otra fila de pestañas.
- Mantener los cuatro grupos del menú. Isolation Forest se presenta como detección de anomalías dentro de No supervisado; GMM como agrupamiento y estimación de densidad.
- Conservar las variantes originales como predeterminadas. Los enlaces existentes siguen mostrando el comportamiento conocido.
- Nuevos slugs: `isolation-forest` y `gaussian-mixture`. No añadir slugs independientes para Ridge, Lasso, Elastic Net, HDBSCAN o histogramas.
- Reutilizar React, SVG, KaTeX, Vitest y Pyodide. No introducir backend, otra biblioteca de gráficos ni paquetes Python nuevos como requisito de esta ampliación.
- Usar `sklearn.cluster.HDBSCAN`, no el paquete externo `hdbscan`. Usar `HistGradientBoostingClassifier/Regressor`, no agregar XGBoost, LightGBM o CatBoost en esta entrega.
- Los dos módulos nuevos tendrán simulación propia. Las ampliaciones combinan controles reales, comparaciones y ejercicios; no necesitan replicar en TypeScript todas las bibliotecas de Python.
- No añadir cuentas, analítica de estudiantes, almacenamiento de datos personales ni progreso persistente.

Se dejan para otra ampliación UMAP, t-SNE, procesos gaussianos, modelos de series temporales y aprendizaje por refuerzo. Tampoco se amplía aquí la revisión completa de los otros 14 módulos, salvo correcciones necesarias de enlaces, pruebas o conceptos afectados.

## 2. Base técnica y riesgos ya identificados

La versión inspeccionada dispone de carga por algoritmo en `registry.ts`, un contrato `AlgorithmModule`, ocho pestañas comunes, `OvaFrame`, reproducción compartida con `useAutoLoop`, glosario modal y un ejecutor Python en un worker. Los ejercicios alimentan también los notebooks individuales y el conjunto.

El runtime declarado es Pyodide 0.27.7 con scikit-learn 1.6.1. El ejecutor limita una ejecución a 15 segundos. El plan usa documentación de scikit-learn 1.6 cuando corresponde: que una opción exista en la documentación actual no demuestra que esté disponible en el runtime del explorador.

La copia de trabajo original tiene cambios locales y una base anterior a la publicada. **La implementación debe comenzar desde `origin/main` actualizado en una copia o worktree limpio**, no copiando el árbol local completo. Revisar primero si hay commits posteriores a `c3222be`; conservarlos y volver a evaluar los solapamientos.

### Línea base reproducida el 2 de diciembre de 2026

La rama aislada parte del `origin/main` publicado en `c3222be`. En esa versión limpia, la suite registró **126 fallos y 625 pruebas aprobadas (751 en total)** en 68 archivos. La revisión mostró que esa base remota no incluía varias mejoras locales recientes del explorador. Se integraron esas mejoras desde un parche selectivo de los archivos ML, sin copiar el resto del árbol de trabajo ni sus páginas ajenas.

Con esa integración, TypeScript y `git diff --check` pasan; la suite registró inicialmente **40 fallos y 1290 aprobadas (1330 en total)**. En la implementación se corrigieron cifras obsoletas de árbol/bosque/boosting, faltas de glosario, puntuación colgante, normalización innecesaria de URL y una OVA que no mostraba los cortes de Isolation Forest. Se actualizaron los tests que aún esperaban la navegación y las visualizaciones antiguas, sin deshabilitarlos ni relajar sus comprobaciones. La corrida completa final pasa: **74 archivos y 1389 pruebas aprobadas**. También se corrigieron temporizadores que seguían activos al mostrar el resultado en Naive Bayes y se incorporó la barra de reproducción común en esa OVA.

`python3` no tiene `scikit-learn` instalado en este entorno y no se instaló software adicional. Sí se ejecutaron los **19 ejercicios** en el runtime objetivo Pyodide 0.27.7 / scikit-learn 1.6.1; las salidas coinciden exactamente con sus archivos esperados. La implementación HDBSCAN usa resultados de referencia precomputados para evitar instalar paquetes Python externos en el navegador.

En la versión anterior a la última publicación se habían reportado 28 fallos:

| Deuda | Casos | Tratamiento previsto |
|---|---:|---|
| Transformer y agrupamiento jerárquico | 10 | Revisar expectativas frente a reproducción por etapas; comprobar resultado final y estado intermedio por separado |
| Integración que busca OVAs en una pestaña antigua | 5 | Usar la ubicación declarada por el módulo y mantener comprobaciones específicas de interacción |
| Puntuación alrededor de fichas y fórmulas | 9 | Corregir presentación y JSX donde corresponda, conservando el criterio editorial |
| Cifras antiguas de ejercicios de árbol y bosque | 4 | Contrastar código y salidas reales; actualizar expectativas y textos inconsistentes |

No se deshabilitarán pruebas ni se sustituirán todas por comprobaciones de que “algo se renderiza”. Si una prueba descubre un defecto real, se corregirá el defecto. Los ocho casos de enlaces de glosario detectados durante el último despliegue ya se corrigieron y no forman parte de estos 28.

**Salida de esta etapa:** tipos y suite completa aprobados, o un impedimento concreto documentado que se resuelva antes de declarar terminada la ampliación. El número final de pruebas podrá variar; el criterio es cubrir el comportamiento, no conservar una cifra histórica.

## 3. Contrato pedagógico y organización de la información

Cada incorporación sigue una secuencia breve: **pregunta → predicción del lector → acción → resultado observable → explicación → límite**. La actividad termina con una pregunta de comprobación y una respuesta plegada explicada; no necesita puntuación ni seguimiento.

| Pestaña | Responsabilidad | Evitar |
|---|---|---|
| Tipo | Entrada, salida, tarea, ajustes principales y OVA | Empezar con una fórmula o esconder todos los ajustes |
| Mejor caso de uso | Un escenario concreto y una referencia con la que comparar | Presentar un ganador universal |
| Fórmula / lógica | Ejemplo numérico pequeño y luego formalización | Repetir toda la explicación de Tipo |
| Supuestos | Condiciones y comprobaciones sobre los datos | Confundir decisiones de implementación con supuestos estadísticos |
| Pros | Ventajas condicionadas y verificables | Listas de adjetivos sin contexto |
| Contras | Qué falla, cómo reconocerlo y qué revisar | Repetir las alternativas de la siguiente pestaña |
| Cuándo no usarlo | Condición para cambiar y alternativas con motivo | Prohibiciones absolutas por tamaño de muestra |
| Ejemplo real | Python editable, evaluación, salida y notebook | Cifras decorativas o medidas de entrenamiento presentadas como generalización |

Pautas de redacción y condensación:

- Explicación esencial de una a tres ideas por bloque. Objetivo editorial orientativo: 80–150 palabras por pestaña, salvo Tipo y Ejemplo real cuando los ajustes lo requieran.
- El lector debe poder seguir el argumento sin abrir el glosario. Explicar con palabras sencillas y enlazar el término técnico pertinente.
- Máximo tres fichas por párrafo o elemento de lista. Comprobar espacios, puntuación y correspondencia conceptual de cada clave.
- Distinguir siempre datos, hiperparámetros, parámetros aprendidos, umbral posterior y controles de reproducción.
- Separar elección con validación de evaluación final. Una gráfica que el lector consulta repetidamente al ajustar es validación o demostración, no una prueba independiente.
- Identificar datos sintéticos, simplificaciones y resultados precalculados junto a la actividad correspondiente.
- Reutilizar el resumen plegado y las alternativas justificadas. No introducir tarjetas que repitan literalmente el contenido de la pestaña.

## 4. Navegación y arquitectura de las variantes

### 4.1 Enlaces y estado

Se conserva `alg`, `tab` y `fullscreen`. Se añade `variant` opcional únicamente para los tres módulos ampliados.

| Módulo | Variantes válidas | Predeterminada |
|---|---|---|
| `linear-regression` | `ols`, `ridge`, `lasso`, `elastic-net` | `ols` |
| `dbscan` | `dbscan`, `hdbscan` | `dbscan` |
| `gradient-boosting` | `classic`, `histogram` | `classic` |

Ejemplo: `#/articles/algoritmos-ml-explorador?alg=linear-regression&tab=type&variant=ridge&fullscreen=1`.

- Un enlace sin variante conserva el comportamiento actual; se puede omitir la variante predeterminada al generar enlaces.
- Una variante desconocida o de otro algoritmo se normaliza a la predeterminada.
- Al cambiar de algoritmo se elimina la variante anterior; al cambiar de pestaña se conserva.
- Una alternativa puede indicar una variante de destino mediante un campo opcional validado. Así, un enlace a HDBSCAN abre esa comparación, en lugar de devolver silenciosamente a DBSCAN clásico. Los enlaces actuales que solo tienen `slug` conservan su comportamiento.
- Atrás/adelante del navegador restaura algoritmo, pestaña y variante.
- Los parámetros numéricos y el punto inspeccionado quedan en estado local durante esta entrega; no se promete reproducirlos desde la URL.
- Cambiar parámetros no genera entradas en el historial. Cambiar de variante sí representa una navegación deliberada.

### 4.2 Reutilización de componentes

La interfaz selecciona una variante y resuelve su contenido; no contiene lógica matemática ni condicionales extensos por algoritmo.

- Añadir descriptores ligeros de variantes a los metadatos del registro, para validar la URL sin cargar todos los módulos.
- Extender `AlgorithmModule` con overrides opcionales por variante para `row`, `tabs` y `Ova`. Resolverlos mediante una función pura que conserve el contenido común.
- Resolver también el resumen y la ubicación efectiva de la OVA desde la misma selección. En los dos módulos nuevos declarar `ovaTab: 'type'` y comenzar con reproducción manual; conservar la configuración de reproducción de los módulos existentes.
- Los overrides de una pestaña se definen de forma explícita; no concatenar automáticamente párrafos que podrían contradecirse.
- Mantener el orden relativo de los módulos existentes. Dentro de No supervisado, ubicar GMM junto a K-Means e Isolation Forest después de DBSCAN; el generador de notebooks debe seguir ese orden.
- Añadir `AlgorithmVariantSelector.tsx`, con nombre accesible, estado seleccionado y funcionamiento por teclado. En móvil puede usar un `<select>` nativo.
- Mantener un ejercicio Python principal por módulo ampliado, que compare sus variantes. Esto conserva `PythonExercise`, el notebook por slug y el contrato actual del ejecutor.
- Extender `AlgorithmMeta` con una indicación opcional de tarea para la figura introductoria. Isolation Forest debe mostrar aislamiento/anomalías: la figura genérica de “buscar grupos” sería incorrecta. Los módulos existentes conservan su figura por defecto.
- Permitir una leyenda explícita opcional en `OvaFrame`, conservando el mapa actual como fallback. Las nuevas actividades no deben depender de que un título coincida exactamente con una clave de leyenda.
- Extraer componentes comunes solo cuando haya dos usos reales. No construir un motor universal de algoritmos ni ampliar indiscriminadamente `ovaMath.ts`.

**Aceptación:** los 17 enlaces anteriores, los controles de teclado, la pantalla completa, el resumen y la navegación siguiente/anterior siguen funcionando antes de registrar módulos nuevos.

## 5. Ampliación de regresión lineal

### Objetivo y contenido

El lector distingue reducir coeficientes, llevar algunos a cero y combinar ambas penalizaciones. También identifica que un coeficiente cero no demuestra que una variable carezca de valor causal o que la selección sea estable.

La documentación distingue las penalizaciones de [Ridge](https://scikit-learn.org/1.6/modules/generated/sklearn.linear_model.Ridge.html), [Lasso](https://scikit-learn.org/1.6/modules/generated/sklearn.linear_model.Lasso.html) y [Elastic Net](https://scikit-learn.org/1.6/modules/generated/sklearn.linear_model.ElasticNet.html). La normalización de sus objetivos no es idéntica: el mismo `alpha` numérico no representa una comparación directa de intensidad entre todas las clases.

### Actividad prevista

- Conservar la recta de mínimos cuadrados y su interacción con valores atípicos como experiencia predeterminada.
- Para las variantes regularizadas, usar un conjunto sintético pequeño con varias columnas: informativas, correlacionadas e irrelevantes. Propuesta inicial: unas 80 observaciones y 6 columnas, ajustable tras medir estabilidad y rendimiento.
- Mostrar barras de coeficientes estandarizados, predicciones frente a valores observados y error de entrenamiento/validación. No representar una regresión de varias variables como si dependiera únicamente del eje horizontal.
- Permitir elegir modelo, `alpha` mediante escala logarítmica y, solo para Elastic Net, `l1_ratio`. Distinguir esos controles del escenario y la semilla del ejemplo.
- Mostrar intercepto, coeficientes y número de coeficientes considerados cero bajo una tolerancia declarada.
- Mantener datos y particiones iguales al comparar. El escalador se ajusta solo con entrenamiento.
- Pregunta de comprobación: “Si aumentas la penalización y baja el error de entrenamiento, ¿es ese el efecto esperado? ¿Qué debes revisar antes de elegir?”. La respuesta explica que la selección depende de validación, no de una regla universal.

### Cálculo y validación

- Crear `regularizedLinearMath.ts` con cálculo puro. Usar un solucionador estable para mínimos cuadrados/Ridge y descenso por coordenadas determinista para Lasso/Elastic Net; exponer convergencia y límite de iteraciones.
- Centrar datos e intercepto correctamente; no penalizar el intercepto. Registrar la transformación entre la formulación didáctica y el `alpha` de cada estimador de Python.
- Usar OLS para la opción sin penalización, sin forzar Lasso con `alpha=0` como sustituto.
- Preparar casos de referencia con columnas correlacionadas, señal nula, una columna constante, penalización pequeña/grande y límites de `l1_ratio` admitidos.
- Comparar predicciones, objetivo y coeficientes cuando la solución sea identificable. No exigir coeficientes idénticos en problemas con múltiples soluciones equivalentes.

### Python y aceptación

Ampliar `linear-regression.py` con `Pipeline`, escalado, una referencia sencilla y comparación de los cuatro estimadores. Seleccionar ajustes con validación y evaluar una sola selección con prueba reservada. Regenerar su salida y notebooks.

Se acepta cuando cambiar `alpha` altera el ajuste real, el origen de las cifras es trazable, las columnas de validación no intervienen en el escalado y la experiencia OLS anterior conserva su interacción.

## 6. Nuevo módulo de Isolation Forest

### Objetivo y estructura de las ocho pestañas

| Pestaña | Contenido previsto |
|---|---|
| Tipo | Detectar observaciones fáciles de aislar; entrada numérica, puntuación y decisión posterior |
| Mejor caso de uso | Priorizar revisión de lecturas inusuales cuando faltan etiquetas fiables |
| Fórmula / lógica | Camino de una observación, longitud media y normalización del puntaje |
| Supuestos | Representación y muestra de referencia útiles; anomalía estadística distinta de incidente real |
| Pros | Candidatos sin etiquetas y mecanismo visual interpretable a pequeña escala |
| Contras | Anomalías no aisladas, representación inadecuada y cambios de distribución |
| Cuándo no usarlo | Clasificación supervisada cuando existen etiquetas pertinentes; métodos locales si la anomalía depende del vecindario |
| Ejemplo real | Sensores sintéticos, ranking de alertas, umbral y evaluación con etiquetas solo para verificar |

Según la API de [IsolationForest](https://scikit-learn.org/1.6/modules/generated/sklearn.ensemble.IsolationForest.html), `contamination` se usa para definir el umbral. El plan separa ese efecto de los árboles y de la puntuación. La interfaz explicará también la orientación del puntaje: “más anómalo” debe significar lo mismo en la figura y en la lectura del resultado, aunque se transforme el signo usado por la biblioteca.

### OVA y controles

- Crear `IsolationForestOva.tsx` e `isolationForestMath.ts`.
- Datos 2D con grupo principal, puntos aislados y un pequeño grupo secundario válido. El tercer caso evita enseñar que todo grupo minoritario es necesariamente un error.
- Visualizar un árbol seleccionado, sus cortes y el camino de un punto; después mostrar su longitud media en el bosque y su posición en el ranking.
- Controles reales: número de árboles y tamaño de submuestra. Umbral/proporción de alertas en un bloque separado. Controles didácticos: árbol mostrado, punto inspeccionado, reproducción y escenario.
- Rangos iniciales propuestos: 10–100 árboles y submuestras de 8–64 puntos, limitadas por los datos. Ajustarlos tras medir rendimiento; no son recomendaciones universales.
- La misma semilla y parámetros producen el mismo bosque. Cambiar el umbral conserva árboles y puntajes.
- Pregunta: “¿Un punto marcado demuestra una falla?”. Respuesta: propone revisión, no establece la causa.

### Exactitud y ejercicio

- Implementar límites de profundidad, hojas con observaciones repetidas, corrección por tamaño de hoja y casos de una/dos observaciones.
- Usar un generador de azar explícito. No prometer equivalencia bit a bit con scikit-learn por usar el mismo número como semilla.
- Contrastar recorridos y puntajes con una referencia independiente en Python usando árboles/cortes fijados. Añadir un contraste con estructuras exportadas desde scikit-learn para validar el cálculo sobre árboles conocidos.
- `isolation-forest.py` utilizará la implementación real de scikit-learn. Separará ajuste, selección del umbral y evaluación; las etiquetas sintéticas no entran en el entrenamiento del bosque.
- Incluir tres aplicaciones: mantenimiento industrial, revisión de sensores ambientales y calidad de mediciones de laboratorio.

**Aceptación:** la OVA distingue aislamiento, ranking y alarma; los casos límite producen valores finitos; el umbral no reentrena; la salida Python es reproducible y no denomina fraude/falla a toda observación atípica.

## 7. Nuevo módulo de mezclas gaussianas

### Objetivo y estructura de las ocho pestañas

| Pestaña | Contenido previsto |
|---|---|
| Tipo | Mezcla de componentes y probabilidades de pertenencia condicionadas al modelo |
| Mejor caso de uso | Poblaciones superpuestas o grupos con formas elípticas |
| Fórmula / lógica | Responsabilidades, actualización de medias y mezcla de densidades mediante EM |
| Supuestos | Componentes gaussianos como aproximación, escala pertinente y cantidad de componentes elegida |
| Pros | Pertenencia gradual, covarianzas y evaluación de densidad |
| Contras | Inicialización, soluciones locales, degeneración y sensibilidad al modelo elegido |
| Cuándo no usarlo | Formas no gaussianas difíciles de representar; comparar K-Means o métodos de densidad |
| Ejemplo real | Mediciones sintéticas de procesos mezclados y elección de componentes mediante validación |

La API de [GaussianMixture](https://scikit-learn.org/1.6/modules/generated/sklearn.mixture.GaussianMixture.html) ofrece distintas covarianzas, regularización y reinicios. Una responsabilidad es pertenencia a un componente del modelo; no es una probabilidad validada de que exista una categoría real con ese nombre.

### OVA y cálculo

- Crear `GaussianMixtureOva.tsx` y `gaussianMixtureMath.ts`.
- Usar escenarios 2D de grupos separados, superpuestos y alargados; permitir comparar asignación dura de K-Means con responsabilidades de GMM sobre las mismas coordenadas.
- Mostrar puntos, medias, contornos de covarianza y barras de pertenencia para el punto seleccionado. Las elipses no se etiquetan como intervalos de confianza de las medias.
- Implementar EM con `covariance_type='full'` en dos dimensiones. Controles iniciales: 1–4 componentes y dos inicializaciones reproducibles. `reg_covar`, tolerancia y límite de iteraciones quedan visibles como configuración; permitir ajustarlos solo si se mantiene una interfaz clara.
- Separar E y M como pasos observables. El resultado final y la convergencia pertenecen al cálculo, no al reloj de la animación.
- Usar log-sum-exp y cálculo estable de matrices 2×2. Detectar componentes degenerados, masas casi nulas y límite de iteraciones; registrar cualquier regularización o reinicio aplicado.
- Guardar estados para reproducción; cambiar velocidad o punto inspeccionado no vuelve a entrenar.
- Pregunta: “Un punto tiene pertenencia parecida a dos componentes: ¿está mal clasificado?”. Respuesta: la mezcla admite solapamiento y no dispone necesariamente de clases verdaderas.

### Referencias y aceptación

- Fijar datos, medias, pesos y precisiones iniciales al contrastar con scikit-learn. Comparar densidades, responsabilidades y parámetros con tolerancias declaradas.
- Contemplar permutación de etiquetas al comparar soluciones. El componente 0 de una ejecución no tiene identidad semántica garantizada respecto al componente 0 de otra.
- Comprobar que pesos y responsabilidades suman uno, covarianzas sean válidas y resultados finitos. Comprobar mejora de verosimilitud en casos ordinarios; tratar por separado reinicios y regularizaciones que cambien el problema.
- `gaussian-mixture.py` comparará pocos valores de K con un criterio explícito. Explicar AIC/BIC como criterios penalizados calculados sobre el ajuste y distinguirlos de la evaluación en datos reservados. No llamar exactitud al logaritmo de densidad.
- Aplicaciones: mezcla de regímenes de producción, patrones de consumo y distribución de mediciones de laboratorio.

**Aceptación:** un punto superpuesto muestra pertenencias que suman uno; variar K cambia el modelo; la animación coincide con los estados reales de EM; el ejercicio conserva la separación entre ajuste, selección y evaluación.

## 8. Ampliación de DBSCAN con HDBSCAN

El lector comparará un radio global con una agrupación que integra densidades a distintas escalas. Se conserva DBSCAN como variante inicial y su OVA actual.

La implementación elegida es [HDBSCAN de scikit-learn 1.6](https://scikit-learn.org/1.6/modules/generated/sklearn.cluster.HDBSCAN.html). Su `min_samples` incluye la observación misma; no se copiarán valores del paquete externo como si fueran equivalentes. HDBSCAN sigue teniendo ajustes y puede devolver ruido o una agrupación poco útil.

### Diseño de la comparación

- Reutilizar la figura y los datos de DBSCAN cuando sean adecuados; añadir un escenario con densidades desiguales que haga visible la diferencia.
- Vista comparativa sobre las mismas coordenadas: DBSCAN y HDBSCAN, número de grupos, ruido y pertenencia del punto inspeccionado.
- Para esta entrega, HDBSCAN utilizará un conjunto finito de resultados precalculados con scikit-learn. Propuesta: dos escenarios y nueve combinaciones de `min_cluster_size`/`min_samples` por escenario.
- Los controles serán selectores de las configuraciones disponibles. El texto dirá “Resultados calculados previamente para estos ejemplos”. No permitir arrastrar datos ni ofrecer valores intermedios sin recalcularlos de verdad.
- No simular una jerarquía animada que no corresponda al algoritmo. La fórmula puede ilustrar distancia de núcleo y alcanzabilidad mutua mediante un ejemplo pequeño separado.
- La fuerza de pertenencia no se presentará como probabilidad de que la etiqueta sea correcta.
- `dbscan.py` comparará ambos algoritmos ejecutando scikit-learn realmente. El usuario podrá editar sus parámetros allí.
- Pregunta: “¿Reducir el ruido significa que la agrupación es mejor?”. Respuesta: depende de si los grupos resultan útiles y de cómo se tratan casos aislados.

**Aceptación:** cada configuración visible tiene un resultado de referencia trazable; las etiquetas se comparan sin depender de sus números; se preservan las interacciones de DBSCAN; casos de todo ruido/un solo grupo se explican y no rompen la pantalla.

## 9. Ampliación de Gradient Boosting con histogramas

El lector comprenderá que convertir valores en intervalos reduce candidatos de corte y cambia el compromiso entre resolución y costo. La arquitectura continúa siendo boosting de árboles, con diferencias de implementación que deben explicarse.

Usar [HistGradientBoosting de scikit-learn 1.6](https://scikit-learn.org/1.6/modules/generated/sklearn.ensemble.HistGradientBoostingClassifier.html). `max_bins` limita los intervalos para valores no ausentes; no equivale a la cantidad de árboles. `max_iter` y `n_estimators` pertenecen a APIs diferentes y no se intercambian silenciosamente.

### Actividad y ejercicio

- Mantener la OVA clásica predeterminada. Añadir una comparación de valores originales, intervalos y candidatos de corte con 8, 16 y 32 intervalos, valores didácticos sujetos a los datos.
- Mostrar predicciones de modelos reales precalculados para esas configuraciones. Identificar por separado el cálculo didáctico de intervalos y los resultados de la biblioteca; no asegurar que reproducen su discretización interna si no se verificó.
- Los resultados de Python deben usar las mismas particiones y medidas para clásico e histogramas. Si hay valores ausentes, dar al modelo clásico un preprocesamiento compatible ajustado solo con entrenamiento y explicar el costo adicional.
- Configurar explícitamente aprendizaje, límites de complejidad y parada temprana. Evitar que un modelo use más datos de selección o un presupuesto oculto distinto.
- No imprimir tiempos de ejecución en `.out.txt`: varían entre equipos. Si se muestran tiempos en vivo, indicarlos como observación local, fuera de las salidas deterministas y sin prometer aceleraciones universales.
- La OVA clásica de regresión y el ejercicio de clasificación pueden mantenerse, pero deben identificarse como problemas distintos y no comparar directamente sus métricas.
- Pregunta: “¿Más intervalos garantizan mejores predicciones?”. La respuesta conecta resolución, costo y validación.

**Aceptación:** `max_bins` cambia el caso mostrado; las cifras proceden del estimador declarado; la comparación de Python es reproducible; no se altera la semántica de los controles clásicos.

## 10. Diseño, accesibilidad y rendimiento

Se conserva el diseño oscuro actual y las mejoras de lectura publicadas. No se introduce un rediseño general.

- Mantener cuerpo principal de 16 px, interlineado cercano a 1.7 y ancho de lectura moderado. Las figuras pueden ocupar más ancho que la prosa.
- Situar el selector de variante entre identidad del módulo y pestañas; mostrar una frase sobre la diferencia elegida.
- Una acción principal por actividad. Cada parámetro reúne nombre, valor y explicación; los controles de reproducción quedan separados.
- En móvil, apilar gráfico, resultado y controles. Un gráfico ampliable no debe ser la única forma de leer el resultado.
- Color acompañado por forma, etiqueta o patrón. Identificar puntos seleccionados sin depender del rojo/verde.
- Foco visible, nombres accesibles, controles de al menos 44 px en interacción táctil y ausencia de trampas de teclado.
- Movimiento reducido muestra un estado útil y permite pasos manuales. No reactivar reproducción por cambiar de pestaña o inspeccionar un punto.
- Los anuncios de resultados permanecen silenciosos durante reproducción continua y se anuncian de forma moderada tras acciones deliberadas.
- Medir 320, 390, 768, 1024 y 1440 px, además de zoom al 200 %, pantalla completa, orientación y apertura/cierre del glosario.
- Presupuestos de trabajo propuestos: respuesta de controles simples menor de 100 ms en el equipo de referencia y recálculo didáctico menor de 200 ms para los tamaños previstos. Si se exceden, reducir tamaños o usar cálculo diferido/worker; nunca bloquear el hilo principal mientras se reproduce.
- Los ejercicios deberían terminar en menos de 10 s con paquetes ya cargados, dejando margen frente a los 15 s actuales. Medir carga inicial por separado y verificar también un perfil móvil más lento.
- Mantener carga diferida por algoritmo. Datos de referencia grandes no deben importarse desde el registro ligero ni cargar con los otros 19 módulos.
- Revisar tamaño comprimido de los nuevos chunks respecto a la base. Si una tabla precalculada crece demasiado, reducir configuraciones justificadamente o cargarla al abrir la variante.

Las cifras anteriores son criterios de diseño a verificar, no resultados de mediciones ya realizadas.

## 11. Archivos y entregables previstos

Rutas relativas a la raíz del repositorio; los nombres nuevos son propuestas estables para la implementación.

| Área | Archivos o directorios | Cambio |
|---|---|---|
| Registro y contratos | `portfolio-spa/src/components/ml-explorer/{registry,types,urlState}.ts` | Dos módulos, variantes válidas y navegación compatible |
| Presentación | `AlgorithmPanel.tsx`, `AlgorithmTabs.tsx`, `SummaryChips.tsx`, `TypeFigure.tsx` | Resolver variante y conservar comportamiento anterior |
| Selector nuevo | `AlgorithmVariantSelector.tsx` y prueba DOM | Selector accesible, sin nuevas pestañas |
| Contenido | `algorithms/{isolation-forest,gaussian-mixture}.tsx` | Ocho pestañas, OVA, ejercicio, tres aplicaciones y alternativas |
| Ampliaciones | `algorithms/{linear-regression,dbscan,gradient-boosting}.tsx` | Variantes y comparaciones |
| OVAs nuevas | `ovas/{IsolationForestOva,GaussianMixtureOva,RegularizedLinearOva}.tsx` | Interacciones y resultados |
| Comparaciones | `ovas/{DensityComparisonOva,HistogramBoostingComparison}.tsx` | Resultados identificados y controles limitados a casos reales |
| Matemática | `ovas/{isolationForestMath,gaussianMixtureMath,regularizedLinearMath}.ts` | Funciones puras y pruebas numéricas |
| Marco visual | `ovas/OvaFrame.tsx`, estilos compartidos y CSS acotado por actividad | Leyenda explícita y adaptación responsive |
| Datos y referencias | Archivos JSON por incorporación y generador en `portfolio-spa/scripts/` | Datos, parámetros, versiones y resultados reproducibles |
| Glosario | `glossary.ts`, `glossaryTerms.ts` | Claves nuevas, reutilización y definiciones correctas |
| Python | `.py` y `.out.txt` de dos módulos nuevos y tres ampliados | Ejercicios verificables |
| Notebooks | `scripts/build-ml-notebook.py`, notebook conjunto e individuales | 19 módulos en el mismo orden lógico |
| Guía y metadatos | `src/data/articles/algoritmos-ml-explorador.md` y pruebas | Presentación de los 19 módulos y rutas de elección |
| Pruebas | Registro, variantes, enlaces, DOM, matemáticas, Python y notebooks | Cobertura del comportamiento final |
| Seguimiento | `docs/redaccion/criterios-claridad-explorador-ml.md` | Evidencia de cada entrega y límites conocidos |

Auditar referencias codificadas a “17” en registro, pruebas, descripción, artículo y documentación activa. La presentación debe decir “19 módulos, basados en el cheatsheet original y ampliados”, sin atribuir al cheatsheet original algoritmos que no contenía. Los documentos históricos no necesitan reescritura.

No añadir cinco notebooks principales: habrá dos notebooks individuales nuevos y tres actualizados, además del notebook conjunto regenerado. Los nuevos algoritmos no requieren celdas opcionales de PyTorch.

## 12. Estrategia de pruebas y referencias numéricas

### 12.1 Pruebas por comportamiento

| Nivel | Comprobaciones |
|---|---|
| Matemática | Casos manuales pequeños, invariantes, límites, tolerancias y referencias independientes |
| Interacción | Cambiar controles altera resultados correctos; reproducción no entrena; reinicio restaura el estado |
| Contenido | Ocho pestañas completas, glosario correcto, densidad de fichas, espacios, puntuación y cifras trazables |
| Navegación | URLs antiguas, nuevas variantes, parámetros inválidos, historial y cambio de algoritmo |
| Integración | 19 módulos cargan; alternativas resuelven; Python y notebooks coinciden |
| Visual | Escritorio/móvil, zoom, teclado, movimiento reducido, foco y modales |
| Producción | Bundle real, carga diferida, enlaces públicos, ausencia de errores nuevos y vuelta atrás |

### 12.2 Datos de referencia

Cada fixture registra algoritmo, implementación, versiones, semilla, datos, preprocesamiento, parámetros, resultado esperado y tolerancia. Debe existir un script que permita regenerarla; no se escribirán resultados esperados a mano para que coincidan con TypeScript.

- Referencia pequeña independiente para cada fórmula y caso límite.
- Comparaciones con scikit-learn usando la misma entrada y configuración cuando exista correspondencia.
- Semillas iguales entre lenguajes no implican sorteos iguales. Comparar estructuras fijadas o documentar la simplificación.
- Agrupamientos: comparar particiones, no el número arbitrario de la etiqueta.
- EM: alinear componentes o comparar densidades/predicciones invariantes a permutaciones.
- Métricas: diferenciar datos de entrenamiento, validación, prueba y ejemplos reutilizados por el simulador.
- Precisión numérica: justificar tolerancia por magnitud y algoritmo, sin redondear antes de comprobar invariantes.

### 12.3 Python y notebooks

1. Verificar disponibilidad de los estimadores en Pyodide antes de escribir toda la interfaz.
2. Ejecutar primero CPython con límite de tiempo, después el verificador Pyodide real y finalmente el flujo del navegador.
3. La comprobación Pyodide actual no tiene límite interno: ejecutarla con un límite externo razonable y terminar el proceso si excede el presupuesto.
4. Inspeccionar advertencias de convergencia durante desarrollo; no ocultarlas globalmente para producir una salida limpia. El verificador actual ignora parte de stderr y no basta para este control.
5. Regenerar `.out.txt` solo para ejercicios modificados, revisar el diff y después regenerar notebooks. Verificar que los otros ejercicios conservan sus salidas.
6. Ejecutar el notebook completo en orden, con espacios de nombres y semillas controlados, y abrir los enlaces individuales de Colab.
7. Mantener el mensaje de salida esperada cuando Python no carga; nunca presentarlo como una ejecución real.

## 13. Etapas de ejecución y puntos de control

| Etapa | Trabajo | Dependencia | Criterio de salida | Esfuerzo relativo |
|---|---|---|---|---|
| 0 | Sincronizar base limpia, registrar estado y clasificar/resolver fallos | Ninguna | Suite y tipos correctos; cambios ajenos preservados | Medio |
| 1 | Prueba técnica de los cinco estimadores/familias en Pyodide | 0 | Disponibilidad, salida y tiempo medidos; tamaños viables | Medio |
| 2 | Variantes, URL, leyenda y figura por tarea | 0–1 | Compatibilidad de los 19 módulos y navegación validada | Medio |
| 3 | Ridge, Lasso y Elastic Net | 2 | OVA, cuatro variantes, Python, contenido y referencias | Alto |
| 4 | Isolation Forest | 1–2 | Módulo completo con aislamiento y umbral separados | Alto |
| 5 | GMM | 1–2 | EM estable, pertenencias y módulo completo | Alto |
| 6 | HDBSCAN | 1–2 | Comparación verificada, variantes y Python | Medio |
| 7 | Boosting por histogramas | 1–2 | Comparación justa, intervalos y ejercicio | Medio |
| 8 | Integración editorial y visual de los 19 módulos | 3–7 | Guía, enlaces, conteos, notebooks y accesibilidad completos | Medio |
| 9 | Validación final y publicación | 8 | Paquete y sitio público comprobados, reversión preparada | Medio |

El orden recomendado es 0 → 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9. Las dependencias permiten cambiar el orden de 4–7 si una comprobación técnica lo justifica. Esto no requiere delegar el trabajo ni abrir chats adicionales.

No se fija una fecha de finalización antes de cerrar 0–1: la deuda previa, la compatibilidad real de Pyodide y la estabilidad de los cálculos determinan el esfuerzo. Al terminar esas dos etapas se puede estimar un calendario con tamaños y pruebas observados.

### Lista de trabajo verificable

- [x] Crear rama `codex/ml-explorer-expansion` desde la rama publicada actualizada.
- [x] Registrar estado previo y clasificar/corregir los fallos heredados relevantes: corregidos o migrados los contratos obsoletos sin deshabilitar pruebas.
- [x] Ejecutar la prueba técnica en Pyodide 0.27.7 / scikit-learn 1.6.1 para los 19 ejercicios; verificar salidas deterministas. CPython no disponible porque falta scikit-learn.
- [x] Implementar variantes con pruebas de compatibilidad, URL e historial.
- [x] Entregar ampliación de regresión lineal completa.
- [x] Entregar Isolation Forest completo, con puntaje, umbral y cortes del árbol visibles.
- [x] Entregar GMM completo.
- [x] Entregar ampliación HDBSCAN completa con referencia reproducible.
- [x] Entregar ampliación de histogramas completa.
- [x] Actualizar guía, referencias cruzadas, glosario y conteos activos.
- [x] Regenerar notebooks de los 19 módulos y ejecutar los 19 ejercicios con Pyodide.
- [x] Comprobar las ocho pestañas y términos requeridos en los 19 módulos y variantes mediante pruebas de contenido; validar visualmente los módulos nuevos y una variante en escritorio.
- [x] Inspeccionar visualmente controles, legibilidad, leyenda y cambios de la animación Isolation Forest en navegador local.
- [x] Cerrar suite completa: 74 archivos / 1389 pruebas pasan. TypeScript, `git diff --check`, verificación Pyodide de los 19 ejercicios y build de producción pasan; el build verifica todos los assets del índice.
- [x] Publicar con autorización explícita: commit `832c80e` enviado a `origin/main`.
- [x] Verificar la versión publicada con una URL de caché renovada: 19 módulos, selector de variantes, GMM y HDBSCAN cargan desde GitHub Pages.

La compilación advierte que la configuración ya existente escribe `outDir` en la raíz, superpuesta con `publicDir`, y que el chunk `ArticleDetail` supera 500 kB. El build termina con éxito y `scripts/update-index.js` comprueba los cuatro assets de entrada. No se cambió la estrategia de build en este alcance.

## 14. Publicación y reversión

La autorización explícita del usuario cubre la publicación. El commit `832c80ea57faa24b631c2b28a980c2a5491e1b05` se envió como avance rápido a `origin/main`; la base remota era la misma que la rama de implementación.

Procedimiento previsto, compatible con el workflow del portafolio:

1. Revalidar `origin/main` antes de preparar el paquete. Resolver avances remotos conservando las mejoras publicadas.
2. Compilar en la copia limpia. Vite escribe en la raíz del repositorio y `scripts/update-index.js` verifica las referencias; no ejecutar este build sobre el árbol original con cambios ajenos.
3. Preparar commits por unidad revisable: deuda previa, soporte de variantes, cada incorporación y cierre editorial. No incluir el plan de otra tarea, ajustes personales o páginas independientes.
4. Para publicar, generar los assets finales y revisar fuentes, notebooks, índice, altas y bajas de archivos generados.
5. Identificar assets sustituidos mediante las referencias del build; comprobar que no sean usados por páginas estáticas antes de retirarlos. No borrar todos los assets por antigüedad.
6. Subir sin force push. Registrar el commit anterior y el nuevo.
7. Verificar GitHub Pages y que el HTML público cargue el hash esperado. Probar los dos algoritmos nuevos, una variante de cada módulo ampliado y varios enlaces antiguos.
8. Repetir una comprobación móvil, abrir/cerrar glosario, ejecutar Python y comprobar consola/red. Una carga correcta de la portada no prueba que los chunks diferidos funcionen.
9. Si aparece una regresión material, revertir mediante un nuevo commit que restaure el conjunto coherente de fuentes, índice y assets; no reescribir historial ni restaurar únicamente `index.html`.

Se recomienda una publicación conjunta después de cerrar la integración. Los commits intermedios permiten revisar y revertir partes sin exponer módulos incompletos en el menú público.

## 15. Riesgos y decisiones de contingencia

| Riesgo | Señal | Respuesta |
|---|---|---|
| Sobrescribir mejoras recientes | Remoto avanza o aparecen conflictos | Integrar sobre remoto actualizado y revisar los bloques afectados |
| Estado de variantes inconsistente | Texto, resumen y OVA muestran modelos distintos | Resolver la variante una sola vez y probar el conjunto |
| OVA correcta visualmente pero cálculo falso | Controles decorativos o referencias que no coinciden | Detener ese módulo hasta contrastar el cálculo |
| GMM degenerado | Covarianzas inválidas, infinitos o componente vacío | Regularización y política explícita de reinicio; estado visible y pruebas |
| Confundir puntaje con probabilidad | Porcentajes de “fraude” sin calibración | Cambiar vocabulario, escala y explicación junto al resultado |
| Pyodide demasiado lento | Se aproxima al límite de 15 s | Reducir ejemplos/rejilla; conservar la pregunta pedagógica, medir de nuevo |
| Comparaciones precalculadas engañosas | Selector ofrece valores sin resultado real | Limitar opciones y explicar origen; no interpolar etiquetas o modelos |
| Datos de prueba reutilizados | Ajustes escogidos mirando la evaluación final | Reorganizar particiones y distinguir validación didáctica de prueba |
| Sobrecarga de lectura | Demasiados controles, párrafos o fichas | Mantener esenciales breves y trasladar derivaciones al desplegable |
| Fallos de ejercicios ocultos | Se ignoran advertencias o solo se mira salida esperada | Ejecutar intérprete real y comprobar stderr/convergencia |

Las decisiones de contingencia no eliminan una incorporación del alcance sin explicarlo. Si la prueba técnica descubre una limitación, se actualiza este plan con la alternativa concreta antes de construir una interfaz que no pueda cumplir lo prometido.

## 16. Definición de terminado

La ampliación se considera terminada cuando cumple todos estos puntos:

1. Hay 19 módulos disponibles, sin entradas vacías ni enlaces anteriores rotos.
2. Los dos nuevos ofrecen ocho pestañas, OVA, Python, notebook, tres aplicaciones y alternativas justificadas.
3. Las tres ampliaciones conservan su experiencia original y permiten comparar variantes con contenido coherente.
4. Toda cifra pedagógica nueva procede de una ejecución o caso calculado verificable; se identifica lo precalculado.
5. Los controles separan datos, ajuste, resultado aprendido, decisión posterior y reproducción.
6. Las preguntas de comprobación tienen respuestas explicadas y coherentes con lo observado.
7. Tipos, pruebas pertinentes y suite general pasan; la deuda heredada se ha resuelto sin debilitar sus criterios.
8. Ejercicios y notebooks ejecutan con las versiones declaradas y respetan el presupuesto del navegador.
9. Lectura, teclado, móvil, zoom, movimiento reducido y glosario han sido revisados sobre el build real.
10. Si se publica, el sitio público carga los assets correctos y las interacciones verificadas, con commit y reversión registrados.

## 17. Referencias de implementación

Normas del repositorio: `docs/redaccion/criterios-claridad-explorador-ml.md`, `docs/redaccion/guia-facil-comprension.md`, `CLAUDE.md` y `.claude/commands/portfolio-deploy.md` cuando estén presentes. Los planes históricos sirven para entender la arquitectura; sus cifras de pruebas, instrucciones de autoría y estados de finalización no se copian como hechos de esta entrega.

Fuentes técnicas principales, enlazadas junto a las decisiones que sustentan:

- [Ridge en scikit-learn 1.6](https://scikit-learn.org/1.6/modules/generated/sklearn.linear_model.Ridge.html).
- [Lasso en scikit-learn 1.6](https://scikit-learn.org/1.6/modules/generated/sklearn.linear_model.Lasso.html).
- [Elastic Net en scikit-learn 1.6](https://scikit-learn.org/1.6/modules/generated/sklearn.linear_model.ElasticNet.html).
- [Isolation Forest en scikit-learn 1.6](https://scikit-learn.org/1.6/modules/generated/sklearn.ensemble.IsolationForest.html).
- [Gaussian Mixture en scikit-learn 1.6](https://scikit-learn.org/1.6/modules/generated/sklearn.mixture.GaussianMixture.html).
- [HDBSCAN en scikit-learn 1.6](https://scikit-learn.org/1.6/modules/generated/sklearn.cluster.HDBSCAN.html).
- [HistGradientBoostingClassifier en scikit-learn 1.6](https://scikit-learn.org/1.6/modules/generated/sklearn.ensemble.HistGradientBoostingClassifier.html).

La implementación se publicó en GitHub Pages con el commit `832c80e`. Pyodide 0.27.7 / scikit-learn 1.6.1 ejecuta los 19 ejercicios con salidas esperadas; el chequeo de tipos, los 1389 tests y la compilación de producción pasan. Se revisó la legibilidad y la interacción de los módulos nuevos en escritorio. La URL con parámetro de caché carga los 19 módulos, GMM, la variante HDBSCAN y el selector por histogramas. En la URL sin parámetro, el navegador embebido aún recibió una copia anterior de `index.html`; renovar la caché del navegador permite cargar el build publicado. El árbol original con cambios ajenos no se modificó.
