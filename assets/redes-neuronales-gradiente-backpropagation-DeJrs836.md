---
title: "Cómo aprende una red neuronal: del gradiente a la retropropagación"
date: "2026-12-06"
slug: "redes-neuronales-gradiente-backpropagation"
description: "Sigue el recorrido de una predicción, el error y los gradientes para entender cómo una red neuronal ajusta sus pesos, con una demostración interactiva paso a paso."
tags: ["Inteligencia artificial", "Redes neuronales", "Matemáticas", "Python", "Ingeniería de datos"]
---

# **Cómo aprende una red neuronal: del gradiente a la retropropagación**

> Una red neuronal aprende ajustando sus pesos para reducir el error de sus predicciones. La retropropagación calcula cuánto aporta cada peso a ese error; el descenso de gradiente usa esos valores para moverlos en una dirección que suele mejorar la siguiente predicción.

## La red primero hace una predicción

Imagina un modelo que recibe una medición normalizada de temperatura y estima si una máquina necesita revisión: `0` significa que no y `1` que sí. La red empieza con pesos iniciales, combina la entrada con esos pesos y produce una probabilidad.

Para seguir las cuentas sin perdernos en matrices, usemos una red pequeña: una entrada, una neurona oculta y una salida. Cada conexión tiene un peso; cada neurona también puede tener un sesgo, que desplaza su cálculo.

En la primera capa, la red combina la entrada `x` con el peso `w₁` y el sesgo `b₁`. Después aplica una función de activación —aquí, la sigmoide— para obtener `a₁`:

$$z_1 = w_1x + b_1, \qquad a_1 = \sigma(z_1) = \frac{1}{1+e^{-z_1}}$$

La salida repite la operación con `w₂` y `b₂`. Como es una clasificación binaria, la sigmoide convierte el resultado en un número entre cero y uno, que podemos leer como probabilidad estimada:

$$z_2 = w_2a_1 + b_2, \qquad \hat{y} = \sigma(z_2)$$

Esta parte se llama **paso hacia adelante** (*forward pass*): los datos avanzan desde la entrada hasta la predicción.

## La pérdida pone el error en una escala

La predicción por sí sola no nos dice si el modelo hizo algo útil. Necesitamos compararla con la respuesta correcta `y`. Para una clasificación binaria se usa con frecuencia la entropía cruzada binaria:

$$L(\hat{y}, y) = -\left[y\ln(\hat{y}) + (1-y)\ln(1-\hat{y})\right]$$

Si la respuesta correcta es `1`, una probabilidad cercana a `1` produce una pérdida pequeña; una probabilidad cercana a `0` recibe una penalización grande. Para una respuesta `0` ocurre al contrario.

La pérdida sirve para comparar el resultado de la red con el objetivo. El objetivo del entrenamiento es reducirla en muchos ejemplos, no solo conseguir una predicción que parezca razonable.

## La retropropagación aplica la regla de la cadena

Ahora viene la pregunta clave: si la salida se equivocó, ¿qué peso conviene mover y cuánto? La regla de la cadena permite calcular cómo cambia la pérdida cuando cambia cada parte de la red.

Con una salida sigmoide y entropía cruzada binaria, el gradiente respecto a la entrada de la neurona de salida se simplifica:

$$\delta_2 = \frac{\partial L}{\partial z_2} = \hat{y} - y$$

Ese valor nos dice si la predicción quedó por encima o por debajo de la respuesta. Para calcular cuánto debe cambiar el peso de salida, lo multiplicamos por la activación que recibió esa conexión:

$$\frac{\partial L}{\partial w_2} = \delta_2 a_1, \qquad \frac{\partial L}{\partial b_2} = \delta_2$$

El peso de la capa oculta también influyó en la salida. Para llevarle el error hacia atrás, multiplicamos por el peso `w₂` y por la derivada de la sigmoide oculta:

$$\delta_1 = \delta_2 w_2 a_1(1-a_1)$$

Entonces los gradientes de la primera capa quedan así:

$$\frac{\partial L}{\partial w_1} = \delta_1 x, \qquad \frac{\partial L}{\partial b_1} = \delta_1$$

Ese recorrido, desde la salida hacia las capas anteriores, es la **retropropagación** (*backpropagation*). Calcula los gradientes con la regla de la cadena; todavía no modifica ningún peso.

En la demostración, los gráficos cartesianos conectan esas expresiones con sus valores. En la sigmoide, `z` está en el eje horizontal y la activación en el vertical; los puntos indican dónde están la neurona oculta y la salida. En el otro gráfico, la probabilidad predicha se compara con la pérdida: la curva cambia al elegir `y = 0` o `y = 1`, y el punto marca el resultado actual de la red.

<div data-article-demo="backpropagation"></div>

## El optimizador actualiza los pesos

Una vez calculados los gradientes, un método de optimización decide cómo actualizar los parámetros. En el descenso de gradiente, cada peso se mueve en sentido contrario a su gradiente:

$$w_{nuevo} = w_{actual} - \eta \frac{\partial L}{\partial w}$$

`η` es la tasa de aprendizaje: controla el tamaño del paso. Si queda muy baja, el entrenamiento puede avanzar despacio. Si queda demasiado alta, puede saltarse una buena solución o hacer que la pérdida oscile.

En resumen, son dos partes distintas que trabajan juntas:

- **Retropropagación:** calcula los gradientes de la pérdida respecto a los parámetros.
- **Optimizador:** usa esos gradientes para actualizar los parámetros.

Por eso decir “retropropagación ajusta los pesos” puede servir como abreviación, pero no describe con precisión qué hace cada parte.

## ¿Cómo se ve en Python?

En una biblioteca como PyTorch no tenemos que derivar cada expresión a mano. Autograd registra las operaciones y calcula gradientes mediante la regla de la cadena cuando llamamos `backward()`:

```python
optimizer.zero_grad()       # limpia gradientes de la corrida anterior
logits = model(x_batch)     # paso hacia adelante
loss = loss_fn(logits, y_batch)
loss.backward()             # calcula gradientes por retropropagación
optimizer.step()            # el optimizador actualiza los pesos
```

En este ejemplo `loss_fn` puede ser `BCEWithLogitsLoss`, que combina la sigmoide y la entropía cruzada de forma numéricamente estable. La salida de `model` son *logits*: valores antes de aplicar la sigmoide.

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
