# Tema 4: Termoquímica

## **1. Introducción**.

La **termodinámica** es la ciencia que estudia las variaciones de energía que acompañan a los procesos físicos y químicos con su entorno.

La **termoquímica** es la parte de la termodinámica que se centra y estudia el intercambio de energía en las **reacciones químicas**.

### **1.1 Conceptos previos** {: .caja-subtitulo }

La **energía** se puede entender como la capacidad que tiene un cuerpo de producir cambios en sí mismo o sobre sus alrededores.

La unidad de medida de la energía en el S.I. es el **julio** (J).

También es común medir la energía en calorías o en kWh:  $\ce{\qquad  1 cal = 4,18 J \qquad  \qquad 1 kWh = 3,6 \cdot 10^6 J}$

La termodinámica selecciona una parte del universo para su estudio y la denomina **sistema**, al espacio cercano al sistema lo llama **entorno** y al resto lo llama **universo**. La frontera del sistema es la **pared**.

Se distinguen dos **formas de intercambio** de energía entre el sistema y su entorno:

*   **Trabajo ($\ce{W}$)**
*   **Calor ($\ce{Q}$)**

Todas las **reacciones químicas** absorben o liberan energía, por lo general en forma de **calor**.

Las **funciones** o **variables de estado** en un sistema termodinámico son aquellas magnitudes macroscópicas que describen el estado de un sistema en equilibrio y que no dependen de la forma en que el sistema llegó a dicho estado, como la **energía interna** (U), la **entalpía** (H), la **entropía** (S)...

Las variables termodinámicas también describen el estado de un sistema pero sí que podemos conocer sus valores fuera del equilibrio, T, p, V...

![...](imagenes/tema04/funcion_estado.png){ style="display: block; margin: 0 auto; width: 30%; height: auto;" }

De las funciones o variables de estado solo podemos calcular la variación de su valor entre dos estados de equilibrio.

**Ejemplo:** Si estudiamos la reacción de un trozo de cinc con ácido clorhídrico en un vaso de precipitados:
*   **Sistema**: el conjunto formado por el cinc, el ácido y el gas hidrógeno que se desprende.
*   **Entorno**: el vaso, el aire que lo rodea y la mesa donde se apoya.
*   **Universo**: sistema + entorno.
*   **Pared**: las paredes del vaso (si es de vidrio, permite el intercambio de calor → pared diatérmica).

### **1.2 Principio cero de la termodinámica.** {: .caja-subtitulo }

Si dos cuerpos están en equilibrio térmico con un tercero de forma separada, también lo están entre sí.

El principio establece que para todo sistema existe una propiedad denominada **temperatura** que es común a todos los sistemas que se encuentran en equilibrio térmico mutuo.

En palabras simples, el principio dice que si se pone un objeto con cierta temperatura en contacto con otro a distinta temperatura, ambos intercambian calor hasta que sus temperaturas se igualan.

**Ejemplo:** Introducimos una cuchara de metal fría (a 10 ºC) en un vaso de agua caliente (a 60 ºC). Al cabo de un tiempo, la cuchara y el agua alcanzan la misma temperatura (por ejemplo, 40 ºC). Decimos entonces que ambos cuerpos están en **equilibrio térmico** entre sí.

![...](imagenes/tema04/principio_cero.png){ style="display: block; margin: 0 auto; width: 40%; height: auto;" }

## **2. Primera Ley de la Termodinámica**.

La **primera ley de la Termodinámica** es el principio de conservación de la energía aplicado a un sistema: **la energía ni se crea ni se destruye**.

La magnitud que designa la energía almacenada por un sistema de partículas se denomina **energía interna** (**U**).

La **energía interna** (**U**) es el resultado de la contribución de la energía cinética de las moléculas o átomos que lo constituyen, de sus energías de rotación, traslación y vibración, además de la energía potencial intermolecular debida a las fuerzas de tipo gravitatorio, electromagnético y nuclear.

La energía interna es una **función de estado**: su variación entre dos estados es independiente de la transformación que los conecte, sólo depende del estado inicial y del estado final.

El cambio de **energía interna** de un **sistema**, $\ce{\Delta U}$, es igual a la suma de la energía intercambiada como calor y como trabajo con el **entorno**:

$\ce{\Delta U = Q + W}$
{ style="border: 2px solid #320d71; border-radius: 12px; padding: 15px; text-align: center; width: fit-content; margin: 20px auto; display: block; background-color: #eae7ec;" }

$\ce{Q}$ y $\ce{W}$ se consideran **positivos** si **entra** energía en el sistema, y **negativos** si **sale** energía del sistema.

*   $\ce{Q > 0 \rightarrow}$ calor absorbido por el sistema.
*   $\ce{Q < 0 \rightarrow}$ calor desprendido por el sistema.
*   $\ce{W > 0 \rightarrow}$ trabajo realizado sobre el sistema.
*   $\ce{W < 0 \rightarrow}$ trabajo realizado por el sistema.

**Ejemplo:** Un gas absorbe 500 J de calor del entorno y, además, el entorno realiza sobre él un trabajo de 200 J. Calcula la variación de energía interna.

$$\ce{\Delta U = Q + W = +500 J + 200 J = +700 J}$$

La energía interna del sistema **aumenta** en 700 J (ambas energías entran en el sistema).

![...](imagenes/tema04/sistema_entorno.png){ style="display: block; margin: 0 auto; width: 60%; height: auto;" }

### **El trabajo en termodinámica** {: .caja-subtitulo }

Cuando un sistema experimenta un cambio de volumen $\ce{\Delta V}$, intercambia energía mediante **trabajo** con su entorno. A presión constante ($\ce{p = cte}$):

![...](imagenes/tema04/trabajo.png){ style="display: block; margin: 0 auto; width: 60%; height: auto;" }

Como se observa en el diagrama, cuando el gas se expande desde un volumen inicial $\ce{V0}$ hasta un volumen final $\ce{V1}$, el pistón se desplaza desde la posición $\ce{e0}$ hasta $\ce{e1}$ en sentido opuesto a la fuerza externa $\ce{F}$.

$$\ce{W = F * \Delta x = F * \Delta x * \cos (\theta) = - F * \Delta x = - P * S * \Delta x }$$

$$\ce{W = - P * \Delta V}$$

*   **Expansión**: $\ce{\Delta V > 0}$ y $\ce{W < 0 \rightarrow}$ Trabajo realizado por el sistema.
*   **Compresión**: $\ce{\Delta V < 0}$ y $\ce{W > 0 \rightarrow}$ Trabajo realizado sobre el sistema.

**Ejemplo:** Un gas se expande a presión constante de 2 atm desde 5 L hasta 8 L. Calcula el trabajo realizado en julios.

$$\ce{W = - P \cdot \Delta V = - 2\, atm \cdot (8 - 5)\, L = - 6\, atm \cdot L}$$

Para expresarlo en julios: $\ce{1\, atm \cdot L = 101,3\, J}$

$$\ce{W = - 6 \cdot 101,3\, J = - 607,8\, J}$$

El signo negativo indica que el **sistema realiza trabajo** sobre el entorno (se expande).

Si el volumen es constante ($\ce{V = cte}$), el trabajo es nulo ($\ce{W = 0}$) y por tanto:

$\ce{\Delta U = Q}$
{ style="border: 2px solid #320d71; border-radius: 12px; padding: 15px; text-align: center; width: fit-content; margin: 20px auto; display: block; background-color: #eae7ec;" }

En un proceso a **volumen constante**, la variación de energía interna se debe sólo a la energía intercambiada mediante calor con el entorno. (Nota: Los sólidos y líquidos no experimentan casi expansión, por lo que el trabajo realizado es prácticamente nulo).

## **3. Concepto de Entalpía**.

La **entalpía** es magnitud termodinámica (función de estado) que mide la **cantidad de energía que un sistema intercambia** con su entorno en forma de calor, específicamente cuando se encuentra a **presión constante**, con unidades de energía, y se define como:

$\ce{H = U + \textrm{p} V}$
{ style="border: 2px solid #320d71; border-radius: 12px; padding: 15px; text-align: center; width: fit-content; margin: 20px auto; display: block; background-color: #eae7ec;" }

### **Variación de entalpía a presión constante** {: .caja-subtitulo }

$$\ce{\Delta H = \Delta U + p \cdot \Delta V = (Q + W) + p \cdot \Delta V}$$

Sabiendo que en un proceso de expansión, $\ce{W = - p \cdot \Delta V}$:

$$\ce{\Delta H = Q - p \cdot \Delta V + p \cdot \Delta V = Q}$$

En un proceso a **presión constante**, la variación de entalpía del sistema es igual a la energía intercambiada mediante calor.

Utilizando la expresión de la ecuación de estado $\ce{p \cdot V = n \cdot R \cdot T}$, cuando intervienen **gases** se cumple:

$\ce{\Delta H = \Delta U + \Delta n \cdot R \cdot T}$
{ style="border: 2px solid #320d71; border-radius: 12px; padding: 15px; text-align: center; width: fit-content; margin: 20px auto; display: block; background-color: #eae7ec;" }

**Ejemplo:** En la reacción de síntesis del amoníaco:

$$\ce{N2 (g) + 3 H2 (g) \rightarrow 2 NH3 (g)}$$

Calculamos la variación del número de moles de gas:

$$\ce{\Delta n = n_{productos} - n_{reactivos} = 2 - (1 + 3) = -2 mol}$$

Si conocemos $\ce{\Delta U = -87,5 kJ}$, la entalpía será:

$$\ce{\Delta H = \Delta U + \Delta n \cdot R \cdot T = -87,5 + (-2) \cdot 8,31 \cdot 10^{-3} \cdot 298 = -92,5 kJ}$$

Observa que $\ce{\Delta H < 0}$, por lo que la reacción es **exotérmica**.

Si $\ce{p = cte}$, el calor intercambiado con el entorno (calor de reacción) es igual a la entalpía de la reacción $\ce{\Delta H}$:

*   **Reacción endotérmica**: $\ce{\qquad Q = \Delta H_r > 0 \qquad \rightarrow \qquad H_{productos} > H_{reactivos}}$
*   **Reacción exotérmica**: $\ce{\qquad Q = \Delta H_r < 0 \qquad \rightarrow \qquad H_{productos} < H_{reactivos}}$

### **Ecuación termoquímica** {: .caja-subtitulo }

Una **ecuación termoquímica** es una ecuación química en la que además de las sustancias que intervienen y su estado de agregación se añade información sobre el intercambio de calor que se da en el proceso.

**Ejemplo**: 

$$\ce{H2 (g) + \dfrac {1}{2} O2 (g) \rightarrow H2O (g) \qquad \qquad \Delta H = - 241,9 kJ/mol }$$

### **Diagrama de entalpía** {: .caja-subtitulo }

El **diagrama de entalpía** representa gráficamente la variación de entalpía de un proceso, relacionando la entalpía del sistema inicialmente (entalpía de los reactivos) con la entalpía del sistema al final del proceso (entalpía de los productos)

![...](imagenes/tema04/diagramas_entalpicos.png){ style="display: block; margin: 0 auto; width: 80%; height: auto;" }

**Interpretación de un diagrama entálpico:** En una reacción exotérmica, la entalpía de los reactivos es **mayor** que la de los productos; la diferencia entre ambas es $\ce{\Delta H_r < 0}$ y se libera energía en forma de calor. En una reacción endotérmica ocurre lo contrario: los productos tienen **mayor** entalpía que los reactivos, $\ce{\Delta H_r > 0}$, y el sistema absorbe energía.

## **4. Entalpía de reacción**.

Como **la mayoría** de las reacciones químicas ocurren a **presión constante**, ese calor coincide con la variación de entalpía de la reacción, magnitud que depende de las condiciones del sistema. 

La **entalpía de reacción**, $\ce{\Delta H_r}$, es por tanto la variación de entalpía o diferencia entre la entalpía de los productos de una reacción, $\ce{H_{productos}}$, y la de los reactivos, $\ce{H_{reactivos}}$.

$\ce{ \Delta H_r = \sum n_p \cdot H_{f, productos} - \sum n_r \cdot H_{f, reactivos}} $
{ style="border: 2px solid #320d71; border-radius: 12px; padding: 15px; text-align: center; width: fit-content; margin: 20px auto; display: block; background-color: #eae7ec;" }

siendo $\ce{n_r}$ y $\ce{n_p}$, los moles de reactivos y productos respectivamente.

La variación de entalpía se denomina **estándar ($\ce{\Delta H_r^\circ}$)** si la presión es de 1 atm y la temperatura de 25 $^{\circ}$C (298 K):

$$\ce{ \Delta H_r^\circ = \sum n_p \cdot H_{productos, \ 1 \ atm} - \sum n_r \cdot H_{reactivos, \ 1 \ atm}} $$

**Ejemplo:** Síntesis del amoníaco $\ce{NH3}$

$$\ce{ N_2(g) + 3 H_2(g) \rightarrow 2 NH_3(g) \qquad \qquad \Delta H_r^\circ = -92,2 \, kJ}$$

La variación de entalpía estandar para esta reaccción sería:

$\ce{ \Delta H_r^\circ = 2 \cdot \Delta H_f^\circ (NH3) - 2 \cdot \Delta H_f^\circ (H2) - \Delta H_f^\circ (N2) < 0 } $

Al ser $\ce{H_{productos} < H_{reactivos}}$, $\ce{Q = \Delta H_r^\circ < 0}$, se trata de una reacción **exotérmica**.

## **5. Entalpía de formación**.

La **entalpía estándar (molar) de formación de un compuesto ($\ce{\Delta H_f^\circ}$)** es igual al cambio de entalpía de la reacción en la que se forma 1 mol de ese compuesto a la presión constante de 1 atm y una temperatura fija de 25 ºC, a partir de los elementos que lo componen en sus estados estables a esa presión y temperatura. También se denomina **calor de formación**.

Es importante que sepas que **por convenio**, a los **elementos químicos puros en su forma más estable** en condiciones estándar, se le asigna el valor **0**. 

$$\ce{C (s), O2 (g), N2 (g), H2 (g) \quad \rightarrow \quad \Delta H_f = 0}$$

**Ejemplo:** Formación de agua a partir de $\ce{O2}$ e $\ce{H2}$

$$\ce{ H2 (g) + \dfrac{1}{2} O2 (g) \rightarrow H2O (l)} $$

$$\ce{ \Delta H_r = -285,8 \, kJ \Rightarrow \Delta H_f^\circ [H2O (l)] = -285,8 \, kJ } $$

El cambio de entalpía estándar para una reacción es igual a la suma de las entalpías estándar de formación de los productos menos la suma de las entalpías estándar de formación de los reactivos:

$$\ce{ \Delta H_r^\circ = \sum n_p \cdot \Delta H_f^\circ (productos) - \sum n_p \cdot \Delta H_f^\circ (reactivos)} $$

Para una reacción química genérica: $\ce{\qquad a A + b B \rightarrow c C + d D}$

$$\ce{  \Delta H_r^\circ = [c \Delta H_f^\circ(C) + d \Delta H_f^\circ(D)] - [a \Delta H_f^\circ(A) + b \Delta H_f^\circ(B)]  }$$

**Ejemplo**:

Dada las entalpías estándar de formación, $\ce{\Delta H_f^\circ \ PCl3 (l) = - 317,7 kJ}$; $\ce{\Delta H_f^\circ \ PCl5 (s) = - 454,8 kJ}$, calcula el cambio de estalpía estándar $\ce{\Delta H_r^\circ }$ para la siguiente reacción: $\ce{\qquad PCl3 (l) + Cl2 (g) \rightarrow PCl5 (s) }$

**Solución**:

El $\ce{Cl2 (g)}$ es la forma estable del cloro a 1 atm por lo que $\ce{\Delta H_f^\circ \ Cl2 (g) = 0}$

$$\ce{\Delta H_r^\circ = \Delta H_f^\circ \ (PCl5) - (\Delta H_f^\circ \ (PCl3) + \Delta H_f^\circ \ (Cl2)) = -454,8 - (- 317,7 + 0) = - 137,1 kJ}$$

## **6. Reglas de la Termoquímica (Ley de Hess)**.

**Primera regla**{ style="border: 2px solid #320d71; border-radius: 12px; padding: 6px 12px; display: inline-block; margin-right: 10px; background-color: #f8e5ba;" } La **Ley de Hess** establece que la variación de entalpía, $\ce{\Delta H}$ (función de estado) de una reacción química depende únicamente de los estados inicial y final, y no del camino seguido por la reacción. Esto permite calcular entalpías de reacción sumando algebraicamente las entalpías de otras reacciones relacionadas.

Ecuación dada (1) = ecuación (2) + ecuación (3) + .... $\qquad \rightarrow \qquad$ $\ce{\Delta H_1 = \Delta H_2 + \Delta H_3 + }$... 

![...](imagenes/tema04/hess.svg){ style="display: block; margin: 0 auto; width: 50%; height: auto;" }

**Ejemplo**: Halla la entalpía de formación del amoniaco a partir de las siguientes ecuaciones:

$\ce{Reacci\textrm{ó}n 1{.} \qquad 2 H2 (g) + N2 (g) \rightarrow N2H4 (g) \hspace{2cm} \Delta H_1 = 95,4 kJ}$

$\ce{Reacci\textrm{ó}n 2{.} \qquad  N2H4 (g) + H2 (g) \rightarrow 2 NH3 (g) \hspace{1.5cm}   \Delta H_2 = − 187,6 kJ}$

**Solución**: 

La reacción solicitada en el enunciado sería: $\ce{\hspace{2cm} 3 H2 (g) + N2 (g) \rightarrow 2 \ NH3 (g) \qquad\qquad  \Delta H_r = ?}$

A partir de la suma de las reacciones 1 y 2 se puede obtener:

$\begin{array}{r l l}
\text{Reacción 1.} & \ce{2 H2(g) + N2(g) -> \cancel{\ce{N2H4(g)}}} & \ce{\Delta H_1 = + 95,4 kJ} \\[4pt]
\text{Reacción 2.} & \ce{\cancel{\ce{N2H4(g)}} + H2(g) -> 2 NH3(g)} & \ce{\Delta H_2 = -187,6 kJ} \\[4pt]
\hline \\[-6pt]
\text{Reacción 3.} & \ce{3 H2(g) + N2(g) -> 2 NH3(g)} & \ce{\Delta H_r = ?}
\end{array}$


$$\ce{\Delta H_{reacción} = \Delta H_1 + \Delta H_2 = 95,4 kJ - 187,6 kJ = - 92,2 kJ}$$

Aplicando la ley de Hess, si sumamos las dos reacciones dadas obtenemos la ecuación buscada pero en ella se forman 2 mol de $\ce{NH3}$, por lo tanto, la entalpía de formación del $\ce{NH3}$ sería la mitad $\ce{- 46,1 kJ/mol}$.

**Segunda regla**{ style="border: 2px solid #320d71; border-radius: 12px; padding: 6px 12px; display: inline-block; margin-right: 10px; background-color: #f8e5ba;" } El valor de $\ce{\Delta H}$ es directamente proporcional a la cantidad de reactivo o producto

$$\ce{H2 (g) + Cl2 (g) \rightarrow 2 \ HCl (g) \qquad \qquad \Delta H = - 185 kJ} $$

$$\ce{\dfrac {1}{2} H2 (g) + \dfrac {1}{2} Cl2 (g) \rightarrow  HCl (g) \qquad \qquad \Delta H = - 92,5 kJ} $$

**Tercera regla**{ style="border: 2px solid #320d71; border-radius: 12px; padding: 6px 12px; display: inline-block; margin-right: 10px; background-color: #f8e5ba;" } Los valores de entalpia para dos reacciones inversas son iguales en magnitud pero de signo opuesto.

$$\ce{H2O (l) \rightarrow H2 (g) + \dfrac {1}{2} O2 (g) \qquad \qquad \Delta H = + 285 kJ} $$

$$\ce{H2 (g) + \dfrac {1}{2} O2 (g) \rightarrow H2O (l) \qquad \qquad \Delta H = - 285 kJ} $$

## **7. Energía de enlace**.

La **energía de un enlace** químico es la entalpía, $\ce{\Delta H}$, de la reacción en la que se rompe un mol de dichos enlaces en estado gaseoso. También se denomina **entalpía de enlace**, pues $\ce{p = cte}$.

**Ejemplo:** energía de enlace de las moléculas de $\ce{H2}$ y $\ce{Cl2}$

![...](imagenes/tema04/energia_enlace.png){ style="display: block; margin: 0 auto; width: 70%; height: auto;" }

El enlace de $\ce{H2}$ es más fuerte que el de $\ce{Cl2}$

La entalpía de una reacción con gases se puede calcular a partir de las energías de enlace:

$\ce{\Delta H_r = \sum E (enlaces rotos) - \sum E (enlaces formados)} $
{ style="border: 2px solid #320d71; border-radius: 12px; padding: 15px; text-align: center; width: fit-content; margin: 20px auto; display: block; background-color: #eae7ec;" }

*   Si $\ce{\Delta H_r > 0}$: Los enlaces que hay que romper son más fuertes que los que se forman $\rightarrow$ **Reacción endotérmica**.
*   Si $\ce{\Delta H_r < 0}$: Los enlaces que hay que romper son más débiles que los que se forman $\rightarrow$ **Reacción exotérmica**.

**Ejemplo**: Calcula, a partir de las energías medias de enlace, la variación de entalpía aproximada que acompaña a la hidrogenación de 1 mol de etileno para dar etano. $\ce{\quad CH2=CH2 (g) + H2 (g) \rightarrow  CH3-CH3 (g)}$

**Datos**: Energías medias de enlace (kJ/mol): $\ce{\quad C=C = 610; C-C = 347; H-H = 436; C-H = 415 }$

**Solución**: 

Deducimos los enlaces que se deben romper y los que se deben formar:

<!--
##latex id=etileno sep=2em
\schemestart[0,1.2,1.5]
   \chemfig{ C(-[2]H)(-[6]H) = C(-[2]H)(-[6]H)} \+ \chemfig{H - H} \arrow \chemfig{H - C(-[2]H)(-[6]H) - C(-[2]H)(-[6]H) - H }
\schemestop
-->

![...](imagenes/tema04/etileno.svg){style="display: block; margin: 0 auto; width:40%; height: auto;"}

Enlaces rotos: 1 enlace C=C, 4 enlaces C-H y 1 enlace H-H.

Enlaces formados: 1 enlace C-C; 6 enlaces C-H

Aplicamos la ecuación genérica: $\ce{\quad \Delta H_r = \sum E (enlaces rotos) - \sum E (enlaces formados)}$

$\ce{\quad \Delta H_r = (1 * E_{C=C} + 4 * E_{C-H} + 1 * E_{H-H}) - (1 * E_{C-C} + 6 * E_{C-H}) }$

$\ce{\quad \Delta H_r = (1 * 610 + 4 * 415 + 1 * 436) - (1 * 347 + 6 * 415) = - 131 kJ/mol}$

## **8. Entropía y Segunda Ley de la Termodinámica**.

Los fenómenos en los que las cosas se desordenan son más probables que aquellos que entrañan una ordenación. El cambio espontáneo de una disposición ordenada a otra desordenada es consecuencia de las leyes de la probabilidad.

![...](imagenes/tema04/probabilidad.png){ style="display: block; margin: 0 auto; width: 95%; height: auto;" }

*   La **entropía (S)** es una magnitud que mide el **grado de desorden** de un sistema físico o químico.
*   Es una **función de estado**: su variación en cualquier transformación sólo depende de los estados inicial y final.

Para una reacción química:

$\ce{\Delta S_r = \sum S_{productos} - \sum S_{reactivos} }$
{ style="border: 2px solid #320d71; border-radius: 12px; padding: 15px; text-align: center; width: fit-content; margin: 20px auto; display: block; background-color: #eae7ec;" }

**Ejemplo:** Calcula la variación de entropía estándar para la reacción:

$\ce{\hspace{5cm} N2 (g) + 3 H2 (g) \rightarrow 2 NH3 (g)}$

**Datos:** $\ce{S^\circ [N2(g)] = 191,6\ J/K}$; $\ce{S^\circ [H2(g)] = 130,7\ J/K}$; $\ce{S^\circ [NH3(g)] = 192,5\ J/K}$

Aplicamos la ecuación de la entropía: $\ce{\hspace{0.25cm} \Delta S_r = \sum S_{productos} - \sum S_{reactivos} }$

Para nuestro caso particular: $\ce{\hspace{0.25cm} \Delta S_r = 2 * S (NH3) - (S (N2) + 3 * S (H2)) }$


$\ce{\hspace{5cm} \Delta S_r = (2 \cdot 192,5) - (191,6 + 3 \cdot 130,7) = 385 - 583,7 = -198,7\ J/K}$

El signo negativo indica que el sistema **aumenta su orden** (4 mol de gas → 2 mol de gas).

*   $S^\circ$ representa la entropía estándar de una sustancia a 1 atm y 25 ºC.
*   La entropía de un gas es mucho mayor que la de un líquido o sólido: **$\ce{S_{\text{sólido}} < S_{\text{líquido}} \ll S_{\text{gas}}}$**.

![...](imagenes/tema04/entropia.png){ style="display: block; margin: 0 auto; width: 95%; height: auto;" }

### **Segunda Ley de la Termodinámica** {: .caja-subtitulo }

Relaciona la espontaneidad de un proceso y el aumento de desorden. En un proceso espontáneo hay un incremento neto de entropía total del universo, que comprende tanto al sistema considerado como al entorno:

$\ce{\hspace{5cm} \Delta S_{total} = (\Delta S_{sistema} + \Delta S_{entorno}) > 0 }$

Una **reacción es espontánea** si $\ce{\Delta S_{total} > 0}$. En un proceso que se encuentra en equilibrio la entropía se mantiene constante ($\ce{\Delta S_{total} = 0}$).

**Ejemplo:** Corrosión espontánea del hierro

$\ce{ \hspace{5cm} 2 Fe (s) + \dfrac{3}{2} O2 (g) + 3 H2O (l) \rightarrow 2 Fe(OH)3(s) \qquad \Delta S_{sistema} < 0 }$

Durante la reacción se desprende calor que pasa al entorno, el cual aumenta su entropía, de forma que $\ce{\Delta S_{total} > 0}$.

### **Tercera Ley de la Termodinámica** {: .caja-subtitulo }

La **entropía de una sustancia cristalina pura**, con ordenamiento perfecto, es **nula** en el **cero absoluto**.

## **9. Energía libre de Gibbs**.

La **energía libre de Gibbs (G)** permite evaluar la espontaneidad de un proceso sin tener en cuenta la variación de entropía del entorno. Se define como:

$$\ce{G = H - T \cdot S}$$

(donde T = temperatura absoluta, H = entalpía, S = entropía)

Es una **función de estado** que sólo depende de los estados inicial y final del sistema. 

Cuando un sistema experimenta un cambio a temperatura y presión constantes se puede determinar la espontaneidad del proceso evaluando el cambio de G:

$\ce{ \Delta G_r = \Delta H_r - T \cdot \Delta S_r }$
{ style="border: 2px solid #320d71; border-radius: 12px; padding: 15px; text-align: center; width: fit-content; margin: 20px auto; display: block; background-color: #eae7ec;" }

Para una reacción química: 

$\ce{\Delta G = \sum G_{productos} - \sum G_{reactivos}}$
{ style="border: 2px solid #320d71; border-radius: 12px; padding: 15px; text-align: center; width: fit-content; margin: 20px auto; display: block; background-color: #eae7ec;" }

*   Si $\ce{\Delta G_r < 0}$ la reacción es **espontánea**.
*   Si $\ce{\Delta G_r > 0}$ la reacción inversa es espontánea (**no espontánea**).
*   Si $\ce{\Delta G_r = 0}$ el sistema está en **equilibrio**.

![...](imagenes/tema04/gibbs.png){ style="display: block; margin: 0 auto; width: 90%; height: auto;" }

**Ejemplo:** Para la reacción de síntesis del amoníaco $\ce{N2 (g) + 3 H2 (g) \rightarrow 2 NH3 (g)}$, sabiendo que $\ce{\Delta H^\circ = -92,2 kJ}$ y $\ce{\Delta S^\circ = -198,7 J/K = -0,1987 kJ/K}$, calcula $\ce{\Delta G^\circ}$ a 298 K e indica si es espontánea.

$$\ce{\Delta G^\circ = \Delta H^\circ \ - T \cdot \Delta S^\circ = -92,2 - 298 \cdot (-0,1987) = -92,2 + 59,2 = -33,0 kJ}$$

Como $\ce{\Delta G^\circ < 0}$, la reacción es **espontánea** a 298 K.

**Nota importante:** en la ecuación $\ce{\Delta G = \Delta H - T\Delta S}$ es imprescindible **usar las mismas unidades** para $\ce{\Delta H}$ y para $\ce{T\Delta S}$ (normalmente kJ y kJ/K). Este es un error muy habitual en los ejercicios de examen.

### **Energía libre y tipos de reacciones** {: .caja-subtitulo }

Atendiendo al signo de $\ce{\Delta H}$ y $\ce{\Delta S}$, tenemos cuatro casos posibles: $\ce{ \qquad \Delta G = \Delta H - T \cdot \Delta S }$

- **Caso 1**: Reacciones **exotérmicas** ($\ce{\Delta H < 0}$) con **aumento de desorden** ($\ce{\Delta S > 0}$)

Primer término de la ecuación: $\ce{\Delta H < 0}$; Segundo término de la ecuación: $\ce{- T \cdot \Delta S < 0}$

$\ce{\hspace{5cm} \Delta G < 0}$ a cualquier temperatura. **Siempre espontánea**.

- **Caso 2**: Reacciones **endotérmicas** ($\ce{\Delta H > 0}$) con **aumento de desorden** ($\ce{\Delta S > 0}$)

Primer término de la ecuación: $\ce{\Delta H > 0}$; Segundo término de la ecuación: $\ce{- T \cdot \Delta S < 0}$

$\ce{\hspace{5cm} \Delta G < 0}$ solo a temperaturas altas. **Espontánea a altas temperaturas**.

- **Caso 3**: Reacciones **exotérmicas** ($\ce{\Delta H < 0}$) con **aumento de orden** ($\ce{\Delta S < 0}$)

Primer término de la ecuación: $\ce{\Delta H < 0}$; Segundo término de la ecuación: $\ce{- T \cdot \Delta S > 0}$

$\ce{\hspace{5cm} \Delta G < 0}$ solo a temperaturas bajas. **Espontánea a temperaturas bajas**.

- **Caso 4**: Reacciones **endotérmicas** ($\ce{\Delta H > 0}$) con **aumento de orden** ($\ce{\Delta S < 0}$)

Primer término de la ecuación: $\ce{\Delta H > 0}$; Segundo término de la ecuación: $\ce{- T \cdot \Delta S > 0}$

$\ce{\hspace{5cm} \Delta G > 0}$ siempre. **No espontánea**.


<table border="1" cellpadding="10" cellspacing="0" style="border-collapse: collapse; width: 100%; table-layout: auto; font-size: 20px;">
  <thead>
    <tr style="background-color: rgb(252, 234, 234);">
      <th style="width: 65px; white-space: nowrap; text-align: center;">Caso</th>
      <th style="text-align: left;">Descripción de la reacción</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="width: 65px; white-space: nowrap; text-align: center; vertical-align: top; font-weight: bold;">1.</td>
      <td>
        <strong>Reacciones exotérmicas ($\ce{\Delta H < 0}$) con aumento de desorden ($\ce{\Delta S > 0}$)</strong>:<br><br>
        Primer término de la ecuación: $\ce{\Delta H < 0}$; Segundo término de la ecuación: $\ce{- T \cdot \Delta S < 0}$<br><br>
        $$\ce{\Delta G < 0 \qquad a cualquier temperatura{.} \quad \boldsymbol{\ce{Siempre espont\textbf{á}nea}}}$$
      </td>
    </tr>
    <tr>
      <td style="width: 65px; white-space: nowrap; text-align: center; vertical-align: top; font-weight: bold;">2.</td>
      <td>
        <strong>Reacciones endotérmicas ($\ce{\Delta H > 0}$) con aumento de desorden ($\ce{\Delta S > 0}$)</strong>:<br><br>
        Primer término de la ecuación: $\ce{\Delta H > 0}$; Segundo término de la ecuación: $\ce{- T \cdot \Delta S < 0}$
        <br><br>
        $\ce{\Delta G < 0}$ solo a <strong>temperaturas altas</strong>. Espontánea a altas temperaturas.
      </td>
    </tr>
    <tr>
      <td style="width: 65px; white-space: nowrap; text-align: center; vertical-align: top; font-weight: bold;">3.</td>
      <td>
        <strong>Reacciones exotérmicas ($\ce{\Delta H < 0}$) con aumento de orden ($\ce{\Delta S < 0}$)</strong>:<br><br>
        Primer término de la ecuación: $\ce{\Delta H < 0}$; Segundo término de la ecuación: $\ce{- T \cdot \Delta S > 0}$<br><br>
        $\ce{\Delta G < 0}$ solo a <strong>temperaturas bajas</strong>. Espontánea a temperaturas bajas.
      </td>
    </tr>
    <tr>
      <td style="width: 65px; white-space: nowrap; text-align: center; vertical-align: top; font-weight: bold;">4.</td>
      <td>
        <strong>Reacciones endotérmicas ($\ce{\Delta H > 0}$) con aumento de orden ($\ce{\Delta S < 0}$)</strong>:<br><br>
        Primer término de la ecuación: $\ce{\Delta H > 0}$; Segundo término de la ecuación: $\ce{- T \cdot \Delta S > 0}$<br><br>
        $\ce{\Delta G > 0}$ siempre. <strong>No espontánea</strong>.
      </td>
    </tr>
  </tbody>
</table>

![...](imagenes/tema04/tipos_reacciones.png){ style="display: block; margin: 0 auto; width: 40%; height: auto;" }

**Aplicación de la Energía libre de Gibbs**

**Problema resuelto:** Halla a qué temperatura es espontánea la siguiente reacción, para la cual $\ce{\Delta H^\circ = 178,2 kJ}$ y $\ce{\Delta S^\circ = 0,1610 kJ/K}$:

$ \ce{\hspace{10cm} CaCO3 (s) \rightarrow CaO (s) + CO2 (g)} $

**Solución:**

El término entrópico ($\ce{-T \cdot \Delta S < 0}$) favorece la espontaneidad, mientras que el entálpico ($\ce{\Delta H > 0}$) la desfavorece. La temperatura a la cual ambos términos se contrarrestan es:

$\ce{\hspace{7cm} \Delta G^\circ = \Delta H^\circ \ - T \cdot \Delta S^\circ = 0 \quad \Rightarrow \quad T = \dfrac {\ce{\Delta H^\circ}}{\ce{\Delta S^\circ}} = \dfrac {\ce{178,2}}{\ce{0,1610}} = 1107  K}$

Por tanto, a 1107 K (834 ºC) la reacción está en equilibrio. A temperaturas mayores, el término entrópico domina y $\ce{\Delta G < 0}$, siendo la reacción espontánea.
