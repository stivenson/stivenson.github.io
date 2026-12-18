const f=`---
title: "Agent Skills vs. MCP: ¿Competencia o Complemento? Una Mirada Profunda a la Arquitectura de Agentes IA"
date: "2026-01-27"
slug: "agent-skills-vs-mcp"
description: "Una mirada profunda a la arquitectura de agentes IA y la relación entre Model Context Protocol y Agent Skills"
tags: ["IA", "MCP", "Agent Skills", "Arquitectura"]
---

# **Agent Skills vs. MCP: ¿Competencia o Complemento? Una Mirada Profunda a la Arquitectura de Agentes IA**

## **📌 Introducción: La Nueva Frontera de los Agentes IA**

El ecosistema de la Inteligencia Artificial atraviesa una transformación fundamental. Ya no basta con modelos de lenguaje que simplemente "conversen"; la demanda actual es de **Agentes IA** que ejecuten tareas, tomen decisiones y operen de manera autónoma en el mundo real. Para lograr esto, dos tecnologías han emergido como pilares fundamentales:

*   **Model Context Protocol (MCP)**: Un protocolo estándar para conectar agentes a herramientas y datos externos.
*   **Agent Skills**: Un formato para empaquetar conocimiento y procedimientos expertos que guían al agente.

Una pregunta recurrente en la comunidad es: **¿Son tecnologías competentes o complementarias?** Este artículo argumenta que, lejos de ser una competencia "tipo VHS vs. Betamax", representan **capas arquitectónicas distintas pero sinérgicas**. La verdadera potencia de los agentes del futuro surgirá de su combinación inteligente, no de su elección mutuamente excluyente.

> **🤖 ¿Qué es un Agente IA?**
>
> **ChatGPT** es un modelo conversacional: responde preguntas y genera texto, pero es **reactivo** (espera input, procesa, responde). No ejecuta acciones ni se conecta a servicios externos.
>
> Un **Agente IA** combina un modelo de lenguaje con **herramientas y capacidades de ejecución**. Puede ejecutar código, acceder a APIs, crear archivos, actualizar bases de datos y seguir procedimientos autónomos de múltiples pasos.
>
> **Diferencia clave**: ChatGPT te aconseja; un Agente IA ejecuta tareas por ti. En este artículo exploramos cómo **MCP** y **Agent Skills** permiten construir estos agentes.

---

## **🧠 Entendiendo los Fundamentos: ¿Qué son MCP y Agent Skills?**

Para entender su relación, primero debemos definir claramente cada uno.

### **Model Context Protocol (MCP): El "Cable USB" de los Agentes**

**MCP** es un **protocolo de comunicación estándar y abierto**. Su función principal es **conectar** agentes IA (como Claude Desktop, Cursor o una aplicación personalizada) con herramientas, servicios y datos externos (bases de datos, APIs, sistemas de archivos, Slack, Notion) de una manera **consistente, segura y estandarizada**.

*   **Analogía**: Piensa en MCP como el **protocolo USB-C**. No importa qué dispositivo (impresora, disco duro, cámara) conectes, el puerto siempre funciona de la misma manera y está estandarizado. MCP hace lo mismo para los agentes: cualquier herramienta que "hable" MCP puede ser conectada y utilizada por cualquier agente que entienda el protocolo.
*   **Propósito**: Resolver el problema de la integración fragmentada. Sin MCP, conectar un agente a 10 servicios diferentes podría requerir 10 integraciones personalizadas. Con MCP, se convierte en una tarea mucho más sencilla y mantenible.
*   **Estructura**: Se basa en una arquitectura **cliente-servidor**. El servidor MCP expone herramientas (Tools), recursos (Resources) y plantillas de prompts (Prompts) que el cliente (el agente) puede descubrir y usar.

### **Agent Skills: El "Manual de Instrucciones" de los Agentes**

**Agent Skills** son **paquetes de conocimiento y procedimientos** diseñados para enseñar a un agente cómo realizar una tarea específica de manera experta y consistente. Un Skill es, en esencia, un archivo Markdown (*SKILL.md*) que puede incluir instrucciones, scripts, referencias y plantillas.

*   **Analogía**: Un Skill es como un **"manual de usuario" o un "libro de recetas"** especializado. No le da al agente una nueva capacidad per se, sino que le enseña **cómo usar sus capacidades existentes** (incluyendo las herramientas conectadas vía MCP) para lograr un objetivo específico de la mejor manera posible.
*   **Propósito**: Resolver el problema de la **falta de conocimiento experto y procedural** en los modelos base. Un LLM puede ser brillante, pero no sabe los procesos internos, las mejores prácticas o las convenciones de tu equipo. Un Skill inyecta ese conocimiento de forma estructurada y reusable.
*   **Estructura**: Su característica más potente es la **"divulgación progresiva" (Progressive Disclosure)**. Un Skill no se carga de golpe. Se hace en tres capas para ahorrar tokens y contexto:
    1.  **Capa de Metadatos**: Solo el nombre y la descripción del Skill. Se carga al inicio, permitiendo al agente saber qué habilidades tiene disponibles sin consumir muchos tokens.
    2.  **Capa de Instrucciones**: El contenido completo del *SKILL.md*. Solo se carga cuando el agente detecta que el Skill es relevante para la tarea actual.
    3.  **Capa de Recursos**: Scripts, documentos de referencia, plantillas. Se cargan solo si el *SKILL.md* los invoca explícitamente durante la ejecución.

![Arquitectura de Agentes IA: MCP y Agent Skills](image/Agent-Mcp-Skills.svg)

---

## **⚖️ Argumento Central: Complemento, no Competencia**

La evidencia y la experiencia de la comunidad demuestran que MCP y Agent Skills son **tecnologías complementarias que operan en capas arquitectónicas diferentes**. Confundirlos como competidores es un error conceptual que lleva a arquitecturas deficientes.

### **1. Resuelven Problemas Fundamentales Diferentes**

| **Problema** | **Solución con MCP** | **Solución con Agent Skills** |
| :--- | :--- | :--- |
| **"¿Cómo conecto mi agente a 10 servicios diferentes sin escribir 10 integraciones?"** | **MCP proporciona el estándar**. Implementas un servidor MCP por servicio y cualquier agente cliente puede usarlos. | No es la herramienta adecuada. Un Skill podría instruir al agente sobre *cómo* usar una API, pero no resuelve el problema de la conexión estándar. |
| **"¿Cómo hago que mi agente siga siempre el proceso de revisión de código de mi equipo y no alucine?"** | Un servidor MCP podría exporner una herramienta *run_linter()*, pero no sabría **cuándo** ni **cómo** usarla según tu proceso. | **Un Agent Skills es perfecto**. El *SKILL.md* puede detallar: "1. Ejecuta el linter. 2. Comprueba los warnings X, Y y Z. 3. Asegúrate de que el mensaje de commit sigue el formato *[JIRA-XXX] Descripción*". |
| **"¿Cómo optimizo el uso de tokens? Mi contexto se llena rápido."** | MCP puede contribuir al problema si conectas muchos servidores, ya que cada uno carga las descripciones de sus herramientas al inicio, consumiendo miles de tokens. | **Agent Skills está optimizado para esto**. Gracias a la divulgación progresiva, solo carga lo esencial en cada momento, minimizando el consumo de tokens. |
| **"¿Cómo puedo empaquetar y compartir el conocimiento experto de mi empresa?"** | MCP no está diseñado para esto. Es un protocolo de conexión, no un formato de almacenamiento de conocimiento. | **Agent Skills es ideal**. Puedes crear un repositorio de Skills que capturen el conocimiento de tus equipos (ej. "Skill de auditoría de seguridad", "Skill de redacción técnica") y compartirlo fácilmente. |

### **2. La Comunidad y los Líderes de Opinión Abogan por la Combinación**

La discusión en foros técnicos, blogs de expertos y comunidades como Reddit y Hacker News es abrumadoramente a favor de la visión complementaria:

*   **Simon Willison**, una de las voces más respetadas en el espacio, ha argumentado que Skills y MCP son complementarios: Skills proporcionan flujos de trabajo específicos de dominio, mientras que MCP facilita conexiones a servicios. Ambos son útiles, y lo más convincente es cuando se combinan.
*   Un artículo técnico en **tty4.dev** argumenta: **"En mi opinión, ambos pueden existir uno al lado del otro: Skills son buenos para uso local para mostrar a los modelos cómo pueden asistir con el trabajo diario, mientras que MCP es agradable para las empresas que desean proporcionar acceso a sus servicios y tienen más control sobre la ruta de ejecución"**.
*   Una analogía común en la comunidad resume esto perfectamente: **Skills = 'Cómo hacer X' (Conocimiento), MCP = 'Cómo conectar Y' (Conexión). Tu agente necesita ambos para ser verdaderamente útil**.

### **3. El Argumento de la "Sinergia" es Más Fuerte que el de "Competencia"**

Imaginemos un escenario real: **Quieres un agente que automatice el análisis de los informes de ventas de tu empresa**. ¿Qué usarías?

*   **Enfoque MCP-Only**: Creas un servidor MCP que exponga herramientas para leer los informes de la base de datos y generar gráficos. El agente puede conectar a los datos, pero **no sabe** qué métricas son importantes, qué tendencias buscar o cómo tu empresa presenta los informes. Podría generar un informe técnico correcto pero totalmente inútil para tus stakeholders.
*   **Enfoque Skills-Only**: Creas un Skill detallado que dice "Busca estas tendencias, usa este formato, incluye estos gráficos". Sin embargo, el agente **no tiene acceso** a los datos frescos de la base de datos o a la librería de gráficos. Tendría que pedirle al usuario que le suba el informe, lo cual rompe la automatización.
*   **Enfoque Combinado (La solución ideal)**:
    1.  **MCP** conecta el agente a la base de datos de ventas y a una herramienta de generación de gráficos.
    2.  Un **Agent Skill** ("Analista de Ventas") instruye al agente: "Para crear el informe semanal: 1. Usa la herramienta *query_database* del servidor MCP para obtener los datos de las últimas 4 semanas. 2. Calcula las métricas A, B y C. 3. Usa la herramienta *create_chart* para generar el gráfico de líneas. 4. Compila todo en un informe con la estructura definida en la plantilla *assets/weekly_report_template.md*".

**Este ejemplo demuestra que la combinación crea un agente que es a la vez poderoso (gracias a MCP) y experto (gracias a Skills)**, algo que ninguna de las tecnologías podría lograr por sí sola de manera efectiva.

---

## **🧪 Ejemplos de Uso en el Mundo Real**

Para solidificar el argumento, veamos cómo funcionan en diferentes contextos.

### **Ejemplo 1: Agente de Desarrollo de Software**

| **Tarea** | **Rol de MCP** | **Rol de Agent Skills** |
| :--- | :--- | :--- |
| **Crear una nueva función en una API** | Conecta el agente al repositorio de código (via GitHub MCP) y a la documentación de la API. | Un Skill "Desarrollador Backend" instruye: "1. Lee el patrón de diseño en *references/backend_patterns.md*. 2. Escribe la función siguiendo los estándares de la empresa (ver *SKILL.md*). 3. Escribe pruebas unitarias usando el framework definido. 4. Abre un Pull Request y usa la plantilla en *assets/pr_template.md*." |
| **Investigar un bug** | Conecta al sistema de issue tracking (Jira MCP) y a un servidor MCP que proporcione acceso a logs del sistema. | Un Skill "Cazador de Bugs" guía: "1. Reproduce el error localmente. 2. Busca en los logs usando *grep* con los patrones en *references/common_errors.txt*. 3. Identifica la causa raíz usando el flujo de decisión en *SKILL.md*. 4. Propón una solución y verifícala." |

### **Ejemplo 2: Agente de Marketing Digital**

| **Tarea** | **Rol de MCP** | **Rol de Agent Skills** |
| :--- | :--- | :--- |
| **Lanzar una campaña en redes sociales** | Conecta a las APIs de Twitter, LinkedIn, Facebook (via sus respectivos servidores MCP). | Un Skill "Community Manager" define: "1. Adapta el mensaje base a cada red siguiendo las guías de tono en *references/brand_voice.md*. 2. Programa las publicaciones para los horarios óptimos. 3. Incluye los hashtags relevantes de la lista en *assets/hashtag_library.csv*. 4. Monitoriza las menciones usando la herramienta *listen_to_mentions* del servidor MCP de Twitter." |
| **Analizar el rendimiento de una campaña** | Conecta a Google Analytics y a la herramienta de email marketing (via MCP). | Un Skill "Analista de Marketing" instruye: "1. Extrae las métricas clave (CTR, CPC, Conversión) usando las consultas definidas en *scripts/analytics_queries.sql*. 2. Compáralas con los benchmarks de la industria en *references/benchmarks.md*. 3. Genera un informe de insights usando la plantilla en *assets/performance_report.md*." |

---

## **🧭 Implicaciones para el Futuro de la Arquitectura de Agentes**

El reconocimiento de MCP y Agent Skills como capas complementarias tiene profundas implicaciones para cómo diseñamos y construimos sistemas de agentes:

1.  **Mayor Estándarización y Componibilidad**: La comunidad está moviéndose hacia un futuro donde los Agentes sean composiciones modulares de **Capas de Conexión (MCP)** y **Capas de Conocimiento (Skills)**. Esto hará que los agentes sean más fáciles de construir, mantener y compartir.
2.  **El Surgimiento de "Arquitectos de Agentes"**: Los desarrolladores y arquitectos de sistemas necesitarán pensador más en términos de "qué capas necesito" y "cómo las orquesto", en lugar de "qué modelo de lenguaje uso". La habilidad clave será diseñar Skills efectivos y conectar servicios via MCP de manera segura y eficiente.
3.  **Énfasis en la Seguridad y la Gobernanza**: Dado que ambas tecnologías introducen nuevas superficies de ataque (ej. el "tool poisoning" en MCP o la ejecución de scripts en Skills), la seguridad se volverá una parte fundamental del diseño de agentes desde el día uno. Las empresas necesitarán políticas claras sobre qué Skills se pueden usar y qué servidores MCP se pueden conectar.
4.  **Democratización de la Creación de Agentes**: Agent Skills, en particular, tiene el potencial de democratizar la creación de agentes. Un experto en dominio (ej. un abogado, un médico, un contador) podría crear un Skill que encapsule su conocimiento, permitiendo que un no-programador construya un agente poderoso en su área sin escribir código.

---

## **✅ Conclusión: Un Futuro de Integración**

La evidencia es clara: **Model Context Protocol y Agent Skills no son rivales, sino aliados naturales**. MCP es el sistema circulatorio y nervioso que conecta al agente con el mundo. Agent Skills es el cerebro experto y la memoria muscular que le permite actuar de forma inteligente y deliberada.

La pregunta no debería ser "¿MCP o Skills?", sino **"¿Cómo puedo combinar MCP y Skills para construir el agente más capaz y robusto para mi caso de uso?"**.

La arquitectura de agentes del futuro será una **capa de orquestación** (el cerebro que decide qué hacer) que coordina:
*   **Conocimiento experto** proveniente de una biblioteca bien curada de Agent Skills.
*   **Acciones y conexiones** provistas por un ecosistema de servidores MCP robustos y seguros.

Aquellos que entiendan y dominen esta arquitectura combinada estarán mejor posicionados para construir la próxima generación de aplicaciones de IA que no solo conversen, sino que **actúen, razonen y entreguen valor real en el mundo**.

---

## **🔗 Referencias y Recursos Adicionales**

*   **Especificación Oficial de Agent Skills**: [agentskills.io](https://agentskills.io/specification)
*   **Blog de Simon Willison sobre Skills**: [simonwillison.net/tags/skills](https://simonwillison.net/tags/skills)
*   **Sitio Oficial de MCP**: [modelcontextprotocol.io](https://modelcontextprotocol.io)
*   **Artículo "Agent Skills - a thin alternative to the Model Context Protocol?"**: [tty4.dev](https://tty4.dev/development/2025-12-13-skills-or-mcp)
*   **Artículo sobre seguridad en MCP**: [Model Context Protocol has prompt injection security problems](https://simonw.substack.com/p/model-context-protocol-has-prompt)
`,y=`---
title: "Probabilidad e integrales: del área bajo una curva a la incertidumbre"
date: "2026-08-17"
slug: "probabilidad-integrales-modelos"
description: "Una ruta visual para entender variables aleatorias, funciones de densidad, distribución normal, integrales y ecuaciones diferenciales separables."
tags: ["Matemáticas", "Probabilidad", "Cálculo", "IA"]
---

# **Probabilidad e integrales: del área bajo una curva a la incertidumbre**

## **📌 Introducción: la incertidumbre también se puede calcular**

Cuando hablamos de probabilidad no estamos abandonando las matemáticas exactas. Estamos construyendo un lenguaje para representar situaciones en las que no conocemos con certeza el resultado.

En inteligencia artificial, esta forma de pensar aparece constantemente: un modelo clasifica una imagen, estima un riesgo, predice una demanda o asigna una probabilidad a varias hipótesis. La pregunta central no es solamente *qué puede ocurrir*, sino también:

> **¿Qué tan plausible es cada resultado y cómo acumulamos esas posibilidades?**

La respuesta conecta tres ideas:

1. una **variable aleatoria**;
2. una **función de distribución o de densidad**;
3. una **integral**, que permite acumular probabilidad sobre un intervalo.

El capítulo 3 de [*Deep Learning*](https://www.deeplearningbook.org/contents/prob.html) presenta la probabilidad como un marco para representar incertidumbre y distingue entre variables aleatorias, distribuciones discretas y densidades continuas. Partiremos de esa base y la conectaremos con las herramientas de cálculo que hacen falta para usarla: antiderivadas, integrales definidas y ecuaciones diferenciales separables.

## **🗺️ OVA 1: anatomía de la notación**

Antes de entrar en las definiciones, conviene ver el mapa completo. Toda la ruta de este artículo cabe en una sola expresión:

$$
\\textcolor{#10b981}{P(\\textcolor{#f43f5e}{a}\\leq X\\leq \\textcolor{#06b6d4}{b})}
=
\\int_{\\textcolor{#f43f5e}{a}}^{\\textcolor{#06b6d4}{b}}
\\textcolor{#a855f7}{f(x)}\\,\\textcolor{#f59e0b}{dx}
$$

Pasa el cursor por cada símbolo —el signo integral, $\\textcolor{#a855f7}{f(x)}$, $\\textcolor{#f59e0b}{dx}$, los límites $\\textcolor{#f43f5e}{a}$ y $\\textcolor{#06b6d4}{b}$— y observa qué parte de la gráfica se ilumina. Mueve los límites para ver cómo cambia el área.

<iframe src="/ovas/plano-cartesiano-integral.html" title="OVA: anatomía de la integral en el plano cartesiano" loading="lazy"></iframe>

Cada símbolo tiene un significado geométrico concreto, y **cada uno conserva su color en todas las visualizaciones del artículo**:

| Símbolo | Color | Qué es en la gráfica |
|---|---|---|
| $\\textcolor{#a855f7}{f(x)}$ | violeta | la **curva**: la altura en cada punto |
| $\\textcolor{#f59e0b}{dx}$ | ámbar | la **base microscópica** de cada rectángulo |
| $\\int$ | — | la **suma** de infinitos rectángulos $\\textcolor{#a855f7}{f(x)}\\,\\textcolor{#f59e0b}{dx}$ |
| $\\textcolor{#f43f5e}{a}$ | rosa | la **pared izquierda**: dónde empieza |
| $\\textcolor{#06b6d4}{b}$ | cian | la **pared derecha**: dónde termina |
| $\\textcolor{#10b981}{P}$ | esmeralda | el **área sombreada**: el resultado |

Altura por base, sumado desde una pared hasta la otra, da el área. Y ese área **es** la probabilidad.

> **Sobre la notación:** la visualización escribe la densidad como $\\textcolor{#a855f7}{p(x)}$ y en el resto del artículo la llamaremos $\\textcolor{#a855f7}{f(x)}$. Son el mismo objeto —fíjate en que comparten color—; la letra cambia según el texto que consultes.

## **🎲 Variable aleatoria no significa “variable misteriosa”**

Una variable aleatoria es una variable cuyo valor depende del resultado de un fenómeno incierto.

Por ejemplo, si $X$ representa el tiempo que tarda una solicitud en responder, $X$ puede tomar distintos valores según la carga del sistema, la red y otros factores.

La variable aleatoria no es todavía una probabilidad. Es el objeto que puede tomar valores. Para describir qué tan posibles son esos valores necesitamos una distribución.

### **Variable discreta**

Si $X$ solo puede tomar valores separados, usamos una función de masa de probabilidad:

$$
P(X=x)
$$

Ejemplo: el número de caras al lanzar tres monedas.

### **Variable continua**

Si $X$ puede tomar cualquier valor dentro de un intervalo, usamos una **función de densidad**, que escribiremos $f(x)$ —o $f_X(x)$ cuando haga falta recordar de qué variable estamos hablando.

Aquí aparece la diferencia fundamental: **$\\textcolor{#a855f7}{f(x)}$ no es la probabilidad de que $X=x$**. La curva violeta es una *altura*, no una probabilidad. Para una variable continua, la probabilidad de un único punto es normalmente cero. La probabilidad —lo verde— se obtiene acumulando área:

$$
\\textcolor{#10b981}{P(\\textcolor{#f43f5e}{a}\\leq X\\leq \\textcolor{#06b6d4}{b})}
=
\\int_{\\textcolor{#f43f5e}{a}}^{\\textcolor{#06b6d4}{b}}
\\textcolor{#a855f7}{f(x)}\\,\\textcolor{#f59e0b}{dx}
$$

### **Qué hace que una función sea una densidad**

No cualquier función sirve. Una densidad debe cumplir tres condiciones:

1. $\\textcolor{#a855f7}{f(x)}\\geq 0$;
2. su dominio contiene los valores posibles de $X$;
3. el área total es uno:

$$
\\int_{-\\infty}^{\\infty}\\textcolor{#a855f7}{f(x)}\\,\\textcolor{#f59e0b}{dx}=\\textcolor{#10b981}{1}
$$

La tercera condición es la **normalización**. Si el área total fuera mayor que uno, estaríamos asignando más del cien por ciento de probabilidad.

Esto también explica por qué una densidad puede tener valores mayores que uno: **la altura violeta y el área verde son cosas distintas**. $\\textcolor{#a855f7}{f(x)}$ puede valer 3 en un punto sin que nada se rompa; lo que nunca puede pasar de uno es $\\textcolor{#10b981}{\\text{el área}}$ acumulada de un evento.

## **🧩 Antiderivada e integral indefinida**

Toda la sección anterior descansa sobre una integral, así que conviene detenerse en cómo funciona antes de aplicarla a un caso concreto.

> En esta sección y la siguiente, $f(x)$ es **una función cualquiera**, no necesariamente una densidad: las reglas del cálculo valen para todas por igual.

Para entender por qué la integral acumula área conviene recordar su relación con la derivada. Una función $F(x)$ es una antiderivada de $f(x)$ si:

$$
F'(x)=f(x)
$$

La integral indefinida representa la familia completa de antiderivadas:

$$
\\int f(x)\\,dx=F(x)+C
$$

Por ejemplo:

$$
\\int 2x\\,dx=x^2+C
$$

porque:

$$
\\frac{d}{dx}(x^2+C)=2x
$$

La constante $C$ aparece porque todas las funciones $x^2+C$ tienen la misma derivada.

En cambio, una integral definida produce un número: exactamente el área verde entre las dos paredes.

$$
\\int_{\\textcolor{#f43f5e}{a}}^{\\textcolor{#06b6d4}{b}} f(x)\\,\\textcolor{#f59e0b}{dx}
=
\\textcolor{#10b981}{F(\\textcolor{#06b6d4}{b})-F(\\textcolor{#f43f5e}{a})}
$$

Aquí la constante desaparece:

$$
[F(b)+C]-[F(a)+C]=F(b)-F(a)
$$

Por eso la constante importa al describir una familia de funciones, pero no al calcular un área concreta.

## **📊 OVA 2: la integral como acumulación**

Modifica el coeficiente, el exponente y el límite superior. Observa simultáneamente la curva, el área sombreada, la antiderivada y el valor acumulado.

<iframe src="/ovas/integral-area.html" title="OVA: integral como área y antiderivada" loading="lazy"></iframe>

Para una función potencia:

$$
f(x)=ax^n
$$

la regla es:

$$
\\int ax^n\\,dx
=
a\\frac{x^{n+1}}{n+1}+C
\\qquad n\\neq -1
$$

El caso $n=-1$ es especial, porque la regla anterior dividiría entre cero:

$$
\\int\\frac{1}{x}\\,dx=\\ln|x|+C
$$

Con esto ya tenemos las dos piezas: sabemos qué significa acumular área y sabemos calcularla. Volvamos a la probabilidad.

## **📐 OVA 3: la densidad normal y el área que sí representa probabilidad**

Explora la media, la desviación estándar y los límites del intervalo. La zona sombreada es la probabilidad $P(a\\leq X\\leq b)$.

<iframe src="/ovas/normal-probability.html" title="OVA: distribución normal y probabilidad como área" loading="lazy"></iframe>

La curva violeta que ves arriba es esta función —la densidad normal:

$$
\\textcolor{#a855f7}{f(x)}=\\frac{1}{\\sigma\\sqrt{2\\pi}}
\\exp\\left(-\\frac{1}{2}\\left(\\frac{x-\\mu}{\\sigma}\\right)^2\\right)
$$

Sus parámetros son:

- $\\mu$: media o centro de la distribución;
- $\\sigma$: desviación estándar, que controla la dispersión.

Cuando $\\mu=0$ y $\\sigma=1$, hablamos de la **normal estándar**:

$$
Z\\sim N(0,1)
$$

Para convertir un valor $x$ a la escala estándar usamos el puntaje $z$:

$$
z=\\frac{x-\\mu}{\\sigma}
$$

La función $\\Phi(z)$ representa el área acumulada a la izquierda de $z$:

$$
\\Phi(z)=P(Z\\leq z)
$$

Por eso, para una variable normal:

$$
\\textcolor{#10b981}{P(\\textcolor{#f43f5e}{a}\\leq X\\leq \\textcolor{#06b6d4}{b})}
=
\\Phi\\left(\\frac{\\textcolor{#06b6d4}{b}-\\mu}{\\sigma}\\right)
-
\\Phi\\left(\\frac{\\textcolor{#f43f5e}{a}-\\mu}{\\sigma}\\right)
$$

La calculadora o Python pueden devolver el valor numérico, pero el significado sigue siendo geométrico: **una diferencia de áreas bajo la curva**. Es la misma resta $F(\\textcolor{#06b6d4}{b})-F(\\textcolor{#f43f5e}{a})$ de la sección anterior, con $\\Phi$ haciendo de antiderivada.

## **🧮 Python: calcular una probabilidad normal**

Una forma práctica de calcular $P(a\\leq X\\leq b)$ es usar la función de distribución acumulada de una normal:

~~~~python
from scipy.stats import norm

mu = 70
sigma = 10
a = 60
b = 85

probabilidad = norm.cdf(b, loc=mu, scale=sigma)
probabilidad -= norm.cdf(a, loc=mu, scale=sigma)

print(probabilidad)
~~~~

Las variables \`a\` y \`b\` del código son las mismas paredes $\\textcolor{#f43f5e}{a}$ y $\\textcolor{#06b6d4}{b}$ que mueves con los deslizadores, y \`norm.cdf\` es $\\Phi$. La operación implementada es exactamente:

$$
\\textcolor{#10b981}{
\\Phi\\left(\\frac{\\textcolor{#06b6d4}{b}-\\mu}{\\sigma}\\right)
-
\\Phi\\left(\\frac{\\textcolor{#f43f5e}{a}-\\mu}{\\sigma}\\right)}
$$

Cuatro formas de decir lo mismo: el **área verde** de la gráfica, la **integral** $\\int_{\\textcolor{#f43f5e}{a}}^{\\textcolor{#06b6d4}{b}}\\textcolor{#a855f7}{f(x)}\\,\\textcolor{#f59e0b}{dx}$, la **diferencia de acumuladas** de arriba, y las tres líneas de Python. La biblioteca evita hacer manualmente la aproximación numérica, pero no reemplaza la interpretación matemática.

## **🧠 Una conexión adicional: ecuaciones diferenciales separables**

Hasta aquí la integral ha servido para **acumular**: convertir una densidad en probabilidad. Pero la misma operación resuelve un problema distinto: **recuperar una función a partir de su tasa de cambio**. Ese es el terreno de las ecuaciones diferenciales, y vale la pena verlo porque ahí la constante de integración deja de ser un detalle y pasa a decidir cuál de todas las soluciones posibles es la nuestra.

Tomemos una ecuación diferencial separable como esta:

$$
\\frac{dy}{dx}=\\sqrt[3]{\\frac{x}{y}}
=\\frac{x^{1/3}}{y^{1/3}}
$$

Separando variables:

$$
y^{1/3}\\,dy=x^{1/3}\\,dx
$$

Integramos:

$$
\\frac34y^{4/3}=\\frac34x^{4/3}+C
$$

Multiplicando por $4$ y luego dividiendo entre $3$:

$$
y^{4/3}=x^{4/3}+C
$$

Finalmente:

$$
y=\\left(x^{4/3}+C\\right)^{3/4}
$$

Si imponemos $y(1)=8$:

$$
8=\\left(1+C\\right)^{3/4}
$$

$$
8^{4/3}=1+C
$$

$$
16=1+C
$$

$$
C=15
$$

Observa que aquí usamos una constante normalizada. En la forma anterior, sin normalizar:

$$
\\frac34y^{4/3}=\\frac34x^{4/3}+\\frac{45}{4}
$$

Las constantes $15$ y $45/4$ corresponden a dos formas equivalentes de escribir la misma solución.

## **📈 OVA 4: una familia de soluciones**

Mueve $C$ y observa cómo cambia la curva. El punto $(1,8)$ queda fijo como referencia; la solución que pasa exactamente por él usa $C=15$ en la forma normalizada.

<iframe src="/ovas/ode-separable.html" title="OVA: solución de una ecuación diferencial separable" loading="lazy"></iframe>

La derivada de la solución normalizada verifica la ecuación:

$$
y(x)=\\left(x^{4/3}+15\\right)^{3/4}
$$

$$
y'(x)
=
\\frac{x^{1/3}}{\\left(x^{4/3}+15\\right)^{1/4}}
=
\\frac{x^{1/3}}{y^{1/3}}
$$

La ecuación diferencial no solo produce una fórmula: produce una familia de curvas. La condición inicial selecciona una curva concreta.

## **⚠️ Errores frecuentes**

### Confundir variable aleatoria con distribución

La variable aleatoria es el objeto que puede tomar valores. La distribución indica cómo se reparte la probabilidad sobre esos valores.

### Confundir densidad con probabilidad

$$
f(x)\\neq P(X=x)
$$

En variables continuas, usamos:

$$
P(a\\leq X\\leq b)=\\int_a^b f(x)\\,dx
$$

### Distribuir una potencia sobre una suma

En general:

$$
(a+b)^r\\neq a^r+b^r
$$

Por eso:

$$
\\left(x^{4/3}+C\\right)^{3/4}
$$

debe conservarse con sus paréntesis.

### Perder la constante de integración

En una integral indefinida debe aparecer $+C$. En una integral definida, la constante se cancela al evaluar los límites.

## **✅ Conclusión**

La conexión central es esta:

$$
\\boxed{
\\textcolor{#a855f7}{\\text{densidad}}
\\xrightarrow{\\textcolor{#f59e0b}{\\text{integrar}}}
\\textcolor{#10b981}{\\text{probabilidad acumulada}}
}
$$

Violeta la altura, ámbar la operación que la acumula, verde el resultado. Los mismos tres colores que llevas viendo desde la primera gráfica.

La antiderivada ayuda a calcular integrales; la integral convierte una densidad en probabilidad; la normal estándar permite comparar valores con una escala común; y las ecuaciones diferenciales muestran cómo una tasa de cambio puede definir toda una familia de soluciones.

La probabilidad no es solo una tabla de porcentajes. Es una forma de razonar sobre incertidumbre usando funciones, áreas, integrales y modelos.

## **🔗 Referencias**

- [Goodfellow, Bengio y Courville — *Deep Learning*, capítulo 3: Probability and Information Theory](https://www.deeplearningbook.org/contents/prob.html)
- [SciPy — scipy.stats.norm](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.norm.html)
`,v=`---
title: "Construir modelos de ML con LLM: mapa del campo y qué funciona de verdad"
date: "2026-08-25"
slug: "llm-para-construir-modelos-ml"
description: "Estrategias, metodologías, técnicas y herramientas actuales para generar modelos de machine learning apoyándose en LLM — con la evidencia de dónde ayudan, dónde no y cómo evitar que el agente se atasque."
tags: ["IA", "Machine Learning", "LLM", "AutoML", "Agentes"]
---

<style>
/* ─────────────────────────────────────────────────────────────
   Glosario emergente — mismo mecanismo que el articulo de imagen
   a tensor. Un termino subrayado abre una ficha con su definicion.

   Todo con CSS: un checkbox oculto y su etiqueta. Sin JavaScript,
   porque el Markdown se renderiza con React y un <script> incrustado
   no llegaria a ejecutarse; y sin anclas #, porque el sitio usa
   HashRouter y cambiar el hash sacaria al lector del articulo.
   ───────────────────────────────────────────────────────────── */

.gl { display: inline; }

.gl-c {
  position: absolute;
  width: 1px; height: 1px;
  opacity: 0;
  pointer-events: none;
}

.gl-t {
  color: var(--electric-cyan, #55AAFF);
  border-bottom: 1px dashed rgba(85, 170, 255, 0.5);
  cursor: pointer;
  transition: color 140ms ease, border-color 140ms ease;
}
.gl-t::after { content: "\\00a0💡"; font-size: 0.85em; }
.gl-t:hover { color: #8cc6ff; border-bottom-color: #8cc6ff; }
.gl-c:focus-visible + .gl-t { outline: 2px solid var(--electric-cyan, #55AAFF); outline-offset: 2px; }

.gl-m { display: none; }
.gl-c:checked ~ .gl-m {
  display: block;
  position: fixed;
  inset: 0;
  z-index: 90;
}

.gl-bg {
  position: absolute;
  inset: 0;
  background: rgba(2, 1, 14, 0.74);
  cursor: pointer;
}

.gl-b {
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  width: min(430px, calc(100vw - 34px));
  max-height: calc(100vh - 40px);
  overflow-y: auto;
  padding: 21px 23px 17px;
  border: 1px solid rgba(85, 170, 255, 0.3);
  border-radius: 12px;
  background: #0a0a2e;
  box-shadow: 0 18px 55px rgba(0, 0, 0, 0.62);
  text-align: left;
}
.gl-b > b {
  display: block;
  margin-bottom: 8px;
  font-size: 16px;
  color: var(--electric-cyan, #55AAFF);
}
.gl-b > span {
  display: block;
  font-size: 14.5px;
  line-height: 1.62;
  color: #d8d8e8;
}
.gl-b > span + span { margin-top: 9px; }
.gl-b i {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-style: normal;
  font-size: 0.88em;
  color: #f59e0b;
}
.gl-x {
  display: inline-block;
  margin-top: 15px;
  padding: 6px 15px;
  border: 1px solid rgba(85, 170, 255, 0.35);
  border-radius: 999px;
  font-size: 12.5px;
  color: #9a9ac0;
  cursor: pointer;
  transition: color 140ms ease, border-color 140ms ease;
}
.gl-x:hover { color: #e8e8f0; border-color: var(--electric-cyan, #55AAFF); }
</style>

# **Construir modelos de ML con LLM: mapa del campo y qué funciona de verdad**

## **📌 Introducción: tres cosas distintas con el mismo nombre**

Cuando alguien dice *"uso IA para hacer modelos de machine learning"* puede estar hablando de tres cosas que no se parecen en nada:

1. Un agente que **escribe el pipeline** — carga los datos, entrena, evalúa, itera.
2. Un LLM que **es una pieza dentro del pipeline** — propone <span class="gl"><input type="checkbox" id="gl-feature" class="gl-c"><label for="gl-feature" class="gl-t">features</label><span class="gl-m"><label for="gl-feature" class="gl-bg"></label><span class="gl-b"><b>Feature (variable de entrada)</b><span>Cada una de las columnas que el modelo mira para predecir. Si predices el precio de un piso, sus features son los metros, el barrio, el año de construcción.</span><span><b>Ingeniería de features</b> es fabricar columnas nuevas a partir de las que ya tienes —dividir peso entre talla al cuadrado para obtener un IMC, marcar si una fecha cae en festivo—. Suele mover más la métrica que cambiar de algoritmo.</span><label for="gl-feature" class="gl-x">Entendido</label></span></span></span>, ajusta <span class="gl"><input type="checkbox" id="gl-hiper" class="gl-c"><label for="gl-hiper" class="gl-t">hiperparámetros</label><span class="gl-m"><label for="gl-hiper" class="gl-bg"></label><span class="gl-b"><b>Hiperparámetro</b><span>Los ajustes del modelo que <b>tú</b> eliges antes de entrenar: cuántos árboles, de qué profundidad, a qué ritmo aprende. No se aprenden de los datos, a diferencia de los parámetros internos.</span><span>Buscar la mejor combinación se llama <i>optimización de hiperparámetros</i>, y es un bucle de prueba y error caro: cada combinación exige entrenar el modelo entero otra vez.</span><label for="gl-hiper" class="gl-x">Entendido</label></span></span></span>, convierte texto en vectores.
3. Un LLM que **fabrica los datos** con los que se entrena otro modelo más pequeño.

Confundirlas es el error caro. Cada una se monta distinto, cuesta distinto y —sobre todo— **se evalúa distinto**. Este artículo es el mapa de las tres, con las herramientas concretas de 2025-2026 y, en la sección que más me importa, la evidencia de dónde el LLM no aporta nada medible.

<em>Estado del campo a septiembre de 2026. Es una materia que se mueve rápido: entre que escribí la primera versión y la revisé, el Reglamento de IA de la UE cambió de calendario y uno de los repositorios que cito dejó de existir. Las fechas de cada cifra están en los enlaces.</em>

| | El LLM es… | Produce | La pregunta que responde la evaluación |
|---|---|---|---|
| **A. Constructor** | ingeniero de ML | código de pipeline | ¿la métrica final es mejor que mi <span class="gl"><input type="checkbox" id="gl-baseline" class="gl-c"><label for="gl-baseline" class="gl-t">baseline</label><span class="gl-m"><label for="gl-baseline" class="gl-bg"></label><span class="gl-b"><b>Baseline (línea de partida)</b><span>El modelo sencillo y barato contra el que se compara todo lo demás: un GBDT con sus ajustes por defecto, o incluso «predecir siempre la clase mayoritaria».</span><span>Es la pieza más importante de cualquier evaluación honesta. Sin baseline, una cifra alta no dice nada: puede que el problema fuera fácil. <b>Toda la regla de la ablación de este artículo consiste en construir un buen baseline y ver si el LLM lo supera.</b></span><label for="gl-baseline" class="gl-x">Entendido</label></span></span></span>? |
| **B. Componente** | pieza del pipeline | features, hiperparámetros, embeddings | ¿el pipeline **con** el LLM gana al pipeline **sin** él? |
| **C. Profesor** | fábrica de datos | dataset etiquetado o sintético | ¿el modelo alumno gana al entrenado con los datos originales? |

Hay una constante que conviene fijar desde ahora, porque el marketing la difumina sin parar:

> **El LLM casi nunca es el modelo que predice.** Escribe el código que lo entrena, o le pasa features, o le fabrica <span style="color:#06b6d4">los datos</span>. Debajo casi siempre hay un <span class="gl"><input type="checkbox" id="gl-gbdt" class="gl-c"><label for="gl-gbdt" class="gl-t">gradient boosting</label><span class="gl-m"><label for="gl-gbdt" class="gl-bg"></label><span class="gl-b"><b>Gradient boosting (GBDT)</b><span>Las siglas son de <i>gradient boosted decision trees</i>. Es un modelo hecho de <b>muchos árboles pequeños encadenados</b>: cada árbol nuevo se entrena para corregir el error que dejaron los anteriores, y la predicción final es la suma de todos.</span><span>Es el caballo de batalla de los datos en tabla —filas y columnas— desde hace más de una década. Las implementaciones que verás nombradas aquí son <i>XGBoost</i>, <i>LightGBM</i> y <i>CatBoost</i>.</span><label for="gl-gbdt" class="gl-x">Entendido</label></span></span></span>, una red preentrenada o un encoder pequeño. Si no sabes distinguir esas dos capas, no puedes medir cuál de las dos te está fallando.

Hay además un eje transversal que afecta a las tres estrategias: la <span class="gl"><input type="checkbox" id="gl-doom-loop" class="gl-c"><label for="gl-doom-loop" class="gl-t">fiabilidad de la generación</label><span class="gl-m"><label for="gl-doom-loop" class="gl-bg"></label><span class="gl-b"><b>Doom loop (bucle degenerativo)</b><span>Una repetición que consume tokens, tiempo o ejecuciones sin producir progreso. Puede ser textual —el modelo repite una frase o un razonamiento— o conductual —el agente vuelve a ejecutar el mismo código, el mismo experimento o la misma corrección.</span><span>Liquid AI lo estudia como un fallo de inferencia: el contexto repetido hace cada vez más probable la misma continuación. En un agente de ML, la unidad que se repite puede ser una secuencia de herramientas completa.</span><label for="gl-doom-loop" class="gl-x">Entendido</label></span></span></span>. Un sistema puede acertar una vez y seguir siendo un mal agente si llega a la solución después de gastar la mayor parte del presupuesto en un bucle.

### **La lengua de color de este artículo**

Igual que en las visualizaciones, cada color significa lo mismo de principio a fin:

- <span style="color:#a855f7"><strong>violeta</strong></span> — lo que genera el LLM
- <span style="color:#10b981"><strong>esmeralda</strong></span> — lo que se entrena y se mide de verdad
- <span style="color:#06b6d4"><strong>cian</strong></span> — los datos
- <span style="color:#f59e0b"><strong>ámbar</strong></span> — el coste
- <span style="color:#f43f5e"><strong>rosa</strong></span> — la advertencia

Y una segunda ayuda: los términos subrayados con 💡 abren una ficha con su definición. Están puestos en el primer sitio donde el término aparece, así que si algo suena a jerga, probablemente lo tengas ahí a un clic.

---

## **🧭 Empieza por aquí: qué encaja en tu caso**

Antes de la teoría, el atajo. Describe tu problema y la visualización te dice qué estrategia aplica — y, cuando toca, por qué **ninguna**:

<iframe src="/ovas/llm-ml-decision.html" title="Decisor: qué papel juega el LLM en tu modelo" loading="lazy"></iframe>

Fíjate en que el panel siempre separa dos bloques: lo <span style="color:#a855f7">violeta</span> que aporta el LLM y lo <span style="color:#10b981">esmeralda</span> que realmente predice. Esa separación es el artículo entero en miniatura.

Va a soltarte nombres que todavía no hemos presentado —CAAFE, TabPFN v2, «sembrada con la configuración por defecto»—. No pasa nada: sigue leyendo, cada uno tiene su sección más abajo, y **vuelve aquí al final**. La segunda pasada por el decisor es la que sirve para decidir de verdad.

---

## **🏗️ Estrategia A — el LLM escribe el pipeline**

### **La metodología: búsqueda en el espacio del código**

La idea que destrabó este campo es de [AIDE](https://arxiv.org/abs/2502.13138) (Weco AI): tratar la ingeniería de ML como **un problema de optimización de código**, y el ensayo y error como **una búsqueda en árbol** sobre el espacio de soluciones posibles.

El bucle es siempre el mismo:

<span style="color:#a855f7">escribir</span> → <span style="color:#10b981">ejecutar y medir</span> → leer el error o la métrica → <span style="color:#a855f7">reescribir</span>

Lo que lo separa de pedirle ideas a un chat es la segunda flecha: la **función de fitness es la ejecución real**. El agente no opina sobre si su código va a funcionar; lo corre y lee el número. Cuando falla, lee el traceback. Esa es toda la diferencia.

Pero el bucle tiene un fallo propio que conviene medir: puede continuar sin avanzar. El agente puede reescribir casi el mismo bloque, volver a producir el mismo error o repetir una secuencia de herramientas que ya demostró no funcionar. Es un <span class="gl"><input type="checkbox" id="gl-doom-loop-2" class="gl-c"><label for="gl-doom-loop-2" class="gl-t">doom loop de agente</label><span class="gl-m"><label for="gl-doom-loop-2" class="gl-bg"></label><span class="gl-b"><b>Doom loop de agente</b><span>Un ciclo de generación o de acciones que parece razonamiento, pero no cambia el estado del experimento. Ejemplos: el mismo traceback dos veces seguidas, la misma configuración de entrenamiento con distinto texto alrededor o el mismo parche que vuelve a fallar.</span><span>La prueba no es que haya texto repetido: es que no aparece una observación nueva ni una decisión atribuible. El detector debe mirar tanto la salida del modelo como las llamadas a herramientas y los resultados.</span><label for="gl-doom-loop-2" class="gl-x">Entendido</label></span></span></span>. El agente necesita una condición de progreso, no solo una condición de error.

La regla operativa es sencilla: cada iteración debe producir una observación nueva, una modificación identificable o una mejora medible. Si no produce ninguna de las tres, se cuenta como estancamiento y consume presupuesto sin aportar evidencia.

### **El bucle, paso a paso**

Lo genérico es lo de arriba: escribir → ejecutar → leer → reescribir. Lo que verás abajo es el ciclo concreto de **MLE-STAR**, que tomo como ejemplo por ser el más completo de los publicados: la búsqueda web, la <span class="gl"><input type="checkbox" id="gl-ablacion" class="gl-c"><label for="gl-ablacion" class="gl-t">ablación</label><span class="gl-m"><label for="gl-ablacion" class="gl-bg"></label><span class="gl-b"><b>Ablación</b><span>Quitar una pieza y volver a medir, para saber cuánto aportaba esa pieza. Si al retirarla el resultado no se mueve, no aportaba nada — por muy convincente que sonara.</span><span>Aparece en dos niveles a lo largo del artículo, y conviene no confundirlos: aquí se le quitan <b>bloques al pipeline</b> para ver cuál pesa más; más adelante se le quita <b>el LLM al pipeline entero</b> para ver si aportó algo. Es el mismo gesto aplicado a escalas distintas.</span><label for="gl-ablacion" class="gl-x">Entendido</label></span></span></span> por bloque y los dos *checkers* son suyos, no del bucle genérico de AIDE.

<iframe src="/ovas/ml-agent-loop.html" title="El bucle de un agente que construye modelos, paso a paso" loading="lazy"></iframe>

Presta atención al contador <span style="color:#f59e0b">ámbar</span>: cada paso <span style="color:#10b981">esmeralda</span> entrena de verdad. Volveremos a ese número.

Un agente robusto necesita un estado adicional junto a «ejecutando» y «falló»: <span class="gl"><input type="checkbox" id="gl-stagnation-checker" class="gl-c"><label for="gl-stagnation-checker" class="gl-t">checker de estancamiento</label><span class="gl-m"><label for="gl-stagnation-checker" class="gl-bg"></label><span class="gl-b"><b>Checker de estancamiento</b><span>Un verificador que compara iteraciones para detectar que el agente repite la misma acción sin progreso. Puede comparar el traceback, el hash normalizado del código, la configuración del experimento, la métrica y la secuencia de herramientas.</span><span>Al detectar el bucle, no debe limitarse a pedir «intenta otra vez»: debe resumir el historial, bloquear la estrategia repetida, volver a un checkpoint o detener el intento.</span><label for="gl-stagnation-checker" class="gl-x">Entendido</label></span></span></span>. Así se evita confundir más tokens con más investigación.

### **Las herramientas, y qué aporta cada una de distinto**

**[AIDE](https://github.com/WecoAI/aideml)** — el origen. Árbol de búsqueda sobre soluciones. Es el <span class="gl"><input type="checkbox" id="gl-scaffold" class="gl-c"><label for="gl-scaffold" class="gl-t">andamiaje</label><span class="gl-m"><label for="gl-scaffold" class="gl-bg"></label><span class="gl-b"><b>Andamiaje (<i>scaffold</i>)</b><span>Es todo lo que rodea al LLM para convertirlo en un agente: el bucle que lo llama, las instrucciones que recibe, las herramientas que puede usar, la memoria de lo que ya intentó y las reglas de cuándo parar.</span><span>Distinguirlo del modelo importa mucho en este artículo: cuando un sistema mejora, la pregunta siempre es si mejoró el andamiaje o si simplemente le pusieron debajo un modelo más nuevo.</span><label for="gl-scaffold" class="gl-x">Entendido</label></span></span></span> contra el que se compara todo lo demás.

**[MLE-STAR](https://research.google/blog/mle-star-a-state-of-the-art-machine-learning-engineering-agents/)** (Google Research, NeurIPS 2025) — aporta dos ideas propias que valen más que su ranking:

- **Búsqueda web para sembrar la solución inicial.** En vez de partir de lo que el modelo recuerda de su preentrenamiento —congelado en una fecha—, busca qué se está usando hoy para esa tarea. Es la diferencia entre un ingeniero que lleva dos años sin leer nada y uno que abre el navegador.
- **Refinamiento dirigido por ablación.** En vez de reescribir el script entero cada vuelta, mide cuánto aporta cada bloque (preprocesado, features, modelo, ensamblado) y solo reescribe el que más pesa. Cambiar una pieza a la vez es lo que hace el resultado **atribuible**.

Trae además tres agentes de apoyo que valen su peso en oro y que casi nadie menciona: un **depurador** que insiste hasta que el script arranca, un **checker de fuga de datos** que revisa el preprocesado y genera una versión corregida si detecta contaminación entre train y test, y un **checker de uso de datos** que verifica que el script no esté ignorando ficheros que le entregaste. Se publicó como *sample* del ADK de Google, retirado del repositorio en julio de 2026 — el paper y su descripción de los tres módulos siguen siendo la referencia.

En un agente que se use de verdad añadiría un cuarto módulo: un **checker de estancamiento**. El depurador responde a «el código falla»; este responde a «el agente sigue haciendo lo mismo». Debe marcar como repetida una acción aunque el LLM haya cambiado la explicación que la acompaña.

**[R&D-Agent](https://github.com/microsoft/RD-Agent)** (Microsoft) — encuadra el trabajo como un proceso de investigación iterativo, no como un modelado suelto: propone hipótesis, las implementa, mide y acumula lo aprendido entre rondas.

**[MLZero / AutoGluon Assistant](https://arxiv.org/abs/2505.13941)** (Amazon, NeurIPS 2025) — multiagente y multimodal, con memoria semántica y episódica. Describes la tarea en lenguaje natural y el sistema percibe los datos, escribe el código, lo ejecuta y se depura solo, sin configuración. En su propio benchmark multimodal de 25 tareas reporta una tasa de éxito de 0,92.

### **El bucle que no aparece en la métrica**

Los agentes de construcción no deberían evaluarse solo por la mejor métrica que alcanzan. También hay que medir cuánto presupuesto gastan antes de llegar allí y cuánto de ese presupuesto se consumió repitiendo acciones.

Una instrumentación mínima guarda, por iteración:

- el hash del código normalizado y de la configuración del experimento;
- el traceback y su firma, ignorando rutas y números de línea variables;
- las herramientas llamadas y sus argumentos;
- la métrica, el tiempo, los tokens y el coste acumulado;
- si apareció una observación nueva o una mejora atribuible.

Con eso pueden reportarse la **tasa de doom loops**, los **tokens desperdiciados**, las **iteraciones hasta la primera mejora**, el **coste hasta la mejor solución** y la **tasa de éxito sin reintentos**. Un agente que gana después de ocho intentos, pero repite seis veces el mismo fallo, no es equivalente a uno que llega al mismo resultado en dos.

La comparación honesta conserva el mismo modelo base, temperatura, semilla y presupuesto, pero añade una regla de parada por estancamiento. De lo contrario, el sistema puede parecer mejor simplemente porque se le permitió seguir gastando.

### **Una intervención especializada: Antidoom**

Liquid AI propone una corrección más localizada para el primer nivel del problema: el modelo de lenguaje. Su método, [Antidoom](https://www.liquid.ai/blog/antidoom), genera ejemplos de respuestas repetitivas, localiza el primer token que inicia el bucle y entrena al modelo para preferir varias alternativas plausibles en esa posición.

La técnica se llama <span class="gl"><input type="checkbox" id="gl-ftpo" class="gl-c"><label for="gl-ftpo" class="gl-t">Final Token Preference Optimization (FTPO)</label><span class="gl-m"><label for="gl-ftpo" class="gl-bg"></label><span class="gl-b"><b>FTPO</b><span>Una variante de optimización por preferencias que modifica el token final de un prefijo que ya está a mitad de generación. En lugar de reentrenar una respuesta completa, marca como rechazado el token que inicia la repetición y como elegidos varios tokens alternativos.</span><span>La pérdida mantiene el resto de la distribución cerca del modelo de referencia. La intención es retirar un fallo concreto sin convertir la corrección en un nuevo sesgo general del modelo.</span><label for="gl-ftpo" class="gl-x">Entendido</label></span></span></span>. Es una adaptación LoRA del modelo, no un cambio del algoritmo de ML que el agente acaba entrenando.

Hay que mantener separadas las capas:

| Capa | Qué corrige | Ejemplo de intervención |
|---|---|---|
| **Modelo** | repetición textual durante la generación | Antidoom / FTPO |
| **Agente** | repetición de código, errores o herramientas | checker de estancamiento, memoria de acciones y reglas de parada |
| **Protocolo** | presupuesto desperdiciado y métricas infladas | coste hasta la mejor solución, tasa de loops y comparación con igual presupuesto |

Para quien consume una API cerrada, FTPO no es una opción operativa: no controla los pesos del modelo. Para quien mantiene un modelo abierto, sí es una línea de ajuste especializada. Aun así, debe validarse con tareas nuevas y vigilar el sobreentrenamiento: el objetivo es reducir bucles, no suprimir palabras como «Wait» o «Alternatively» en cualquier contexto.

Hay otro confusor: la temperatura. Subirla puede ayudar a escapar de una continuación repetitiva, pero es un parche de inferencia, no una reparación del modelo. Si el contexto ya ha reforzado la secuencia, el agente puede seguir atrapado; y una temperatura mayor también puede seleccionar tokens menos preferidos y empeorar la solución. La comparación debe fijar la temperatura y reportar cuánto tiempo, cuántos tokens y cuántos experimentos se consumieron antes de escapar.

### **⚠️ Los números que casi nadie cita bien**

Aquí hay que frenar, porque este es el punto donde el 90 % del contenido sobre el tema miente sin querer.

Primero, qué se está midiendo. **[MLE-bench](https://arxiv.org/abs/2410.07095)** (OpenAI) funciona como un torneo: toma **75 competiciones reales de <span class="gl"><input type="checkbox" id="gl-kaggle" class="gl-c"><label for="gl-kaggle" class="gl-t">Kaggle</label><span class="gl-m"><label for="gl-kaggle" class="gl-bg"></label><span class="gl-b"><b>Kaggle</b><span>Una plataforma donde empresas e instituciones publican un problema real con sus datos, y miles de personas compiten durante semanas por el mejor modelo. Cada competición tiene una <b>tabla de clasificación</b> pública que ordena a los participantes por su puntuación.</span><span>Por eso sirve de vara de medir para agentes: permite comparar su solución con lo que consiguieron personas que se dedicaron a fondo al mismo problema.</span><label for="gl-kaggle" class="gl-x">Entendido</label></span></span></span>** y mira si la solución del agente habría quedado en el podio de las personas que compitieron. Quedar en el podio es ganar <span class="gl"><input type="checkbox" id="gl-medalla" class="gl-c"><label for="gl-medalla" class="gl-t">medalla</label><span class="gl-m"><label for="gl-medalla" class="gl-bg"></label><span class="gl-b"><b>Medalla en Kaggle</b><span>En cada competición de Kaggle, las posiciones altas de la clasificación reciben medalla de <b>bronce, plata u oro</b> según en qué percentil quedaron. «Consigue medalla» significa <b>bronce o mejor</b>: entrar en ese tramo, no ganar la competición.</span><span>Es una vara razonable —competir con humanos que dedicaron semanas— pero también generosa. Fíjate siempre en el porcentaje de <b>oro</b> aparte, que es el que mide algo cercano a ganar.</span><label for="gl-medalla" class="gl-x">Entendido</label></span></span></span>. De esas 75, las **22 más fáciles** forman una versión reducida, **MLE-bench Lite**, y muchos resultados solo se miden ahí.

| Sistema | Qué prueba | Medalla |
|---|---|---|
| o1-preview + AIDE | las 75 | **16,9 %** |
| AIDE | solo las 22 fáciles | **25,8 %** |
| MLE-STAR + Gemini-2.0-Flash | solo las 22 fáciles | **43,9 %** |
| MLE-STAR + Gemini-2.5-Pro | solo las 22 fáciles | **63,6 %** |

Dos lecturas que solo aparecen al poner la tabla completa:

**Primera:** citar «64 % frente al 16,9 % de OpenAI» como prueba de progreso es comparar 22 competiciones fáciles contra las 75 completas. No mide lo mismo.

**Segunda, y más incómoda:** el mismo andamiaje, MLE-STAR, pasa de **43,9 % a 63,6 %** solo por cambiar el modelo base de Gemini-2.0-Flash a Gemini-2.5-Pro. Casi 20 puntos que no vienen de la arquitectura del agente sino del LLM que hay debajo. **El andamiaje importa menos de lo que sugiere su nombre en el paper.** Es una advertencia práctica: antes de invertir en un scaffold sofisticado, prueba tu scaffold sencillo con un modelo mejor.

### **Antes de creer un porcentaje, pregunta cinco cosas**

Esta lista sirve para cualquier titular de agentes, no solo para los de aquí. Si el paper o el post no responde a las cinco, el número no es comparable con nada:

1. **¿Qué prueba, y qué cuenta como éxito?** 22 competiciones fáciles y 75 de dificultad mixta no son la misma prueba, aunque las dos se llamen MLE-bench. Y «medalla» es bronce o mejor: el oro, lo más parecido a ganar, suele ser bastante menor — en la mejor fila de la tabla, 36,4 % frente al 63,6 %.
2. **¿Cuántos intentos?** Es la diferencia entre <span class="gl"><input type="checkbox" id="gl-passk" class="gl-c"><label for="gl-passk" class="gl-t">pass@1 o pass@8</label><span class="gl-m"><label for="gl-passk" class="gl-bg"></label><span class="gl-b"><b>pass@k</b><span>El porcentaje de tareas resueltas dando al sistema <b><i>k</i> intentos</b> y contando la tarea como acertada si <b>alguno</b> de ellos lo consigue. <i>pass@1</i> es un intento; <i>pass@8</i>, ocho.</span><span>Por eso <i>pass@8</i> siempre sale igual o mejor que <i>pass@1</i> — y por eso comparar el <i>pass@8</i> de uno con el <i>pass@1</i> de otro no dice nada. Además cuesta ocho veces más cómputo.</span><label for="gl-passk" class="gl-x">Entendido</label></span></span></span>: el mismo o1-preview + AIDE pasa del 16,9 % al 34,1 % con ocho intentos, que cuestan ocho veces más.
3. **¿Cuántas <span class="gl"><input type="checkbox" id="gl-semilla" class="gl-c"><label for="gl-semilla" class="gl-t">semillas</label><span class="gl-m"><label for="gl-semilla" class="gl-bg"></label><span class="gl-b"><b>Semilla (<i>seed</i>)</b><span>El número que fija el azar de un experimento: cómo se barajan los datos, cómo se inicializan los pesos, qué configuraciones prueba primero una búsqueda. Con la misma semilla, el experimento se repite idéntico.</span><span>Por eso se corre todo con varias semillas y se reporta la media con su margen: <b>un resultado con una sola semilla no distingue una mejora real de haber tenido suerte.</b> Cuando veas un porcentaje sin margen, pregunta cuántas semillas hubo detrás.</span><label for="gl-semilla" class="gl-x">Entendido</label></span></span></span>, y con qué margen?** Un porcentaje sin ± no permite saber si la diferencia con el rival cabe dentro del ruido.
4. **¿Qué modelo base?** Es la variable que más movió los resultados de esta tabla: casi 20 puntos sin tocar el agente.
5. **¿Con qué presupuesto, y contra qué referencia?** Un sistema que gana con el triple de horas no ganó — pagó. Y un acierto medido contra las respuestas de otros LLM mide parecido, no acierto. Es el caso de Jev: su «193,6× más rápido y 444,6× más barato» sale de [cuatro flujos de trabajo](https://evals.typesafe.ai/) diseñados por su propio equipo y calificados con la media de GPT-6 Astra y Fable 5.1, algo que ellos mismos reconocen.

### **La escala real del asunto**

Los benchmarks dan la cifra que el marketing omite. En MLE-bench cada intento dispone de:

> **36 vCPU · 440 GB de RAM · una Nvidia A10 de 24 GB · hasta 24 horas**, y todos los experimentos se repiten con 3 semillas.

Ahora sí, **el número del contador**. Recorre la visualización de arriba hasta el final y se para en **16 entrenamientos**: uno de la primera ejecución, cuatro por vuelta para medir la ablación de cada bloque —tres vueltas—, y uno más al ensamblar. Dieciséis entrenamientos completos para **un** intento, en **una** competición. Multiplícalo por las 3 semillas del protocolo y por las competiciones del benchmark, y ya tienes la factura que el titular omite.

Eso <span style="color:#f59e0b">cuesta dinero por iteración</span>. Cuando compares un agente contra tu baseline, la comparación honesta incluye esa factura.

---

## **🧩 Estrategia B — el LLM como pieza del pipeline**

Aquí el LLM no escribe el pipeline: **vive dentro de él**. Y la evaluación cambia: ya no basta con «mi modelo saca 0,91». Hay que responder si el pipeline **con** el LLM gana al pipeline **sin** él. Es decir: **ablación**, o no sabes nada.

Y aquí la palabra cambia de escala, que es algo que casi nunca se dice. En MLE-STAR la ablación quitaba **bloques del pipeline** para ver cuál pesaba más. Ahora quitamos **el LLM entero** para ver si aportó algo. Mismo gesto —retirar una pieza y volver a medir— aplicado un nivel más arriba. Es la lección metodológica que sostiene todo lo que viene después.

### **Ingeniería de features**

Es donde el LLM aporta algo que ningún <span class="gl"><input type="checkbox" id="gl-automl" class="gl-c"><label for="gl-automl" class="gl-t">AutoML</label><span class="gl-m"><label for="gl-automl" class="gl-bg"></label><span class="gl-b"><b>AutoML</b><span>Herramientas que automatizan la parte mecánica de construir un modelo: prueban varios algoritmos, ajustan sus hiperparámetros y combinan los mejores, sin que escribas ese código. <i>AutoGluon</i>, <i>MLJAR</i> y <i>auto-sklearn</i> son ejemplos.</span><span>Llevan años haciéndolo bien y son el rival de verdad contra el que hay que medir a un agente con LLM — no contra un modelo hecho a mano en una tarde.</span><label for="gl-automl" class="gl-x">Entendido</label></span></span></span> clásico puede: **conocimiento del mundo que no está en las columnas.** Que peso y talla dan un IMC. Que un código postal implica renta media. Que el 24 de diciembre no es un martes cualquiera para una serie de ventas.

**[CAAFE](https://github.com/noahho/CAAFE)** (NeurIPS 2023) — le describes el dataset en prosa y propone features nuevas de forma iterativa. El detalle que lo separa de pedirle ideas al chat: **verifica cada feature generada** contra validación y descarta las que no mejoran. La <span style="color:#a855f7">propuesta</span> es del LLM; el <span style="color:#10b981">veredicto</span> es de los datos.

**[FeatLLM](https://arxiv.org/abs/2404.09491)** — pensado para *few-shot*: le enseñas un puñado de ejemplos etiquetados y extrae **reglas** que separan las clases, que luego se materializan como features binarias.

**[LLM-FE](https://arxiv.org/abs/2503.14434)** — usa el LLM como operador de mutación dentro de un bucle evolutivo: cada generación propone variantes de features y la validación selecciona.

**Texto libre convertido en columnas.** Cuando la información vive en una columna de texto —una nota, una queja, una descripción—, el mismo patrón se aplica a **preguntas** en vez de a fórmulas. El [cookbook de *autoresearch*](https://docs.typesafe.ai/cookbooks/autoresearch_feature_discovery) de TypeSafe AI lo muestra con 2.000 reseñas de vino: un LLM (Claude Sonnet 5) propone preguntas sobre cada nota; [Jev](https://typesafe.ai/blog/introducing-system-one-models-and-jev) —un modelo lanzado en septiembre de 2026 que no genera texto, sino que responde preguntas cerradas con una probabilidad, y al que vuelvo en el etiquetado— las contesta fila a fila; y CatBoost aprende sobre esas respuestas. Error sobre 800 reseñas que el bucle nunca vio (RMSE en puntos del crítico; menos es mejor):

| Cómo se convierte la nota en predicción | RMSE |
|---|---|
| CatBoost leyendo la nota como conteo de palabras | 2,47 |
| Pedirle a Jev la puntuación directamente — Jev **como el modelo** | 2,15 |
| 18 preguntas de una sola ronda → CatBoost | 1,87 |
| 38 preguntas tras cinco rondas → CatBoost — Jev **como pieza** | **1,77** |

Dos lecturas. La primera confirma la tesis de este artículo con números: el mismo modelo rinde más como pieza que como predictor. La segunda repite la del estudio de hiperparámetros que verás en el contrapunto: la primera ronda hace casi todo el trabajo, y las cuatro siguientes solo bajan 0,10 puntos. Y pásale el checklist: un dataset, una corrida, cifras del propio fabricante — y **sin el baseline de embeddings**, que ellos mismos dejan como siguiente paso y que es justo la comparación de «Embeddings como features», un poco más abajo. <span style="color:#f59e0b">Un coste que la tabla no muestra:</span> cada fila nueva en producción es otra llamada a la API, no un vector calculado una vez en tu máquina.

### **Hiperparámetros y arquitectura**

**[AgentHPO](https://arxiv.org/abs/2402.01881)** deja que un agente lea la tarea, lance experimentos y ajuste según el historial. **[LLAMBO](https://arxiv.org/abs/2402.03921)** va más lejos: sustituye el proceso gaussiano dentro de la optimización bayesiana por predicciones del LLM.

La promesa es seductora: menos ensayos, configuración más simple, y de regalo una explicación en prosa de por qué eligió lo que eligió. Guarda esta sección en la cabeza — **es donde la evidencia se pone fea**, y volvemos a ella en el contrapunto.

### **Embeddings como features**

El patrón más aburrido y probablemente el más rentable: serializar cada fila a texto, pasarla por un <span class="gl"><input type="checkbox" id="gl-emb" class="gl-c"><label for="gl-emb" class="gl-t">modelo de embeddings congelado</label><span class="gl-m"><label for="gl-emb" class="gl-bg"></label><span class="gl-b"><b>Embedding congelado</b><span>Un <b>embedding</b> es la traducción de un texto a una lista de números —un vector— colocada de forma que los textos parecidos caen cerca. <b>Congelado</b> significa que ese modelo no se reentrena: se usa tal cual, como si fuera una calculadora.</span><span>La ventaja práctica es que el resultado <b>se puede guardar en caché</b>: calculas el vector de cada fila una vez, lo almacenas, y a partir de ahí tu pipeline no vuelve a llamar a ningún LLM — ni en entrenamiento ni en producción.</span><label for="gl-emb" class="gl-x">Entendido</label></span></span></span>, y alimentar el vector resultante a un modelo aguas abajo. Sin fine-tuning, sin llamadas en producción si cacheas.

El [trabajo de Koloski et al. sobre embeddings de LLM para datos tabulares](https://arxiv.org/abs/2502.11596) deja dos hallazgos que hay que leer juntos, porque por separado engañan. El primero es el esperable: **de media, el modelo grande gana** — «elegir LLM mayores, como LLama3, suele mejorar el rendimiento». El segundo es el útil: **BGE, mucho más pequeño, «es una buena elección global»** y es el que muestra las mejoras más consistentes entre datasets.

Traducido a decisión: el tamaño mueve la **magnitud** del cambio, no su dirección. Empieza por el pequeño, porque es el que te da un número estable y barato, y sube solo si la ablación dice que compensa.

### **Modelos fundacionales tabulares: el primo que no es un LLM**

**[TabPFN v2](https://www.nature.com/articles/s41586-024-08328-6)** (Hollmann et al., *Nature*, enero de 2025) no es un LLM, pero pertenece al mapa porque usa **exactamente el mismo truco**: preentrenar sobre un prior masivo y luego <span class="gl"><input type="checkbox" id="gl-incontext" class="gl-c"><label for="gl-incontext" class="gl-t">inferir en contexto</label><span class="gl-m"><label for="gl-incontext" class="gl-bg"></label><span class="gl-b"><b>Inferencia en contexto</b><span>El modelo no se entrena con tus datos: se los pasas <b>enteros como entrada</b>, igual que le pegarías un texto a un chat, y devuelve las predicciones en una sola pasada.</span><span>El «prior masivo» es lo que aprendió antes, durante su preentrenamiento, sobre millones de tablas artificiales generadas a propósito. Llega ya sabiendo cómo suelen comportarse los datos tabulares, así que le basta con ver los tuyos para responder.</span><label for="gl-incontext" class="gl-x">Entendido</label></span></span></span>, sin entrenar.

Está preentrenado sobre **millones de datasets sintéticos** generados con modelos causales estructurales. En inferencia le pasas tu tabla entera como contexto y te devuelve predicciones — sin ajuste, sin búsqueda de hiperparámetros, sin bucle. Los autores reportan que supera a todos los métodos anteriores en datasets de **hasta 10.000 muestras**, con una fracción del tiempo.

Si tu problema es tabular y pequeño, este debería ser tu primer baseline. Cuesta tres líneas y pone el listón donde debe estar.

---

## **🎓 Estrategia C — el LLM como profesor**

El LLM no toca el modelo final. **Fabrica los datos** con los que se entrena, y luego desaparece del camino.

### **Destilación**

Se generan tripletas \`(entrada, traza de razonamiento, salida)\` desde un modelo frontera y se entrena a un modelo pequeño para reproducirlas. Es literalmente cómo se construyó la ola 2025-2026 de modelos pequeños sorprendentemente buenos: las destilaciones de DeepSeek-R1 sobre Qwen y sobre Llama — R1 es el profesor; Qwen y Llama, los alumnos.

La ventaja no es la métrica: es que el resultado **se sirve barato, corre local y no depende de una API**.

### **Datos sintéticos y etiquetado**

Para clases raras, dominios de bajo recurso o corpus sin etiquetar, un LLM produce en horas lo que a un equipo de anotación le llevaría semanas. Con dos condiciones que no son negociables:

<span style="color:#f43f5e"><strong>Primera:</strong></span> **mide siempre sobre <span style="color:#06b6d4">un test real</span>**, nunca sintético. Los datos generados arrastran los sesgos del generador; evaluar sobre ellos es preguntarle al examinador que escribió el examen.

<span style="color:#f43f5e"><strong>Segunda:</strong></span> **el modelo más fuerte no siempre es el mejor profesor.** Hay evidencia —[PerSyn, «Find Your Optimal Teacher»](https://arxiv.org/abs/2510.10925), Zhang et al., ACL 2026— de que la elección del generador no sigue el ranking de capacidad — un modelo más potente puede producir trazas que el alumno no logra absorber. Compara al menos dos antes de fijar uno.

---

## **🛑 El contrapunto: lo que la evidencia dice de verdad**

Esta es la sección por la que escribí el artículo. Sin ella, lo anterior es un folleto.

### **1. Hiperparámetros: el resultado más incómodo del campo**

Rodrigues, Vas, DCosta y Prabhakaran fueron a comprobar si los optimizadores de hiperparámetros basados en LLM realmente ganan, con el presupuesto igualado y ocho datasets de OpenML. El título de su artículo ya trae la conclusión: [*When Is an LLM Worth It for Hyperparameter Optimization? A Budget-Matched Study on Tabular Data Finds the Warm-Start Is a Default Configuration, Not the Model*](https://arxiv.org/abs/2606.21641). El resultado desmonta la mecánica entera.

El asesor LLM parece arrancar muy por delante: **88,7 %** de accuracy en su primera evaluación, frente al **83,7 %** de random search. Salvo que —y aquí está el truco— **ese primer punto es la configuración por defecto, evaluada antes de la primera llamada al LLM.** No lo propuso el modelo. Venía en la caja.

Descontado eso, lo que las propuestas del LLM aportan de verdad, <span class="gl"><input type="checkbox" id="gl-pp" class="gl-c"><label for="gl-pp" class="gl-t">en puntos porcentuales y con su valor p</label><span class="gl-m"><label for="gl-pp" class="gl-bg"></label><span class="gl-b"><b>Puntos porcentuales (pp) y el valor p</b><span>Un <b>punto porcentual</b> es la diferencia entre dos porcentajes: pasar de 83 % a 84 % es +1 pp. Se usa para no confundirlo con «un 1 % más», que sería otra cosa.</span><span>El <b>valor p</b> responde a: si en realidad no hubiera ninguna diferencia, ¿cada cuánto el azar me daría una tan grande como la que veo? Un p de 0,92 significa «casi siempre» — o sea, <b>ningún indicio de mejora</b>. Por convención se habla de diferencia <i>significativa</i> cuando p baja de 0,05.</span><label for="gl-pp" class="gl-x">Entendido</label></span></span></span>:

| Métrica | Aporte real del LLM |
|---|---|
| Accuracy en validación cruzada (12 evaluaciones) | **+0,4 pp** |
| Accuracy en test | **−0,01 pp** (p = 0,92) |

Y cuando se le da a la búsqueda clásica **la misma semilla**:

- a las 2 evaluaciones, el asesor lidera por 0,20 pp
- a las 5, la ventaja ya no existe (−0,09 pp, no significativo)
- a las 12, el asesor **va por detrás** (−0,37 pp)

Sin semilla, <span class="gl"><input type="checkbox" id="gl-tpe" class="gl-c"><label for="gl-tpe" class="gl-t">TPE</label><span class="gl-m"><label for="gl-tpe" class="gl-bg"></label><span class="gl-b"><b>TPE y optimización bayesiana</b><span>Son los buscadores de hiperparámetros «clásicos», los que hay dentro de <i>Optuna</i> y compañía. En vez de probar combinaciones al azar, construyen un modelo de qué zonas del espacio han dado buenos resultados y prueban ahí.</span><span><i>TPE</i> son las siglas de <i>tree-structured Parzen estimator</i>. La <b>optimización bayesiana con proceso gaussiano</b> hace lo mismo con otra matemática. Para lo que aquí importa, ambas son la alternativa barata y sin API contra la que hay que comparar cualquier optimizador con LLM.</span><label for="gl-tpe" class="gl-x">Entendido</label></span></span></span> y la optimización bayesiana con proceso gaussiano lo empatan a las 12 evaluaciones y lo **superan por 0,6–0,8 pp a las 40** (p ≤ 10⁻⁴). En un dataset concreto (\`vehicle\`) el asesor se quedó clavado cerca de la configuración por defecto (73,3 %) mientras los clásicos alcanzaban 79,8–82,4 %: una brecha de 6 a 9 puntos **en contra** del LLM.

> **La recomendación de los autores, textual en su espíritu:** siembra la búsqueda clásica con una configuración por defecto sensata, en lugar de pagar un LLM dentro del bucle. Obtienes lo mismo, más barato y sin dependencia de una API.

Es el ejemplo perfecto de por qué la ablación no es opcional. Sin ella, alguien publica «nuestro optimizador LLM supera a random search en 5 puntos» — y es cierto, y no significa nada.

### **2. En tabular, el gradient boosting sigue ganando**

Ningún agente ha cambiado esto. XGBoost, LightGBM y CatBoost mantienen mejor sesgo inductivo que las redes neuronales **de unos miles a unas decenas de miles de filas**, que es el rango donde se midió: [Grinsztajn, Oyallon y Varoquaux](https://arxiv.org/abs/2207.08815) descartan los datasets de menos de 3.000 muestras y truncan sus comparaciones en 10.000 y 50.000.

Dos matices que suelen caerse al citarlo:

- Los propios autores avisan de que **la brecha se estrecha al crecer el conjunto**. El rango donde el GBDT gana cómodo no se extiende hasta el millón de filas por decreto; eso hay que medirlo en tus datos.
- [McElfresh et al.](https://arxiv.org/abs/2305.02997), con 19 algoritmos sobre 176 datasets, concluyen que el debate «redes contra GBDT» está sobredimensionado: el GBDT gana sobre todo cuando la distribución es **sesgada o irregular**, no siempre y en todas partes.

Añado una observación mía, que no es un hallazgo de benchmark y no debe leerse como tal: en las soluciones de agente que he leído, lo que acaba prediciendo es casi siempre un GBDT. El agente no lo sustituye — lo escribe mejor y más rápido de lo que lo escribirías tú a las tres de la mañana. Es un logro real, pero es un logro distinto del que se anuncia.

### **3. Contaminación: el matiz honesto**

La objeción evidente a MLE-bench es que los datasets son competiciones **públicas** de Kaggle: los modelos vieron enunciados, discusiones y soluciones ganadoras durante el preentrenamiento.

Los autores se la tomaron en serio y la midieron. **Reescribieron manualmente las 75 descripciones** para ofuscar de qué competición venía cada una, manteniendo la información esencial, y corrieron GPT-4o (AIDE) con 10 semillas sobre las versiones ofuscadas. Los resultados fueron similares a los originales. También pasaron el detector de plagio Dolos sobre todas las soluciones premiadas, sin encontrar nada. Y como Kaggle no libera los test sets, reconstruyeron particiones nuevas — lo que impide que un agente escriba las etiquetas de memoria.

Su conclusión, y la mía: **no hay evidencia de inflación sistemática por memorización**, aunque eso no descarta efectos más sutiles. Es un ejemplo de cómo se hace bien esta discusión, en contraste con el reflejo de gritar «contaminación» sin medirla.

### **4. Etiquetado: buen asistente, mal anotador**

Aquí hay un experimento que lo mide en vez de suponerlo. Schroeder, Roy y Kabbara lo [preregistraron](https://arxiv.org/abs/2507.15821), con 410 anotadores y más de 7.000 anotaciones sobre tareas subjetivas. Cuando se muestra la etiqueta sugerida por el LLM a un anotador humano, ocurren dos cosas: las sugerencias **no lo hicieron más rápido, pero sí subieron la confianza que declara en su propio juicio**. Y aparece anclaje — los anotadores «siguieron con fuerza las sugerencias del LLM, cambiando de forma significativa la distribución de etiquetas». Es decir: el corpus resultante se parece más al modelo que a las personas que supuestamente lo etiquetaron.

Súmale que las etiquetas de un LLM cambian con la versión del modelo, la temperatura y el contexto: dos corpus etiquetados con seis meses de diferencia no son el mismo corpus. Sin versionar prompt, modelo y parámetros, la reproducibilidad se evapora.

La forma que funciona no es sustituir: es **supervisión débil con auditoría** — el LLM propone a escala, y el humano revisa una muestra a ciegas y arbitra donde el modelo duda.

La última parte —«donde el modelo duda»— solo es operativa si la duda llega en un número fiable. Esa es la apuesta de [Jev](https://typesafe.ai/blog/introducing-system-one-models-and-jev), que TypeSafe AI lanzó el 15 de septiembre de 2026 en acceso anticipado: un modelo que **no genera texto**. Le declaras preguntas en código —elegir una de hasta 255 categorías, puntuar en una escala, sí o no— y devuelve cada respuesta con su probabilidad, entrenado para que esa probabilidad esté <span class="gl"><input type="checkbox" id="gl-calib" class="gl-c"><label for="gl-calib" class="gl-t">calibrada</label><span class="gl-m"><label for="gl-calib" class="gl-bg"></label><span class="gl-b"><b>Probabilidad calibrada</b><span>Un modelo está <b>calibrado</b> cuando sus probabilidades significan lo que dicen: de todas las respuestas que da con un 80 % de confianza, acierta más o menos el 80 %.</span><span>Sin calibración, un 0,95 es solo un número alto: no dice cuántas veces se equivoca. Con calibración puedes fijar un umbral y saber de antemano qué fracción de errores dejas pasar. Se comprueba agrupando las predicciones por confianza y comparando cada grupo con su acierto real sobre etiquetas humanas.</span><label for="gl-calib" class="gl-x">Entendido</label></span></span></span>. Con un etiquetador así, la auditoría se vuelve un umbral: lo que supera la confianza fijada entra al corpus, lo que queda por debajo va al humano. Y las probabilidades pueden servir de etiquetas blandas, con una cautela que va en los avisos.

<span style="color:#f43f5e"><strong>Cuatro avisos.</strong></span> La calibración aún no tiene verificación independiente. La prueba que publica el propio fabricante es pequeña, pero contra etiquetas que no puso otro LLM —el código que cada empresa declara—: [60 informes anuales de la SEC](https://docs.typesafe.ai/cookbooks/classification_using_confidence) clasificados en 75 sectores; el umbral de 0,9 los parte en dos mitades; en la segura acierta el 90 %, y en la otra, el 40 %. Repite esa prueba sobre una muestra tuya etiquetada a mano antes de fijar el umbral — y hazlo en tu idioma: el inglés es su idioma principal, y el fabricante avisa que los demás no rinden igual. Segundo: las probabilidades no son coherentes entre preguntas. En su propia [lista de puntos débiles](https://docs.typesafe.ai/model-jaggedness/jev-1.13), «¿pide un reembolso?» y «¿pide algo que no sea un reembolso?» dan 0,72 y 0,47 sobre el mismo mensaje, que suman 1,19; no lleves un umbral de un tipo de pregunta a otro. Tercero: el anclaje que midieron Schroeder, Roy y Kabbara no desaparece porque la sugerencia venga con porcentaje: si el anotador ve la etiqueta propuesta, la sigue — revisa a ciegas. Y cuarto: es un servicio por API, sin pesos ni paper; lo que eso implica para datos sensibles está en Riesgos operativos.

---

## **🧰 Recetario**

| Tu situación | Qué aporta el <span style="color:#a855f7">LLM</span> | Qué <span style="color:#10b981">predice</span> de verdad |
|---|---|---|
| Tabular < 10k filas | CAAFE, si las columnas significan algo | TabPFN v2 primero; AutoGluon de control |
| Tabular grande **con** semántica | CAAFE / LLM-FE para features de dominio | LightGBM o CatBoost + Optuna |
| Tabular grande **sin** semántica | nada demostrable | GBDT + búsqueda clásica sembrada con el defecto |
| Texto con pocas etiquetas | etiquetar y destilar; un modelo de decisión como Jev si quieres la confianza de cada etiqueta | encoder pequeño afinado (DeBERTa, MiniLM) |
| Texto con muchas etiquetas | embeddings congelados | clasificador ligero sobre el vector |
| Texto libre como columna de una tabla | proponer preguntas sobre el texto; un modelo tipo Jev las responde por fila | CatBoost sobre las respuestas, comparado contra embeddings |
| Imagen, pocas por clase | generación dirigida para las clases raras | transfer learning sobre una red preentrenada (timm) |
| Imagen, muchas y presupuesto normal | nada que compense | transfer learning, o AutoGluon multimodal si no quieres elegir arquitectura |
| Multimodal | AutoGluon Assistant / MLZero escribe todo | el pipeline que genere (AutoGluon debajo) |
| Agente que repite errores o experimentos | checker de estancamiento y memoria de acciones | la misma solución, alcanzada con menos coste |
| Problema abierto y presupuesto alto | MLE-STAR o R&D-Agent | la red o el ensamblado que el agente elija |

### **El caso especial: cuando el pipeline *es* un programa LLM**

Si lo que construyes no es un clasificador sino un sistema de varios pasos con LLM dentro, tu «entrenamiento» es la **optimización del programa** — y existe tooling serio para eso.

Queda fuera del mapa de las tres estrategias —aquí no se construye un clasificador— pero merece el apunte, porque mucha gente llega a este artículo buscando justo esto.

**[DSPy](https://dspy.ai)** te deja declarar el programa y optimizarlo contra una métrica, con optimizadores como \`MIPROv2\` o **[GEPA](https://github.com/gepa-ai/gepa)** (ICLR 2026). GEPA cambia el planteamiento: en vez de optimizar contra una recompensa escalar, **lee las trazas de ejecución completas** —errores, logs—, diagnostica el fallo en lenguaje natural y mantiene un frente de Pareto de candidatos. Sus cifras: supera a GRPO en **6 % de media** usando **hasta 35× menos <span class="gl"><input type="checkbox" id="gl-rollout" class="gl-c"><label for="gl-rollout" class="gl-t">rollouts</label><span class="gl-m"><label for="gl-rollout" class="gl-bg"></label><span class="gl-b"><b>Rollout</b><span>Una ejecución completa del programa de principio a fin sobre un ejemplo, para ver qué puntuación saca. Es la unidad de coste de estos métodos: cada rollout son llamadas al modelo, y se pagan.</span><span>Por eso «35× menos rollouts» es la mitad interesante de la cifra: no es solo que quede mejor, es que llega ahí gastando mucho menos.</span><label for="gl-rollout" class="gl-x">Entendido</label></span></span></span>**, y a MIPROv2 en **más de un 10 %**. Con el matiz que este artículo predica: ese +12 % de AIME-2025 es la fila de Qwen3 8B (MIPROv2 20,00 → GEPA 32,00), y **en esa misma fila GRPO saca 38,00** y les gana a las dos.

\`\`\`python
import dspy

optimizer = dspy.GEPA(
    metric=mi_metrica,
    max_metric_calls=150,
    reflection_lm="openai/gpt-5",
)
programa_optimizado = optimizer.compile(
    student=MiPrograma(),
    trainset=trainset,
    valset=valset,
)
\`\`\`

> Hay datos de entrenamiento, hay una métrica, hay validación y **hay sobreajuste**. Optimizar un programa LLM *es* entrenar un modelo, con todas las trampas metodológicas del oficio incluidas — <span style="color:#f43f5e">la ablación también aplica aquí</span>.

También hay que vigilar los loops del propio programa. Un optimizador puede mejorar la métrica mientras vuelve a intentar la misma llamada, genera la misma salida o consume rollouts en una rama que ya no tiene posibilidades. La traza de cada rollout debe conservar la acción, el resultado y el coste, para que el optimizador pueda distinguir exploración de repetición.

### **La regla que cierra el recetario**

> **Si no puedes hacer la ablación, no sabes si el LLM aportó.**

Baseline sin LLM. Pipeline con LLM. Mismo presupuesto de cómputo, mismos <span class="gl"><input type="checkbox" id="gl-fold" class="gl-c"><label for="gl-fold" class="gl-t">folds</label><span class="gl-m"><label for="gl-fold" class="gl-bg"></label><span class="gl-b"><b>Fold (validación cruzada)</b><span>Partes tus datos en <i>k</i> trozos del mismo tamaño — cada trozo es un <b>fold</b>. Entrenas <i>k</i> veces, dejando fuera un fold distinto cada vez para medir, y promedias los <i>k</i> resultados.</span><span>Sirve para no fiarlo todo a una única partición afortunada. Y para comparar dos pipelines hay que usar <b>exactamente los mismos folds</b> en ambos: si cada uno se mide sobre particiones distintas, la diferencia que veas puede ser solo el corte.</span><label for="gl-fold" class="gl-x">Entendido</label></span></span></span>, misma semilla. La diferencia entre ambos, con su intervalo de confianza, es lo único que cuenta. Todo lo demás es anécdota bien contada.

Con Jev, la ablación tiene atajo: TypeSafe publica un [adaptador](https://github.com/typesafe-ai/system-one-adapter-python) que responde las mismas preguntas con un LLM de OpenAI o de Anthropic, con la misma interfaz. Cambiar de motor es una línea; no hacer la comparación deja de tener excusa.

---

## **🚨 Riesgos operativos**

**Fuga de datos en código generado.** Ya la viste dos veces —en el paso 7 de la visualización y en el checker de MLE-STAR— y aparece aquí por una sola razón, que es la regla operativa: **si tu agente no trae ese checker, el checker eres tú.** Revisa el preprocesado generado antes de creerte la métrica.

<span style="color:#f43f5e"><strong>Los datos no pueden salir de casa.</strong></span> Si trabajas con historia clínica, datos financieros o cualquier cosa bajo contrato de confidencialidad, esta restricción llega antes que cualquier decisión técnica y descarta de golpe los agentes y las API externas. Lo que queda sigue siendo mucho: AutoML local (**AutoGluon**, **MLJAR**), **TabPFN v2** en tu propia máquina —que es inferencia, no entrenamiento, y cabe en una GPU modesta— o un LLM autoalojado para la parte de features. Cuenta con que ese modelo autoalojado rendirá por debajo del modelo frontera con el que están hechas las cifras de los papers: la comparación válida deja de ser contra el paper y pasa a ser contra tu propio baseline. Si la restricción es contractual y no técnica, algunos servicios por API ofrecen garantías: TypeSafe, por ejemplo, no entrena con los datos de sus clientes y ofrece retención cero, pero solo en su plan enterprise. Si eso basta lo decide tu contrato, no la ficha técnica.

**Reproducibilidad.** Versiona el prompt, el modelo, la temperatura y la fecha, igual que versionas el \`random_state\`. Un pipeline que depende de un modelo servido por API no es reproducible por defecto: es reproducible *mientras* esa versión siga en línea. Con los modelos de decisión hay un matiz más: ni la misma petición devuelve siempre lo mismo. En un [cookbook del propio TypeSafe](https://docs.typesafe.ai/cookbooks/consistency_choice_cookbook), 15 repeticiones sobre el mismo post —idéntico salvo un identificador irrelevante— coincidieron con la etiqueta mayoritaria el 90,8 % de las veces; exigiendo una probabilidad mínima de 0,60, la coincidencia sube al 99,2 %, a cambio de etiquetar en automático solo el 74,2 %. Y fija la versión (\`jev-1.13.0\`), no el alias \`jev-latest\`, que [se mueve sin aviso](https://docs.typesafe.ai/models) cuando sale una nueva.

**Loops y estancamiento.** El agente puede gastar el presupuesto repitiendo texto, código o herramientas sin producir una observación nueva. Registra una <span class="gl"><input type="checkbox" id="gl-action-signature" class="gl-c"><label for="gl-action-signature" class="gl-t">firma de acción</label><span class="gl-m"><label for="gl-action-signature" class="gl-bg"></label><span class="gl-b"><b>Firma de acción</b><span>Una representación comparable de una acción del agente: herramienta, argumentos relevantes, código normalizado, configuración del experimento y resultado.</span><span>Sirve para detectar que dos iteraciones son la misma aunque cambien comentarios, rutas temporales, números de línea o la explicación en lenguaje natural.</span><label for="gl-action-signature" class="gl-x">Entendido</label></span></span></span> de cada iteración y detén o redirige el proceso cuando se repita sin mejora. La temperatura puede ayudar a explorar otra salida, pero no sustituye esta regla de parada.

<span style="color:#f59e0b"><strong>Coste.</strong></span> Un intento de agente puede consumir 24 horas de cómputo. Multiplícalo por semillas y por competición. Si tu problema se resuelve con LightGBM y Optuna en veinte minutos, el agente no es una mejora: es una factura.

**Gobernanza.** El calendario del Reglamento de IA de la UE cambió mientras este artículo se escribía, y conviene tener la versión buena. La fecha general de aplicación era el **2 de agosto de 2026**, pero el [Reglamento (UE) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng) —el «Omnibus digital sobre IA», en vigor desde el 27 de julio de 2026— **aplazó las obligaciones de alto riesgo**: al **2 de diciembre de 2027** las del Anexo III (biometría, educación, empleo, infraestructura crítica) y al **2 de agosto de 2028** las de los productos del Anexo I.

Lo que **sí es exigible ya**: las prohibiciones del artículo 5, las obligaciones de los modelos de propósito general, y la transparencia del [artículo 50](https://artificialintelligenceact.eu/article/50/) — que alcanza al etiquetado de contenido generado por IA. Las sanciones no se movieron: hasta **35 millones de euros o el 7 %** de la facturación mundial para las prohibiciones, 15 M€ / 3 % y 7,5 M€ / 1 % para el resto. Un dataset etiquetado por un LLM sin trazabilidad sigue siendo un problema de cumplimiento además de uno metodológico; solo que con más plazo del que parecía hace unos meses.

---

## **✅ Conclusión**

Vuelve a la tabla del principio, que es lo único que hay que llevarse:

- **A. Constructor** — real y útil, sobre todo en multimodal y en problemas abiertos donde el trabajo aburrido es el pegamento. Pero mide en la variante correcta del benchmark, y ten presente que **cambiar el modelo base movió a MLE-STAR casi 20 puntos** sin tocar el andamiaje.
- **B. Componente** — el mejor retorno está en **features con conocimiento de dominio** y en **embeddings congelados**. En hiperparámetros, la evidencia con presupuesto igualado dice que no.
- **C. Profesor** — la más madura de las tres, y la que da modelos que se sirven baratos. A cambio exige disciplina: test real, auditoría humana a ciegas, y comparar generadores.
- **Fiabilidad transversal** — mide y corta los *doom loops*. Un checker de estancamiento en el agente evita repetir código y herramientas; Antidoom/FTPO puede corregir el modelo abierto que genera la repetición textual. Ninguna de las dos cosas sustituye una evaluación con presupuesto igualado.

Y la constante que atraviesa las tres: **el LLM casi nunca es el modelo.** Es el <span style="color:#a855f7">violeta</span> que propone. Lo <span style="color:#10b981">esmeralda</span> —lo que entrena, lo que mide, lo que se despliega— sigue siendo tuyo, y sigue siendo donde se gana o se pierde.

---

## **🔗 Referencias**

**Agentes constructores**
- Chan et al. — [MLE-bench: Evaluating Machine Learning Agents on Machine Learning Engineering](https://arxiv.org/abs/2410.07095) (OpenAI) · [repositorio](https://github.com/openai/mle-bench)
- Jiang et al. — [AIDE: AI-Driven Exploration in the Space of Code](https://arxiv.org/abs/2502.13138) (Weco AI)
- Nam et al. — [MLE-STAR: Machine Learning Engineering Agent via Search and Targeted Refinement](https://arxiv.org/abs/2506.15692) (Google Research, NeurIPS 2025) · [blog](https://research.google/blog/mle-star-a-state-of-the-art-machine-learning-engineering-agents/)
- [R&D-Agent](https://github.com/microsoft/RD-Agent) (Microsoft)
- Fang et al. — [MLZero: A Multi-Agent System for End-to-end Machine Learning Automation](https://arxiv.org/abs/2505.13941) (Amazon, NeurIPS 2025)
- Liquid AI — [Reducing Doom Loops with Final Token Preference Optimization](https://www.liquid.ai/blog/antidoom) · [código y pipeline Antidoom](https://github.com/Liquid4All/antidoom)
- Pipis et al. — [Wait, Wait, Wait... Why Do Reasoning Models Loop?](https://arxiv.org/abs/2512.12895) (ICML 2026)

**El LLM como componente**
- Hollmann, Müller & Hutter — [CAAFE: Context-Aware Automated Feature Engineering](https://github.com/noahho/CAAFE) (NeurIPS 2023)
- Han et al. — [Large Language Models Can Automatically Engineer Features for Few-Shot Tabular Learning](https://arxiv.org/abs/2404.09491) (FeatLLM)
- Koloski et al. — [LLM Embeddings for Deep Learning on Tabular Data](https://arxiv.org/abs/2502.11596)
- Abhyankar, Shojaee & Reddy — [LLM-FE: Automated Feature Engineering for Tabular Data with LLMs as Evolutionary Optimizers](https://arxiv.org/abs/2503.14434) (Virginia Tech, TMLR)
- Liu et al. — [Large Language Model Agent for Hyper-Parameter Optimization](https://arxiv.org/abs/2402.01881) (AgentHPO)
- Liu, Astorga, Seedat & van der Schaar — [Large Language Models to Enhance Bayesian Optimization](https://arxiv.org/abs/2402.03921) (LLAMBO, ICLR 2024)
- Hollmann et al. — [Accurate predictions on small data with a tabular foundation model](https://www.nature.com/articles/s41586-024-08328-6) (TabPFN v2, *Nature*, 2025)

**El contrapunto**
- Rodrigues, Vas, DCosta & Prabhakaran — [When Is an LLM Worth It for Hyperparameter Optimization? A Budget-Matched Study on Tabular Data Finds the Warm-Start Is a Default Configuration, Not the Model](https://arxiv.org/abs/2606.21641)
- Grinsztajn, Oyallon & Varoquaux — [Why do tree-based models still outperform deep learning on typical tabular data?](https://arxiv.org/abs/2207.08815) (NeurIPS 2022, Datasets & Benchmarks)
- McElfresh et al. — [When Do Neural Nets Outperform Boosted Trees on Tabular Data?](https://arxiv.org/abs/2305.02997) (NeurIPS 2023, Datasets & Benchmarks)
- Shwartz-Ziv & Armon — [Tabular Data: Deep Learning is Not All You Need](https://arxiv.org/abs/2106.03253)
- Schroeder, Roy & Kabbara — [Just Put a Human in the Loop? Investigating LLM-Assisted Annotation for Subjective Tasks](https://arxiv.org/abs/2507.15821) (Findings of ACL 2025)
- TypeSafe AI — [Introducing System One Models & Jev](https://typesafe.ai/blog/introducing-system-one-models-and-jev) (septiembre de 2026) · [workflow evals](https://evals.typesafe.ai/)
- TypeSafe AI — documentación de Jev: [autoresearch de features](https://docs.typesafe.ai/cookbooks/autoresearch_feature_discovery) · [clasificación con confianza](https://docs.typesafe.ai/cookbooks/classification_using_confidence) · [autoconsistencia](https://docs.typesafe.ai/cookbooks/consistency_choice_cookbook) · [puntos débiles de jev-1.13](https://docs.typesafe.ai/model-jaggedness/jev-1.13) · [modelos y versiones](https://docs.typesafe.ai/models) · [adaptador a LLM](https://github.com/typesafe-ai/system-one-adapter-python)

**Optimizar programas LLM**
- Agrawal et al. — [GEPA: Reflective Prompt Evolution Can Outperform Reinforcement Learning](https://arxiv.org/abs/2507.19457) (ICLR 2026) · [repositorio](https://github.com/gepa-ai/gepa)
- [DSPy](https://dspy.ai)

**Panorámicas**
- [Large Language Model-based Data Science Agent: A Survey](https://arxiv.org/abs/2508.02744)
- [Open-source AutoML projects in 2026](https://mljar.com/blog/open-source-automl-projects-in-2026/)
`,h=`---
title: "Tu primera API con base de datos: la teoría antes que el framework"
date: "2026-09-02"
slug: "primera-api-con-base-de-datos"
description: "Qué es de verdad una API sobre una base de datos —HTTP, verbos, códigos de estado, recursos y restricciones— y luego los dos caminos para construirla: PostgREST, que la genera desde el esquema, y Flask, que la escribes a mano."
tags: ["API", "REST", "PostgreSQL", "PostgREST", "Flask", "Backend"]
---

# **Tu primera API con base de datos: la teoría antes que el framework**

## **📌 Introducción: una API es un contrato, no un montón de rutas**

Casi todos los tutoriales de «tu primera API» empiezan instalando algo. Este empieza un paso antes, porque el error que más caro sale no es de framework: es no haber entendido qué se está prometiendo.

Una API sobre una base de datos es **un contrato entre dos programas que no se conocen**. Dice qué se puede pedir, con qué palabras, qué llega de vuelta y qué pasa cuando algo va mal. El framework es la manera de cumplir ese contrato, no el contrato.

Y una vez lo ves así, aparece la decisión que estructura todo el artículo: hay **dos maneras honestas de cumplirlo**.

| | La API la genera… | Tú escribes… | Brilla cuando… |
|---|---|---|---|
| **PostgREST** | la base de datos, leyendo su propio esquema | SQL: tablas, restricciones, roles, políticas | el trabajo es exponer datos con filtros, orden y permisos |
| **Flask** | tu código, ruta por ruta | Python: rutas, validación, transacciones, errores | hay lógica, orquestación o efectos fuera de la base |

La trampa es la tercera opción, la que no está en la tabla y es la que más se ve: **escribir a mano un CRUD que solo repite el esquema**. Eso es PostgREST hecho peor, más lento de mantener y con más sitios donde equivocarse.

> Si tu endpoint hace \`SELECT\`, convierte a JSON y devuelve — y nada más — no has escrito una API: has escrito una traducción manual de tu esquema. Que sea buena idea o no depende de si algún día vas a añadir la parte que sí es tuya.

### **La lengua de color de este artículo**

Igual que en las visualizaciones, cada color significa lo mismo de principio a fin:

- <span style="color:#06b6d4"><strong>cian</strong></span> — la petición: lo que envía el cliente
- <span style="color:#10b981"><strong>esmeralda</strong></span> — la respuesta cuando sale bien
- <span style="color:#f43f5e"><strong>rosa</strong></span> — el error
- <span style="color:#a855f7"><strong>violeta</strong></span> — el esquema de la base de datos
- <span style="color:#f59e0b"><strong>ámbar</strong></span> — el código que escribes tú

Guarda las dos últimas: la segunda mitad del artículo es, literalmente, ver cuánto <span style="color:#a855f7">violeta</span> y cuánto <span style="color:#f59e0b">ámbar</span> hace falta para el mismo trabajo.

---

# **Parte I — La teoría**

## **🌐 Qué está pasando de verdad**

Un cliente —un navegador, una app móvil, un script de Python— abre una conexión a un servidor, envía un bloque de texto y recibe otro bloque de texto. Eso es todo. HTTP es un formato de mensajes, y los dos mensajes tienen la misma forma:

\`\`\`
línea inicial      ← qué quiero / cómo salió
cabeceras          ← metadatos sobre el mensaje
(línea en blanco)
cuerpo             ← los datos, si los hay
\`\`\`

Hay una propiedad de HTTP que conviene tener clara desde el primer día: **es sin estado**. El servidor no recuerda nada entre una petición y la siguiente. Cada mensaje llega solo y tiene que traer todo lo necesario para ser entendido — incluida la prueba de quién eres. Por eso el token de autenticación viaja en *cada* petición y no «se inicia sesión» en el sentido de una aplicación de escritorio.

De ahí sale casi todo lo demás. Que el servidor no recuerde nada es lo que permite poner cinco servidores detrás de un balanceador sin coordinarlos, cachear respuestas en un proxy y reintentar peticiones sin miedo.

### **Míralo en el cable**

Antes de seguir con la teoría, juega con ella. Arma peticiones distintas y mira exactamente qué viaja y qué vuelve:

<iframe src="/ovas/api-http-anatomia.html" title="Anatomía de una petición HTTP: arma la petición y mira la respuesta" loading="lazy"></iframe>

Fíjate especialmente en la tira de abajo, la **escalera de comprobaciones**. Cada respuesta se decide en un peldaño concreto y el orden no es decorativo — volveremos a él en dos secciones.

---

## **🔤 Los verbos: el idioma ya existe**

El error más común de una primera API es inventar un vocabulario que HTTP ya tenía:

\`\`\`
❌ POST /obtenerLibro
❌ POST /borrarLibro?id=7
❌ GET  /crearPrestamo?libro=42&socio=8
\`\`\`

Eso no es «REST simplificado», es RPC con URLs bonitas. Y el problema no es de estilo: **rompe garantías reales**. Ese último \`GET\` que crea un préstamo es una bomba, porque un \`GET\` promete no cambiar nada — y hay proxies, precargadores del navegador y rastreadores que llaman a los \`GET\` que encuentran, sin preguntar.

[RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html), que desde 2022 es *la* referencia de la semántica de HTTP, define dos propiedades que hay que memorizar:

- **Seguro** — «sus semánticas son esencialmente de solo lectura; los efectos secundarios no son esenciales al propósito del método».
- **Idempotente** — «N peticiones idénticas tienen el mismo efecto que una sola».

| Verbo | Seguro | Idempotente | Para qué es |
|---|---|---|---|
| \`GET\` | ✅ | ✅ | leer un recurso |
| \`HEAD\` | ✅ | ✅ | leer solo las cabeceras |
| \`OPTIONS\` | ✅ | ✅ | preguntar qué se puede hacer aquí |
| \`POST\` | ❌ | ❌ | crear dentro de una colección; **el servidor elige la URL** |
| \`PUT\` | ❌ | ✅ | reemplazar el recurso entero en una URL que **tú** eliges |
| \`PATCH\` | ❌ | ❌ | modificar algunos campos |
| \`DELETE\` | ❌ | ✅ | borrar |

Dos consecuencias prácticas que casi nadie explica:

**\`POST\` es el único que no es idempotente**, y por eso reintentar un \`POST\` tras un *timeout* es peligroso: puede que la primera llamada sí llegara y acabes con dos préstamos. Reintentar un \`PUT\` o un \`DELETE\` no tiene ese riesgo. Cuando necesites que un \`POST\` sea seguro de reintentar, la solución es una **clave de idempotencia** que el cliente genera y el servidor recuerda.

**\`PUT\` reemplaza, \`PATCH\` modifica.** Si mandas \`PUT /libros/7\` con solo \`{"ejemplares": 6}\`, la lectura literal del estándar es que el resto de campos desaparecen. Confundirlos es cómo se pierden datos sin que salte ninguna alarma.

---

## **🚦 Los códigos de estado, y la escalera que los ordena**

Esto es lo que devuelve una primera API mal hecha:

\`\`\`
HTTP/1.1 200 OK

{ "error": true, "mensaje": "no encontrado" }
\`\`\`

Un \`200\` diciendo que algo falló obliga a **todos** los clientes a leer el cuerpo para saber si hubo error. Rompe los reintentos automáticos, rompe el caché, rompe el panel de monitorización que cuenta respuestas por código y rompe a la persona que integre tu API el año que viene.

El código de estado es la primera línea de la respuesta por una razón: **es la parte que se lee sin entender nada del dominio**. Úsalo.

| Código | Significa | Cuándo |
|---|---|---|
| \`200 OK\` | salió bien y hay cuerpo | lecturas, y modificaciones que devuelven el recurso |
| \`201 Created\` | se creó algo nuevo | tras un \`POST\` — **y con cabecera \`Location\`** |
| \`204 No Content\` | salió bien y no hay nada que decir | tras un \`DELETE\` |
| \`206 Partial Content\` | te doy un tramo | respuestas paginadas con \`Content-Range\` |
| \`400 Bad Request\` | no pude leer lo que enviaste | JSON roto, sintaxis inválida |
| \`401 Unauthorized\` | **no sé quién eres** | falta el token o no es válido |
| \`403 Forbidden\` | sé quién eres y **no puedes** | el rol no tiene ese permiso |
| \`404 Not Found\` | no existe | id inexistente |
| \`409 Conflict\` | choca con lo que ya hay | \`unique\` violado, clave foránea, regla de negocio |
| \`422 Unprocessable Content\` | te leí bien, pero no tiene sentido | falta un campo obligatorio, tipo incorrecto |
| \`429 Too Many Requests\` | frena | límite de peticiones |
| \`500 Internal Server Error\` | se rompió algo **mío** | y nunca por culpa del cliente |

Cuatro distinciones que hay que tener afiladas:

**\`401\` frente a \`403\`.** El primero es sobre *identidad*: reintentar con credenciales tiene sentido, y por eso el \`401\` obliga a incluir la cabecera \`WWW-Authenticate\` diciendo cómo. El segundo es sobre *permisos*: reintentar con el mismo token no va a cambiar nada.

**\`400\` frente a \`422\`.** \`400\` es sintaxis — no pude abrir el sobre. \`422\` es semántica: el JSON estaba perfecto pero le falta el título. RFC 9110 lo define como *«el cuerpo enviado no se puede procesar porque el contenido tiene errores semánticos»*, y de paso lo renombró: hoy es **Unprocessable Content**, ya no *Unprocessable Entity*.

**\`422\` frente a \`409\`.** \`422\` es sobre la petición en sí misma; \`409\` es sobre el choque con **el estado actual del sistema**. Un ISBN duplicado es \`409\`, porque la petición sería perfectamente válida en una base de datos vacía.

**Una colección vacía es \`200 []\`, nunca \`404\`.** La colección existe; lo vacío es el resultado. Un \`404\` ahí obliga al cliente a distinguir entre «no hay libros de ese autor» y «me equivoqué de URL».

### **El orden de las comprobaciones**

Los códigos no se eligen sueltos: salen de una escalera, y cada peldaño supone que los anteriores ya pasaron.

\`\`\`
ruta → identidad → permiso → existe → sintaxis → reglas → estado → listo
405     401         403       404      400        422      409      2xx
\`\`\`

Ese orden tiene consecuencias que se ven en la visualización de arriba. \`POST /libros/7\` responde \`405\`, no \`404\`, aunque el libro 7 no existiera: el problema es la **forma** de la petición, y eso se decide antes de mirar la base de datos. Y la comprobación de identidad va antes que la de existencia, para no filtrar qué ids existen a quien no ha demostrado ser nadie.

Para los cuerpos de error, hay un formato estándar y casi nadie lo usa: **[RFC 9457, *Problem Details for HTTP APIs*](https://www.rfc-editor.org/rfc/rfc9457.html)** (agosto de 2023, sustituye al RFC 7807). Es un JSON con \`type\`, \`title\`, \`status\` y \`detail\`, servido como \`application/problem+json\`. No es obligatorio, pero adoptarlo te ahorra inventarte un formato de error propio — que es lo que acabarás haciendo.

---

## **🗂️ Recursos, no acciones**

La regla de diseño de URL cabe en una frase: **las rutas son sustantivos, los verbos ya los pone HTTP**.

\`\`\`
✅ GET    /libros              lista
✅ GET    /libros/7            uno
✅ POST   /libros              crear
✅ PATCH  /libros/7            modificar
✅ DELETE /libros/7            borrar
✅ GET    /socios/8/prestamos  los préstamos de un socio
\`\`\`

Un par de decisiones que conviene tomar una vez y no volver a pensar: plural para las colecciones (\`/libros\`, no \`/libro\`), minúsculas con guiones (\`/prestamos-vencidos\`), y **nada de extensiones** (\`.json\` en la URL es trabajo de la cabecera \`Accept\`).

Y lo que **no** va en la ruta: los filtros. \`/libros/disponibles\` parece cómodo hasta que necesitas disponibles *de un autor* ordenados *por título*. Los filtros son parámetros de consulta, que se combinan; las rutas no.

\`\`\`
✅ GET /libros?ejemplares=gt.0&autor_id=eq.3&order=titulo.asc
❌ GET /libros/disponibles/del-autor/3/ordenados-por-titulo
\`\`\`

### **El elefante: esto que estamos haciendo no es REST**

Conviene decirlo con todas las letras, porque la industria lleva veinte años usando mal la palabra.

REST lo definió **Roy Fielding** en su tesis doctoral de 2000, y una de sus restricciones es *HATEOAS*: las respuestas deben incluir los enlaces que dicen qué se puede hacer a continuación, de modo que un cliente pueda navegar la API **sin conocer de antemano ninguna URL salvo la inicial**. El **modelo de madurez de Richardson** lo ordena en niveles: 0 (un solo endpoint, todo por \`POST\`), 1 (recursos con URL propia), 2 (verbos y códigos de estado), 3 (hipermedia).

Prácticamente todo lo que se llama REST —incluido lo de este artículo— es **nivel 2**. Y Fielding fue explícito al respecto en [su entrada de 2008](https://roy.gbiv.com/untangled/2008/rest-apis-must-be-hypertext-driven):

> *«Me está frustrando la cantidad de gente que llama API REST a cualquier interfaz basada en HTTP. […] si el motor del estado de la aplicación no está dirigido por hipertexto, entonces no puede ser RESTful ni puede ser una API REST. Punto.»*

No lo cuento para que persigas el nivel 3 — pocas APIs lo necesitan y el coste es real. Lo cuento porque **saber qué estás construyendo vale más que la etiqueta**. Estás haciendo una API HTTP orientada a recursos, que es exactamente lo que hace falta aquí. Llámalo REST si quieres; ahora ya sabes lo que estás diciendo.

---

## **🏛️ La base de datos es el contrato de verdad**

Llegamos a la idea que separa una API que aguanta de una que se cae al primer imprevisto.

**Validar en Python es experiencia de usuario. Validar en la base de datos es la verdad.**

La razón es simple: tu endpoint no es el único camino hacia los datos. También están el script de migración, la tarea nocturna, la consola de \`psql\` que alguien abre a las tres de la mañana, el segundo servicio que el equipo escribió el año pasado. Una regla que vive en \`views.py\` protege exactamente **un** camino.

Así que las reglas van en el esquema, y el endpoint las repite solo para dar mensajes bonitos:

\`\`\`sql
create schema api;

create table api.autor (
  id     int  primary key generated always as identity,
  nombre text not null check (length(trim(nombre)) > 0)
);

create table api.socio (
  id     int  primary key generated always as identity,
  nombre text not null,
  email  text not null unique
);

create table api.libro (
  id         int  primary key generated always as identity,
  autor_id   int  not null references api.autor(id) on delete restrict,
  titulo     text not null check (length(trim(titulo)) > 0),
  isbn       text not null unique check (isbn ~ '^\\d{13}$'),
  ejemplares int  not null default 1 check (ejemplares >= 0)
);

create table api.prestamo (
  id          int  primary key generated always as identity,
  libro_id    int  not null references api.libro(id) on delete restrict,
  socio_id    int  not null references api.socio(id) on delete restrict,
  prestado_el date not null default current_date,
  devuelto_el date,
  check (devuelto_el is null or devuelto_el >= prestado_el)
);

-- Índice parcial: solo indexa los préstamos abiertos, que es
-- lo único que consultamos para el límite por socio.
create index prestamo_activo_por_socio
  on api.prestamo (socio_id) where devuelto_el is null;
\`\`\`

Lee ese bloque otra vez pensando en HTTP. Cada línea es una respuesta de error que ya no tienes que programar:

| En el esquema | Lo que impide | El código que devuelve |
|---|---|---|
| \`not null\` | crear sin título | \`422\` |
| \`unique (isbn)\` | dos libros con el mismo ISBN | \`409\` |
| \`references … on delete restrict\` | borrar un libro con préstamos | \`409\` |
| \`check (ejemplares >= 0)\` | dejar el stock en negativo | \`422\` |
| \`check (devuelto_el >= prestado_el)\` | devolver antes de prestar | \`422\` |

Esa tabla es el puente entre las dos mitades del artículo. **La mitad de tu API ya está escrita** — en SQL, en el momento de crear las tablas. La pregunta que queda es cuánta de la otra mitad quieres escribir tú.

---

# **Parte II — Dos caminos**

## **🐘 PostgREST: la API que genera la base de datos**

[PostgREST](https://docs.postgrest.org/) es un servidor —escrito en Haskell, un único binario sin dependencias— que se conecta a PostgreSQL, **lee su catálogo** y publica una API HTTP: una ruta por tabla, por vista y por función. La versión actual es la **16.2** (agosto de 2026).

No hay generación de código ni ficheros que sincronizar. Cambias una tabla, recargas el esquema, la API cambió.

Arrancarlo son tres piezas. Los roles:

\`\`\`sql
-- Quien no se identifica.
create role web_anon nologin;
grant usage  on schema api to web_anon;
grant select on api.libro, api.autor to web_anon;

-- Un socio identificado.
create role socio nologin;
grant usage  on schema api to socio;
grant select on api.libro, api.autor, api.prestamo to socio;

-- El personal de la biblioteca.
create role bibliotecario nologin;
grant usage on schema api to bibliotecario;
grant select, insert, update, delete on all tables in schema api to bibliotecario;

-- El rol con el que PostgREST se conecta: no hereda nada,
-- solo tiene permiso para *convertirse* en los otros tres.
create role authenticator noinherit login password 'cámbiala';
grant web_anon, socio, bibliotecario to authenticator;
\`\`\`

Y la configuración:

\`\`\`ini
db-uri       = "postgres://authenticator:cámbiala@localhost:5432/biblioteca"
db-schemas   = "api"
db-anon-role = "web_anon"
jwt-secret   = "un secreto de al menos 32 caracteres"
db-max-rows  = 100
\`\`\`

### **El modelo de seguridad, que es la parte interesante**

Aquí está la idea que hace a PostgREST distinto de un generador de CRUD cualquiera: **toda la autorización ocurre dentro de PostgreSQL**.

PostgREST se conecta siempre con \`authenticator\`, un rol casi sin permisos. Cuando llega una petición con un JWT válido, lee el rol de la reclamación correspondiente y ejecuta **\`set local role\`** hacia ese rol, para esa transacción y solo para ella. Si no hay JWT, se convierte en \`db-anon-role\`.

Es decir: no hay una capa de permisos en el servidor HTTP que pueda tener un agujero distinto al de la base de datos. **Son la misma capa.**

Sobre eso se apoya *row level security*, que es donde se pone bueno:

\`\`\`sql
alter table api.prestamo enable row level security;

create policy prestamo_propio on api.prestamo
  for select to socio
  using (
    socio_id = (current_setting('request.jwt.claims', true)
                ::json ->> 'socio_id')::int
  );
\`\`\`

PostgREST publica las reclamaciones del JWT como un ajuste de transacción, \`request.jwt.claims\`, y la política lo lee. A partir de ahí, **da igual por dónde entre la consulta**: \`GET /prestamo\` devuelve solo los del socio, y un \`select * from api.prestamo\` ejecutado con ese rol también.

### **Lo que sale gratis**

Con las tablas y los roles creados, ya tienes:

\`\`\`bash
# Filtrar, ordenar, elegir columnas
GET /libro?ejemplares=gt.0&order=titulo.asc&select=titulo,isbn

# Seguir la clave foránea sin escribir el JOIN
GET /libro?select=titulo,autor(nombre)

# O y AND
GET /libro?or=(ejemplares.eq.0,autor_id.eq.3)

# Paginar, con el total en la respuesta
GET /libro
Range-Unit: items
Range: 0-19
Prefer: count=exact
#  --> 206 Partial Content
#  --> Content-Range: 0-19/348
\`\`\`

Los operadores son los de SQL con nombre corto: \`eq\`, \`neq\`, \`gt\`, \`gte\`, \`lt\`, \`lte\`, \`like\`, \`ilike\`, \`in\`, \`is\`, \`fts\` para búsqueda de texto completo. El \`select=titulo,autor(nombre)\` merece un momento: PostgREST **no adivina** la relación, la deduce de la clave foránea. Sin \`references\`, ese embebido no existe.

Para el conteo hay tres modos, porque \`count(*)\` exacto es caro: \`count=exact\`, \`count=planned\` (usa las estadísticas del planificador) y \`count=estimated\`, que mezcla los dos según el tamaño.

Y una cosa más, gratis: PostgREST **sirve su propia documentación** en la ruta raíz, generada desde el catálogo, y usa los \`COMMENT ON\` de tus tablas y columnas como descripciones. Un detalle a tener en cuenta: el formato que emite es **Swagger 2.0**, no OpenAPI 3.x — importa si tu generador de clientes solo entiende la versión moderna.

\`\`\`sql
comment on table api.libro is
  'Ejemplares del catálogo. El ISBN es único.';
\`\`\`

### **Lo que no hace**

PostgREST expone datos; no orquesta. En cuanto necesitas mandar un correo, llamar a una pasarela de pago, escribir en S3 o hablar con otro servicio, necesitas un proceso que lo haga. Y la lógica de negocio, si la pones en PostgREST, vive en **PL/pgSQL** — lo cual es perfectamente válido y también es una decisión de equipo con consecuencias: versionar, probar y depurar SQL es terreno menos cómodo que Python para casi todo el mundo.

---

## **🐍 Flask: la API que escribes tú**

[Flask](https://flask.palletsprojects.com/) va en la dirección contraria: no asume nada. La versión actual es la **3.1.3** (febrero de 2026) y requiere Python 3.9 o superior.

Para la base de datos uso **psycopg 3** directamente, sin ORM. Para una primera API es lo correcto: ves el SQL que se ejecuta, y eso es justo lo que quieres estar aprendiendo.

\`\`\`python
import os
from flask import Flask, request, jsonify, abort, g
from psycopg_pool import ConnectionPool
from psycopg.rows import dict_row
from psycopg.errors import UniqueViolation, ForeignKeyViolation, CheckViolation

# Un pool, no una conexión: abrir una conexión por petición
# es lento y agota los slots de PostgreSQL.
pool = ConnectionPool(
    os.environ["DATABASE_URL"],
    kwargs={"row_factory": dict_row},
    min_size=2, max_size=10,
)

app = Flask(__name__)
\`\`\`

Nada de credenciales en el código: \`DATABASE_URL\` viene del entorno. Es la primera regla y la que más se incumple.

### **Leer**

\`\`\`python
COLUMNAS_ORDENABLES = {"id", "titulo", "isbn", "ejemplares"}

@app.get("/libros")
def listar_libros():
    orden = request.args.get("orden", "id")
    # El nombre de columna NO se puede pasar como parámetro,
    # así que la lista blanca no es opcional.
    if orden not in COLUMNAS_ORDENABLES:
        abort(422, "columna de orden no permitida")

    limite = min(request.args.get("limit", type=int, default=20), 100)
    desde  = request.args.get("offset", type=int, default=0)

    with pool.connection() as con:
        filas = con.execute(
            f"select id, titulo, isbn, ejemplares from api.libro"
            f" order by {orden} limit %s offset %s",
            (limite, desde),
        ).fetchall()
        total = con.execute("select count(*) from api.libro").fetchone()["count"]

    resp = jsonify(filas)
    resp.headers["Content-Range"] = f"{desde}-{desde + len(filas) - 1}/{total}"
    resp.status_code = 206 if total > len(filas) else 200
    return resp
\`\`\`

Tres cosas aquí valen por todo el artículo:

Los **valores** van como parámetros (\`%s\`) y psycopg los escapa. Los **nombres de columna** no se pueden parametrizar, así que se validan contra una lista blanca. Interpolar \`request.args["orden"]\` directamente en el SQL es la inyección de manual, y funciona perfectamente hasta que deja de hacerlo.

El \`min(..., 100)\` no es cosmético. Sin él, \`?limit=999999999\` es una denegación de servicio de un carácter. (PostgREST tiene el mismo tope: \`db-max-rows\`.)

Y **siempre se pagina**. Una API que devuelve la tabla entera funciona en desarrollo y se cae el día que la tabla crece.

### **Crear**

\`\`\`python
@app.post("/libros")
def crear_libro():
    datos = request.get_json(silent=True)
    if datos is None:
        abort(400, "el cuerpo no es JSON válido")

    faltan = {"titulo", "autor_id", "isbn"} - datos.keys()
    if faltan:
        abort(422, f"faltan campos obligatorios: {sorted(faltan)}")

    try:
        with pool.connection() as con:
            fila = con.execute(
                "insert into api.libro (titulo, autor_id, isbn, ejemplares)"
                " values (%s, %s, %s, %s) returning *",
                (datos["titulo"], datos["autor_id"],
                 datos["isbn"], datos.get("ejemplares", 1)),
            ).fetchone()
    except UniqueViolation:
        abort(409, "ya existe un libro con ese ISBN")
    except ForeignKeyViolation:
        abort(422, "ese autor_id no existe")
    except CheckViolation:
        abort(422, "algún campo viola una restricción del esquema")

    resp = jsonify(fila)
    resp.status_code = 201
    resp.headers["Location"] = f"/libros/{fila['id']}"
    return resp
\`\`\`

Mira bien los tres \`except\`. **No comprueban antes; capturan después.** Es lo correcto, y es el punto donde más gente se equivoca.

La versión intuitiva —\`select\` para ver si el ISBN existe y luego \`insert\`— tiene una carrera: entre las dos consultas cabe otra petición haciendo lo mismo. El índice \`unique\` es el único árbitro que no se puede colar, así que el patrón sano es intentarlo y traducir el error. Cada \`except\` de ahí arriba es una restricción del <span style="color:#a855f7">esquema</span> convertida en un código HTTP.

### **Dónde Flask se gana el sueldo**

Todo lo anterior lo hacía PostgREST con cero líneas. Esto ya no:

\`\`\`python
@app.post("/prestamos")
def prestar():
    datos = request.get_json()

    # El bloque es una transacción: si algo lanza, se deshace entero.
    with pool.connection() as con:
        # Bloqueo obligatorio. Sin él, dos peticiones simultáneas
        # cuentan "2 activos" a la vez y ambas insertan el cuarto.
        con.execute("select 1 from api.socio where id = %s for update",
                    (datos["socio_id"],))

        activos = con.execute(
            "select count(*) from api.prestamo"
            " where socio_id = %s and devuelto_el is null",
            (datos["socio_id"],),
        ).fetchone()["count"]

        if activos >= 3:
            abort(409, "el socio ya tiene 3 préstamos sin devolver")

        fila = con.execute(
            "insert into api.prestamo (libro_id, socio_id)"
            " values (%s, %s) returning *",
            (datos["libro_id"], datos["socio_id"]),
        ).fetchone()

    # La transacción ya cerró y el préstamo está guardado:
    # solo ahora tiene sentido avisar al mundo exterior.
    cola.enqueue(enviar_correo_prestamo, fila["id"])
    return jsonify(fila), 201
\`\`\`

El \`for update\` es el corazón del ejemplo, y es el fallo clásico de la primera API: comprobar y luego escribir sin bloquear nada. Dos peticiones a la vez leen «2 activos», las dos deciden que caben, las dos insertan, y el socio acaba con cuatro préstamos. **Ningún framework arregla eso**; lo arregla entender la transacción.

Y fíjate en la última línea: el correo se manda **después** del commit, y por una cola. Meter una llamada HTTP dentro de la transacción es cómo se bloquea una base de datos entera esperando a que responda un servidor de correo.

---

## **⚖️ El mismo trabajo, lado a lado**

Ocho operaciones, resueltas por los dos caminos. Recórrelas en orden — el argumento está en el orden:

<iframe src="/ovas/api-postgrest-vs-flask.html" title="Comparador: la misma operación con PostgREST y con Flask" loading="lazy"></iframe>

Las primeras cinco son <span style="color:#a855f7">violeta</span> puro: PostgREST resuelve con cero líneas lo que en Flask cuesta entre 8 y 24. En la sexta empieza a equilibrarse. La séptima —la regla de los tres préstamos— es un empate honesto: los dos caminos cuestan lo mismo porque el trabajo de verdad es el mismo. Y la octava se cae del lado <span style="color:#f59e0b">ámbar</span>, porque PostgREST no orquesta.

### **Cómo elegir**

| Si tu caso es… | Empieza por |
|---|---|
| Panel interno, prototipo, app móvil que solo consulta y guarda | **PostgREST** |
| Muchas tablas, permisos por fila, poco código propio | **PostgREST** + RLS |
| Reglas de negocio, pagos, correos, integraciones | **Flask** |
| Las dos cosas | **Las dos**: PostgREST para los datos, Flask para lo demás |

Esa última fila no es un empate diplomático, es el diseño que más se ve funcionando: **PostgREST para el CRUD, un servicio propio para la lógica**, hablando los dos con la misma base de datos y compartiendo las mismas restricciones y las mismas políticas RLS. La base es la frontera común, no un detalle de implementación de uno de los dos.

Y si eliges Flask, aplica el criterio de la introducción: si un endpoint solo hace \`SELECT\` y \`jsonify\`, pregúntate si algún día tendrá algo más. Si la respuesta es no, ese endpoint sobra.

---

## **🩹 Los siete pecados de la primera API**

Todos los he cometido. Los pongo en el orden en que suelen doler:

1. **Interpolar SQL con f-strings.** \`f"... where id = {request.args['id']}"\` es una inyección. Los valores van como parámetros; los identificadores, contra lista blanca.
2. **Devolver \`200\` para todo.** Obliga a leer el cuerpo para saber si falló, y rompe reintentos, caché y monitorización.
3. **No paginar.** Funciona con 50 filas y se cae con 500 000.
4. **Validar solo en Python.** Hay otros caminos hacia los datos: el script, el \`psql\`, el otro servicio.
5. **Comprobar y luego escribir sin transacción.** El fallo de concurrencia clásico. Restricción en la base o \`for update\`; no hay tercera opción.
6. **El N+1.** Recorrer los libros y pedir \`libro.autor.nombre\` dentro del bucle son 1 + N consultas. Un \`JOIN\` es una.
7. **Credenciales en el repositorio.** Y una vez hecho el commit, ya no basta con borrarlas: hay que rotarlas, porque siguen en el historial.

---

## **🔒 Lo mínimo no negociable**

Antes de que nadie más pueda llamar a tu API:

- **HTTPS**, siempre. Un JWT en claro es un JWT de cualquiera.
- **Secretos por variables de entorno**, nunca en el código ni en el repositorio.
- **Un rol de base de datos por privilegio.** Tu API no se conecta como superusuario. En PostgREST esto viene impuesto; en Flask hay que acordarse.
- **Límite de peticiones** (\`429\`) en el proxy, delante de la aplicación.
- **CORS explícito.** \`Access-Control-Allow-Origin: *\` combinado con credenciales es un agujero, no una configuración.
- **Nunca devolver el \`traceback\` al cliente.** Un \`500\` lleva un mensaje genérico y un identificador; el detalle va a tus logs.
- **Y por defecto, denegar.** Las columnas y las tablas que no has expuesto a propósito no deberían estar expuestas.

---

## **🎯 Conclusión**

Si te quedas con tres cosas:

**El contrato es lo primero.** Verbos, códigos de estado y forma de las URLs son un vocabulario que ya existe, está escrito en RFC 9110 y lo entiende todo el mundo. Inventarte uno propio solo consigue que tu API haya que explicarla.

**Las reglas viven en el esquema.** \`not null\`, \`unique\`, \`references\`, \`check\` y las políticas de RLS se cumplen por todos los caminos, no solo por el tuyo. La validación en Python es para dar buenos mensajes, no para garantizar nada.

**Y la pregunta final no es «¿PostgREST o Flask?», es «¿cuánto de mi API es realmente mío?».** Si la respuesta es «casi nada, son consultas», PostgREST te ahorra un servicio entero que mantener. Si hay reglas, orquestación y efectos fuera de la base, escríbelo tú — y que PostgREST se encargue del resto.

Lo que no tiene sentido es la tercera vía por omisión: escribir a mano, endpoint a endpoint, una traducción literal de un esquema que ya sabía decirlo todo.

---

## **📚 Referencias**

**Los estándares**

- [RFC 9110 — HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html) (junio de 2022, STD 97). Métodos, códigos de estado y cabeceras. Sustituye al RFC 7231 y a la mayor parte de la serie 723x.
- [RFC 9457 — Problem Details for HTTP APIs](https://www.rfc-editor.org/rfc/rfc9457.html) (agosto de 2023). El formato estándar para cuerpos de error; sustituye al RFC 7807.
- [RFC 5789 — PATCH Method for HTTP](https://www.rfc-editor.org/rfc/rfc5789.html). Define \`PATCH\` y explica por qué no es idempotente.

**REST, el de verdad**

- Roy T. Fielding, [*Architectural Styles and the Design of Network-based Software Architectures*](https://roy.gbiv.com/pubs/dissertation/top.htm) (tesis doctoral, 2000). El capítulo 5 es donde se define REST.
- Roy T. Fielding, [*REST APIs must be hypertext-driven*](https://roy.gbiv.com/untangled/2008/rest-apis-must-be-hypertext-driven) (2008).
- Martin Fowler, [*Richardson Maturity Model*](https://martinfowler.com/articles/richardsonMaturityModel.html).

**PostgREST**

- [Documentación de PostgREST 16](https://docs.postgrest.org/en/v16/)
- [Autenticación y roles](https://docs.postgrest.org/en/v16/references/auth.html)
- [Tablas y vistas: operadores, filtros y embebidos](https://docs.postgrest.org/en/v16/references/api/tables_views.html)
- [Paginación y conteo](https://docs.postgrest.org/en/v16/references/api/pagination_count.html)
- [Notas de la versión 16.0](https://github.com/PostgREST/postgrest/releases/tag/v16.0)

**Flask, psycopg y PostgreSQL**

- [Documentación de Flask 3.1](https://flask.palletsprojects.com/en/stable/)
- [psycopg 3 — pool de conexiones](https://www.psycopg.org/psycopg3/docs/advanced/pool.html)
- [PostgreSQL — Row Security Policies](https://www.postgresql.org/docs/current/ddl-rowsecurity.html)
- [PostgreSQL — Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
`,q=`---
title: "De la retina al tensor: preparar imágenes para entrenar una CNN"
date: "2026-09-02"
slug: "imagen-a-tensor-cnn-glaucoma"
description: "Qué es de verdad el formato que necesita una red convolucional —forma, rango, eje de canal y lote— explicado sobre imágenes de fondo de ojo para detección de glaucoma, y por qué el preprocesado decide qué atajos puede tomar el modelo."
tags: ["CNN", "Deep Learning", "Visión por Computador", "Python", "Glaucoma", "Preprocesado"]
---

<style>
/* ─────────────────────────────────────────────────────────────
   Piel de notebook — solo para este articulo.

   Se replica la ESTRUCTURA de Colab (barra con el nombre del .ipynb,
   canaleta con el contador de ejecucion, celdas de texto y de codigo
   separadas, bloque de salida sin cromo) pero con la paleta del sitio.
   El gris de Colab sobre el navy del portafolio chirria; el ambar de
   Colab se conserva como unico acento, que es lo que da el aire.

   Sin esto, \`.markdown-content > *\` mandaria el notebook entero a la
   columna de texto de 68ch. Se pide el tramo ancho, y la medida de
   lectura se devuelve a la prosa celda por celda.
   ───────────────────────────────────────────────────────────── */

.markdown-content > .colab-nb { grid-column: wide; }

.colab-nb {
  --nb-amber: #f9ab00;
  --nb-line: rgba(85, 170, 255, 0.15);
  --nb-mono: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace;

  margin: 26px 0 30px;
  border: 1px solid var(--nb-line);
  border-radius: 10px;
  overflow: hidden;
  background: rgba(4, 3, 32, 0.34);
}

/* Barra de herramientas */
.colab-nb .nb-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 15px;
  border-bottom: 1px solid var(--nb-line);
  background: rgba(255, 255, 255, 0.032);
  font-family: var(--nb-mono);
  font-size: 12.5px;
  color: #9a9ac0;
}
.colab-nb .nb-bar::before {
  content: "";
  flex: none;
  width: 15px;
  height: 15px;
  border-radius: 4px;
  background: var(--nb-amber);
  box-shadow: inset 0 0 0 3.5px rgba(4, 3, 32, 0.55);
}
.colab-nb .nb-bar em {
  margin-left: auto;
  font-style: normal;
  font-size: 11px;
  opacity: 0.75;
}

/* Celdas. El hueco de la izquierda es la canaleta del contador. */
.colab-nb .nb-cell {
  position: relative;
  padding: 3px 18px 3px 54px;
}
.colab-nb .nb-cell + .nb-cell { border-top: 1px solid rgba(85, 170, 255, 0.07); }

.colab-nb .nb-code { background: rgba(0, 0, 0, 0.19); }

/* El numero de ejecucion vive en el Markdown (data-exec), no en el CSS. */
.colab-nb .nb-code::before {
  content: "[" attr(data-exec) "]";
  position: absolute;
  left: 9px;
  top: 20px;
  font-family: var(--nb-mono);
  font-size: 11px;
  color: var(--nb-amber);
  opacity: 0.85;
}

/* La prosa recupera su medida de lectura: es un articulo teorico y
   perder los 68ch por hacerlo bonito seria un mal cambio. */
.colab-nb .nb-md > p,
.colab-nb .nb-md > ul,
.colab-nb .nb-md > ol,
.colab-nb .nb-md > blockquote { max-width: 68ch; }

.colab-nb .nb-cell > h2:first-child,
.colab-nb .nb-cell > h3:first-child { margin-top: 18px; }

/* Salida de celda: sin cromo, como en Colab. */
.colab-nb .nb-out {
  margin: -6px 0 20px;
  padding: 10px 13px;
  border-left: 2px solid rgba(85, 170, 255, 0.28);
  border-radius: 0 5px 5px 0;
  background: rgba(0, 0, 0, 0.24);
  font-family: var(--nb-mono);
  font-size: 12.5px;
  line-height: 1.62;
  color: #a8b6cc;
  white-space: pre-wrap;
  overflow-x: auto;
}
.colab-nb .nb-out b { color: #e8e8f0; font-weight: 600; }
.colab-nb .nb-out .err { color: #f43f5e; }

/* Diagrama del flujo */
.flujo {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin: 4px 0 22px;
}
.flujo .fp {
  flex: 1 1 128px;
  padding: 9px 11px;
  border: 1px solid var(--nb-line);
  border-left: 3px solid var(--fc, #06b6d4);
  border-radius: 7px;
  background: rgba(255, 255, 255, 0.028);
}
.flujo .fp b {
  display: block;
  font-size: 12.5px;
  font-weight: 600;
  color: #e8e8f0;
}
.flujo .fp code {
  display: block;
  margin-top: 3px;
  font-family: var(--nb-mono);
  font-size: 10.5px;
  line-height: 1.5;
  color: #9a9ac0;
  background: none;
  border: 0;
  padding: 0;
}
.flujo .fp em {
  display: block;
  margin-top: 2px;
  font-style: normal;
  font-family: var(--nb-mono);
  font-size: 10px;
  color: var(--fc, #06b6d4);
}

/* Colores del articulo, usados tambien dentro de las OVAs. */
.c-px  { color: #06b6d4; }
.c-ok  { color: #10b981; }
.c-err { color: #f43f5e; }
.c-lbl { color: #a855f7; }
.c-cod { color: #f59e0b; }

/* ── Glosario emergente ──────────────────────────────────────
   Los terminos nuevos abren una ficha. Todo con CSS: un checkbox
   oculto y su etiqueta. Sin JavaScript, porque el Markdown se
   renderiza con React y un <script> incrustado no se ejecutaria;
   y sin anclas #, porque el sitio usa HashRouter y cambiar el
   hash lo sacaria del articulo. */

.gl { display: inline; }

.gl-c {
  position: absolute;
  width: 1px; height: 1px;
  opacity: 0;
  pointer-events: none;
}

.gl-t {
  color: var(--electric-cyan, #55AAFF);
  border-bottom: 1px dashed rgba(85, 170, 255, 0.5);
  cursor: pointer;
  transition: color 140ms ease, border-color 140ms ease;
}
.gl-t::after { content: "\\00a0💡"; font-size: 0.85em; }
/* Termino que es un identificador de codigo. Se pinta aqui en vez de usar
   <code>, porque el renderer intercepta esa etiqueta y la trataria como
   bloque resaltado dentro de la propia etiqueta. */
.gl-t .gl-k { font-family: var(--nb-mono, monospace); font-size: 0.92em; }

/* Un identificador largo dentro de un parrafo no puede empujar la columna:
   se le permite partir aunque quede feo, antes que desbordar la pantalla. */
.colab-nb code { overflow-wrap: anywhere; }
.gl-t:hover { color: #8cc6ff; border-bottom-color: #8cc6ff; }
.gl-c:focus-visible + .gl-t { outline: 2px solid var(--electric-cyan, #55AAFF); outline-offset: 2px; }

.gl-m { display: none; }
.gl-c:checked ~ .gl-m {
  display: block;
  position: fixed;
  inset: 0;
  z-index: 90;
}

.gl-bg {
  position: absolute;
  inset: 0;
  background: rgba(2, 1, 14, 0.74);
  cursor: pointer;
}

.gl-b {
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  width: min(430px, calc(100vw - 34px));
  max-height: calc(100vh - 40px);
  overflow-y: auto;
  padding: 21px 23px 17px;
  border: 1px solid rgba(85, 170, 255, 0.3);
  border-radius: 12px;
  background: #0a0a2e;
  box-shadow: 0 18px 55px rgba(0, 0, 0, 0.62);
  text-align: left;
}
.gl-b > b {
  display: block;
  margin-bottom: 8px;
  font-size: 16px;
  color: var(--electric-cyan, #55AAFF);
}
.gl-b > span {
  display: block;
  font-size: 14.5px;
  line-height: 1.62;
  color: #d8d8e8;
}
.gl-b > span + span { margin-top: 9px; }
.gl-b code {
  font-family: var(--nb-mono, monospace);
  font-size: 0.88em;
  color: #f59e0b;
}
.gl-x {
  display: inline-block;
  margin-top: 15px;
  padding: 6px 15px;
  border: 1px solid rgba(85, 170, 255, 0.35);
  border-radius: 999px;
  font-size: 12.5px;
  color: #9a9ac0;
  cursor: pointer;
  transition: color 140ms ease, border-color 140ms ease;
}
.gl-x:hover { color: #e8e8f0; border-color: var(--electric-cyan, #55AAFF); }

/* Nombres cortos en celdas estrechas: sin esto el navegador parte
   \`caffe\` en dos lineas en cuanto la columna de al lado crece. */
.colab-nb td code, .colab-nb th code { white-space: nowrap; }

/* En movil el notebook sale a sangre. No basta con descontar
   --shell-pad-x: entre .rf-layout-main (8px), .page-shell (12px) y el
   contenedor del articulo (32px) hay 52px por lado, y ese ultimo no
   tiene token propio. Se usa el truco de 100vw, que da el ancho exacto
   de la pantalla sea cual sea el anidamiento. Como el notebook ya va a
   sangre, las OVAs de dentro no necesitan su propia regla. */
@media (max-width: 768px) {
  .markdown-content > .colab-nb {
    width: 100vw;
    max-width: none;
    margin-inline: calc(50% - 50vw);
    border-radius: 0;
    border-left: 0;
    border-right: 0;
  }
  .colab-nb .nb-cell { padding-left: 38px; padding-right: 14px; }
  .colab-nb .nb-bar { padding-inline: 14px; }
  .colab-nb .nb-code::before { left: 8px; }
  .gl-b { padding: 18px 19px 15px; }
}
</style>

<div class="colab-nb">

<div class="nb-bar">glaucoma_preprocesado.ipynb <em>Python 3 · GPU T4</em></div>

<div class="nb-cell nb-md">

## Antes de empezar

Casi todo el material sobre <span class="gl"><input type="checkbox" id="gl-cnn" class="gl-c"><label for="gl-cnn" class="gl-t">redes convolucionales</label><span class="gl-m"><label for="gl-cnn" class="gl-bg"></label><span class="gl-b"><b>Red convolucional (CNN)</b><span>Las siglas vienen del inglés <i>convolutional neural network</i>. Es el tipo de red pensado para imágenes: en vez de conectar cada píxel con todo, aprende <b>filtros pequeños</b> que recorren la imagen entera buscando el mismo patrón en cualquier posición.</span><span>Esa es toda la idea: un borde es un borde esté arriba o abajo, así que el mismo filtro sirve para toda la imagen. De ahí que use tan pocos parámetros comparada con una red densa, y de ahí que su entrada tenga que ser un tensor con una forma muy concreta.</span><label for="gl-cnn" class="gl-x">Entendido</label></span></span></span> empieza en la arquitectura: cuántas capas, cuántos filtros, qué activación. Y el preprocesado se despacha en dos líneas, como si fuera fontanería:

\`\`\`python
X_train, X_test = X_train / 255.0, X_test / 255.0
\`\`\`

Con <span class="gl"><input type="checkbox" id="gl-mnist" class="gl-c"><label for="gl-mnist" class="gl-t">MNIST</label><span class="gl-m"><label for="gl-mnist" class="gl-bg"></label><span class="gl-b"><b>MNIST</b><span>Es la colección de <b>dígitos manuscritos</b> —70.000 imágenes de 28×28 en escala de grises, del 0 al 9— con la que empieza prácticamente todo curso de redes neuronales. Se descarga en una línea desde Keras.</span><span>Es un buen primer ejercicio y un mal modelo mental: viene limpio, equilibrado, ya partido y con todas las imágenes del mismo tamaño. Cada una de esas cuatro comodidades es justo lo que un conjunto real no te da.</span><label for="gl-mnist" class="gl-x">Entendido</label></span></span></span> eso basta, porque MNIST viene resuelto: 70.000 imágenes, todas de 28×28, un solo canal, ya partidas en <span class="gl"><input type="checkbox" id="gl-conjuntos" class="gl-c"><label for="gl-conjuntos" class="gl-t">entrenamiento y prueba</label><span class="gl-m"><label for="gl-conjuntos" class="gl-bg"></label><span class="gl-b"><b>Entrenamiento, validación y prueba</b><span>Los datos se parten en tres montones con papeles distintos. <b>Entrenamiento</b> es lo único que el modelo mira para ajustar sus pesos. <b>Validación</b> es lo que miras tú mientras decides cuántas capas, qué tamaño de entrada o cuándo parar. <b>Prueba</b> se abre una sola vez, al final, para reportar la cifra.</span><span>Si eliges algo mirando el conjunto de prueba, deja de ser prueba: se convierte en validación, y tu cifra final ya no estima nada. Por eso MNIST solo trae dos montones y la validación la recortas tú del entrenamiento.</span><label for="gl-conjuntos" class="gl-x">Entendido</label></span></span></span>. Ese conjunto está *diseñado* para que el preprocesado no estorbe.

Un conjunto real no se parece a eso. Este artículo usa **ACRIMA**, 705 fotografías de <span class="gl"><input type="checkbox" id="gl-fondo" class="gl-c"><label for="gl-fondo" class="gl-t">fondo de ojo</label><span class="gl-m"><label for="gl-fondo" class="gl-bg"></label><span class="gl-b"><b>Fondo de ojo (retinografía)</b><span>Es la fotografía de la pared interna del ojo, tomada con una cámara que ilumina y enfoca a través de la pupila. Se ve la retina anaranjada, la malla de vasos, y una zona clara y redonda —el <b>disco óptico</b>— por donde sale el nervio hacia el cerebro.</span><span>Es la prueba más barata y extendida para cribar glaucoma, y por eso casi todos los conjuntos públicos son de este tipo. No mide presión ni campo visual: solo muestra la forma del nervio.</span><label for="gl-fondo" class="gl-x">Entendido</label></span></span></span> con **dos etiquetas y nada más**: **ojo con glaucoma** (396 imágenes) u **ojo sano** (309). Esa es toda la tarea — mirar una retina y decidir en cuál de los dos montones va. Y en ese conjunto vas a encontrar 258 tamaños distintos, la etiqueta escondida en el nombre del archivo, dos archivos que un \`glob\` mal escrito pierde en silencio, y —esto es lo importante— **pistas que permiten acertar el 86,8 % de los diagnósticos sin mirar un solo píxel de anatomía**.

La tesis del artículo es esa última parte:

> Una CNN no ve una imagen. Ve un **tensor**: forma fija, rango acotado, ejes en un orden concreto. Convertir un archivo en ese tensor no es fontanería — es donde decides **qué puede aprender el modelo y qué atajos le dejas tomar**.

Todo el código de aquí abajo vive también en un notebook ejecutable — **es el que se está socializando**, y se abre en Google Colab de un clic, sin instalar nada: [**\`glaucoma_preprocesado.ipynb\`**](https://colab.research.google.com/github/stivenson/stivenson.github.io/blob/main/notebooks/glaucoma_preprocesado.ipynb). Descarga los datos solo, corre entero con *Entorno de ejecución → Ejecutar todas*, y reproduce cada cifra de este artículo.

</div>

<div class="nb-cell nb-md">

<div class="flujo">
<div class="fp" style="--fc:#06b6d4"><b>1 · El archivo</b><code>Im318_g_ACRIMA.jpg</code><em>19.781 bytes · la <b>_g_</b> dice “glaucoma”</em></div>
<div class="fp" style="--fc:#06b6d4"><b>2 · Decodificar</b><code>np.asarray(img)</code><em>(379, 379, 3) uint8</em></div>
<div class="fp" style="--fc:#22c1c3"><b>3 · Redimensionar</b><code>img.resize((224, 224))</code><em>(224, 224, 3) uint8</em></div>
<div class="fp" style="--fc:#3ecf9a"><b>4 · A decimales</b><code>x.astype("float32") / 255</code><em>rango [0, 1]</em></div>
<div class="fp" style="--fc:#10b981"><b>5 · Normalizar</b><code>(x - MEAN) / STD</code><em>centrado en 0</em></div>
<div class="fp" style="--fc:#10b981"><b>6 · Apilar</b><code>np.stack(imagenes)</code><em>(32, 224, 224, 3)</em></div>
</div>

Seis pasos. Los tres primeros deciden **qué información sobrevive**; los tres últimos, **en qué escala llega**. Vamos uno por uno, y al final volvemos a mirar el diagrama con otros ojos.

Al final de esa cadena, cada retina llega convertida en números y con una sola cosa pegada a ella: su etiqueta, \`1\` si es un **ojo con glaucoma** y \`0\` si es un **ojo sano**. Todo lo que sigue existe para que esos números conserven lo que distingue un montón del otro — y para que no conserven, sin darte cuenta, algo que los distingue por accidente.

</div>

<div class="nb-cell nb-md">

## 1. El archivo no es la imagen

Un \`.jpg\` no contiene píxeles. Contiene **instrucciones para reconstruirlos**: coeficientes de una <span class="gl"><input type="checkbox" id="gl-dct" class="gl-c"><label for="gl-dct" class="gl-t">transformada del coseno</label><span class="gl-m"><label for="gl-dct" class="gl-bg"></label><span class="gl-b"><b>Transformada del coseno (DCT)</b><span>JPEG parte la imagen en bloques de 8×8 píxeles y describe cada bloque como una suma de ondas: primero el tono medio, después los detalles cada vez más finos. Guardar esos coeficientes en vez de los píxeles no ahorra nada por sí solo — lo que ahorra es <b>cuantizarlos</b>: redondear los coeficientes finos hasta que muchos quedan en cero.</span><span>Por eso JPEG pierde información y por eso el archivo pesa 20 KB mientras el tensor pesa 431 KB. Ese redondeo es también el origen de los bloques cuadrados que se ven en fotos muy comprimidas.</span><label for="gl-dct" class="gl-x">Entendido</label></span></span></span>, cuantizados y comprimidos. Es un formato de compresión, no un formato de datos.

Por eso \`Image.open()\` es tan rápido: no decodifica nada. Solo lee la cabecera y te devuelve un objeto perezoso. Los números aparecen cuando pides el array.

</div>

<div class="nb-cell nb-code" data-exec="1">

\`\`\`python
# Celda con la importación de librerías

import numpy as np              # Librería para trabajar con datos matriciales
from PIL import Image           # Decodificación de imágenes

import os                       # Tamaño de los archivos en disco

# La imagen de ejemplo: una retina glaucomatosa del conjunto ACRIMA
ruta = "acrima_mini/Im318_g_ACRIMA.jpg"

img = Image.open(ruta)          # Todavía NO hay píxeles: solo la cabecera
print(f"Objeto perezoso  : {img}")
print(f"Bytes en disco   : {os.path.getsize(ruta):,}")

x = np.asarray(img)             # Aquí sí: se decodifica a una matriz de enteros
print(f"Bytes en memoria : {x.nbytes:,}")
print(f"Factor           : {x.nbytes / os.path.getsize(ruta):.1f}x")
\`\`\`

<div class="nb-out">Objeto perezoso  : &lt;PIL.JpegImagePlugin.JpegImageFile image mode=RGB size=379x379&gt;
Bytes en disco   : 19,781
Bytes en memoria : 430,923
Factor           : <b>21.8x</b></div>

</div>

<div class="nb-cell nb-md">

Casi veintidós veces más grande al descomprimirse. Ese factor es la razón de que no puedas cargar el conjunto entero en memoria y ya: las 705 imágenes de ACRIMA ocupan **24 MB** en disco, **684 MB** como enteros y **2,7 GB** en cuanto las conviertes a \`float32\`.

De ahí salen los generadores y los \`tf.data.Dataset\`: no son una complicación gratuita, son la consecuencia de este número.

> 💡 **Lección clave:** el peso del archivo no te dice cuánta memoria necesitas. Lo que importa es \`alto × ancho × canales × bytes_por_valor\`.

</div>

<div class="nb-cell nb-md">

## 2. La imagen es un tensor

Lo que devuelve \`np.asarray\` es una <span class="gl"><input type="checkbox" id="gl-tensor" class="gl-c"><label for="gl-tensor" class="gl-t">matriz de tres dimensiones</label><span class="gl-m"><label for="gl-tensor" class="gl-bg"></label><span class="gl-b"><b>Tensor</b><span>Un <b>tensor</b> es simplemente un array de números con varias dimensiones. Un número suelto tiene 0; una lista, 1; una tabla, 2; una imagen en color, 3 (alto, ancho, canal), y un lote de imágenes, 4.</span><span>No hay nada más. Cuando alguien dice que “la red procesa tensores”, quiere decir que multiplica y suma bloques de números como este.</span><label for="gl-tensor" class="gl-x">Entendido</label></span></span></span>: alto, ancho y <span class="gl"><input type="checkbox" id="gl-canal" class="gl-c"><label for="gl-canal" class="gl-t">canal</label><span class="gl-m"><label for="gl-canal" class="gl-bg"></label><span class="gl-b"><b>Canal</b><span>Cada <b>canal</b> es una matriz completa de la imagen que mide una cosa distinta. En color hay tres —rojo, verde y azul— y apilarlas reconstruye la foto.</span><span>En escala de grises solo hay uno. Y después de una capa convolucional puede haber 32 o 64: ya no son colores, son mapas de “dónde aparece cada patrón que la red aprendió a buscar”.</span><label for="gl-canal" class="gl-x">Entendido</label></span></span></span>. Nada más. No hay “colores” ni “bordes” ni “disco óptico” — hay enteros entre 0 y 255 ordenados en una rejilla.

Merece la pena verlo de cerca una vez, porque después vas a pasar meses hablando de tensores sin volver a mirar uno. Acércate hasta que aparezcan los números, y prueba a aislar el canal verde:

</div>

<div class="nb-cell nb-md">

<iframe src="/ovas/retina-a-tensor.html" title="De la retina a los números: acércate hasta ver los valores de cada píxel" loading="lazy"></iframe>

Dos cosas que se ven ahí y que conviene retener.

La primera: **el canal verde es el que mejor contrasta la estructura vascular**. La hemoglobina absorbe fuertemente en esa banda, así que los vasos aparecen oscuros sobre un fondo claro y el contraste es el mayor de los tres. El rojo se satura —la retina *es* roja— y el azul apenas recibe luz. Por eso una parte de la literatura de fondo de ojo trabaja solo con \`G\`, y por eso pasar a escala de grises promediando los tres canales es peor que quedarse con el verde.

La segunda: entre \`uint8\` y \`float32\` normalizado no cambia el dibujo, cambia **la escala en la que la red recibe los números**. Y eso sí cambia el entrenamiento.

</div>

<div class="nb-cell nb-md">

## 3. El conjunto real: dónde está la etiqueta

Antes de tocar un píxel hay que resolver algo más aburrido y más peligroso: de dónde sale \`y\`.

En MNIST viene servido, \`(X_train, y_train), (X_test, y_test) = mnist.load_data()\`. En ACRIMA la etiqueta está **en el nombre del archivo**, y su documentación lo dice así: el nombre lleva \`_g_\` si la imagen es de un **ojo con glaucoma**, y solo \`_\` si es de un **ojo sano**.

| Nombre del archivo | Etiqueta | \`y\` |
|---|---|---|
| \`Im318_g_ACRIMA.jpg\` | ojo con glaucoma | \`1\` |
| \`Im013_ACRIMA.jpg\` | ojo sano | \`0\` |

Es decir: **la clase sana no se marca, se deduce de que no está marcada**. Esto, que parece un detalle tipográfico, es la primera trampa.

</div>

<div class="nb-cell nb-code" data-exec="2">

\`\`\`python
import glob

# --- Lo que casi todo el mundo escribe la primera vez -----------------
rutas_mal = glob.glob("acrima_mini/*.jpg")
normales_mal = [r for r in rutas_mal if "_n_" in r]     # buscando la marca de "normal"

print(f"Imágenes encontradas : {len(rutas_mal)}")
print(f"Etiquetadas normales : {len(normales_mal)}")
\`\`\`

<div class="nb-out">Imágenes encontradas : 58
Etiquetadas normales : <span class="err">0</span></div>

</div>

<div class="nb-cell nb-md">

Dos fallos a la vez, y ninguno lanza una excepción.

**Faltan dos imágenes.** El conjunto trae 60, pero dos archivos tienen la extensión en mayúsculas (\`.JPG\`). \`glob("*.jpg")\` distingue mayúsculas de minúsculas en Linux —el sistema donde corre Colab— y los descarta sin decir nada. En Windows los habría encontrado, lo que hace que el error aparezca solo al desplegar.

**No hay ni un ojo sano.** Como \`_n_\` no existe en ningún nombre, el filtro devuelve la lista vacía. Si a partir de ahí construyes \`y\`, te queda un vector de una sola clase y el modelo aprende a decir “glaucoma” siempre — con un <span class="gl"><input type="checkbox" id="gl-accuracy" class="gl-c"><label for="gl-accuracy" class="gl-t">accuracy</label><span class="gl-m"><label for="gl-accuracy" class="gl-bg"></label><span class="gl-b"><b>Accuracy (exactitud)</b><span>Es el porcentaje de aciertos sobre el total de imágenes. La métrica más fácil de leer, y la más fácil de inflar.</span><span>Con clases desbalanceadas basta con responder siempre la mayoritaria: en ACRIMA eso ya da <b>56,2 %</b> sin mirar nada. Por eso se acompaña de la <b>sensibilidad</b> (de los ojos enfermos, cuántos detecta) y la <b>especificidad</b> (de los sanos, cuántos no marca por error). En cribado clínico, dejar pasar un enfermo y molestar a un sano no cuestan lo mismo, y el accuracy los suma como si sí.</span><label for="gl-accuracy" class="gl-x">Entendido</label></span></span></span> excelente, que ya veremos por qué.

</div>

<div class="nb-cell nb-code" data-exec="3">

\`\`\`python
from pathlib import Path

def cargar_rutas(carpeta):
    """
    Recoge las rutas de las imágenes y deduce la etiqueta del nombre del archivo.

    Parámetros de entrada:
    carpeta = ruta a la carpeta con las imágenes de ACRIMA

    Parámetros de salida:
    rutas = lista de rutas a las imágenes
    y     = np.array de enteros, 1 = glaucoma, 0 = normal
    """
    # Se recorre la carpeta entera y se filtra por sufijo en minúsculas:
    # así entran tanto .jpg como .JPG.
    rutas = sorted(p for p in Path(carpeta).iterdir()
                   if p.suffix.lower() in {".jpg", ".jpeg", ".png"})

    # La etiqueta es la PRESENCIA de "_g_"; lo normal se marca por ausencia.
    y = np.array([1 if "_g_" in p.name else 0 for p in rutas], dtype="int32")

    print(f"Imágenes encontradas    : {len(rutas)}")
    print(f"Datos por cada etiqueta : {np.bincount(y)}")
    print(f"Proporción de glaucoma  : {y.mean():.1%}")
    return rutas, y

rutas, y = cargar_rutas("acrima_mini")
\`\`\`

<div class="nb-out">Imágenes encontradas    : <b>60</b>
Datos por cada etiqueta : [26 34]
Proporción de glaucoma  : <b>56.7%</b></div>

</div>

<div class="nb-cell nb-md">

> 💡 **Lección clave:** cuando la etiqueta vive en el nombre del archivo, el cargador de datos es código crítico. Cuenta siempre las clases justo después de construir \`y\`, y compáralo con lo que dice la documentación del conjunto. Un \`np.bincount\` de una línea te ahorra días.

Sobre el conjunto completo esa proporción es 396 ojos con glaucoma frente a 309 ojos sanos — **56,2 % contra 43,8 %**. Guárdate ese 56,2 %: va a volver.

</div>

<div class="nb-cell nb-md">

## 4. La forma fija: por qué hay que redimensionar

Las 705 imágenes de ACRIMA vienen en **258 tamaños distintos**, desde 178×178 hasta 1420×1420. Con esa arquitectura no puedes entrenar sobre ellas tal cual.

Y conviene entender por qué, porque casi siempre se explica mal. **Las <span class="gl"><input type="checkbox" id="gl-conv" class="gl-c"><label for="gl-conv" class="gl-t">capas convolucionales</label><span class="gl-m"><label for="gl-conv" class="gl-bg"></label><span class="gl-b"><b>Convolución</b><span>Una <b>convolución</b> desliza una ventanita de pesos —el <i>filtro</i> o <i>kernel</i>, típicamente de 3×3— por toda la imagen, y en cada posición multiplica y suma.</span><span>La gracia es que los mismos pesos se reutilizan en todas las posiciones: por eso una capa con 32 filtros de 3×3 sobre 3 canales necesita solo 896 parámetros, y por eso funciona igual sea cual sea el tamaño de la imagen.</span><label for="gl-conv" class="gl-x">Entendido</label></span></span></span> no necesitan un tamaño fijo**: un filtro de 3×3 se desliza igual sobre una imagen de 200 píxeles que sobre una de 1400. Lo que fija la entrada es lo que viene después: el <span class="gl"><input type="checkbox" id="gl-flatten" class="gl-c"><label for="gl-flatten" class="gl-t"><span class="gl-k">Flatten</span></label><span class="gl-m"><label for="gl-flatten" class="gl-bg"></label><span class="gl-b"><b>Flatten</b><span><b>Flatten</b> coge el bloque de activaciones que sale de las convoluciones —por ejemplo 28×28×32— y lo estira en un vector plano de 25.088 números, para poder enchufarlo a una capa densa.</span><span>Es el punto exacto donde el modelo deja de aceptar cualquier tamaño: ese 25.088 depende del tamaño de entrada, y la capa densa que viene después tiene un número de pesos fijo.</span><label for="gl-flatten" class="gl-x">Entendido</label></span></span></span> que aplana el mapa de activaciones antes de la capa densa. Esa capa densa tiene un número concreto de pesos, y ese número depende del tamaño de entrada.

Conviene ser preciso, porque hay dos exigencias distintas y solo una es negociable. Una red **totalmente convolucional** —la que sustituye el \`Flatten\` por un \`GlobalAveragePooling2D\`— sí admite imágenes de tamaños distintos, porque el promediado devuelve un vector cuya longitud es el número de filtros y no depende de la resolución. Lo que nunca es negociable es el **lote**: apilar 32 imágenes en un solo array obliga a que las 32 compartan forma. Así que redimensionar es inevitable para entrenar por lotes; que además lo exija la capa densa es cosa de esta arquitectura concreta.

Aquí es donde la decisión deja de ser fontanería. Esta es la arquitectura de un laboratorio típico de CNN, aplicada primero a MNIST y después, sin cambiar nada más que el tamaño de entrada, a fondo de ojo:

</div>

<div class="nb-cell nb-code" data-exec="4">

\`\`\`python
import tensorflow as tf         # Importar TensorFlow
from tensorflow import keras    # Importar la API Keras de TensorFlow

from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Input, Conv2D, MaxPooling2D, Flatten, Dense

# Establecer la semilla
np.random.seed(42)

# Establecer la semilla para el generador de TensorFlow
tf.random.set_seed(42)

def create_model(name, entrada, n_clases):
    """
    Construye la misma arquitectura convolucional para dos tamaños de entrada
    distintos, para poder comparar el número de parámetros.

    Parámetros:
    name     = nombre del modelo
    entrada  = tupla (alto, ancho, canales)
    n_clases = número de neuronas de salida

    Salida:
    model = modelo neuronal convolucional en tensorflow.keras
    """
    model = Sequential(name=name)
    model.add(Input(shape=entrada))

    # Primera capa convolucional: 16 filtros con kernel de 3x3.
    # Parámetros = 3*3*canales_entrada*16 + 16 (un sesgo por filtro).
    model.add(Conv2D(16, (3, 3), activation='relu', padding='same'))
    model.add(MaxPooling2D(pool_size=(2, 2)))

    # Segunda capa convolucional: 32 filtros de 3x3 sobre los 16 canales
    # anteriores. Parámetros = 3*3*16*32 + 32 = 4640, sea cual sea el tamaño.
    model.add(Conv2D(32, (3, 3), activation='relu', padding='same'))
    model.add(MaxPooling2D(pool_size=(4, 4)))

    # Aquí se rompe la independencia del tamaño: Flatten convierte el mapa
    # en un vector cuya longitud SÍ depende de las dimensiones de entrada.
    model.add(Flatten())
    model.add(Dense(100, activation='relu'))
    model.add(Dense(n_clases, activation='softmax'))
    return model

for etiqueta, entrada, n in [("MNIST ", (28, 28, 1), 10),
                             ("Retina", (224, 224, 3), 2)]:
    m = create_model(etiqueta.strip(), entrada, n)
    denso = m.get_layer(index=5).count_params()   # la capa Dense(100)
    print(f"{etiqueta} {str(entrada):16s} Flatten={m.get_layer(index=4).output.shape[1]:>6} "
          f"Dense(100)={denso:>10,}  total={m.count_params():>10,}")
\`\`\`

<div class="nb-out">MNIST  (28, 28, 1)      Flatten=   288 Dense(100)=    28,900  total=    <b>34,710</b>
Retina (224, 224, 3)    Flatten= 25088 Dense(100)= 2,508,900  total= <b>2,514,190</b></div>

</div>

<div class="nb-cell nb-md">

**La misma arquitectura, letra por letra.** Solo cambia el tamaño de entrada, y los parámetros pasan de 34.710 a 2.514.190: **72 veces más**. Las capas convolucionales apenas notan el cambio —4.800 parámetros en MNIST y 5.088 en retina, y la diferencia son solo los dos canales de color extra del primer filtro—; los otros 2,5 millones están todos en una sola capa densa alimentada por el \`Flatten\`.

Ahora júntalo con la otra mitad del problema:

| | MNIST | ACRIMA a 224×224 |
|---|---|---|
| Imágenes de entrenamiento | 60.000 | 564 |
| Parámetros | 34.710 | 2.514.190 |
| **Parámetros por imagen** | **0,6** | **4.457** |

Siete mil veces peor. Eso no demuestra por sí solo que el modelo vaya a fallar, pero sí que tiene margen de sobra para <span class="gl"><input type="checkbox" id="gl-sobreajuste" class="gl-c"><label for="gl-sobreajuste" class="gl-t">memorizar</label><span class="gl-m"><label for="gl-sobreajuste" class="gl-bg"></label><span class="gl-b"><b>Sobreajuste</b><span>Hay <b>sobreajuste</b> cuando el modelo tiene tantos parámetros libres que puede almacenar las respuestas de las imágenes de entrenamiento en lugar de aprender la regla que las explica.</span><span>Se detecta mirando las dos curvas: el acierto en entrenamiento sigue subiendo mientras el de validación se estanca o empeora.</span><label for="gl-sobreajuste" class="gl-x">Entendido</label></span></span></span> las 564 imágenes en lugar de aprender la regla que las separa. El riesgo de sobreajuste es altísimo, y se confirma —o se descarta— de una sola manera: mirando las dos curvas de entrenamiento y validación y evaluando en una partición que el modelo no haya visto. Si el acierto de entrenamiento se acerca a 1 mientras el de validación se estanca, ya tienes la respuesta.

La salida no es entrenar más rato. Son tres decisiones, y las tres son de preprocesado o de arquitectura:

1. **Bajar el tamaño de entrada.** A 96×96, ese \`Dense\` cae a 460.900 parámetros.
2. **Cambiar \`Flatten\` por \`GlobalAveragePooling2D\`**, que promedia cada <span class="gl"><input type="checkbox" id="gl-activacion" class="gl-c"><label for="gl-activacion" class="gl-t">mapa de activación</label><span class="gl-m"><label for="gl-activacion" class="gl-bg"></label><span class="gl-b"><b>Mapa de activación</b><span>Cada filtro de una capa convolucional recorre la imagen entera y deja una rejilla de números: alto por ancho, un valor por posición, que dice cuánto se parece esa zona al patrón que el filtro busca. Esa rejilla es el <b>mapa de activación</b> de ese filtro.</span><span>Es la salida de la capa y la entrada de la siguiente. Una capa con 32 filtros produce 32 mapas apilados — el mismo formato que los tres canales de color, solo que ahora los canales ya no son rojo, verde y azul, sino patrones aprendidos.</span><label for="gl-activacion" class="gl-x">Entendido</label></span></span></span> y devuelve un vector de longitud igual al número de filtros — 32, independientemente del tamaño de entrada. El modelo entero pasa a **8.590 parámetros**: 293 veces menos que con \`Flatten\`, y sigue aceptando imágenes de 224×224.
3. <span class="gl"><input type="checkbox" id="gl-transfer" class="gl-c"><label for="gl-transfer" class="gl-t">Aprendizaje por transferencia</label><span class="gl-m"><label for="gl-transfer" class="gl-bg"></label><span class="gl-b"><b>Aprendizaje por transferencia</b><span>Consiste en partir de una red ya entrenada con millones de imágenes genéricas y reaprovechar lo que aprendió: bordes, texturas, formas. Se congelan esas capas y solo se entrena una cabeza nueva para tu problema.</span><span>Con 705 imágenes es casi siempre la opción correcta, porque las capas útiles ya vienen ajustadas y tú solo estimas unos pocos miles de parámetros.</span><label for="gl-transfer" class="gl-x">Entendido</label></span></span></span>, que es lo que se hace de verdad con 705 imágenes: congelar un extractor ya entrenado y ajustar solo la cabeza.

> 💡 **Lección clave:** el tamaño al que redimensionas no es un parámetro estético. Multiplica o divide la capacidad del modelo, y con conjuntos pequeños esa es la diferencia entre aprender y memorizar.

</div>

<div class="nb-cell nb-md">

### Cómo se reduce importa

Reducir de 1420×1420 a 224 significa tirar el **97,5 %** de los píxeles. La forma de tirarlos no da igual.

- **\`nearest\`** toma un píxel de cada 6 y descarta el resto sin mirarlos. Los vasos finos —de uno o dos píxeles de ancho— aparecen rotos o desaparecen. Es <span class="gl"><input type="checkbox" id="gl-aliasing" class="gl-c"><label for="gl-aliasing" class="gl-t">aliasing</label><span class="gl-m"><label for="gl-aliasing" class="gl-bg"></label><span class="gl-b"><b>Aliasing</b><span>El <b>aliasing</b> aparece al reducir una imagen tomando muestras sueltas en lugar de promediar: los detalles más finos que el nuevo espaciado no desaparecen sin más, se convierten en patrones falsos.</span><span>Es el mismo efecto por el que las ruedas de un coche parecen girar hacia atrás en el cine, o por el que una camisa de rayas finas vibra en la pantalla.</span><label for="gl-aliasing" class="gl-x">Entendido</label></span></span></span>: estructura real que se pierde o, peor, que se convierte en un patrón falso.
- **<span class="gl"><input type="checkbox" id="gl-bilinear" class="gl-c"><label for="gl-bilinear" class="gl-t"><span class="gl-k">bilinear</span></label><span class="gl-m"><label for="gl-bilinear" class="gl-bg"></label><span class="gl-b"><b>Interpolación bilineal</b><span>Al redimensionar, cada píxel de destino cae <i>entre</i> píxeles del original. <b>Interpolar</b> es decidir qué valor ponerle. La versión <b>bilineal</b> toma los cuatro vecinos más cercanos y los promedia, pesando cada uno por lo cerca que esté.</span><span>Es el término medio: más suave que quedarse con el vecino más próximo, más barato que promediar el bloque entero. Al ampliar va bien; al reducir mucho se queda corto, porque sigue mirando cuatro píxeles de los 36 que caben en cada celda de destino.</span><label for="gl-bilinear" class="gl-x">Entendido</label></span></span></span>** promedia los cuatro vecinos. Mejor, pero al reducir mucho sigue ignorando la mayoría de los píxeles del bloque de origen.
- **\`area\`** promedia *todos* los píxeles que caen en cada celda de destino. Es lo correcto al reducir mucho.

Y aquí hay una trampa que conviene no repetir. \`tf.image.resize\` usa **\`bilinear\` por defecto**, y <span class="gl"><input type="checkbox" id="gl-antialias" class="gl-c"><label for="gl-antialias" class="gl-t"><span class="gl-k">antialias=True</span></label><span class="gl-m"><label for="gl-antialias" class="gl-bg"></label><span class="gl-b"><b>Filtro antialias</b><span>Antes de tomar las muestras, difumina ligeramente la imagen para que el detalle demasiado fino para el nuevo tamaño se reparta entre píxeles vecinos en vez de convertirse en un patrón falso.</span><span>Es un argumento <b>aparte</b> del método: ensancha el filtro del método que elegiste, no lo sustituye por otro. Con <code>area</code> no hace nada, porque ese método ya promedia el bloque entero.</span><label for="gl-antialias" class="gl-x">Entendido</label></span></span></span> **no lo cambia a \`area\`**: lo que hace es ensanchar el filtro de muestreo del método que hayas elegido, para que tenga en cuenta los píxeles que de otro modo se saltaría. La documentación es explícita en que con \`area\` el argumento *no tiene ningún efecto*, porque ese método ya promedia todo. Así que hay dos formas correctas de reducir, y son distintas:

\`\`\`python
# Bilinear con filtro antialias: el metodo sigue siendo bilinear.
x = tf.image.resize(img, [224, 224], antialias=True)

# Promediado por area: hay que pedirlo por su nombre.
x = tf.image.resize(img, [224, 224], method="area")
\`\`\`

Hay algo más, y ACRIMA lo esquiva por suerte: sus imágenes son cuadradas. Un fondo de ojo completo no lo es. La imagen de HRF que verás abajo mide 3504×2336 —relación 3:2— y \`resize((224, 224))\` la **aplasta**. El disco óptico deja de ser redondo, y el <span class="gl"><input type="checkbox" id="gl-cd" class="gl-c"><label for="gl-cd" class="gl-t">cociente copa/disco</label><span class="gl-m"><label for="gl-cd" class="gl-bg"></label><span class="gl-b"><b>Cociente copa/disco</b><span>El <b>disco óptico</b> es la zona por donde el nervio óptico sale del ojo; se ve como un círculo claro. Dentro tiene una depresión central más pálida, la <b>copa</b>.</span><span>El glaucoma daña las fibras nerviosas, así que la copa tiende a agrandarse respecto al disco. La razón entre sus diámetros —el cociente copa/disco— es uno de los indicadores que mira un oftalmólogo, y por sí solo no diagnostica: depende del tamaño del disco (un disco grande y sano puede dar un cociente alto) y se interpreta junto al anillo neurorretiniano, la capa de fibras nerviosas, la presión intraocular y el campo visual.</span><label for="gl-cd" class="gl-x">Entendido</label></span></span></span>, que es *la* medida clínica del glaucoma, queda medido sobre una elipse deformada.

</div>

<div class="nb-cell nb-md">

<iframe src="/ovas/pipeline-imagen-cnn.html" title="El pipeline de preprocesado paso a paso, con la forma del tensor cambiando" loading="lazy"></iframe>

Prueba la retina de 3504×2336 con \`nearest\` y mira los vasos. Después cambia a \`area\`.

</div>

<div class="nb-cell nb-md">

## 5. El rango: normalizar, y dónde se calcula

Un <span class="gl"><input type="checkbox" id="gl-dtype" class="gl-c"><label for="gl-dtype" class="gl-t"><span class="gl-k">uint8</span></label><span class="gl-m"><label for="gl-dtype" class="gl-bg"></label><span class="gl-b"><b>uint8 y float32</b><span>El <b>tipo de dato</b> dice cuántos bits ocupa cada número y qué valores admite. <code>uint8</code> es un entero sin signo de 8 bits: exactamente 0 a 255, un byte por valor.</span><span><code>float32</code> es un decimal de 32 bits: ocupa cuatro veces más, pero admite negativos y fracciones. Por eso normalizar multiplica por cuatro la memoria que necesitas.</span><label for="gl-dtype" class="gl-x">Entendido</label></span></span></span> va de 0 a 255. Las redes no trabajan bien con eso: las activaciones se saturan, los gradientes se descompensan entre capas y el aprendizaje depende demasiado de la inicialización. Se pasa a decimales y <span class="gl"><input type="checkbox" id="gl-normalizar" class="gl-c"><label for="gl-normalizar" class="gl-t">se centra</label><span class="gl-m"><label for="gl-normalizar" class="gl-bg"></label><span class="gl-b"><b>Normalizar</b><span><b>Normalizar</b> es restar la media y dividir por la desviación típica, canal a canal, para que los valores queden repartidos alrededor de cero con una escala parecida.</span><span>Importa porque los gradientes que ajustan los pesos son proporcionales a la magnitud de las entradas: si un canal llega con valores 100 veces mayores que otro, domina el aprendizaje sin ninguna razón.</span><label for="gl-normalizar" class="gl-x">Entendido</label></span></span></span>.

Son dos operaciones distintas y conviene no confundirlas:

</div>

<div class="nb-cell nb-code" data-exec="5">

\`\`\`python
# Paso 1 — escalar a [0, 1]. Es una constante: 255 es el máximo de un uint8,
# no una estadística del conjunto. Se puede aplicar antes de partir sin riesgo.
x = x.astype("float32") / 255.0

# Paso 2 — centrar y tipificar. OJO: estas constantes son las de torchvision,
# la convención de PyTorch. NO son universales (ver la celda siguiente).
MEAN = np.array([0.485, 0.456, 0.406], dtype="float32")
STD  = np.array([0.229, 0.224, 0.225], dtype="float32")

x = (x - MEAN) / STD

print(f"rango: {x.min():.2f} … {x.max():.2f}   media: {x.mean():.3f}")
\`\`\`

<div class="nb-out">rango: -2.12 … 2.25   media: 0.617</div>

</div>

<div class="nb-cell nb-md">

La distinción importa mucho más de lo que parece. **Dividir entre 255 es seguro** porque 255 no se mide en tus datos: es el techo del tipo \`uint8\`. **Calcular la media y la desviación sobre el conjunto entero, en cambio, es medir tus datos** — y si lo haces antes de partir, las estadísticas de tus imágenes de prueba entran en el preprocesado del entrenamiento. Es una <span class="gl"><input type="checkbox" id="gl-fuga" class="gl-c"><label for="gl-fuga" class="gl-t">fuga</label><span class="gl-m"><label for="gl-fuga" class="gl-bg"></label><span class="gl-b"><b>Fuga de datos</b><span>Hay <b>fuga</b> cuando información del conjunto de prueba se cuela en el entrenamiento. El modelo aprovecha algo que en el mundo real no tendría, y su nota deja de predecir cómo se comportará.</span><span>Las dos formas típicas: calcular estadísticas de preprocesado sobre todos los datos antes de partir, y repartir imágenes del mismo paciente entre entrenamiento y prueba.</span><label for="gl-fuga" class="gl-x">Entendido</label></span></span></span> pequeña, pero es una fuga, y es gratis evitarla: calcula sobre entrenamiento, aplica a todo.

Si usas un modelo preentrenado, esa fuga desaparece: las constantes vienen del conjunto con el que se entrenó, no del tuyo. Pero aparece otro problema, y es más gordo de lo que parece.

**No hay un preprocesado estándar.** Las constantes de arriba son las de \`torchvision\`, la convención de PyTorch: escalar a \`[0,1]\` y tipificar por canal. Keras no hace eso por defecto. Cada familia de modelos trae su propia función <span class="gl"><input type="checkbox" id="gl-preprocess" class="gl-c"><label for="gl-preprocess" class="gl-t"><span class="gl-k">preprocess_input</span></label><span class="gl-m"><label for="gl-preprocess" class="gl-bg"></label><span class="gl-b"><b><code>preprocess_input</code></b><span>Es la función que deja la imagen exactamente en la escala en la que ese modelo concreto fue entrenado. No es una utilidad genérica: cada familia de <code>keras.applications</code> trae la suya, y hacen cosas distintas.</span><span>La de ResNet50 espera enteros de 0 a 255, invierte RGB a BGR y resta la media de ImageNet <b>sin dividir</b>; la de MobileNet lleva a <code>[-1, 1]</code>. Por eso importarla de la familia equivocada, o aplicarla sobre datos que ya dividiste entre 255, deja el tensor en un rango que el modelo nunca vio.</span><label for="gl-preprocess" class="gl-x">Entendido</label></span></span></span>, y en \`keras.applications\` conviven tres modos distintos:

| Modo | Qué hace | Rango de salida | Ejemplo |
|---|---|---|---|
| \`caffe\` | <span class="gl"><input type="checkbox" id="gl-bgr" class="gl-c"><label for="gl-bgr" class="gl-t"><span class="gl-k">RGB→BGR</span></label><span class="gl-m"><label for="gl-bgr" class="gl-bg"></label><span class="gl-b"><b>RGB y BGR</b><span>Son los tres mismos canales de color en distinto orden: <b>RGB</b> pone rojo, verde y azul; <b>BGR</b> los pone al revés. Nada más — no hay conversión de color, solo un intercambio de dos ejes.</span><span>Es herencia de <i>OpenCV</i> y de Caffe, que leían así los archivos, y los pesos de ResNet50 y VGG16 se entrenaron con ese orden. Si le pasas RGB a un modelo que espera BGR no salta ningún error: rojo y azul quedan cruzados y el modelo acierta menos sin que nada te avise.</span><label for="gl-bgr" class="gl-x">Entendido</label></span></span></span> y resta \`[103.939, 116.779, 123.68]\`. **No divide entre 255** | ≈ −124 … 151 | ResNet50, VGG16 |
| \`tf\` | Escala a \`[-1, 1]\` | −1 … 1 | MobileNet, Inception, EfficientNet |
| \`torch\` | Escala a \`[0,1]\` y tipifica con la media y desviación de arriba | ≈ −2,1 … 2,6 | DenseNet |

\`ResNet50\` usa **\`caffe\`**, que es el modo por defecto. O sea: si copias las constantes de un tutorial de PyTorch y se las das a un ResNet de Keras, el modelo recibe números en una escala que no ha visto nunca. Compruébalo siempre en la documentación de *tu* modelo:

</div>

<div class="nb-cell nb-code" data-exec="6">

\`\`\`python
# El fallo más común de todos, y el más silencioso.
# preprocess_input de ResNet50 espera la imagen CRUDA en [0, 255]:
# ya se encarga él de pasar a BGR y restar la media. No hay que dividir antes.
from tensorflow.keras.applications.resnet50 import preprocess_input

# Se parte de la imagen sin tocar, ya redimensionada a 224x224.
cruda = np.asarray(Image.open(ruta).resize((224, 224)), dtype="float32")

x_bien = preprocess_input(cruda.copy())           # como se espera
x_mal  = preprocess_input(cruda.copy() / 255.0)   # ya dividida: preprocesada dos veces

for nombre, v in [("bien", x_bien), ("mal ", x_mal)]:
    print(f"{nombre} : {v.min():8.2f} … {v.max():8.2f}   amplitud {v.max() - v.min():7.2f}")
\`\`\`

<div class="nb-out">bien :  -123.68 …   131.32   amplitud  255.00
mal  :  -123.68 …  <span class="err">-103.37   amplitud   20.31</span></div>

</div>

<div class="nb-cell nb-md">

Fíjate en la amplitud: pasa de **255 a 20**. Al haber dividido antes, toda la imagen entra en el rango \`[0, 1]\` y lo único que hace \`preprocess_input\` es restarle la media de <span class="gl"><input type="checkbox" id="gl-imagenet" class="gl-c"><label for="gl-imagenet" class="gl-t">ImageNet</label><span class="gl-m"><label for="gl-imagenet" class="gl-bg"></label><span class="gl-b"><b>ImageNet</b><span>Es el conjunto de imágenes con el que se entrenaron casi todas las redes preentrenadas que descargas: más de un millón de fotos cotidianas repartidas en mil categorías —perros, coches, setas, instrumentos—. Ninguna es médica.</span><span>Su media y su desviación por canal se publicaron con esas redes, y <code>preprocess_input</code> las aplica para que la entrada llegue en la misma escala en la que el modelo aprendió. Si vas a usar sus pesos, usa también sus constantes: no calcules las tuyas.</span><label for="gl-imagenet" class="gl-x">Entendido</label></span></span></span>, así que las tres bandas se apilan en una franja estrecha y negativa. Todas las imágenes acaban pareciéndose entre sí.

Keras no protesta. El entrenamiento arranca, la pérdida baja un poco y se estanca. Ese es el aspecto que tiene este error.

En la OVA de arriba tienes el interruptor **“romper algo a propósito”**: pruébalo con \`sin /255\` y con \`normalizar 2×\` y mira qué le pasa al rango.

> 💡 **Lección clave:** los errores de rango no lanzan excepciones. Imprime \`min\`, \`max\` y \`media\` de un lote justo antes de \`fit()\`. Si no están donde esperas, no entrenes.

</div>

<div class="nb-cell nb-md">

## 6. El eje de canal, y la cuarta dimensión

Keras trabaja en **<span class="gl"><input type="checkbox" id="gl-nhwc" class="gl-c"><label for="gl-nhwc" class="gl-t"><span class="gl-k">NHWC</span></label><span class="gl-m"><label for="gl-nhwc" class="gl-bg"></label><span class="gl-b"><b>NHWC y NCHW</b><span>Son las cuatro letras que nombran, en orden, los ejes del tensor: <b>N</b> = número de imágenes del lote, <b>H</b> = alto (<i>height</i>), <b>W</b> = ancho (<i>width</i>), <b>C</b> = canal. Así que <code>NHWC</code> es <code>(32, 224, 224, 3)</code> y <code>NCHW</code> es <code>(32, 3, 224, 224)</code>: los mismos números, otro orden.</span><span>Keras usa NHWC (<code>channels_last</code>) y PyTorch NCHW (<code>channels_first</code>). No es que uno sea mejor: cada biblioteca se optimizó sobre un hardware distinto y se quedó con su convención. Lo único que importa es no mezclarlas al mover código o pesos de una a otra.</span><label for="gl-nhwc" class="gl-x">Entendido</label></span></span></span>** (\`channels_last\`): <span class="gl"><input type="checkbox" id="gl-lote" class="gl-c"><label for="gl-lote" class="gl-t">lote</label><span class="gl-m"><label for="gl-lote" class="gl-bg"></label><span class="gl-b"><b>Lote (<i>batch</i>)</b><span>Una red no se entrena imagen a imagen ni con todo el conjunto de golpe: procesa <b>lotes</b> de 16, 32 o 64 imágenes, calcula el error medio del lote y actualiza los pesos una vez con él. Por eso la entrada tiene cuatro dimensiones y no tres.</span><span>El tamaño del lote afecta a dos cosas a la vez: cuánta memoria de GPU necesitas y cuánto ruido tiene cada actualización. Lotes grandes van más rápido y son más estables; lotes pequeños caben en menos memoria y a veces generalizan mejor.</span><label for="gl-lote" class="gl-x">Entendido</label></span></span></span>, alto, ancho, canal. PyTorch usa NCHW. No hay ninguno mejor; son convenciones distintas heredadas de cómo se optimizó cada biblioteca, y lo único que importa es no mezclarlas.

Este es el motivo de esa línea que aparece en todos los laboratorios de MNIST y que nadie explica:

\`\`\`python
# El resultado hay que guardarlo: reshape NO modifica el array original.
X_train = X_train.reshape((60000, 28, 28, 1))
\`\`\`

MNIST se distribuye en escala de grises, así que su array llega con forma \`(60000, 28, 28)\` — sin eje de canal. \`Conv2D\` exige uno, y añadir un eje de longitud 1 no cambia ni un valor: solo declara “esto tiene un canal”. Sobre un array contiguo como este, NumPy devuelve una <span class="gl"><input type="checkbox" id="gl-vista" class="gl-c"><label for="gl-vista" class="gl-t">vista</label><span class="gl-m"><label for="gl-vista" class="gl-bg"></label><span class="gl-b"><b>Vista y copia en NumPy</b><span>Una <b>vista</b> es un array sin datos propios: apunta a la misma memoria que el original, leída con otra forma o con otro recorte. Modificar la vista modifica el original, y al revés.</span><span>NumPy devuelve una vista siempre que pueda describir la nueva forma sobre la memoria que ya existe; si no puede, <b>copia</b> — y ahí el consumo se duplica. Por eso <code>reshape</code> unas veces es gratis y otras no, y por eso hay que guardar su resultado: no toca el array original.</span><label for="gl-vista" class="gl-x">Entendido</label></span></span></span> y no copia nada; en general \`reshape\` copia si no puede describir la nueva forma sobre la memoria existente.

Con imágenes en color no hace falta, porque el eje ya viene. Pero el error simétrico sí ocurre: convertir a escala de grises y perder el eje sin darte cuenta. A diferencia de los fallos de rango, **este sí revienta**, y hay que agradecerlo:

</div>

<div class="nb-cell nb-code" data-exec="7">

\`\`\`python
def preparar(ruta, lado=224):
    """
    Aplica el pipeline completo a una imagen y devuelve su tensor.

    Parámetros de entrada:
    ruta = ruta a la imagen
    lado = tamaño de salida, en píxeles

    Parámetros de salida:
    x = np.ndarray (lado, lado, 3) float32, escalado y tipificado
    """
    img = Image.open(ruta).convert("RGB").resize((lado, lado))
    x = np.asarray(img, dtype="float32") / 255.0
    return (x - MEAN) / STD

lote = np.stack([preparar(r) for r in rutas[:32]])   # 32 imágenes ya preparadas

print(f"Tamaño del lote : {lote.shape}")
print(f"Tipo            : {lote.dtype}")
print(f"Memoria         : {lote.nbytes / 1024**2:.1f} MiB")
\`\`\`

<div class="nb-out">Tamaño del lote : <b>(32, 224, 224, 3)</b>
Tipo            : float32
Memoria         : <b>18.4 MiB</b></div>

</div>

<div class="nb-cell nb-md">

18,4 <span class="gl"><input type="checkbox" id="gl-mib" class="gl-c"><label for="gl-mib" class="gl-t"><span class="gl-k">MiB</span></label><span class="gl-m"><label for="gl-mib" class="gl-bg"></label><span class="gl-b"><b>MiB y MB</b><span>Un <b>MiB</b> (mebibyte) son 1024×1024 = 1.048.576 bytes. Un <b>MB</b> (megabyte) son 1.000.000 exactos. La misma cantidad de memoria da dos números distintos según cómo la cuentes: este lote son 18,4 MiB o 19,3 MB.</span><span>La memoria y las herramientas del sistema suelen contar en potencias de dos; los fabricantes de disco y muchas librerías, en potencias de diez. La diferencia es del 4,9 % aquí y va creciendo con las unidades: en GiB frente a GB ya son 7,4 %.</span><label for="gl-mib" class="gl-x">Entendido</label></span></span></span> para 32 imágenes —19,3 MB si cuentas en potencias de diez— y eso es solo **la entrada**. Cada capa convolucional guarda su mapa de activaciones para poder calcular gradientes en la <span class="gl"><input type="checkbox" id="gl-backprop" class="gl-c"><label for="gl-backprop" class="gl-t">retropropagación</label><span class="gl-m"><label for="gl-backprop" class="gl-bg"></label><span class="gl-b"><b>Retropropagación</b><span>Entrenar es repetir dos pasadas. En la de <b>ida</b> la imagen atraviesa las capas y sale una predicción, que se compara con la etiqueta y da un error. En la de <b>vuelta</b> ese error se reparte hacia atrás, capa por capa, calculando cuánto habría bajado el error si cada peso hubiera sido un poco distinto: eso es el <b>gradiente</b>. Después cada peso se mueve un paso en esa dirección.</span><span>No es magia ni nada nuevo: es la regla de la cadena de cálculo diferencial aplicada capa a capa. Y tiene un coste en memoria que sorprende: para repartir el error hacia atrás hay que recordar lo que salió de cada capa en la ida, así que todos los mapas de activación del lote siguen ocupando RAM hasta que la pasada de vuelta termina.</span><label for="gl-backprop" class="gl-x">Entendido</label></span></span></span>, así que la memoria real durante el entrenamiento es varias veces esa cifra.

Por eso lo primero que se baja cuando la GPU se queda sin memoria es el tamaño de lote. Y por eso el tamaño de lote no es solo un <span class="gl"><input type="checkbox" id="gl-hiper" class="gl-c"><label for="gl-hiper" class="gl-t">hiperparámetro</label><span class="gl-m"><label for="gl-hiper" class="gl-bg"></label><span class="gl-b"><b>Hiperparámetro</b><span>Los <b>parámetros</b> los aprende el modelo: son los 2.514.190 pesos que salen de entrenar. Los <b>hiperparámetros</b> los eliges tú antes de entrenar y el modelo no los toca: tamaño de lote, tasa de aprendizaje, número de capas, tamaño de entrada.</span><span>Se ajustan probando y midiendo en el conjunto de validación — nunca en el de prueba. El tamaño al que redimensionas es uno de ellos, aunque casi nadie lo trate como tal.</span><label for="gl-hiper" class="gl-x">Entendido</label></span></span></span> de optimización: es una restricción de hardware que acabas eligiendo por el tamaño al que decidiste redimensionar, tres pasos antes.

</div>

<div class="nb-cell nb-md">

## 7. Aumentación: solo en entrenamiento, y con criterio clínico

La <span class="gl"><input type="checkbox" id="gl-aug" class="gl-c"><label for="gl-aug" class="gl-t">aumentación</label><span class="gl-m"><label for="gl-aug" class="gl-bg"></label><span class="gl-b"><b>Aumentación de datos</b><span>Consiste en crear variantes artificiales de cada imagen de entrenamiento —voltearla, rotarla un poco, cambiar el brillo— para que el modelo vea más ejemplos distintos y le cueste más memorizar.</span><span>La transformación se aplica al vuelo y cambia en cada época, así que el modelo casi nunca ve dos veces exactamente la misma imagen.</span><label for="gl-aug" class="gl-x">Entendido</label></span></span></span> genera variantes de cada imagen para que el modelo no memorice. Con 564 imágenes de entrenamiento y 2,5 millones de parámetros no es opcional.

Dos reglas. La primera es absoluta: **la aumentación se aplica solo al conjunto de entrenamiento**. Validación y prueba se preprocesan igual que se preprocesará en producción, sin transformaciones aleatorias. Si aumentas la validación, tu métrica deja de medir nada reproducible.

La segunda es de dominio, y aquí es donde la mayoría de los tutoriales copian recetas de gatos y perros sin pensar:

| Transformación | En fondo de ojo | Por qué |
|---|---|---|
| Volteo horizontal | <span class="c-ok">**válida si la etiqueta no depende de la lateralidad**</span> | Convierte un ojo derecho en algo parecido a un izquierdo, y ambos existen en el conjunto. Deja de valer si tu variable objetivo distingue ojo izquierdo de derecho |
| Rotación suave (±10°) | <span class="c-ok">**segura**</span> | La cámara no siempre queda perfectamente alineada |
| Brillo y contraste leves | <span class="c-ok">**segura**</span> | La iluminación varía de verdad entre capturas |
| Volteo vertical | <span class="c-err">**dudosa**</span> | Invierte arriba y abajo. Los haces de fibras nerviosas tienen una orientación anatómica fija |
| Recorte agresivo | <span class="c-err">**peligrosa**</span> | Puede dejar fuera el borde del disco y el anillo neurorretiniano, donde está buena parte de la señal |
| Deformación de la relación de aspecto | <span class="c-err">**peligrosa**</span> | El cociente copa/disco es una razón geométrica. Estirar la imagen lo falsea |

El color merece un párrafo aparte, porque tiene dos caras. Un *color jitter* fuerte destruye señal: el aspecto del anillo neurorretiniano y la palidez del disco son parte de lo que mira el especialista, y eso es información cromática. Pero, como vas a ver ahora mismo, **en ACRIMA el color también es un atajo** — y una perturbación moderada es justo lo que impide que el modelo se agarre a él.

</div>

<div class="nb-cell nb-md">

## Hallazgo 1 — Por qué un accuracy alto no basta

Antes de celebrar cualquier cifra, la comparación obligatoria: <span class="gl"><input type="checkbox" id="gl-baseline" class="gl-c"><label for="gl-baseline" class="gl-t">el clasificador tonto</label><span class="gl-m"><label for="gl-baseline" class="gl-bg"></label><span class="gl-b"><b>Línea base</b><span>Una <b>línea base</b> es el modelo más tonto que se puede escribir, y sirve para saber qué significa una cifra. El clásico responde siempre la clase más frecuente sin mirar los datos.</span><span>En scikit-learn es <code>DummyClassifier</code>. Si tu red no le saca una ventaja clara, no ha aprendido nada aunque su acierto suene bien.</span><label for="gl-baseline" class="gl-x">Entendido</label></span></span></span>, el que ignora la imagen y responde siempre la clase mayoritaria.

Como el 56,2 % de ACRIMA es glaucoma, ese clasificador acierta el **56,2 %** sin mirar nada. Ese es el suelo real, no el 50 % que uno supone por costumbre.

Pero el suelo verdadero está mucho más arriba, y esto es lo que encontré al medir el conjunto entero:

</div>

<div class="nb-cell nb-code" data-exec="8">

\`\`\`python
# ¿Cuánto se puede acertar SIN mirar la anatomía? Solo con el ancho del archivo.
# Se recargan las rutas y las etiquetas juntas, para que y corresponda
# siempre a las imágenes que se están midiendo.
rutas, y = cargar_rutas("acrima")          # ACRIMA completa, 705 imágenes

anchos = np.array([Image.open(r).size[0] for r in rutas])

print(f"ancho medio, glaucoma : {anchos[y == 1].mean():.1f} px")
print(f"ancho medio, normal   : {anchos[y == 0].mean():.1f} px")

# Mejor umbral posible sobre esa única variable, buscado sobre estas mismas
# imágenes. Es una cota superior optimista: ver la nota de abajo.
mejor = max(((anchos >= t) == (y == 1)).mean() for t in np.unique(anchos))

print(f"\\nRegla 'si es grande, glaucoma' : {mejor:.1%}")
print(f"Clasificador tonto             : {np.bincount(y).max() / len(y):.1%}")
\`\`\`

<div class="nb-out">ancho medio, glaucoma : 667.7 px
ancho medio, normal   : 352.9 px

Regla 'si es grande, glaucoma' : <b>86.8%</b>
Clasificador tonto             : 56.2%</div>

</div>

<div class="nb-cell nb-md">

**86,8 % con una sola comparación de números enteros.** \`if ancho >= 427: "glaucoma"\`. Sin abrir la imagen, sin ver un vaso, sin saber qué es un disco óptico.

Las imágenes de ojos con glaucoma de ACRIMA miden 668 píxeles de lado de media; las de ojos sanos, 353. Las dos clases se capturaron o se recortaron de maneras sistemáticamente distintas, y eso quedó grabado en las dimensiones del archivo. No es fraude ni descuido de los autores: es lo normal cuando un conjunto se compone reuniendo material clínico recogido en distintos momentos. Pero significa que **hay una vía para acertar que no pasa por la enfermedad**.

Ese umbral se elige mirando las mismas imágenes que luego se puntúan, así que sobreestima. La objeción es justa, y se responde midiendo: ajustando el umbral en el 70 % de las imágenes y evaluándolo en el 30 % restante, <span class="gl"><input type="checkbox" id="gl-estratificado" class="gl-c"><label for="gl-estratificado" class="gl-t">estratificado</label><span class="gl-m"><label for="gl-estratificado" class="gl-bg"></label><span class="gl-b"><b>Partición estratificada</b><span>Partir <b>estratificando</b> significa repartir cada clase por separado, de modo que la proporción glaucoma/normal sea la misma en entrenamiento y en prueba que en el conjunto entero.</span><span>Sin eso, con 705 imágenes y azar puro, una partición puede quedar con muchas más glaucomatosas que la otra, y entonces no sabes si la diferencia de acierto viene del método o del reparto. Es lo que hace <code>stratify=y</code> en <code>train_test_split</code>.</span><label for="gl-estratificado" class="gl-x">Entendido</label></span></span></span> y promediando 200 particiones, el atajo del ancho sigue acertando el **86,1 % ± 2,0**, el del peso el **81,0 % ± 2,4** y el del color el **64,4 % ± 2,3**. No era un artefacto de la búsqueda.

El script que produce estas cuatro cifras está en el repositorio, es de una página y corre en unos segundos: [\`datasets/medir_atajos.py\`](https://github.com/stivenson/stivenson.github.io/blob/main/datasets/medir_atajos.py). Se le pasa la carpeta de imágenes y devuelve la tabla completa, in-sample y held-out.

Y aquí es donde el preprocesado deja de ser fontanería para siempre:

</div>

<div class="nb-cell nb-md">

<iframe src="/ovas/atajos-y-fuga.html" title="Qué está mirando tu modelo: los atajos medidos y la fuga por partición" loading="lazy"></iframe>

Pulsa **“tras redimensionar a 224×224”** y mira qué pasa.

Redimensionar **le quita a la red el acceso directo** a los atajos del ancho y del peso: cuando todas las entradas miden 224×224 y llegan como tensor, esa información ya no está en lo que el modelo ve. El paso que parecía puro trámite resulta ser la defensa principal contra el atajo más fuerte del conjunto.

Conviene no exagerarlo: borra el acceso directo, no toda la huella. Una imagen que venía de 1420 píxeles y otra que venía de 300 no llegan iguales a 224 — se diferencian en nitidez, en el ruido de compresión del JPEG original y en los artefactos que deja el propio reescalado. Un modelo con capacidad suficiente puede reaprender el origen por ahí.

Y el color **sobrevive sin más**. Un umbral sobre la diferencia media entre el canal rojo y el azul acierta el 65,7 % <span class="gl"><input type="checkbox" id="gl-insample" class="gl-c"><label for="gl-insample" class="gl-t">in-sample</label><span class="gl-m"><label for="gl-insample" class="gl-bg"></label><span class="gl-b"><b>In-sample y partición independiente</b><span>Una cifra <b>in-sample</b> sale de evaluar sobre las mismas imágenes con las que se eligió el umbral o se ajustó el modelo. Siempre sobreestima: parte de lo que mide es memoria, no capacidad.</span><span>La cifra honesta se mide en <b>partición independiente</b> (<i>held-out</i>): se ajusta en un trozo y se evalúa en otro que no se tocó. Aquí, además, se repite sobre 200 particiones y se promedia, para que la nota no dependa de qué reparto tocó en suerte — ese es el <b>±</b> que acompaña a cada cifra.</span><label for="gl-insample" class="gl-x">Entendido</label></span></span></span> y el **64,4 %** en partición independiente — ocho puntos por encima del clasificador tonto, y redimensionar no lo toca. Las imágenes glaucomatosas de ACRIMA son sistemáticamente más anaranjadas.

> 💡 **Lección clave:** el preprocesado decide a qué atajos les quitas el acceso. Antes de creerte una métrica, mide qué acierta un modelo trivial que solo vea los metadatos: tamaño, peso, color medio. Si tu CNN no supera eso por un margen amplio, no has demostrado nada.

Un apunte sobre las cifras publicadas: los trabajos que usan ACRIMA reportan aciertos altos, pero para compararte con ellos hace falta saber **qué métrica** (\`accuracy\` y <span class="gl"><input type="checkbox" id="gl-auc" class="gl-c"><label for="gl-auc" class="gl-t"><span class="gl-k">AUC</span></label><span class="gl-m"><label for="gl-auc" class="gl-bg"></label><span class="gl-b"><b>AUC</b><span>El modelo no responde “sí” o “no”: da una puntuación, y tú eliges el umbral a partir del cual la llamas glaucoma. El <b>accuracy</b> depende de ese umbral. El <b>AUC</b> (<i>area under the ROC curve</i>) no: mide lo bien que el modelo <b>ordena</b> los casos, probando todos los umbrales a la vez.</span><span>Se interpreta directamente: es la probabilidad de que, tomando al azar un ojo enfermo y uno sano, el modelo puntúe más alto al enfermo. 0,5 es azar puro; 1,0 es perfecto. Un accuracy y un AUC del mismo modelo son números distintos y no se comparan entre sí.</span><label for="gl-auc" class="gl-x">Entendido</label></span></span></span> no son intercambiables) y **con qué protocolo** — validación cruzada, partición fija, o partición por paciente. Sin esos dos datos, una cifra suelta no dice si el modelo es bueno o si está leyendo el ancho del archivo.

</div>

<div class="nb-cell nb-md">

## Hallazgo 2 — La partición que infla la nota

Hay un segundo atajo, y este no vive en las imágenes sino en cómo las repartes.

ACRIMA distribuye imágenes anónimas sin identificador de paciente, así que aquí el problema no se puede medir. Pero es el fallo más caro en imagen médica, y conjuntos como **PAPILA** —que publica los dos ojos de cada uno de sus 244 pacientes— existen precisamente para poder evitarlo.

El razonamiento es simple. Si partes tu conjunto **por imagen**, el ojo izquierdo de una persona puede caer en entrenamiento y el derecho en prueba. Esos dos ojos se fotografiaron el mismo día, con la misma cámara, con la misma iluminación, y comparten pigmentación, calibre de vasos y buena parte de la anatomía. Reconocer el segundo después de haber visto el primero no es diagnosticar: es recordar.

En el segundo panel de la OVA de arriba puedes ver cuántos pacientes acaban partidos entre los dos lados. La cuenta es sencilla: si cada imagen va a entrenamiento con probabilidad $p$, un paciente de dos ojos queda partido cuando sus ojos caen a lados distintos, y eso ocurre con probabilidad $2p(1-p)$.

Esa expresión es máxima justo en el reparto mitad y mitad que usa la OVA: $2 \\cdot 0{,}5 \\cdot 0{,}5 = 0{,}5$, o sea **4 de cada 8 pacientes partidos**. Con el 80/20 habitual —el que da las 564 imágenes de entrenamiento de este artículo— baja a $2 \\cdot 0{,}8 \\cdot 0{,}2 = 0{,}32$: un 32 % de los pacientes.

Pero el porcentaje de pacientes partidos no es lo que duele. Lo que duele es esto: para una imagen cualquiera del conjunto de prueba, la probabilidad de que el otro ojo del mismo paciente esté en entrenamiento es directamente $p$. Con un 80/20, **el 80 % de tus imágenes de prueba tiene a su gemela dentro del entrenamiento**. Al partir por paciente, cero.

La regla, sin excepciones: **agrupa por la unidad que quieres que el modelo generalice**. Si vas a diagnosticar personas, parte por persona. Nunca por imagen, nunca por ojo.

</div>

<div class="nb-cell nb-md">

## Resumen

Vuelve al diagrama del principio y míralo otra vez, ahora sabiendo qué hace cada paso:

| Paso | Lo que parece | Lo que de verdad decide |
|---|---|---|
| Decodificar | Abrir el archivo | El factor ×22 de memoria que define tu tamaño de lote |
| Redimensionar | Ajustar el tamaño | La capacidad del modelo (72×) y **qué atajos borras** |
| Interpolar | Un detalle | Si los vasos finos sobreviven o se convierten en ruido |
| Escalar \`/255\` | Un trámite | Nada. Es seguro: 255 es una constante del tipo |
| Normalizar | Un trámite | Una fuga, si calculas las estadísticas antes de partir |
| Eje de canal | Ceremonia de Keras | Lo único de esta lista que falla ruidosamente |
| Apilar el lote | Eficiencia | Tu límite de memoria en GPU |
| Partir | Lo de siempre | Si tu métrica significa algo |

Y la conclusión que da título al artículo: **una CNN no ve una imagen, ve un tensor**. Todo lo que hay entre el archivo y ese tensor es donde eliges qué información llega al modelo, y qué caminos fáciles le dejas para acertar sin aprender.

Si te llevas una sola cosa, que sea esta: antes de entrenar nada, comprueba qué acierta un clasificador trivial que solo vea el tamaño, el peso y el color medio de tus archivos. Es media hora de trabajo y te dice si tu problema es el que crees que es.

</div>

<div class="nb-cell nb-md">

## Referencias

**Los conjuntos de datos**

- Diaz-Pinto, A., Morales, S., Naranjo, V., Köhler, T., Mossi, J. M., & Navea, A. (2019). [CNNs for automatic glaucoma assessment using fundus images: an extensive validation](https://doi.org/10.1186/s12938-019-0649-y). *BioMedical Engineering OnLine*, 18(1), 29. — El conjunto ACRIMA, [publicado en figshare](https://doi.org/10.6084/m9.figshare.7613135) bajo CC BY 4.0.
- Budai, A., Bock, R., Maier, A., Hornegger, J., & Michelson, G. (2013). [Robust Vessel Segmentation in Fundus Images](https://doi.org/10.1155/2013/154860). *International Journal of Biomedical Imaging*. — La base [HRF](https://www5.cs.fau.de/research/data/fundus-images/), de donde sale la retina completa de 3504×2336.
- Kovalyk, O., Morales-Sánchez, J., Verdú-Monedero, R., Sellés-Navarro, I., Palazón-Cabanes, A., & Sancho-Gómez, J.-L. (2022). [PAPILA: Dataset with fundus images and clinical data of both eyes of the same patient for glaucoma assessment](https://doi.org/10.1038/s41597-022-01388-1). *Scientific Data*, 9, 291. — La referencia para partir por paciente.

**Preprocesado y fugas**

- LeCun, Y., Bottou, L., Bengio, Y., & Haffner (1998). [Gradient-based learning applied to document recognition](https://doi.org/10.1109/5.726791). *Proceedings of the IEEE*, 86(11). — El origen de MNIST y de la comparación de todo el artículo.
- Geirhos, R., Jacobsen, J.-H., Michaelis, C., Zemel, R., Brendel, W., Bethge, M., & Wichmann, F. A. (2020). [Shortcut Learning in Deep Neural Networks](https://doi.org/10.1038/s42256-020-00257-z). *Nature Machine Intelligence*, 2. — El marco teórico de lo que aquí llamo “atajos”.
- Kaufman, S., Rosset, S., Perlich, C., & Stitelman, O. (2012). [Leakage in Data Mining: Formulation, Detection, and Avoidance](https://doi.org/10.1145/2382577.2382579). *ACM TKDD*, 6(4).

**Documentación**

- [Módulo de imagen de Pillow](https://pillow.readthedocs.io/en/stable/reference/Image.html) — decodificación y \`resize\`.
- [\`tf.image.resize\`](https://www.tensorflow.org/api_docs/python/tf/image/resize) — el método por defecto es \`bilinear\`, \`antialias\` está en \`False\`, y la propia documentación avisa de que con \`area\` ese argumento no hace nada.
- [\`preprocess_input\` de ResNet en Keras](https://keras.io/api/applications/resnet/) — y, en general, el de *tu* familia de modelos, que no tiene por qué coincidir con el de otra.
- [Capas de preprocesado de Keras](https://keras.io/api/layers/preprocessing_layers/) — \`Rescaling\`, \`Normalization\` y las capas de aumentación, que solo actúan en entrenamiento.

**Reproducir las cifras**

- [\`datasets/medir_atajos.py\`](https://github.com/stivenson/stivenson.github.io/blob/main/datasets/medir_atajos.py) — mide los tres atajos, in-sample y en partición independiente. Se le pasa la carpeta de imágenes.
- [\`datasets/acrima_mini.zip\`](https://github.com/stivenson/stivenson.github.io/blob/main/datasets/acrima_mini.zip) — el subconjunto de 60 imágenes que usan las celdas de este artículo, con los tamaños originales intactos.
- [\`notebooks/glaucoma_preprocesado.ipynb\`](https://colab.research.google.com/github/stivenson/stivenson.github.io/blob/main/notebooks/glaucoma_preprocesado.ipynb) — el notebook completo, ejecutable en Colab de arriba a abajo.

<em>Las imágenes de fondo de ojo de este artículo se redistribuyen bajo CC BY 4.0. La atribución completa está en <a href="https://github.com/stivenson/stivenson.github.io/blob/main/datasets/README.md">datasets/README.md</a>.</em>

</div>

</div>
`,x=`---
title: "Python en GPU NVIDIA: Activar Full Aceleración"
date: "2026-09-22"
slug: "python-en-gpu-nvidia"
description: "Activa cudf.pandas y cuml.accel sin tocar tu código, comprueba con el perfilador qué corrió de verdad en la GPU y aprende a reconocer cuándo no vale la pena — con notebook en Colab, dos simuladores interactivos y fuentes científicas."
tags: ["Python", "GPU", "NVIDIA", "Rendimiento", "Ciencia de datos"]
---

<style>
/* ─────────────────────────────────────────────────────────────
   Glosario emergente — mismo mecanismo que el articulo de imagen
   a tensor. Un termino subrayado abre una ficha con su definicion.

   Todo con CSS: un checkbox oculto y su etiqueta. Sin JavaScript,
   porque el Markdown se renderiza con React y un <script> incrustado
   no llegaria a ejecutarse; y sin anclas #, porque el sitio usa
   HashRouter y cambiar el hash sacaria al lector del articulo.
   ───────────────────────────────────────────────────────────── */

.gl { display: inline; }

.gl-c {
  position: absolute;
  width: 1px; height: 1px;
  opacity: 0;
  pointer-events: none;
}

.gl-t {
  color: var(--electric-cyan, #55AAFF);
  border-bottom: 1px dashed rgba(85, 170, 255, 0.5);
  cursor: pointer;
  transition: color 140ms ease, border-color 140ms ease;
}
.gl-t::after { content: "\\00a0💡"; font-size: 0.85em; }
.gl-t:hover { color: #8cc6ff; border-bottom-color: #8cc6ff; }
.gl-c:focus-visible + .gl-t { outline: 2px solid var(--electric-cyan, #55AAFF); outline-offset: 2px; }

.gl-m { display: none; }
.gl-c:checked ~ .gl-m {
  display: block;
  position: fixed;
  inset: 0;
  z-index: 90;
}

.gl-bg {
  position: absolute;
  inset: 0;
  background: rgba(2, 1, 14, 0.74);
  cursor: pointer;
}

.gl-b {
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  width: min(430px, calc(100vw - 34px));
  max-height: calc(100vh - 40px);
  overflow-y: auto;
  padding: 21px 23px 17px;
  border: 1px solid rgba(85, 170, 255, 0.3);
  border-radius: 12px;
  background: #0a0a2e;
  box-shadow: 0 18px 55px rgba(0, 0, 0, 0.62);
  text-align: left;
}
.gl-b > b {
  display: block;
  margin-bottom: 8px;
  font-size: 16px;
  color: var(--electric-cyan, #55AAFF);
}
.gl-b > span {
  display: block;
  font-size: 14.5px;
  line-height: 1.62;
  color: #d8d8e8;
}
.gl-b > span + span { margin-top: 9px; }
.gl-b i {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-style: normal;
  font-size: 0.88em;
  color: #f59e0b;
}
.gl-x {
  display: inline-block;
  margin-top: 15px;
  padding: 6px 15px;
  border: 1px solid rgba(85, 170, 255, 0.35);
  border-radius: 999px;
  font-size: 12.5px;
  color: #9a9ac0;
  cursor: pointer;
  transition: color 140ms ease, border-color 140ms ease;
}
.gl-x:hover { color: #e8e8f0; border-color: var(--electric-cyan, #55AAFF); }

/* ─────────────────────────────────────────────────────────────
   Diagrama de flujo del fallback. Sustituye al dibujo en ASCII:
   aquel quedaba en gris —una valla de codigo sin lenguaje no la
   colorea el resaltador— y se desalineaba en pantallas estrechas.
   Aqui el color dice de quien es cada paso: esmeralda la GPU,
   ambar la CPU, cian los datos que viajan.
   ───────────────────────────────────────────────────────────── */

.flow {
  margin: 22px 0;
  display: grid;
  gap: 10px;
}
.flow-step {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 12px;
  align-items: start;
  padding: 12px 14px;
  border: 1px solid rgba(85, 170, 255, 0.16);
  border-left: 3px solid var(--fc, #55AAFF);
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.03);
}
.flow-step > b {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12.5px;
  color: var(--fc, #55AAFF);
  white-space: nowrap;
}
.flow-step > span { font-size: 14.5px; line-height: 1.6; color: #d8d8e8; }
.flow-step em {
  display: block;
  margin-top: 3px;
  font-size: 13px;
  font-style: normal;
  color: #9a9ac0;
}
.flow-arrow {
  margin: -4px 0 -4px 16px;
  font-size: 13px;
  color: #6f6f95;
}
@media (max-width: 520px) {
  .flow-step { grid-template-columns: 1fr; gap: 5px; }
}

/* ─────────────────────────────────────────────────────────────
   Grafico comparativo de tiempos. Barras horizontales, una por
   configuracion, con el valor escrito al lado: el numero nunca
   depende de leer la longitud, ni el color de distinguir dos
   tonos. Paleta categorica validada contra el fondo oscuro
   (#0a0a2e) con el verificador de la guia de visualizacion.

   Dos paneles con escalas distintas —entrenar tarda cien veces
   mas que predecir— porque compartir eje dejaria el segundo
   panel en una linea invisible. Cada panel dice su maximo.
   ───────────────────────────────────────────────────────────── */

.chart {
  margin: 24px 0;
  padding: 18px 18px 14px;
  border: 1px solid rgba(85, 170, 255, 0.16);
  border-radius: 11px;
  background: rgba(255, 255, 255, 0.025);
  --s-cpu1: #3987e5;
  --s-cpu16: #d95926;
  --s-gpu: #199e70;
}
.chart > h4 {
  margin: 0 0 3px;
  font-size: 15px;
  color: #e8e8f0;
}
.chart > p {
  margin: 0 0 16px;
  font-size: 13px;
  color: #9a9ac0;
}
.chart-panel + .chart-panel { margin-top: 18px; }
.chart-panel > b {
  display: block;
  margin-bottom: 9px;
  font-size: 13.5px;
  color: #d8d8e8;
}
.chart-panel > b em {
  font-style: normal;
  font-weight: 400;
  color: #9a9ac0;
}
.chart-row {
  display: grid;
  grid-template-columns: minmax(96px, 128px) 1fr;
  gap: 10px;
  align-items: center;
  margin-bottom: 6px;
  font-size: 13px;
}
.chart-row > span { color: #9a9ac0; }
.chart-bar {
  /* Dos columnas: la pista de la barra y, aparte, su valor. Con flex, la
     barra mas larga (100 %) ocupaba todo el ancho y empujaba la cifra
     fuera del panel en pantallas estrechas. Asi el 100 % se mide contra
     la pista, que ya descuenta el sitio que necesita el numero. */
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 9px;
  min-width: 0;
}
.chart-bar > i {
  display: block;
  justify-self: start;
  max-width: 100%;
  height: 15px;
  /* 4px redondeado solo en el extremo del dato: el otro ancla al eje. */
  border-radius: 0 4px 4px 0;
  background: var(--sc, #3987e5);
  flex: 0 0 auto;
}
.chart-bar > b {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12.5px;
  color: #e8e8f0;
  white-space: nowrap;
}
.chart-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-top: 14px;
  padding-top: 11px;
  border-top: 1px solid rgba(85, 170, 255, 0.12);
  font-size: 12.5px;
  color: #9a9ac0;
}
.chart-legend i {
  display: inline-block;
  width: 10px; height: 10px;
  margin-right: 6px;
  border-radius: 3px;
}
@media (max-width: 520px) {
  .chart-row { grid-template-columns: 1fr; gap: 3px; }
}
</style>

# **Python en GPU NVIDIA: Activar Full Aceleración**

Puedes acelerar pandas y scikit-learn en una GPU NVIDIA **sin cambiar una línea de tu código**: se activa con un comando, y NVIDIA reporta [**hasta 50×** en la GPU gratuita de Google Colab](https://forums.developer.nvidia.com/t/rapids-cudf-instantly-accelerates-pandas-up-to-50x-on-google-colab/292888).

Este artículo te enseña a activarlo, a comprobar que de verdad se activó y a saber **cuál es tu cifra**, que rara vez es la del anuncio. A veces es mejor de lo que esperabas; a veces la GPU resulta más lenta que tu portátil, y también verás por qué.

Lo escribí después de ver **«Introducción a la ciencia de datos en GPUs»**, la charla de [Naty Clementi](https://www.linkedin.com/in/ncclementi/) —Senior Software Engineer de NVIDIA— en [Platzi Conf Bogotá 2026](https://platzi.com/conf/), el 29 de agosto en Ágora. La charla tenía dos mensajes, y aquí desarrollo los dos: el que se comparte en redes (*una línea y listo*) y el que ahorra disgustos (*primero mide*).

> **🚀 Todo el código de este artículo está en un notebook ejecutable:** [**\`python-gpu-nvidia.ipynb\`**](https://colab.research.google.com/github/stivenson/stivenson.github.io/blob/main/notebooks/python-gpu-nvidia.ipynb) — se abre en Google Colab de un clic, con GPU gratuita y sin instalar nada. Cada sección de aquí abajo tiene su celda allá.

### **¿Y cuánto acelera, en números?**

Depende tanto del caso que dar una sola cifra sería mentir. Pero el rango cabe en una tabla, y conviene tenerlo en la cabeza antes de invertir una tarde:

| Escenario | Aceleración típica | De dónde sale el número |
|---|---|---|
| **Titulares de fabricante** | 50× – 175× | Benchmarks de NVIDIA: 150× en cruces y agrupaciones sobre 5 GB, 175× en HDBSCAN. GPU de centro de datos contra un servidor Xeon |
| **Lo que sueles ver tú** | 2× – 20× | Trabajo de verdad, con una GPU normal y una CPU bien configurada. Mi propia medición del ejemplo de la charla: 2,9× contra 16 hilos, 14× contra un solo núcleo |
| **Cuando el problema no encaja** | 1× o menos | Datos pequeños, operaciones sueltas o muchos *fallbacks*: el viaje de los datos cuesta más que el cálculo. En mi prueba, predecir fue **más lento** en GPU |

Las tres filas son ciertas a la vez. La diferencia entre ellas no es la tarjeta: es **qué fracción de tu programa puede acelerarse y cuántas veces viajan los datos**. Eso es exactamente lo que aprenderás a estimar aquí, con dos simuladores para jugar con ello.

**Cómo leer esto según tu caso:**

- **Si estás estudiando**, ve en orden. Los conceptos (Amdahl, costo de mover datos, modelo roofline) están explicados desde cero, con dos simuladores interactivos para jugar con ellos.
- **Si ya trabajas con datos y quieres resultados hoy**, las secciones 1 a 3 te dejan acelerando y midiendo en 15 minutos. La 4 es la que te evita presentar un número inflado en una reunión.

<em>Estado a septiembre de 2026. Las versiones de las librerías cambian rápido; los principios de fondo llevan décadas sin moverse.</em>

### **CPU y GPU, en dos frases**

La **CPU** tiene pocos núcleos muy capaces: buena para tareas paso a paso. La **GPU** tiene miles de núcleos simples: buena para hacer la misma operación sobre millones de datos a la vez.

Y un detalle que casi nadie menciona: antes de trabajar, **los datos tienen que viajar hasta la GPU**. Ese viaje pasa por el <span class="gl"><input type="checkbox" id="gl-pcie" class="gl-c"><label for="gl-pcie" class="gl-t">PCIe</label><span class="gl-m"><label for="gl-pcie" class="gl-bg"></label><span class="gl-b"><b>PCIe (el bus que une CPU y GPU)</b><span>Es el «cable» por el que viajan los datos entre la memoria del computador (RAM) y la memoria de la tarjeta gráfica (VRAM). Es rápido, pero mucho más lento que la memoria propia de la GPU.</span><span>Una ranura <i>PCIe 4.0 x16</i> mueve en teoría unos 32 GB/s en cada sentido; una <i>PCIe 5.0 x16</i>, unos 64 GB/s. La memoria interna de una GPU moderna mueve entre 300 y 3.000 GB/s.</span><label for="gl-pcie" class="gl-x">Entendido</label></span></span></span>, y cuesta tiempo. Media sección de este artículo trata de ese viaje.

Los términos subrayados con 💡 abren una ficha con su definición. Si algo suena a jerga, la explicación está a un clic.

---

## **⚡ 1. Activarlo: tres comandos**

Lo que necesitas: una GPU NVIDIA con Linux (o <span class="gl"><input type="checkbox" id="gl-wsl" class="gl-c"><label for="gl-wsl" class="gl-t">WSL2</label><span class="gl-m"><label for="gl-wsl" class="gl-bg"></label><span class="gl-b"><b>WSL2 (Linux dentro de Windows)</b><span>El subsistema de Windows para Linux. Permite ejecutar una distribución Linux real sobre Windows, con acceso a la GPU NVIDIA de la máquina.</span><span>Importa aquí porque varias de estas librerías —y la memoria unificada de cuDF— solo funcionan en Linux. Con WSL2 las puedes usar sin cambiar de sistema operativo.</span><label for="gl-wsl" class="gl-x">Entendido</label></span></span></span>), o simplemente **Colab con entorno GPU**, que es gratis y no instala nada en tu máquina.

### **pandas → GPU**

Tu script sigue diciendo \`import pandas as pd\`. Solo cambia **cómo lo ejecutas**:

\`\`\`bash
python -m cudf.pandas mi_script.py
\`\`\`

\`\`\`python
# En un notebook, en la PRIMERA celda, antes de importar pandas
%load_ext cudf.pandas
import pandas as pd
\`\`\`

### **scikit-learn → GPU**

\`\`\`bash
python -m cuml.accel mi_script.py
\`\`\`

\`\`\`python
# En un notebook, antes de importar scikit-learn
%load_ext cuml.accel
\`\`\`

### **Y lo que nunca debe faltar: comprobar qué se aceleró**

\`\`\`bash
python -m cudf.pandas --line-profile mi_script.py
python -m cuml.accel   --line-profile mi_script.py
\`\`\`

Estos dos últimos comandos son los que separan «creo que está usando la GPU» de saberlo. La sección 3 los lee en detalle.

### **Qué acelera cada cosa**

| Librería | Sustituye a | <span class="gl"><input type="checkbox" id="gl-zcc" class="gl-c"><label for="gl-zcc" class="gl-t">Zero-code-change</label><span class="gl-m"><label for="gl-zcc" class="gl-bg"></label><span class="gl-b"><b>Zero-code-change (sin cambiar el código)</b><span>La librería se hace pasar por la que ya usabas, así que tu script sigue diciendo <i>import pandas</i> o <i>from sklearn…</i> y no cambia una línea. Lo único distinto es cómo lanzas el programa.</span><span>La contrapartida es que la aceleración deja de ser visible en el código: solo el perfilador te dice qué acabó en la GPU.</span><label for="gl-zcc" class="gl-x">Entendido</label></span></span></span> | Qué cubre |
|---|---|---|---|
| **cuDF** (\`cudf.pandas\`) | pandas | ✅ | Tablas: filtros, cruces, agrupaciones, texto |
| **cuML** (\`cuml.accel\`) | scikit-learn, <span class="gl"><input type="checkbox" id="gl-umap" class="gl-c"><label for="gl-umap" class="gl-t">UMAP</label><span class="gl-m"><label for="gl-umap" class="gl-bg"></label><span class="gl-b"><b>UMAP y HDBSCAN</b><span>Dos técnicas muy usadas para explorar datos sin etiquetas. <b>UMAP</b> reduce muchas columnas a dos o tres para poder dibujarlas; <b>HDBSCAN</b> agrupa los puntos en grupos naturales, sin decirle cuántos hay.</span><span>Ambas son caras en CPU y están entre las que más aceleran en GPU, por eso aparecen siempre en los anuncios de cuML.</span><label for="gl-umap" class="gl-x">Entendido</label></span></span></span>, HDBSCAN | ✅ | Bosques aleatorios, regresiones, k-means, DBSCAN, PCA, kNN, SVM, t-SNE, preprocesadores |
| **CuPy** | NumPy, SciPy | ❌ (cambias \`np\` por \`cp\`) | Arreglos y álgebra lineal |
| **cuGraph** | NetworkX | parcial | Grafos y redes |
| **cuVS** | FAISS | ❌ | Búsqueda de vectores (<span class="gl"><input type="checkbox" id="gl-embed" class="gl-c"><label for="gl-embed" class="gl-t">embeddings</label><span class="gl-m"><label for="gl-embed" class="gl-bg"></label><span class="gl-b"><b>Embedding (vector de significado)</b><span>Una lista de números que representa un texto, una imagen o un producto, de modo que las cosas parecidas quedan cerca unas de otras.</span><span>Buscar entre millones de embeddings es comparar vectores una y otra vez: mucha operación repetida sobre los mismos datos, justo la forma que le gusta a una GPU.</span><label for="gl-embed" class="gl-x">Entendido</label></span></span></span>) |
| **cuOpt** | solvers clásicos | ❌ | Rutas y optimización de decisiones |

Todo esto es el bloque de ciencia de datos de **<span class="gl"><input type="checkbox" id="gl-cudax" class="gl-c"><label for="gl-cudax" class="gl-t">CUDA-X</label><span class="gl-m"><label for="gl-cudax" class="gl-bg"></label><span class="gl-b"><b>CUDA-X y RAPIDS</b><span><b>CUDA</b> es la plataforma con la que se programan las GPU de NVIDIA. <b>CUDA-X</b> es el conjunto de librerías construidas encima, ya optimizadas, para matemáticas, física, deep learning o datos.</span><span>La parte de ciencia de datos —cuDF, cuML, cuGraph, cuVS— es además un proyecto de código abierto llamado <b>RAPIDS</b>. Lo que instalas con <i>pip</i> o <i>conda</i> lleva ese nombre.</span><label for="gl-cudax" class="gl-x">Entendido</label></span></span></span>**, el conjunto de librerías aceleradas de NVIDIA. Como resumió la charla: *«kernels que no tienes que escribir»*.

Un <span class="gl"><input type="checkbox" id="gl-kernel" class="gl-c"><label for="gl-kernel" class="gl-t">kernel</label><span class="gl-m"><label for="gl-kernel" class="gl-bg"></label><span class="gl-b"><b>Kernel (en GPU)</b><span>Una función que se ejecuta en la GPU, lanzada en miles de copias a la vez, cada una trabajando sobre un pedacito de los datos.</span><span>Escribir kernels rápidos es difícil: hay que pensar en memoria compartida, en cómo se agrupan los hilos, en evitar conflictos. Por eso casi siempre conviene usar librerías que ya los traen escritos y afinados.</span><label for="gl-kernel" class="gl-x">Entendido</label></span></span></span> es una función que corre en la GPU en miles de copias simultáneas. Estas librerías ya los traen escritos y afinados; tú solo llamas a la API de siempre.

---

## **🔧 2. Qué acaba de pasar por dentro**

Merece dos minutos, porque explica todo lo que puede salir mal después.

Cuando activas \`cudf.pandas\`, \`import pandas\` ya no te da el pandas de siempre: te da un <span class="gl"><input type="checkbox" id="gl-proxy" class="gl-c"><label for="gl-proxy" class="gl-t">proxy</label><span class="gl-m"><label for="gl-proxy" class="gl-bg"></label><span class="gl-b"><b>Proxy (objeto intermediario)</b><span>Un objeto que se hace pasar por otro. Tu código cree que habla con pandas, pero habla con un intermediario que decide, en cada operación, si la hace cuDF en la GPU o pandas en la CPU.</span><span>Por eso funciona sin cambiar código: la interfaz es idéntica, lo que cambia es quién hace el trabajo.</span><label for="gl-proxy" class="gl-x">Entendido</label></span></span></span> idéntico por fuera. Cada operación sigue este camino:

<div class="flow">
  <div class="flow-step" style="--fc:#55AAFF"><b>1 · Tu código</b><span>Llama a una función de pandas, exactamente igual que siempre.</span></div>
  <div class="flow-arrow">▼</div>
  <div class="flow-step" style="--fc:#a855f7"><b>2 · El proxy decide</b><span>¿Sabe cuDF hacer esta operación en la GPU?</span></div>
  <div class="flow-arrow">▼</div>
  <div class="flow-step" style="--fc:#10b981"><b>3a · Sí</b><span>Se ejecuta en la GPU.<em>El camino rápido: los datos ya están allí y no se mueven.</em></span></div>
  <div class="flow-step" style="--fc:#f59e0b"><b>3b · No</b><span>Los datos se copian a la CPU, los procesa pandas normal y el resultado vuelve a la GPU.<em>Es el <b>fallback</b>: no falla nada, pero se pagan dos viajes por el bus.</em></span></div>
  <div class="flow-arrow">▼</div>
  <div class="flow-step" style="--fc:#06b6d4"><b>4 · Resultado</b><span>Tu código recibe lo que esperaba, venga de donde venga.</span></div>
</div>

Ese plan B se llama <span class="gl"><input type="checkbox" id="gl-fallback" class="gl-c"><label for="gl-fallback" class="gl-t">fallback</label><span class="gl-m"><label for="gl-fallback" class="gl-bg"></label><span class="gl-b"><b>Fallback (plan B automático)</b><span>Cuando la GPU no sabe hacer una operación, la librería la manda a la CPU en silencio. Tu programa no falla: simplemente esa parte va a velocidad normal.</span><span>Es cómodo, pero tiene truco: cada fallback puede implicar copiar datos por el PCIe de ida y vuelta. Muchos fallbacks seguidos pueden hacer que el script vaya <b>más lento</b> que con pandas puro.</span><label for="gl-fallback" class="gl-x">Entendido</label></span></span></span>, y es la razón de que «funcione siempre»… y también de que a veces no acelere nada. \`cuml.accel\` hace lo mismo con los modelos de scikit-learn.

**¿Y si mis datos no caben en la VRAM?** Por defecto, \`cudf.pandas\` usa <span class="gl"><input type="checkbox" id="gl-um" class="gl-c"><label for="gl-um" class="gl-t">memoria unificada</label><span class="gl-m"><label for="gl-um" class="gl-bg"></label><span class="gl-b"><b>Memoria unificada (managed memory)</b><span>Un mecanismo de CUDA que hace ver la RAM y la VRAM como una sola memoria grande. Si los datos no caben en la GPU, parte se queda en la RAM y se va trayendo según se necesita.</span><span>Evita el error de «memoria agotada», pero no es gratis: cada vez que la GPU necesita un dato que no tiene, lo trae por el PCIe. NVIDIA misma recomienda que, para el máximo rendimiento, los datos quepan enteros en la GPU.</span><label for="gl-um" class="gl-x">Entendido</label></span></span></span> con un pool y precarga (se controla con la variable de entorno \`CUDF_PANDAS_RMM_MODE\`). Tu programa no se cae, pero rinde menos: <span class="gl"><input type="checkbox" id="gl-vram" class="gl-c"><label for="gl-vram" class="gl-t">la VRAM</label><span class="gl-m"><label for="gl-vram" class="gl-bg"></label><span class="gl-b"><b>VRAM (memoria de la GPU)</b><span>La memoria propia de la tarjeta gráfica. La GPU solo trabaja rápido con datos que estén ahí.</span><span>Suele ser mucho más pequeña que la RAM —8, 16, 24 u 80 GB según la tarjeta— pero muchísimo más rápida. Si tus datos no caben, hay que partirlos o ir y venir por el PCIe, y eso cuesta.</span><label for="gl-vram" class="gl-x">Entendido</label></span></span></span> que le falta la pide prestada por el bus, una y otra vez.

---

## **🔍 3. Comprobar que la GPU está haciendo el trabajo**

Clementi insistió en este paso, y es el que más gente se salta. «Fue más rápido» no basta: quieres saber **qué parte** fue a la GPU y cuál se quedó en el plan B.

\`\`\`bash
# Resumen por función: llamadas y tiempo en GPU frente a CPU
python -m cudf.pandas --profile mi_script.py

# Línea por línea
python -m cudf.pandas --line-profile mi_script.py
\`\`\`

\`\`\`python
# En Jupyter, al inicio de la celda
%%cudf.pandas.profile

%%cudf.pandas.line_profile
\`\`\`

Con \`cuml.accel\` los comandos son iguales (\`--profile\`, \`--line-profile\`, \`%%cuml.accel.profile\`) y además puedes subir el detalle del registro con \`-v\` o \`-vv\` para ver **por qué** un modelo no se aceleró.

### **Cómo se lee un perfil: el ejemplo de la charla**

La diapositiva mostraba este script —un <span class="gl"><input type="checkbox" id="gl-rf" class="gl-c"><label for="gl-rf" class="gl-t">bosque aleatorio</label><span class="gl-m"><label for="gl-rf" class="gl-bg"></label><span class="gl-b"><b>Bosque aleatorio (random forest)</b><span>Un modelo hecho de muchos árboles de decisión entrenados sobre trozos distintos de los datos. La predicción final es el voto o el promedio de todos.</span><span>Lo formuló Leo Breiman en 2001. Se entrena rápido, funciona bien en datos de tabla y cada árbol es independiente de los demás: por eso se reparte tan bien entre núcleos de CPU o entre los miles de hilos de una GPU.</span><label for="gl-rf" class="gl-x">Entendido</label></span></span></span> de 25 árboles sobre 100.000 filas— <span class="gl"><input type="checkbox" id="gl-perfilar" class="gl-c"><label for="gl-perfilar" class="gl-t">perfilado línea a línea</label><span class="gl-m"><label for="gl-perfilar" class="gl-bg"></label><span class="gl-b"><b>Perfilar (profiling)</b><span>Una herramienta que mide tu programa por dentro: cuánto tarda cada función o cada línea, cuántas veces se ejecuta y —en este caso— si corrió en la GPU o en la CPU.</span><span>En Python tienes <i>cProfile</i> y <i>line_profiler</i> para la CPU. cuDF y cuML traen los suyos, que añaden la columna que aquí importa: <b>GPU %</b>.</span><label for="gl-perfilar" class="gl-x">Entendido</label></span></span></span>:

\`\`\`python
from sklearn.ensemble import RandomForestClassifier
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score

X, y = make_classification(n_classes=2, n_features=10, n_samples=100_000)
X_train, X_test, y_train, y_test = train_test_split(X, y)

model = RandomForestClassifier(max_depth=10, n_estimators=25)
trained_RF = model.fit(X_train, y_train)      # 285 ms  · 99 % en GPU
predictions = model.predict(X_test)           # 38,2 ms · 99 % en GPU
score = accuracy_score(y_test, predictions)
\`\`\`

Las columnas del perfil: **N** = veces que se ejecutó la línea, **Time** = tiempo total de esa línea, **GPU %** = qué parte de ese tiempo corrió en la GPU.

Sumando los tiempos visibles en la diapositiva (los leí de una foto, así que son aproximados), el script tardó ≈ 546 ms. De eso, **solo ≈ 320 ms fueron GPU** (entrenar y predecir). El resto: importar librerías (≈ 159 ms) y generar y partir los datos (≈ 62 ms), todo en CPU.

Dicho de otro modo: **el 59 % del script está acelerado**. Aunque la GPU entrenara en cero segundos, el script no bajaría de ≈ 225 ms. Guarda ese número, que reaparece en la sección 4.

### **El mismo script, en mi portátil sin GPU**

Ejecuté ese workflow en un AMD Ryzen 7 5700U, de dos formas distintas:

<div class="chart">
  <h4>El mismo script, tres configuraciones</h4>
  <p>Bosque aleatorio de 25 árboles sobre 100.000 filas. Menos es mejor. Ojo: cada panel tiene su propia escala.</p>

  <div class="chart-panel">
    <b>Entrenar <em>· máximo del panel: 4.040 ms</em></b>
    <div class="chart-row"><span>CPU, 1 núcleo</span><div class="chart-bar" title="4.040 ms — el valor por defecto de scikit-learn"><i style="--sc:var(--s-cpu1); width:100%"></i><b>4.040 ms</b></div></div>
    <div class="chart-row"><span>CPU, 16 hilos</span><div class="chart-bar" title="828 ms — con n_jobs=-1"><i style="--sc:var(--s-cpu16); width:20.5%"></i><b>828 ms</b></div></div>
    <div class="chart-row"><span>GPU</span><div class="chart-bar" title="285 ms — cuml.accel, GPU de la charla"><i style="--sc:var(--s-gpu); width:7.1%"></i><b>285 ms</b></div></div>
  </div>

  <div class="chart-panel">
    <b>Predecir <em>· máximo del panel: 38,2 ms — aquí la GPU pierde</em></b>
    <div class="chart-row"><span>CPU, 1 núcleo</span><div class="chart-bar" title="32,2 ms"><i style="--sc:var(--s-cpu1); width:84.3%"></i><b>32,2 ms</b></div></div>
    <div class="chart-row"><span>CPU, 16 hilos</span><div class="chart-bar" title="17,3 ms — el más rápido de los tres"><i style="--sc:var(--s-cpu16); width:45.3%"></i><b>17,3 ms</b></div></div>
    <div class="chart-row"><span>GPU</span><div class="chart-bar" title="38,2 ms — con 25.000 filas no compensa el viaje"><i style="--sc:var(--s-gpu); width:100%"></i><b>38,2 ms</b></div></div>
  </div>

  <div class="chart-legend">
    <span><i style="background:var(--s-cpu1)"></i>CPU, 1 núcleo (por defecto)</span>
    <span><i style="background:var(--s-cpu16)"></i>CPU, 16 hilos (<code>n_jobs=-1</code>)</span>
    <span><i style="background:var(--s-gpu)"></i>GPU (<code>cuml.accel</code>)</span>
  </div>
</div>

| Paso | CPU, por defecto (1 núcleo) | CPU, \`n_jobs=-1\` (16 hilos) | GPU de la charla |
|---|---|---|---|
| Entrenar (\`fit\`) | 4.040 ms | 828 ms | 285 ms |
| Predecir | 32 ms | 17 ms | 38 ms |
| **Ventaja de la GPU al entrenar** | **≈ 14×** | **≈ 2,9×** | — |

*scikit-learn 1.9.1, mediana de 5 ejecuciones, exactitud 0,908 en todas. La GPU de la charla no se indicó en la diapositiva.*

Tres lecturas, y las tres son prácticas:

1. **El mismo resultado se puede vender como 14× o como 2,9×.** Lo único que cambió fue <span class="gl"><input type="checkbox" id="gl-njobs" class="gl-c"><label for="gl-njobs" class="gl-t">n_jobs</label><span class="gl-m"><label for="gl-njobs" class="gl-bg"></label><span class="gl-b"><b>n_jobs (cuántos núcleos usa scikit-learn)</b><span>El parámetro que dice en cuántos procesos se reparte el trabajo. <i>n_jobs=-1</i> significa «usa todos los núcleos disponibles».</span><span>Su valor por defecto es <b>uno solo</b>. Ahí nace la mitad de los <i>speedups</i> exagerados que se publican: si comparas una GPU contra un núcleo de CPU, la comparación ya venía torcida.</span><label for="gl-njobs" class="gl-x">Entendido</label></span></span></span>. scikit-learn usa **un solo núcleo por defecto** en los bosques aleatorios: comparar contra eso infla la ventaja.
2. **Predecir fue más rápido en CPU.** Con 25.000 filas hay tan poco trabajo que no compensa mandar los datos a la GPU.
3. **Aun así, la GPU ganó al entrenar.** Contra un servidor de 64 núcleos ganaría menos; con un millón de filas, más. Por eso se mide con tus datos.

### **Cuando el modelo se va a la CPU sin avisar**

\`cuml.accel\` devuelve el trabajo a scikit-learn cuando encuentra algo que no sabe acelerar. En \`RandomForestClassifier\`, por ejemplo: \`criterion="log_loss"\`, \`warm_start\`, pesos por muestra (\`sample_weight\`), <span class="gl"><input type="checkbox" id="gl-sparse" class="gl-c"><label for="gl-sparse" class="gl-t">datos dispersos</label><span class="gl-m"><label for="gl-sparse" class="gl-bg"></label><span class="gl-b"><b>Datos dispersos (sparse) y NaN</b><span>Una matriz <b>dispersa</b> es la que está casi toda a cero —típico al convertir texto en columnas— y se guarda en un formato comprimido que solo anota los valores distintos de cero.</span><span><b>NaN</b> es el marcador de «valor faltante». Muchas implementaciones en GPU aún no cubren estos dos casos, así que el trabajo se devuelve a scikit-learn en la CPU.</span><label for="gl-sparse" class="gl-x">Entendido</label></span></span></span>, valores faltantes (NaN) o varias salidas a la vez.

En el notebook hay una celda que lo provoca a propósito y muestra el mensaje con \`-v\`. Si tu «aceleración» fue de 1,0×, esta es la primera sospecha.

### **Y otra letra pequeña: los resultados pueden no ser idénticos**

NVIDIA avisa de que los resultados son «numéricamente equivalentes», no siempre iguales: cambia el orden de las operaciones. Además, cuML busca los cortes de los árboles con un <span class="gl"><input type="checkbox" id="gl-hist" class="gl-c"><label for="gl-hist" class="gl-t">método aproximado por histogramas</label><span class="gl-m"><label for="gl-hist" class="gl-bg"></label><span class="gl-b"><b>Cortes por histograma</b><span>Para decidir dónde parte un árbol, el método clásico prueba todos los valores posibles de cada columna. El método por histogramas agrupa antes los valores en unas decenas de tramos y solo prueba esos.</span><span>Es mucho más rápido y casi siempre igual de preciso, pero el árbol resultante no es idéntico. Por eso la exactitud del modelo en GPU puede diferir en algunos decimales.</span><label for="gl-hist" class="gl-x">Entendido</label></span></span></span>. **Compara siempre la métrica del modelo, no solo el tiempo.**

---

## **🧠 4. Cuándo la GPU no te va a servir (la parte que evita sustos)**

Ya sabes activarla y comprobarla. Toca la pregunta anterior a todo esto, que es la que hacía la mejor diapositiva de la charla: **¿mi problema tiene la forma adecuada para una GPU?** Son dos condiciones, cada una con casi sesenta años de literatura detrás.

### **Condición 1: que haya bastante trabajo acelerable (ley de Amdahl)**

En 1967, Gene Amdahl observó algo que no ha caducado: **si solo una parte de tu programa se acelera, la parte que no se acelera pone el techo.**

Con números: tu programa tarda 10 minutos y 9 son paralelizables. Aunque la GPU hiciera esos 9 minutos en cero segundos, queda 1 minuto intocable. Nunca bajarás de ahí. Techo: 10×.

Juega con las dos barras del simulador. Fíjate en lo que pasa cuando bajas la fracción acelerable al 50 %:

<iframe src="/ovas/gpu-amdahl.html" title="Simulador: hasta dónde puede acelerar tu script, según la ley de Amdahl" loading="lazy"></iframe>

En fórmula, para quien la quiera:

$$
S_{\\text{total}} \\;=\\; \\frac{1}{\\,(1 - p) \\;+\\; \\dfrac{p}{s}\\,}
$$

donde **p** es la fracción del tiempo que se puede acelerar (entre 0 y 1) y **s**, cuántas veces más rápida es la GPU en esa parte.

| Fracción acelerable | Con una GPU 50× más rápida | Con una GPU infinitamente rápida |
|---|---|---|
| 50 % | 1,96× | 2× |
| 90 % | 8,5× | 10× |
| 95 % | 14,5× | 20× |
| 99 % | 33,6× | 100× |

**Con la mitad del programa en la GPU no pasas de 2×**, por muy cara que sea la tarjeta. El script de la charla estaba al 59 %: su techo eran 2,4×, aunque el \`fit\` volara.

Un matiz justo: John Gustafson (1988) respondió que en la práctica, cuando tenemos más potencia, **no repetimos el mismo trabajo más rápido: procesamos más datos**. Si con GPU entrenas sobre 10 millones de filas en vez de 100.000, la parte paralela crece y la secuencial pesa menos. Las dos miradas son ciertas: responden a «¿cuánto antes termino?» y a «¿cuánto más puedo hacer?».

### **Condición 2: que el cálculo pague el viaje de los datos**

En 2011, Chris Gregg y Kim Hazelwood publicaron un artículo cuyo título es media lección: *«¿Dónde están los datos? Por qué no puedes debatir el rendimiento de CPU contra GPU sin esa respuesta»*. Muchas comparaciones publicadas **no contaban el tiempo de transferencia**; al contarlo, varios ganadores dejaban de serlo.

Mueve el tamaño de los datos y, sobre todo, **el número de operaciones que haces sobre ellos**. Ahí está toda la historia:

<iframe src="/ovas/gpu-transferencia.html" title="Simulador: cuándo compensa mover los datos a la GPU, contando el viaje por el PCIe" loading="lazy"></iframe>

El caso extremo, con 8 GB y **una sola** operación ligera (sumar una columna):

| Paso | Velocidad aproximada | Tiempo |
|---|---|---|
| Llevar 8 GB a la GPU por el bus PCIe 4.0 | ~32 GB/s | **~250 ms** |
| La GPU lee 8 GB de su VRAM (RTX 4090) | ~1.000 GB/s | **~8 ms** |
| La CPU lee 8 GB de la RAM (DDR4 doble canal) | ~50 GB/s | **~160 ms** |

La GPU calcula en 8 ms, pero el viaje cuesta 250. **Total GPU ≈ 258 ms; total CPU ≈ 160 ms.** Gana la CPU.

Cambia el escenario a 30 operaciones encadenadas sobre esos mismos datos y la GPU paga el viaje una sola vez. Ahí arrasa.

> **La regla que resume las dos condiciones:** la GPU gana cuando los datos **se quedan en ella** y hacen mucho trabajo antes de volver. Ir y venir por el <span class="gl"><input type="checkbox" id="gl-pcie2" class="gl-c"><label for="gl-pcie2" class="gl-t">PCIe</label><span class="gl-m"><label for="gl-pcie2" class="gl-bg"></label><span class="gl-b"><b>PCIe (el bus que une CPU y GPU)</b><span>El «cable» por el que viajan los datos entre la memoria del computador (RAM) y la de la tarjeta gráfica (VRAM). Rápido, pero mucho más lento que la memoria interna de la GPU.</span><span>Una ranura <i>PCIe 4.0 x16</i> mueve unos 32 GB/s por sentido; una <i>PCIe 5.0 x16</i>, unos 64. La memoria de la propia tarjeta va entre 300 y 3.000 GB/s. Esa diferencia es la que hace que mover los datos cueste más que calcularlos.</span><label for="gl-pcie2" class="gl-x">Entendido</label></span></span></span> es el enemigo número uno.

En el notebook, la sección 2 **mide esto en tu sesión de Colab**: cuántos GB/s da realmente tu PCIe y cuántos da la memoria de la tarjeta.

### **La herramienta que une las dos condiciones: el modelo roofline**

Williams, Waterman y Patterson (Berkeley, 2009) lo formularon así: tu código solo puede ir tan rápido como el **más lento** de dos límites — cuántas <span class="gl"><input type="checkbox" id="gl-flop" class="gl-c"><label for="gl-flop" class="gl-t">operaciones por segundo</label><span class="gl-m"><label for="gl-flop" class="gl-bg"></label><span class="gl-b"><b>FLOP, TFLOP/s y GB/s</b><span>Un <b>FLOP</b> es una operación con números decimales: una suma o una multiplicación. Un <b>TFLOP/s</b> es un billón de ellas por segundo, y mide la capacidad de cálculo.</span><span>Los <b>GB/s</b> miden otra cosa: cuántos datos por segundo se mueven. Un chip puede tener cálculo de sobra y quedarse quieto esperando datos; de eso trata todo el modelo roofline.</span><label for="gl-flop" class="gl-x">Entendido</label></span></span></span> puede hacer el chip, y cuántos datos por segundo le pueden llegar. La bisagra entre ambos es la <span class="gl"><input type="checkbox" id="gl-ia" class="gl-c"><label for="gl-ia" class="gl-t">intensidad aritmética</label><span class="gl-m"><label for="gl-ia" class="gl-bg"></label><span class="gl-b"><b>Intensidad aritmética</b><span>Cuántas operaciones matemáticas haces por cada byte que lees de memoria. Se mide en FLOP/byte.</span><span>Sumar dos vectores: 1 operación por cada 12 bytes → intensidad muy baja. Multiplicar matrices grandes: cada número se reutiliza cientos de veces → intensidad muy alta. <b>A más intensidad, más aprovechas la GPU.</b></span><label for="gl-ia" class="gl-x">Entendido</label></span></span></span>.

En una RTX 4090 hacen falta unas **82 operaciones por byte leído** para exprimir su cálculo.

- **Sumar dos vectores**: ≈ 0,08 operaciones por byte. Mil veces por debajo: la GPU se pasa el rato esperando datos.
- **Multiplicar matrices de 4096 × 4096**: ≈ 680 operaciones por byte. Aquí trabaja a tope.

Por eso el deep learning —que en el fondo es multiplicar matrices— aprovecha tanto las GPU, y una operación simple sobre una columna, no. La sección 2 del notebook mide las dos y te enseña la diferencia en TFLOP/s.

### **Esto no es nuevo: veinte años de literatura**

Usar la tarjeta gráfica para cálculo general tiene nombre propio desde hace casi dos décadas —**GPGPU**— y su primera gran revisión es de Owens et al. (2007), anterior incluso a que CUDA se popularizara con el artículo de Nickolls et al. (2008). Repartir trabajo entre CPU y GPU es un campo entero: Mittal y Vetter (2015) catalogan decenas de técnicas en una revisión de *ACM Computing Surveys*.

Y hay una razón de fondo para que todo esto importe justo ahora. Hennessy y Patterson —premio Turing— lo llaman [una nueva edad de oro de la arquitectura de computadores](https://doi.org/10.1145/3282307): como los procesadores de propósito general ya no se aceleran solos cada año, el rendimiento pasa a venir de chips especializados como las GPU. Saber cuándo usarlos deja de ser un truco y pasa a ser parte del oficio.

### **De dónde salen los «100× más rápido»**

En 2010, un equipo de Intel (Lee et al., congreso ISCA) revisó afirmaciones de ese calibre. Con 14 tareas y **ambas versiones bien optimizadas** (GTX 280 contra Core i7-960), la diferencia media fue de **2,5×**. Los 100× salían de comparar código GPU pulido contra código CPU sin optimizar, a veces ni paralelo. Es un artículo firmado por un fabricante de CPU, con su interés; aun así la lección metodológica aguantó, y en 2023 entró en la selección de retrospectivas por los 50 años del congreso.

Ya lo viste en tu propia tabla de la sección 3: 14× o 2,9× según el rival.

### **Y antes de culpar al hardware: quizá el problema es el código**

Leiserson y colegas (*Science*, 2020) optimizaron una multiplicación de matrices de 4096 × 4096 **sin cambiar de máquina**:

| Versión | Tiempo | Frente a Python |
|---|---|---|
| Python puro | 25.552 s (≈ 7 h) | 1× |
| C | 543 s | 47× |
| Bucles en paralelo | 69,8 s | 366× |
| Divide y vencerás (usa <span class="gl"><input type="checkbox" id="gl-cache" class="gl-c"><label for="gl-cache" class="gl-t">la caché</label><span class="gl-m"><label for="gl-cache" class="gl-bg"></label><span class="gl-b"><b>Caché</b><span>Una memoria diminuta y muy rápida que vive dentro del procesador. Leer de ahí es decenas de veces más rápido que leer de la RAM.</span><span>Reordenar un algoritmo para que trabaje por bloques que quepan en la caché puede multiplicar su velocidad sin cambiar ni una operación matemática. Es el salto de 366× a 6.727× de la tabla.</span><label for="gl-cache" class="gl-x">Entendido</label></span></span></span>) | 3,8 s | 6.727× |
| + vectorización + instrucciones AVX | 0,41 s | **62.806×** |

El Python original usaba el **0,0006 %** de lo que esa máquina podía dar. Lo repetí en pequeño en mi portátil (256 × 256): tres bucles \`for\` tardan 2,48 s; \`a @ b\` con NumPy, 2,9 ms. **845× de diferencia, misma CPU.**

**Traducción práctica:** si tu código hace bucles de Python sobre los datos, el primer escalón no es la GPU, es <span class="gl"><input type="checkbox" id="gl-vect" class="gl-c"><label for="gl-vect" class="gl-t">vectorizar</label><span class="gl-m"><label for="gl-vect" class="gl-bg"></label><span class="gl-b"><b>Vectorizar</b><span>Sustituir los bucles de Python por operaciones sobre arreglos completos: en vez de recorrer un millón de filas una a una, pedirle a NumPy o pandas que opere sobre la columna entera.</span><span>El bucle lo acaba haciendo código compilado (C o Fortran) en vez del intérprete de Python. Es casi siempre la optimización más rentable, y deja el código listo para cambiarlo por su versión de GPU.</span><label for="gl-vect" class="gl-x">Entendido</label></span></span></span>. Y hay premio doble: cuDF, cuML y CuPy copian las interfaces de pandas, scikit-learn y NumPy, así que el código vectorizado ya está listo para la GPU.

---

## **🛠️ 5. Receta para tu propio caso**

El orden que yo seguiría, de menos a más esfuerzo:

1. **Perfila primero, en CPU.** \`cProfile\`, \`line_profiler\` o \`%%time\`. Anota qué porcentaje del tiempo se va en la parte que la GPU podría acelerar. Ese número es tu techo (sección 4).
2. **Quita los bucles de Python.** Vectoriza con pandas/NumPy. A veces aquí se acaba el problema.
3. **Prueba la alternativa CPU bien hecha.** \`n_jobs=-1\`, <span class="gl"><input type="checkbox" id="gl-polars" class="gl-c"><label for="gl-polars" class="gl-t">Polars</label><span class="gl-m"><label for="gl-polars" class="gl-bg"></label><span class="gl-b"><b>Polars</b><span>Una librería de dataframes escrita en Rust, con una API parecida a la de pandas pero mucho más rápida: aprovecha todos los núcleos y organiza el trabajo antes de ejecutarlo.</span><span>Es el rival justo de una GPU en muchos casos. El estudio independiente que se cita más abajo la encontró a menudo la más rápida en análisis exploratorio.</span><label for="gl-polars" class="gl-x">Entendido</label></span></span></span> en lugar de pandas, versiones actualizadas. Es tu verdadero punto de comparación.
4. **Activa \`cudf.pandas\` o \`cuml.accel\`** y mide con \`--line-profile\`.
5. **Ataca los fallbacks** que aparezcan en el perfil: cambia la operación, o acepta que ese paso vive en CPU.
6. **Si sigues corto, baja de nivel** con CuPy o Numba.

### **Cuando toca escribir algo propio: CuPy y Numba**

**CuPy** es NumPy en la GPU (Okuta et al., 2017):

\`\`\`python
import cupy as cp

x = cp.random.random((10_000, 10_000), dtype=cp.float32)
y = x @ x.T                            # se ejecuta en la GPU
resultado = cp.asnumpy(y.sum(axis=0))  # traer a la CPU SOLO lo necesario
\`\`\`

**Numba** compila funciones de Python a código de GPU (Lam, Pitrou y Seibert, 2015), para cuando necesitas tu propio kernel:

\`\`\`python
from numba import cuda

@cuda.jit
def sumar_uno(arr):
    i = cuda.grid(1)          # cada hilo sabe qué posición le toca
    if i < arr.size:
        arr[i] += 1

# 1 millón de elementos → ~4.000 bloques de 256 hilos cada uno
sumar_uno[(arr.size + 255) // 256, 256](arr_en_gpu)
\`\`\`

*El soporte de GPU de Numba se instala hoy como paquete aparte (\`numba-cuda\`), mantenido por NVIDIA.* Un escalón más allá está **Triton** (Tillet, Kung y Cox, 2019), el lenguaje con el que se escriben hoy muchos kernels de deep learning.

### **Tres trampas que arruinan una medición**

| Trampa | Qué pasa | Cómo evitarla |
|---|---|---|
| **Medir sin sincronizar** | La GPU trabaja <span class="gl"><input type="checkbox" id="gl-async" class="gl-c"><label for="gl-async" class="gl-t">de forma asíncrona</label><span class="gl-m"><label for="gl-async" class="gl-bg"></label><span class="gl-b"><b>Ejecución asíncrona y sincronizar</b><span>Cuando llamas a una operación de GPU, Python no espera: encola el trabajo y sigue con la línea siguiente. La GPU va por detrás, a su ritmo.</span><span>Por eso hay que <b>sincronizar</b> —esperar explícitamente a que termine— antes de parar un cronómetro. Si no, mides lo que tarda en encolarse, no lo que tarda en calcularse.</span><label for="gl-async" class="gl-x">Entendido</label></span></span></span>: tu línea de Python «termina» antes que ella y ves tiempos irreales | \`cp.cuda.Device().synchronize()\` antes de parar el reloj, o \`cupyx.profiler.benchmark\` |
| **Contar la primera ejecución** | Incluye compilación, reserva de memoria y arranque | Haz un calentamiento y descártalo; reporta la mediana de varias |
| **Usar <span class="gl"><input type="checkbox" id="gl-f32" class="gl-c"><label for="gl-f32" class="gl-t">float64</label><span class="gl-m"><label for="gl-f32" class="gl-bg"></label><span class="gl-b"><b>float32 y float64 (precisión)</b><span>Dos formas de guardar un número decimal: con 32 bits (unos 7 dígitos significativos) o con 64 (unos 16). Más bits, más exactitud y más memoria ocupada.</span><span>Las GPU de centro de datos manejan bien ambos. Las de consumo están diseñadas para <i>float32</i> y pueden ser decenas de veces más lentas en <i>float64</i>, que es justo el que usan NumPy y pandas por defecto.</span><label for="gl-f32" class="gl-x">Entendido</label></span></span></span> en tarjeta de consumo** | Las GeForce/RTX son hasta 64 veces más lentas en \`float64\`, y NumPy y pandas lo usan por defecto | \`float32\` cuando tu problema lo tolere. La sección 2 del notebook mide la diferencia |

### **Checklist para reportar un resultado honesto**

No me lo inventé: Hoefler y Belli (SC15) revisaron 120 artículos de los tres congresos más importantes de computación de alto rendimiento y encontraron que la mayoría reportaba mal sus mediciones. De ahí salieron sus **doce reglas**, que este checklist resume para nuestro caso.

1. ☐ Digo **qué CPU y qué GPU** usé.
2. ☐ La versión CPU está **igual de optimizada** (todos los núcleos, librerías al día).
3. ☐ El tiempo **incluye** mover los datos a la GPU y de vuelta.
4. ☐ Descarté la primera ejecución y **sincronicé** antes de medir.
5. ☐ Comparé también la **métrica del modelo**, no solo el tiempo.
6. ☐ Reporto la **mediana** de varias ejecuciones, no el mejor caso.

> Un 3× contra un rival bien optimizado vale más que un 100× contra uno mal configurado: el primero es el que se sostiene cuando alguien lo repite.

---

## **📊 6. Qué esperar de verdad: las cifras publicadas y sus condiciones**

Para calibrar expectativas antes de invertir tiempo o dinero:

| Fuente | Resultado | Condiciones |
|---|---|---|
| NVIDIA, GTC 2024 | **~150×** con \`cudf.pandas\` | 5 GB, cruces y agrupaciones (<span class="gl"><input type="checkbox" id="gl-bench" class="gl-c"><label for="gl-bench" class="gl-t">benchmark de DuckDB</label><span class="gl-m"><label for="gl-bench" class="gl-bg"></label><span class="gl-b"><b>Benchmark</b><span>Un conjunto de pruebas estándar que todos ejecutan igual, para poder comparar herramientas con las mismas reglas. El que se cita aquí mide cruces y agrupaciones sobre tablas grandes.</span><span>Un benchmark solo representa el trabajo que mide. Que una librería gane en cruces y agrupaciones no dice nada sobre cómo se comportará con tus cadenas de texto o tus fechas.</span><label for="gl-bench" class="gl-x">Entendido</label></span></span></span>); Grace Hopper contra Xeon Platinum 8480C |
| NVIDIA, memoria unificada (2024) | **hasta 30×** en cruces, **~5×** en agrupaciones | 10 GB en una T4 de 16 GB (datos más grandes que la VRAM) contra Xeon Gold 6130 |
| NVIDIA, \`cuml.accel\` (2025) | **25×** bosque aleatorio, **52×** regresión lineal, **60×** UMAP, **175×** HDBSCAN | H100 contra Xeon Platinum 8480CL |
| Mozzillo et al., EDBT 2025 *(independiente)* | cuDF suele ganar en transformación de datos **cuando hay GPU**; Polars gana a menudo en análisis exploratorio | pandas, Polars, cuDF y PySpark en una sola máquina |
| Lee et al., ISCA 2010 *(independiente)* | **2,5×** de media | 14 tareas, ambas versiones optimizadas |
| Mi medición (sección 3) | **14×** o **2,9×** | El mismo \`fit\`, según con qué CPU se compare |

La cifra baja conforme sube la honestidad de la comparación. Ninguna de ellas es la tuya: la tuya la da tu perfilador.

---

## **🔬 Para seguir investigando**

Este artículo se apoya en publicaciones revisadas por pares y en documentación oficial. Para ir más allá, estas herramientas de mi [directorio de IA](https://stivenson.github.io/llm-directory.html) (filtro **Investigación**) sirven en momentos distintos:

| Quiero… | Herramienta | Ejemplo con este tema |
|---|---|---|
| Una respuesta rápida basada en papers | **Consensus** | «¿Las GPU aceleran el entrenamiento de random forest?» |
| Saber si un resultado fue confirmado o discutido | **Scite** | Ver quién cita a Lee et al. (2010) para apoyarlo y quién para rebatirlo |
| Una búsqueda bibliográfica profunda | **Undermind** | «Evaluaciones independientes de dataframes en GPU frente a CPU» |
| Descubrir artículos relacionados | **ResearchRabbit**, **Litmaps**, **Keenious** | Partir de Gregg & Hazelwood (2011) y explorar el mapa de citas |
| Leer y resumir un paper difícil | **SciSpace**, **Scholarcy** | Entender el modelo roofline sección por sección |
| Preguntarle a un conjunto de fuentes | **NotebookLM** | Cargar la documentación de cuDF y cuML y preguntar por los fallbacks |

Método, en una línea: las cifras de fabricante dicen **qué es posible**; los estudios independientes, **qué es típico**; tu perfilador, **qué es tuyo**.

---

## **🔗 Referencias**

**Fundamentos (revisados por pares)**
- Amdahl, G. M. (1967). [Validity of the single processor approach to achieving large scale computing capabilities](https://doi.org/10.1145/1465482.1465560). *AFIPS Spring Joint Computer Conference*, 483–485.
- Gustafson, J. L. (1988). [Reevaluating Amdahl's law](https://doi.org/10.1145/42411.42415). *Communications of the ACM*, 31(5), 532–533.
- Williams, S., Waterman, A. & Patterson, D. (2009). [Roofline: an insightful visual performance model for multicore architectures](https://doi.org/10.1145/1498765.1498785). *Communications of the ACM*, 52(4), 65–76.
- Leiserson, C. E., Thompson, N. C., Emer, J. S., Kuszmaul, B. C., Lampson, B. W., Sanchez, D. & Schardl, T. B. (2020). [There's plenty of room at the Top: What will drive computer performance after Moore's law?](https://doi.org/10.1126/science.aam9744) *Science*, 368(6495). · [PDF](https://www.microsoft.com/en-us/research/wp-content/uploads/2020/11/Leiserson-et-al-Theres-plenty-of-room-at-the-top.pdf)

**Cómo comparar CPU y GPU sin engañarse**
- Gregg, C. & Hazelwood, K. (2011). [Where is the data? Why you cannot debate CPU vs. GPU performance without the answer](https://doi.org/10.1109/ISPASS.2011.5762730). *IEEE ISPASS 2011*. · [PDF](https://web.stanford.edu/~cgregg/chris-gregg/pubs/WhereIsTheData.pdf)
- Lee, V. W. et al. (2010). [Debunking the 100X GPU vs. CPU myth: an evaluation of throughput computing on CPU and GPU](https://doi.org/10.1145/1815961.1816021). *ISCA 2010*. · [Retrospectiva ISCA@50 (2023)](https://sites.coecis.cornell.edu/isca50retrospective/files/2023/06/Lee_2010_Debunking.pdf)
- Hoefler, T. & Belli, R. (2015). [Scientific benchmarking of parallel computing systems: twelve ways to tell the masses when reporting performance results](https://doi.org/10.1145/2807591.2807644). *SC15*.
- Mozzillo, A., Zecchini, L., Gagliardelli, L., Aslam, A., Bergamaschi, S. & Simonini, G. (2025). [Evaluation of Dataframe Libraries for Data Preparation on a Single Machine](https://arxiv.org/abs/2312.11122). *EDBT 2025*.

**Panorámicas y arquitectura**
- Owens, J. D., Luebke, D., Govindaraju, N., Harris, M., Krüger, J., Lefohn, A. E. & Purcell, T. J. (2007). [A Survey of General-Purpose Computation on Graphics Hardware](https://doi.org/10.1111/j.1467-8659.2007.01012.x). *Computer Graphics Forum*, 26(1), 80–113.
- Nickolls, J., Buck, I., Garland, M. & Skadron, K. (2008). [Scalable Parallel Programming with CUDA](https://doi.org/10.1145/1365490.1365500). *ACM Queue*, 6(2).
- Mittal, S. & Vetter, J. S. (2015). [A Survey of CPU-GPU Heterogeneous Computing Techniques](https://doi.org/10.1145/2788396). *ACM Computing Surveys*, 47(4).
- Hennessy, J. L. & Patterson, D. A. (2019). [A new golden age for computer architecture](https://doi.org/10.1145/3282307). *Communications of the ACM*, 62(2), 48–60.

**Las librerías que estas imitan**
- Harris, C. R., Millman, K. J., van der Walt, S. J. et al. (2020). [Array programming with NumPy](https://doi.org/10.1038/s41586-020-2649-2). *Nature*, 585, 357–362.
- McKinney, W. (2010). [Data Structures for Statistical Computing in Python](https://doi.org/10.25080/Majora-92bf1922-00a). *Proceedings of the 9th Python in Science Conference* (pandas).
- Pedregosa, F. et al. (2011). [Scikit-learn: Machine Learning in Python](https://www.jmlr.org/papers/v12/pedregosa11a.html). *Journal of Machine Learning Research*, 12, 2825–2830.
- Breiman, L. (2001). [Random Forests](https://doi.org/10.1023/A:1010933404324). *Machine Learning*, 45(1), 5–32.

**Herramientas de Python para GPU**
- Okuta, R., Unno, Y., Nishino, D., Hido, S. & Loomis, C. (2017). [CuPy: A NumPy-compatible library for NVIDIA GPU calculations](http://learningsys.org/nips17/assets/papers/paper_16.pdf). *Workshop LearningSys, NeurIPS 2017*.
- Lam, S. K., Pitrou, A. & Seibert, S. (2015). [Numba: a LLVM-based Python JIT compiler](https://doi.org/10.1145/2833157.2833162). *LLVM-HPC 2015*.
- Tillet, P., Kung, H. T. & Cox, D. (2019). [Triton: an intermediate language and compiler for tiled neural network computations](https://doi.org/10.1145/3315508.3329973). *MAPL 2019*.
- Raschka, S., Patterson, J. & Nolet, C. (2020). [Machine Learning in Python: Main developments and technology trends in data science, machine learning, and artificial intelligence](https://doi.org/10.3390/info11040193). *Information*, 11(4), 193.

**Documentación y anuncios de NVIDIA** (origen de las cifras de fabricante)
- [cudf.pandas: cómo funciona](https://docs.nvidia.com/cudf/latest/cudf_pandas/how-it-works/) · [uso y perfilado](https://docs.nvidia.com/cudf/latest/cudf_pandas/usage/)
- [RAPIDS cuDF Accelerates pandas Nearly 150x with Zero Code Changes](https://developer.nvidia.com/blog/rapids-cudf-accelerates-pandas-nearly-150x-with-zero-code-changes) (2024)
- [RAPIDS cuDF Unified Memory Accelerates pandas up to 30x on Large Datasets](https://developer.nvidia.com/blog/rapids-cudf-unified-memory-accelerates-pandas-up-to-30x-on-large-datasets/) (2024)
- [cuml.accel: visión general](https://docs.nvidia.com/cuml/latest/cuml-accel/) · [estimadores soportados](https://docs.nvidia.com/cuml/latest/cuml-accel/compatibility/) · [registro y perfilado](https://docs.nvidia.com/cuml/latest/cuml-accel/logging-and-profiling/)
- [NVIDIA cuML Brings Zero Code Change Acceleration to scikit-learn](https://developer.nvidia.com/blog/nvidia-cuml-brings-zero-code-change-acceleration-to-scikit-learn/) (2025)
- [Ficha técnica de la NVIDIA H100](https://resources.nvidia.com/en-us-gpu-resources/h100-datasheet-24306)

**Material propio**
- [\`notebooks/python-gpu-nvidia.ipynb\`](https://colab.research.google.com/github/stivenson/stivenson.github.io/blob/main/notebooks/python-gpu-nvidia.ipynb) — todo el código del artículo, ejecutable en Colab de arriba a abajo.
- Clementi, N. (2026). «Introducción a la ciencia de datos en GPUs», [Platzi Conf Bogotá 2026](https://platzi.com/conf/), 29 de agosto, Ágora, Bogotá. Una charla suya sobre el mismo tema, en inglés y con más detalle técnico: [RAPIDS: GPU-Accelerated Data Science for PyData Users](https://www.youtube.com/watch?v=IJ8rjVD4-yE), con Mike McCarty. Diapositivas usadas aquí: «Aceleración con cudf.pandas sin cambio de código», «Entender qué se ejecuta en la GPU y qué no», el perfil línea a línea de \`cuml.accel\`, «¿Mi problema tiene la forma adecuada para la GPU?» y «Ciencia de datos con CUDA-X».
`,P=`---
title: "Algoritmos de Machine Learning: Explorador Interactivo"
date: "2026-10-03"
slug: "algoritmos-ml-explorador"
description: "19 módulos basados en el cheatsheet clásico de machine learning: 17 originales y dos incorporaciones, con variantes regularizadas, HDBSCAN e histogramas, simuladores, Python y una guía para elegir."
tags: ["Machine Learning", "Python", "Algoritmos", "OVA", "Ciencia de datos"]
---

> **En corto:** no existe «el mejor algoritmo». Cada uno funciona bien bajo ciertas condiciones y falla en otras. Este explorador amplía los 17 módulos del cheatsheet (hoja resumen) clásico a 19: incorpora Isolation Forest y mezclas gaussianas, y añade variantes Ridge, Lasso, Elastic Net, HDBSCAN y Gradient Boosting por histogramas. Los ocho apartados y simuladores siguen dentro del explorador existente.

Está escrito para estudiantes de Datos y Sistemas y para profesionales de cualquier ingeniería que necesiten decidir si un modelo de machine learning (aprendizaje automático) sirve para su problema. No hace falta experiencia previa: las fichas 💡 explican los conceptos técnicos de la guía y del explorador. Puedes abrirlas cuando lo necesites; la matemática está plegada en «Para profundizar».

## Cómo usar el explorador

- **Menú izquierdo:** 19 módulos basados en el cheatsheet clásico, agrupados por familia. Los cinco métodos añadidos como variantes permanecen dentro de su módulo relacionado.
- **Pestañas:** las 8 columnas del cheatsheet. Al cambiar de algoritmo la pestaña se mantiene: así puedes comparar, por ejemplo, los *Contras* de todos.
- **Tipo:** la explicación inicial y el simulador para explorar el algoritmo. **Fórmula / lógica:** un ejemplo con números, la fórmula y un acceso directo a la simulación.
- **Contras:** qué puede fallar y qué revisar. **Cuándo no usarlo:** cuándo cambiar de candidato, con alternativas y el motivo para compararlas.
- **Resumen del algoritmo:** una consulta rápida desplegable, sin repetirla antes de cada explicación.
- **Ejemplo real:** un ejercicio breve de Python que corre en tu navegador y puedes editar. También está en un [notebook de Colab](https://colab.research.google.com/github/stivenson/stivenson.github.io/blob/main/notebooks/algoritmos-ml.ipynb) (un cuaderno de Python que corre gratis en la nube de Google).
- Cada combinación tiene su propio enlace: copia la URL para compartir, por ejemplo, «KNN › Contras».

## ¿Qué algoritmo necesito?

**Primero define qué quieres obtener; después elige candidatos según tus datos.** Esta guía propone puntos de partida. La comparación con datos nuevos decide cuál te sirve.

### 1. ¿Qué quieres obtener?

<section class="ml-selection-guide" aria-label="Puntos de partida según tu objetivo">

| Tu objetivo | Por dónde empezar | Qué comprobar |
| --- | --- | --- |
| Predecir un número: precio, consumo o tiempo. | [Linear Regression](#/articles/algoritmos-ml-explorador?alg=linear-regression&tab=bestUse); compara [Ridge](#/articles/algoritmos-ml-explorador?alg=linear-regression&variant=ridge&tab=formula), Lasso y Elastic Net si quieres regularizar coeficientes. | Si la relación se aproxima bien con una recta y cuánto se equivoca en las unidades del problema. Escala columnas y selecciona la penalización con validación. |
| Predecir una categoría: spam, abandono o tipo de falla. | [Logistic Regression](#/articles/algoritmos-ml-explorador?alg=logistic-regression&tab=bestUse). | Qué errores cuesta más cometer: falsas alarmas o casos que se escapan. También admite más de dos categorías. |
| Encontrar grupos sin categorías conocidas. | [K-Means](#/articles/algoritmos-ml-explorador?alg=k-means&tab=bestUse) para grupos compactos; [Gaussian Mixture](#/articles/algoritmos-ml-explorador?alg=gaussian-mixture&tab=bestUse) para grupos superpuestos con pertenencias graduales; [Hierarchical Clustering](#/articles/algoritmos-ml-explorador?alg=hierarchical-clustering&tab=bestUse) para explorar grupos dentro de grupos; [DBSCAN](#/articles/algoritmos-ml-explorador?alg=dbscan&tab=bestUse) o [HDBSCAN](#/articles/algoritmos-ml-explorador?alg=dbscan&variant=hdbscan&tab=bestUse) para densidad y ruido. | Si la distancia y la escala representan el parecido. DBSCAN usa un radio global; HDBSCAN puede servir con densidades distintas. Comprueba que los grupos tengan sentido para su uso. |
| Resumir muchas columnas en pocas. | [PCA](#/articles/algoritmos-ml-explorador?alg=pca&tab=bestUse) (<span data-glossary="pca">análisis de componentes principales</span>). | Cuánta variación conserva y si la reducción ayuda a la tarea posterior. Conservar mucha variación no garantiza predecir mejor. |
| Detectar casos raros sin ejemplos suficientes de las anomalías. | Empieza con [Isolation Forest](#/articles/algoritmos-ml-explorador?alg=isolation-forest&tab=bestUse); compara con [Autoencoders](#/articles/algoritmos-ml-explorador?alg=autoencoders&tab=bestUse) si necesitas aprender patrones más complejos. | Que los datos normales representen la operación real. Un caso marcado es una señal para investigar, no una confirmación de fraude o falla. |

</section>

Si los ejemplos ya incluyen la respuesta, hablamos de **<span data-glossary="supervisado">aprendizaje supervisado</span>** (aprender con respuestas conocidas). Si buscas estructura sin esa respuesta, de **<span data-glossary="noSupervisado">aprendizaje no supervisado</span>** (encontrar patrones sin etiquetas).

### 2. ¿Cómo son tus datos?

- **Tablas de filas y columnas:** compara el modelo inicial con [Random Forest](#/articles/algoritmos-ml-explorador?alg=random-forest&tab=bestUse) y [Gradient Boosting](#/articles/algoritmos-ml-explorador?alg=gradient-boosting&tab=bestUse). Su variante [por histogramas](#/articles/algoritmos-ml-explorador?alg=gradient-boosting&variant=histogram&tab=formula) limita los cortes candidatos; mide el resultado en tus datos. Una red neuronal [MLP](#/articles/algoritmos-ml-explorador?alg=mlp&tab=bestUse) es otro candidato, no el siguiente paso obligatorio.
- **Texto para clasificar:** convierte primero las palabras en números, por ejemplo contando palabras y ponderando las más informativas. Compara [Naive Bayes](#/articles/algoritmos-ml-explorador?alg=naive-bayes&tab=bestUse), regresión logística y [SVM](#/articles/algoritmos-ml-explorador?alg=svm&tab=bestUse) (máquina de vectores de soporte) lineal. Para tareas que necesitan más contexto, como responder preguntas o resumir, considera un [Transformer](#/articles/algoritmos-ml-explorador?alg=transformer&tab=bestUse) (arquitectura que relaciona partes de una secuencia) ya entrenado.
- **Imágenes:** si ya tienes medidas útiles, como área, color o textura, puedes probar modelos sobre esas columnas. Para aprender directamente de los píxeles, considera <span data-glossary="redNeuronal">redes neuronales</span> (modelos de capas que aprenden representaciones de los datos), como una [CNN](#/articles/algoritmos-ml-explorador?alg=cnn&tab=bestUse) (red convolucional) ya entrenada y adaptada a tu tarea.
- **Series de tiempo o audio:** para pronosticar una serie, compara primero con una referencia sencilla, como repetir el último valor o el de la misma hora de la semana pasada. Puedes usar árboles con valores anteriores como columnas, o medidas calculadas sobre ventanas de audio. Una [RNN](#/articles/algoritmos-ml-explorador?alg=rnn&tab=bestUse) (red recurrente, para secuencias), una CNN o un Transformer son candidatos cuando necesitas modelar la secuencia con más detalle. Evalúa siempre respetando el orden temporal.

### 3. ¿Qué restricciones tienes?

- **Necesitas explicar las decisiones:** compara modelos lineales y un [Decision Tree](#/articles/algoritmos-ml-explorador?alg=decision-tree&tab=bestUse) poco profundo. Que un modelo sea legible no convierte sus relaciones en causas.
- **Tienes pocos ejemplos y el parecido entre casos tiene sentido:** prueba [KNN](#/articles/algoritmos-ml-explorador?alg=knn&tab=bestUse) (vecinos más cercanos). Ajusta las <span data-glossary="escalado">escalas de las columnas</span> y comprueba el tiempo que tarda en responder a cada consulta.
- **Tienes muchas columnas de texto:** incluye una SVM lineal o regresión logística entre los candidatos. La representación y la cantidad de datos importan más que una regla fija de tamaño.
- **Tienes poco tiempo o memoria:** empieza con una referencia sencilla. Mide cuánto tarda el candidato en entrenar y responder; un pequeño aumento del acierto puede no compensar su costo.

### 4. ¿Cómo decides entre los candidatos?

Usa el modelo sencillo como **<span data-glossary="lineaBase">línea base</span>** (el punto de comparación mínimo). Compara los candidatos con las mismas particiones y una medida que responda a tu objetivo: error en pesos o kilovatios para números; falsas alarmas y casos detectados para categorías. En grupos, revisa además si los segmentos tienen sentido para su uso.

Separa datos para entrenar, para elegir ajustes y para una prueba final. Los **<span data-glossary="hiperparametro">hiperparámetros</span>** (ajustes que eliges antes de entrenar, como la profundidad de un árbol) se seleccionan con los <span data-glossary="datosValidacion">datos de validación</span> o mediante <span data-glossary="validacionCruzada">validación cruzada</span> (repetir la evaluación con distintas particiones del entrenamiento). Reserva la prueba final hasta terminar de elegir.

Para evitar la <span data-glossary="fugaInformacion">fuga de información</span> (usar información que no estaría disponible al predecir), calcula el escalado y la reducción de columnas solo con entrenamiento. Aplica después esas mismas transformaciones a validación y prueba.

Si predices el futuro, usa <span data-glossary="validacionTemporal">validación temporal</span>: entrena con el pasado y valida con periodos posteriores. Si tienes varias filas de una misma persona o máquina, evita repartirlas entre entrenamiento y evaluación cuando quieras medir el comportamiento con personas o máquinas nuevas.

> **Regla práctica:** elige el modelo más sencillo que cumpla tu objetivo con datos nuevos, dentro del tiempo y los recursos disponibles. Cambia a uno más complejo cuando la mejora justifique su costo.

Esta guía adapta criterios del [mapa de selección de scikit-learn](https://scikit-learn.org/stable/machine_learning_map.html), sus guías de [agrupamiento](https://scikit-learn.org/stable/modules/clustering.html), [validación](https://scikit-learn.org/stable/modules/cross_validation.html) y [prevención de fugas de información](https://scikit-learn.org/stable/common_pitfalls.html), y la guía de [aprendizaje por transferencia de Keras](https://keras.io/guides/transfer_learning/). Son referencias para elegir candidatos y evaluarlos; no una clasificación universal de algoritmos.

<ml-explorer>
</ml-explorer>

## Qué cambias en el modelo y qué cambias en la OVA

Una OVA (actividad interactiva para aprender) permite experimentar con una explicación. Sus controles no siempre son ajustes del algoritmo. Distingue estos tres casos:

- **<span data-glossary="hiperparametro">Hiperparámetro</span>:** lo eliges antes de entrenar. Por ejemplo, si KNN consulta a 3 o a 9 vecinos. Cambiarlo puede modificar las predicciones.
- **<span data-glossary="parametroAprendido">Parámetro aprendido</span>:** el modelo lo calcula usando los ejemplos. En regresión lineal, la pendiente y el intercepto (donde la recta corta el eje vertical) se aprenden de los datos.
- **<span data-glossary="controlDidactico">Control didáctico</span>:** cambia cómo exploras la explicación. Girar el eje en la OVA de PCA deja ver cuánta variación conserva cada dirección; en el modelo real, PCA calcula esa dirección. La velocidad de reproducción tampoco configura el entrenamiento.

> **Regla práctica:** antes de mover un control, identifica si cambia los datos, un ajuste del modelo o solo la visualización. Observa el efecto y comprueba si también ocurre con datos nuevos; una animación no sustituye esa evaluación.

## Cómo seguir

- Ejecuta todos los ejercicios juntos en el [notebook de Colab](https://colab.research.google.com/github/stivenson/stivenson.github.io/blob/main/notebooks/algoritmos-ml.ipynb). No necesita GPU (tarjeta gráfica para cálculos pesados).
- Cambia los datos de un ejercicio por los de tu trabajo: todos usan solo numpy, scikit-learn y matplotlib (bibliotecas de Python para cálculo, machine learning y gráficas). En Colab, las cinco redes neuronales traen además una celda opcional con PyTorch, la biblioteca de redes que se usa en la práctica.
- Antes de elegir un algoritmo para un proyecto real, repasa esta lista:

1. ☐ ¿Separé datos de entrenamiento y de prueba (unos para aprender y otros, que el modelo nunca vio, para medir)?
2. ☐ ¿Tengo una línea base simple con la cual comparar?
3. ☐ ¿Revisé los supuestos del algoritmo (pestaña *Supuestos*)?
4. ☐ ¿Sé qué error es más caro en mi problema: la falsa alarma o el caso que se escapa?
5. ☐ ¿Puedo explicar la decisión del modelo si me lo piden?
`,j=`---
title: "SymPy: de las expresiones matemáticas a la IA simbólica"
date: "2026-12-06"
slug: "sympy-matematicas-ia-simbolica"
description: "Aprende a representar y transformar expresiones con SymPy, y descubre cómo verificar cálculos en un flujo de IA."
tags: ["Python", "SymPy", "IA", "Matemáticas", "Ingeniería de datos"]
---

# **SymPy: de las expresiones matemáticas a la IA simbólica**

> **SymPy convierte fórmulas en objetos que Python puede transformar y comprobar. En este recorrido lo usaremos para estudiar una función de pérdida sencilla y ver cómo un modelo de lenguaje puede apoyarse en cálculo verificable.**

## ¿Cómo sabe un modelo hacia dónde ajustar un parámetro?

Al entrenar un modelo, queremos ajustar sus parámetros para que el error baje. Para entender la idea sin una red neuronal completa, usemos una <span data-glossary="funcionPerdida">función de pérdida</span> con un solo parámetro ajustable, \`w\`:

$$
L(w)=w^2-4w+5
$$

La función asigna un error a cada valor de \`w\`. Por ejemplo, si \`w = 0\`, el error es 5. La pregunta es si conviene aumentar o reducir \`w\` para que el error disminuya. La <span data-glossary="derivada">derivada</span> responde cómo cambia la función cerca de un punto. Con SymPy podemos conservar la fórmula y calcular esa derivada.

## De un número a una expresión

En Python, si escribimos \`w = 0\`, \`w\` guarda el número cero y \`w**2 - 4*w + 5\` se calcula de inmediato. Para trabajar con la fórmula sin elegir todavía un valor, creamos un símbolo:

\`\`\`python
from sympy import symbols

w = symbols("w")
perdida = w**2 - 4*w + 5

print(perdida)  # w**2 - 4*w + 5
\`\`\`

\`symbols("w")\` crea una variable simbólica. No le asigna un número: le indica a SymPy que \`w\` representa una cantidad que puede cambiar. Esta es la idea del <span data-glossary="calculoSimbolico">cálculo simbólico</span>: operar sobre expresiones exactas y conservar sus variables.

| Enfoque | Qué conoce el programa | Resultado |
|---|---|---|
| Numérico | \`w = 0\` | Un número: \`5\` |
| Simbólico | \`w\` es una variable | Una expresión: \`w**2 - 4*w + 5\` |

## Una fórmula también es una estructura de datos

Para una persona, \`w**2 - 4*w + 5\` se lee como una fórmula. SymPy la representa como un <span data-glossary="arbolExpresion">árbol de expresión</span>: una suma cuyos componentes incluyen una potencia, una multiplicación y constantes. Podemos inspeccionar esa representación con \`srepr\`:

\`\`\`python
from sympy import srepr

print(srepr(perdida))
# Add(Pow(Symbol('w'), Integer(2)), Mul(Integer(-1), Integer(4), Symbol('w')), Integer(5))
\`\`\`

\`Add\` representa una suma, \`Mul\` una multiplicación, \`Pow\` una potencia y \`Symbol\` una variable simbólica. El orden de las partes puede cambiar porque SymPy organiza algunas expresiones en una forma canónica. La idea importante es que cada parte es un objeto que el programa puede inspeccionar y transformar, en vez de tratar la fórmula como una cadena de texto.

![Diagrama del árbol de expresión de w al cuadrado menos cuatro w más cinco, con sus nodos Add, Pow, Mul, Symbol e Integer](/images/sympy-expression-tree-v2.svg)

Para ingeniería de datos, esto muestra cómo una fórmula puede tratarse como dato estructurado que un programa recibe, transforma y entrega a otro componente.

## Derivar y evaluar: una pista para el ajuste

\`diff\` deriva una expresión respecto a la variable que indiquemos:

\`\`\`python
from sympy import diff

derivada = diff(perdida, w)
pendiente_en_0 = derivada.subs(w, 0)

print(derivada)       # 2*w - 4
print(pendiente_en_0) # -4
\`\`\`

La derivada sigue siendo una expresión. Al evaluar en \`w = 0\`, obtenemos \`-4\`. En este ejemplo, la pendiente negativa indica que aumentar un poco \`w\` hace bajar la pérdida. En modelos con muchos parámetros se usa el <span data-glossary="gradiente">gradiente</span>, que reúne las derivadas respecto a cada parámetro.

También podemos buscar el punto donde la derivada vale cero:

\`\`\`python
from sympy import solve

puntos_criticos = solve(derivada, w)
print(puntos_criticos)  # [2]
print(perdida.subs(w, puntos_criticos[0]))  # 1
\`\`\`

Para esta parábola, el punto \`w = 2\` es el mínimo y su pérdida es 1. \`solve\` devuelve candidatos que satisfacen la ecuación. En problemas más complejos hay que comprobar las condiciones del problema para saber si un candidato es realmente un mínimo válido.

También podemos integrar la misma función:

\`\`\`python
from sympy import integrate

primitiva = integrate(perdida, w)
print(primitiva)  # w**3/3 - 2*w**2 + 5*w
\`\`\`

\`integrate\` calcula una integral indefinida y \`subs\` sustituye valores. SymPy no incluye la constante de integración, así que se agrega \`+ C\` al interpretar la solución matemática completa.

## ¿Qué aporta la forma simbólica?

El cálculo numérico representa valores con precisión limitada y funciona muy bien para la mayoría de las tareas computacionales. El cálculo simbólico conserva expresiones exactas y aplica reglas algebraicas antes de aproximar. Así, \`diff(perdida, w)\` devuelve \`2*w - 4\`, no una lista de pendientes muestreadas en algunos valores.

En el entrenamiento cotidiano de redes, bibliotecas como PyTorch suelen usar <span data-glossary="diferenciacionAutomatica">diferenciación automática</span> para calcular gradientes de programas numéricos. SymPy trabaja con expresiones simbólicas. Ambas ideas calculan derivadas, pero resuelven necesidades distintas. Algunas operaciones simbólicas pueden ser lentas o difíciles, y simplificar expresiones no siempre basta para decidir si dos fórmulas generales son equivalentes.

## SymPy no es un modelo de IA

Un <span data-glossary="llm">modelo de lenguaje grande</span> puede explicar una derivada o proponer una fórmula, pero también puede equivocarse en una operación. SymPy no aprende de ejemplos ni interpreta por sí solo una pregunta en español. Aplica reglas matemáticas a expresiones que ya están representadas en un formato que entiende.

En una solución que combina ambas herramientas, el flujo podría ser:

1. El modelo interpreta la pregunta y propone una expresión.
2. El sistema convierte esa expresión a una estructura que pueda procesar.
3. SymPy realiza la operación matemática.
4. El modelo explica el resultado en lenguaje natural.

La parte delicada está en la traducción. Si el modelo interpreta mal el problema, SymPy puede calcular correctamente una fórmula que no correspondía. Por eso hay que revisar que la expresión represente la pregunta original.

## Comprobar una respuesta propuesta por un modelo

Imaginemos que el modelo afirma que la derivada de \`w**2 - 4*w + 5\` es \`2*w - 3\`. Podemos comparar esa propuesta con el resultado de SymPy:

\`\`\`python
from sympy import simplify

respuesta_modelo = 2*w - 3
respuesta_sympy = diff(perdida, w)
diferencia = simplify(respuesta_modelo - respuesta_sympy)

print(diferencia)       # 1
print(diferencia == 0)  # False
\`\`\`

La diferencia es 1, así que las expresiones no coinciden. Si la diferencia se simplifica a cero, es evidencia de que coinciden en este caso. \`==\` compara la igualdad estructural de los objetos de SymPy; no decide por sí solo si dos fórmulas generales son matemáticamente equivalentes. Incluso la simplificación puede no reconocer todas las equivalencias.

## De una biblioteca a un agente con herramientas

Un agente puede decidir cuándo usar una herramienta especializada. Para un problema de cálculo simbólico, podría enviar una expresión a SymPy y recibir un resultado estructurado. Después, el modelo puede explicarlo o pedir información que falte.

Este patrón puede servir en tutores de matemáticas, apoyo a cálculos de ingeniería o sistemas que revisan fórmulas. El modelo coordina y comunica; SymPy transforma la expresión formal. La herramienta no elimina errores de interpretación ni valida que el modelo matemático represente bien la situación real.

## Comprueba lo aprendido

Sin ejecutar el código todavía, intenta predecir qué pendiente obtendrás cuando \`w = 3\`. Luego usa SymPy para comprobarlo:

\`\`\`python
print(derivada.subs(w, 3))  # 2
\`\`\`

La derivada es \`2*w - 4\`. Al sustituir \`w = 3\`, resulta 2. Por tanto, cerca de ese punto aumentar \`w\` hace subir la pérdida.

## Qué conviene recordar

- SymPy conserva y transforma expresiones matemáticas como objetos estructurados.
- Una derivada simbólica puede evaluarse después en los datos o parámetros que interesen.
- Un modelo de lenguaje puede proponer y explicar; una herramienta especializada puede calcular. Aun así, hay que validar la interpretación y el resultado.

## Referencias

- [Documentación oficial de SymPy](https://docs.sympy.org/latest/index.html)
- [Tutorial de introducción a SymPy](https://docs.sympy.org/latest/tutorials/intro-tutorial/index.html)
- [Guía oficial sobre expresiones y errores comunes](https://docs.sympy.org/latest/explanation/gotchas.html)
- [Guía oficial para resolver ecuaciones](https://docs.sympy.org/latest/guides/solving/solve-equation-algebraically.html)
`,E=`---
title: "Cómo aprende una red neuronal: del gradiente a la retropropagación"
date: "2026-12-06"
slug: "redes-neuronales-gradiente-backpropagation"
description: "Sigue el recorrido de una predicción, el error y los gradientes para entender cómo una red neuronal ajusta sus pesos, con una demostración interactiva paso a paso."
tags: ["Inteligencia artificial", "Redes neuronales", "Matemáticas", "Python", "Ingeniería de datos"]
---

# **Cómo aprende una red neuronal: del gradiente a la retropropagación**

> Una red neuronal aprende ajustando sus pesos para reducir el error de sus predicciones. La retropropagación calcula cuánto aporta cada peso a ese error; el descenso de gradiente usa esos valores para moverlos en una dirección que suele mejorar la siguiente predicción.

## La red primero hace una predicción

Imagina un modelo que recibe una medición normalizada de temperatura y estima si una máquina necesita revisión: \`0\` significa que no y \`1\` que sí. La red empieza con pesos iniciales, combina la entrada con esos pesos y produce una probabilidad.

Para seguir las cuentas sin perdernos en matrices, usemos una red pequeña: una entrada, una neurona oculta y una salida. Cada conexión tiene un peso; cada neurona también puede tener un sesgo, que desplaza su cálculo.

En la primera capa, la red combina la entrada \`x\` con el peso \`w₁\` y el sesgo \`b₁\`. Después aplica una función de activación —aquí, la sigmoide— para obtener \`a₁\`:

$$z_1 = w_1x + b_1, \\qquad a_1 = \\sigma(z_1) = \\frac{1}{1+e^{-z_1}}$$

La salida repite la operación con \`w₂\` y \`b₂\`. Como es una clasificación binaria, la sigmoide convierte el resultado en un número entre cero y uno, que podemos leer como probabilidad estimada:

$$z_2 = w_2a_1 + b_2, \\qquad \\hat{y} = \\sigma(z_2)$$

Esta parte se llama **paso hacia adelante** (*forward pass*): los datos avanzan desde la entrada hasta la predicción.

## La pérdida pone el error en una escala

La predicción por sí sola no nos dice si el modelo hizo algo útil. Necesitamos compararla con la respuesta correcta \`y\`. Para una clasificación binaria se usa con frecuencia la entropía cruzada binaria:

$$L(\\hat{y}, y) = -\\left[y\\ln(\\hat{y}) + (1-y)\\ln(1-\\hat{y})\\right]$$

Si la respuesta correcta es \`1\`, una probabilidad cercana a \`1\` produce una pérdida pequeña; una probabilidad cercana a \`0\` recibe una penalización grande. Para una respuesta \`0\` ocurre al contrario.

La pérdida sirve para comparar el resultado de la red con el objetivo. El objetivo del entrenamiento es reducirla en muchos ejemplos, no solo conseguir una predicción que parezca razonable.

## La retropropagación aplica la regla de la cadena

Ahora viene la pregunta clave: si la salida se equivocó, ¿qué peso conviene mover y cuánto? La regla de la cadena permite calcular cómo cambia la pérdida cuando cambia cada parte de la red.

Con una salida sigmoide y entropía cruzada binaria, el gradiente respecto a la entrada de la neurona de salida se simplifica:

$$\\delta_2 = \\frac{\\partial L}{\\partial z_2} = \\hat{y} - y$$

Ese valor nos dice si la predicción quedó por encima o por debajo de la respuesta. Para calcular cuánto debe cambiar el peso de salida, lo multiplicamos por la activación que recibió esa conexión:

$$\\frac{\\partial L}{\\partial w_2} = \\delta_2 a_1, \\qquad \\frac{\\partial L}{\\partial b_2} = \\delta_2$$

El peso de la capa oculta también influyó en la salida. Para llevarle el error hacia atrás, multiplicamos por el peso \`w₂\` y por la derivada de la sigmoide oculta:

$$\\delta_1 = \\delta_2 w_2 a_1(1-a_1)$$

Entonces los gradientes de la primera capa quedan así:

$$\\frac{\\partial L}{\\partial w_1} = \\delta_1 x, \\qquad \\frac{\\partial L}{\\partial b_1} = \\delta_1$$

Ese recorrido, desde la salida hacia las capas anteriores, es la **retropropagación** (*backpropagation*). Calcula los gradientes con la regla de la cadena; todavía no modifica ningún peso.

En la demostración, los gráficos cartesianos conectan esas expresiones con sus valores. En la sigmoide, \`z\` está en el eje horizontal y la activación en el vertical; los puntos indican dónde están la neurona oculta y la salida. En el otro gráfico, la probabilidad predicha se compara con la pérdida: la curva cambia al elegir \`y = 0\` o \`y = 1\`, y el punto marca el resultado actual de la red.

<div data-article-demo="backpropagation"></div>

## El optimizador actualiza los pesos

Una vez calculados los gradientes, un método de optimización decide cómo actualizar los parámetros. En el descenso de gradiente, cada peso se mueve en sentido contrario a su gradiente:

$$w_{nuevo} = w_{actual} - \\eta \\frac{\\partial L}{\\partial w}$$

\`η\` es la tasa de aprendizaje: controla el tamaño del paso. Si queda muy baja, el entrenamiento puede avanzar despacio. Si queda demasiado alta, puede saltarse una buena solución o hacer que la pérdida oscile.

En resumen, son dos partes distintas que trabajan juntas:

- **Retropropagación:** calcula los gradientes de la pérdida respecto a los parámetros.
- **Optimizador:** usa esos gradientes para actualizar los parámetros.

Por eso decir “retropropagación ajusta los pesos” puede servir como abreviación, pero no describe con precisión qué hace cada parte.

## ¿Cómo se ve en Python?

En una biblioteca como PyTorch no tenemos que derivar cada expresión a mano. Autograd registra las operaciones y calcula gradientes mediante la regla de la cadena cuando llamamos \`backward()\`:

\`\`\`python
optimizer.zero_grad()       # limpia gradientes de la corrida anterior
logits = model(x_batch)     # paso hacia adelante
loss = loss_fn(logits, y_batch)
loss.backward()             # calcula gradientes por retropropagación
optimizer.step()            # el optimizador actualiza los pesos
\`\`\`

En este ejemplo \`loss_fn\` puede ser \`BCEWithLogitsLoss\`, que combina la sigmoide y la entropía cruzada de forma numéricamente estable. La salida de \`model\` son *logits*: valores antes de aplicar la sigmoide.

En un entrenamiento por lotes, el modelo calcula la pérdida para varios ejemplos y normalmente optimiza su promedio. Por eso el gradiente de un lote resume cómo cambiar los pesos para ese grupo, no solo para una fila.

## Lo que este mecanismo no garantiza

Que una corrida reduzca la pérdida de entrenamiento no demuestra que el modelo vaya a funcionar bien con datos nuevos. Hay que separar entrenamiento y validación, y vigilar si la pérdida de entrenamiento baja mientras la de validación empeora: puede ser una señal de sobreajuste.

También conviene escalar las variables de entrada, probar una tasa de aprendizaje razonable y revisar la inicialización y el tamaño de la red. El entrenamiento de un perceptrón multicapa puede depender de los valores iniciales y de sus hiperparámetros; una red con más capas no es automáticamente mejor.

El cálculo cambia con la arquitectura, la función de activación, la pérdida y el optimizador. La idea común es que el gradiente conecta el error de salida con cada parámetro, siguiendo hacia atrás las operaciones que produjeron la predicción.

## Para seguir practicando

- [Explora el perceptrón multicapa y su simulador XOR](#/articles/algoritmos-ml-explorador?alg=mlp&tab=type).
- [Repasa probabilidad, integrales y modelos](#/articles/probabilidad-integrales-modelos).
- [Practica derivadas simbólicas con SymPy](#/articles/sympy-matematicas-ia-simbolica).
- [Aprende cómo PyTorch registra operaciones y calcula gradientes](https://docs.pytorch.org/docs/stable/notes/autograd.html).

La idea de ajustar conexiones propagando errores hacia atrás aparece en el influyente trabajo de Rumelhart, Hinton y Williams de 1986, [“Learning representations by back-propagating errors”](https://doi.org/10.1038/323533a0). La [guía de redes neuronales de scikit-learn](https://scikit-learn.org/stable/modules/neural_networks_supervised.html) también distingue la retropropagación del descenso de gradiente: la primera calcula gradientes, y el segundo los usa para entrenar.
`;function L(e){const o=/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/,s=e.match(o);if(!s)throw new Error("Invalid frontmatter format");const u=s[1],b=s[2],l={},g=u.split(`
`);for(const i of g){const t=i.indexOf(":");if(t===-1)continue;const r=i.substring(0,t).trim();let a=i.substring(t+1).trim();if((a.startsWith('"')&&a.endsWith('"')||a.startsWith("'")&&a.endsWith("'"))&&(a=a.slice(1,-1)),r==="tags"){const p=a.match(/\[(.*?)\]/);p&&(l.tags=p[1].split(",").map(c=>c.trim().replace(/^["']|["']$/g,"")).filter(c=>c.length>0))}else r==="date"?l.date=a:r==="slug"?l.slug=a:r==="title"?l.title=a:r==="description"&&(l.description=a)}return{frontmatter:l,body:b}}function n(e){const{frontmatter:o,body:s}=L(e);return{metadata:o,content:s}}const m=[n(E),n(j),n(P),n(x),n(f),n(y),n(v),n(q),n(h)];function d(e){return new Date(`${e}T00:00:00`)}function A(e){return d(e).toLocaleDateString("es-ES",{year:"numeric",month:"long",day:"numeric"})}function C(e){return m.find(o=>o.metadata.slug===e)}function S(){return[...m].sort((e,o)=>{const s=d(e.metadata.date).getTime();return d(o.metadata.date).getTime()-s})}export{C as a,A as f,S as g};
