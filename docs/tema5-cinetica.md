# Tema 5: Cinética química

## **1. Introducción**

Para que una reacción química tenga lugar no sólo es necesario que esté favorecida termodinámicamente, sino que además, es necesario que se dé a una velocidad suficiente (ej. combustión de un papel)

En algunos casos interesa acelerar las reacciones químicas, como en los procesos industriales de fabricación de productos. En otras ocasiones interesa retardar los procesos, como en la conservación de alimentos.

La **cinética química** estudia la velocidad a la que ocurren las reacciones químicas y los factores, las leyes y teorías que la determinan.

En este tema estudiaremos la velocidad en la que ocurren las reacciones, los factores que modifican dicha velocidad y las teorías que permiten explicar dichos factores. Veremos los distintos tipos de catalizadores y su mecanismo de actuación, así como algunas de sus aplicaciones industriales.

## **2. Velocidad de reacción**

En una reacción química los reactivos desaparecen progresivamente en el transcurso de la reacción, mientras que los productos aparecen. La velocidad de reacción permite medir cómo varían las cantidades de reactivos y productos a lo largo del tiempo.

Utilizando la concentración como medida de la cantidad de sustancia se define la **velocidad de reacción** como la variación de concentración de reactivo o producto por unidad de tiempo.

Consideremos la siguiente reacción química para la que se han obtenido datos de concentración de las diversas especies a intervalos de 1 min:

$$\ce{N2 (g) + 3 H2 (g) \rightarrow 2 NH3 (g)}$$


|t (s)| [$\ce{N2}$]|[$\ce{H2}$]|[$\ce{NH3}$]|
|:---:|:---:|:---:|:---:|
|0 | 0,50 | 0,50 | 0,00 |
|60 | 0,40 | 0,20 | 0,20 |

Calcularíamos las velocidades de las diferentes especies de la siguiente manera:

$\ce{v_{N_2} = \dfrac {\ce{\Delta [N2]}}{\ce{\Delta t}} = \dfrac {\ce{(0,40 - 0,50) mol*L^{-1}}}{\ce{60 s}} = - 1,67*10^{-3} mol*L^{-1}*s^{-1}}$

$\ce{v_{H_2} = \dfrac {\ce{\Delta [H2]}}{\ce{\Delta t}} = \dfrac {\ce{(0,20 - 0,50) mol*L^{-1}}}{\ce{60 s}} = - 5,00*10^{-3} mol*L^{-1}*s^{-1}}$

$\ce{v_{NH_3} = \dfrac {\ce{\Delta [NH3]}}{\ce{\Delta t}} = \dfrac {\ce{(0,20 - 0,00) mol*L^{-1}}}{\ce{60 s}} = 3,33*10^{-3} mol*L^{-1}*s^{-1}}$

Observamos que:

- La velocidad es negativa para los reactivos (desaparecen) y positiva para los productos (se forman).

- Su valor es diferente para cada una de las especies, ya que la estequiometria de la reacción determina que un mol de nitrógeno reacciona con tres de hidrógeno y se forman dos de amoniaco.

- Se ha obtenido una velocidad media en el intervalo de tiempo considerado (60 s), pero la
concentración de las sustancias varía con el tiempo y lo más corriente es que la velocidad sea también variable con el tiempo.

Por ello, a la hora de expresar la velocidad de una reacción química, se adoptan los siguientes convenios:

- La **velocidad es siempre positiva** en Química. Por tanto, si se calcula a partir de datos de los reactivos se afecta de un signo negativo, y positivo si los datos se refieren a los productos

$\ce{\hspace{3cm} v_A = \pm \dfrac {\ce{\Delta [A]}}{\ce{\Delta t}} \hspace{1cm}}$ ($-$ en reactivos, $+$ en productos)

- Se **divide por el coeficiente estequiométrico de la reacción ajustada** para garantizar que su valor sea el mismo, con independencia de cuál sea la especie química utilizada para su determinación.

$\ce{\hspace{3cm} v_A = \pm \dfrac {\ce{1}}{\ce{\nu}} * \dfrac {\ce{\Delta [A]}}{\ce{\Delta t}} \hspace{1cm}}$ ($\nu$ coeficiente del compuesto)

- Se define la **velocidad en un instante** como la derivada, con signo positivo, de la concentración respecto del tiempo dividida por su coeficiente estequiométrico.

$\ce{\hspace{3cm} v_A = \pm \dfrac {\ce{1}}{\ce{\nu}} lim_{\Delta t \rightarrow 0} \left( \dfrac {\ce{\Delta [A]}}{\ce{\Delta t}} \right) = \pm \dfrac {\ce{1}}{\ce{\nu}} * \dfrac {\ce{d [A]}}{\ce{d t}} \hspace{1cm}}$ ($\nu$ coeficiente del compuesto)

Para nuestra reacción ejemplo la **velocidad de reacción instantánea** quedaría:

$\ce{\hspace{3cm} v_{N_2} = - \dfrac {\ce{d [N2]}}{\ce{d t}} = - (- 1,67*10^{-3} mol*L^{-1}*s^{-1}) = 1,67*10^{-3} mol*L^{-1}*s^{-1} \hspace{1cm}}$

$\ce{\hspace{3cm} v_{H_2} = - \dfrac {\ce{1}}{\ce{3}} *  \dfrac {\ce{d [H2]}}{\ce{d t}} = - \left( \dfrac {\ce{- 5,00*10^{-3} mol*L^{-1}*s^{-1}}}{\ce{3}} \right) = 1,67*10^{-3} mol*L^{-1}*s^{-1} \hspace{1cm}}$

$\ce{\hspace{3cm} v_{NH_3} = \dfrac {\ce{1}}{\ce{2}} * \dfrac {\ce{d [NH3]}}{\ce{d t}} = \dfrac {\ce{3,33*10^{-3} mol*L^{-1}*s^{-1}}}{\ce{2}} = 1,67*10^{-3} mol*L^{-1}*s^{-1} \hspace{1cm}}$

Para una reacción genérica expresada por: $\ce{\quad \quad \text{a A + b B} \rightarrow \text{c C + d D}}$

Definida de esta manera, y dado el ajuste de la reacción, la velocidades dependen del coeficiente estequiométrico, pudiendo afirmarse:

<div class="arithmatex-box" style="
    width: fit-content;
    margin: 20px auto;
    background-color: #f0f7ff; 
    border: 1px solid #0056b3;
    padding: 0px 10px; 
    border-radius: 6px; 
    box-shadow: 0 5px 15px rgba(0, 86, 179, 0.15);
">
$$\ce{\textrm{v} = - \dfrac {\ce{1}}{\ce{a}} * \dfrac {\ce{d[A]}}{\ce{dt}} = - \dfrac {\ce{1}}{\ce{b}} * \dfrac {\ce{d[B]}}{\ce{dt}} =  \dfrac {\ce{1}}{\ce{c}} * \dfrac {\ce{d[C]}}{\ce{dt}} = \dfrac {\ce{1}}{\ce{d}} * \dfrac {\ce{d[D]}}{\ce{dt}}}$$
</div>

En el S.I. las **unidades** de la **velocidad de reacción** son 

<div class="arithmatex-box" style="
    width: fit-content;
    font-weight: bold;
    margin: 20px auto;
    background-color: #f0f7ff; 
    border: 1px solid #0056b3;
    padding: 0px 10px; 
    border-radius: 6px; 
    box-shadow: 0 5px 15px rgba(0, 86, 179, 0.15);
">
$$\ce{mol * L^{-1} * s^{-1}}$$
</div>

**Ejemplo**

Para la reacción en fase gaseosa: $\ce{\hspace{0.5cm} 2 N2O5 (g) \rightarrow 4 NO2 (g) + O2 (g)}$

en un experimento se observa que la concentración de $\ce{N2O5}$ pasa de $0{,}100\ \ce{mol* L^{-1}}$ a $0{,}060\ \ce{mol* L^{-1}}$ en $20\ \ce{s}$.

**a)** Calcula la velocidad media de desaparición del $\ce{N2O5}$.

**b)** Calcula la velocidad media de formación del $\ce{O2}$ y la velocidad de reacción.

**Solución**

a) $\ce{\hspace{0.5cm} v_{N_2O_5} = -\dfrac{\Delta[\ce{N2O5}]}{\ce{\Delta t}} = -\dfrac{\ce{0,060-0,100}}{20} = 2,0*10^{-3}\ mol* L^{-1}* s^{-1}}$

b) Por la estequiometría, por cada 2 mol de $\ce{N2O5}$ que desaparecen se forma 1 mol de $\ce{O2}$:

$$\ce{v_{O_2} = \dfrac{1}{2}\,v_{N_2O_5} = 1,0*10^{-3}\ mol* L^{-1}* s^{-1}}$$

Y la velocidad de reacción única (dividiendo por los coeficientes):

$\ce{\hspace{1cm} \textrm{v} = -\dfrac{1}{2}\dfrac{\ce{\Delta[N2O5]}}{\ce{\Delta t}} = \dfrac{\ce{\Delta[O2]}}{\ce{\Delta t}} = 1,0*10^{-3}\ mol* L^{-1}* s^{-1}}$

### **Ecuación de velocidad** {: .caja-subtitulo}

La velocidad de reacción se obtiene experimentalmente. A partir de las velocidades iniciales de reacción para los reactivos y variando sus concentraciones iniciales, se puede determinar la expresión matemática que relaciona la velocidad con las concentraciones. Esta expresión se conoce como **ley diferencial de velocidad** o **ecuación de velocidad**.

<div class="arithmatex-box" style="
    width: fit-content;
    margin: 20px auto;
    background-color: #f0f7ff; 
    border: 1px solid #0056b3;
    padding: 0px 10px; 
    border-radius: 6px; 
    box-shadow: 0 5px 15px rgba(0, 86, 179, 0.15);
">
$$\ce{\textrm{v} = k * [A]^{\alpha} * [B]^{\beta}}$$
</div>

Los exponentes $\alpha$ y $\beta$ se denominan **órdenes parciales** de reacción.

La **suma** $\alpha$ + $\beta$ se llama **orden total** de reacción.

Aunque en algunas reacciones simples $\alpha$ y $\beta$ podrían coincidir con los coeficientes estequimétricos, en general no es así, y deben determinarse experimentalmente.

La constante k se denomina **constante de velocidad**. Su valor es característico de cada reacción y depende de la temperatura de reacción. Las unidades de la constante deben deducirse de la expresión experimental obtenida para la velocidad de reacción.

**Ejemplo. PAU Madrid**

La velocidad de la reacción $\ce{A + 2 B \rightarrow C}$ en fase gaseosa sólo depende de la temperatura y de la concentración de A, de tal manera que si se duplica la concentración de A la velocidad de reacción también se duplica.

a) Justifica para qué reactivo cambia más deprisa la concentración.

b) Indica los órdenes parciales respecto de A y B y escribe la ecuación cinética.

c) Indica las unidades de la velocidad de reacción y de la constante cinética.

d) Justifica cómo afecta a la velocidad de reacción una disminución de volumen a temperatura constante.

**Solución**

a) Justifica para qué reactivo cambia más deprisa la concentración.

Puesto que de la estequiometría de la reacción se desprende que por cada mol de A que reacciona se consumen 2 moles de B, para éste reactivo se produce un cambio de concentración más rápido.

b) Indica los órdenes parciales respecto de A y B y escribe la ecuación cinética.

Si la velocidad de reacción sólo depende de la concentración del reactivo A, aparte de también depender de la temperatura, y se duplica su valor al duplicar la concentración de A, el orden de reacción respecto a éste reactivo es 1. La ecuación cinética de la reacción es: 

$$\ce{\textrm{v} = k * [A]}$$

c) Indica las unidades de la velocidad de reacción y de la constante cinética.

Las unidades de la velocidad de reacción son $\ce{mol * L^{-1} * s^{-1}}$. Despejando de la ecuación cinética la constante de velocidad, sustituyendo las variables que
se conocen por sus unidades y operando, se obtienen las unidades de dicha
constante:

$$\ce{k = \dfrac {\ce{\textrm{v}}}{\ce{[A]}} = \dfrac {\ce{mol * L^{-1} * s^{-1}}}{\ce{mol * L^{-1}}} = s^{-1}}$$


d) Justifica cómo afecta a la velocidad de reacción una disminución de volumen a temperatura constante.

Si la temperatura se mantiene constante, la velocidad de reacción depende únicamente de la concentración de A, y como al disminuir el volumen se produce un aumento de la concentración de este reactivo, la velocidad de la reacción experimenta un aumento de valor.

**Ejemplo 2**

En la reacción $\ce{2 NO + 2 H2 \rightarrow N2 + 2 H2O}$, a 1100 K, se obtuvieron los siguientes datos:

![...](imagenes/tema05/cq2.png){style="display: block; margin: 0 auto; width: 70%; height: auto; border: 1px solid #333;"}

Calcula el orden de reacción y el valor de la constante de velocidad.

**Solución**:

En este tipo de ejercicios en los que se nos presentan en una tabla datos de concentraciones iniciales y de velocidades para diferentes experimentos hemos de comparar, de dos en dos, experiencias en las que cambia la concentración de uno de los reactivos mientras que la del otro permanece constante.

Así, entre las experiencias 1 y 2 la concentración de $\ce{H2}$ permanece constante y cambia la de $\ce{NO}$, por lo que de ahí podremos sacar el orden de reacción respecto del $\ce{NO}$.

Se ve que al triplicar la concentración de $\ce{NO}$ se triplica la velocidad, por lo que el orden de $\ce{NO}$ será 1.

El razonamiento anterior se puede hacer matemáticamente.

La ecuación de velocidad genérica será: $\ce{\quad \textrm{v} = k * [NO]^{\alpha} * [H2]^{\beta}}$

Sustituyendo los datos de las dos primeras experiencias:

$\ce{3*10^{-5} = k * (0,005)^{\alpha} * (0,0025)^{\beta} \quad \quad (1)}$

$\ce{9*10^{-5} = k * (0,015)^{\alpha} * (0,0025)^{\beta} \quad \quad (2)}$

Dividiendo 2 entre 1:

$\ce{\dfrac {(2)}{(1)} \quad \quad \dfrac {\ce{9*10^{-5}}}{\ce{3*10^{-5}}} = \dfrac {\ce{k * (0,015)^{\alpha} * (0,0025)^{\beta}}}{\ce{k * (0,005)^{\alpha} * (0,0025)^{\beta}}} }$

Se obtiene $\ce{3 = 3^{\alpha}}$ de donde se deduce que $\ce{\alpha \; = 1}$

Lo mismo se hace para averiguar el valor de $\beta$ usando las experiencias 2 y 3:

$\ce{9*10^{-5} = k * (0,015)^{\alpha} * (0,0025)^{\beta} \quad \quad (2)}$

$\ce{3,6*10^{-4} = k * (0,015)^{\alpha} * (0,010)^{\beta} \quad \quad (3)}$

Dividiendo 3 entre 2:

$\ce{\dfrac {(3)}{(2)} \quad \quad \dfrac {\ce{3,6*10^{-4}}}{\ce{9*10^{-5}}} = \dfrac {\ce{k * (0,015)^{\alpha} * (0,010)^{\beta}}}{\ce{k * (0,015)^{\alpha} * (0,0025)^{\beta}}} }$

Se obtiene $\ce{4 = 4^{\beta}}$ de donde se deduce que $\ce{\beta \; = 1}$

El orden total será: $\ce{\quad \alpha \; + \beta \; = 1 + 1 = 2}$

Y la ecuación de velociadad será: $\ce{\quad \textrm{v} = k * [NO] * [H2]}$

La constante k que nos piden la podemos obtener de cualquiera de las tres experiencias sustituyendo los valores y despejando.

Por ejemplo, de la segunda: 

$\ce{\ce{9 * 10^{-5} = k * (0,015)^1 * (0,0025)^1}}$; despejando

$\ce{k = \dfrac {\ce{9 * 10^{-5}}}{\ce{0,015 * 0,0025}} = 2,4 \; mol^{-1}* l* s^{-1}}$

## **3. Mecanismo de reacción**

Se llama **mecanismo de reacción** al proceso a través del cual transcurre una reacción.

<div style="border: 2px solid #320d71; border-radius: 12px; padding: 15px; text-align: left; width: fit-content; margin: 20px 0; display: block; background-color: #fbeed4;">
  Una reacción es <strong>elemental</strong> cuando el transcurso de la misma puede representarse mediante una sola ecuación estequiométrica, es decir, <strong>se realiza en una sola etapa</strong>.
</div>

En las reacciones **elementales** (y solo en ellas) se denomina **molecularidad** al **número de moléculas que intervienen** en el proceso. En ellas, los **órdenes de reacción** coinciden con los **coeficientes estequiométricos**.

Supongamos que la reacción $\ce{A + 2 B \rightarrow AB2}$ es elemental.

En este caso $\ce{\textrm{v} = k * [A]^1 * [B]^2}$, y significa que se produce en un solo choque de tres moléculas: una de A y dos de B.

<div style="border: 2px solid #320d71; border-radius: 12px; padding: 15px; text-align: left; width: fit-content; margin: 20px 0; display: block; background-color: #fbeed4;">
Una reacción es <strong>compleja</strong> cuando el transcurso de la misma se representa por <strong>varias ecuaciones estequiométricas</strong>, las cuales representan <strong>varias etapas</strong>.
</div>

Supongamos ahora que para la reacción global $\ce{\quad A + 2 B \rightarrow AB2}$

La ecuación cinética es: $\ce{\textrm{v} = k * [A]^1 * [B]^1}$, como vemos, los órdenes de reacción no coinciden con los coeficientes estequiométricos. Eso es una **pista** para saber que la **reacción es compleja** y transcurre a través de **varias etapas**, que podrían ser:

$$\ce{A + B \rightarrow AB \quad \quad \quad Etapa 1}$$

$$\ce{AB + B \rightarrow AB2 \quad \quad  Etapa 2}$$ 

Si por ejemplo la 1ª etapa es la más lenta, será ella la que determine la velocidad total de la reacción, presentando la ecuación de velocidad de orden total 2 (1+1) vista anteriormente.

A la **etapa lenta**, que **determina la velocidad de reacción**, se la conoce como “**etapa limitante**”.

**Ejemplo de mecanismo**

Para la reacción de oxidación del bromuro de hidrógeno:

$$\ce{4 HBr (g) + O2 (g) \rightarrow 2 Br2 (g) + 2 H2O (g)}$$

Si el proceso se verificara en una sola etapa, la velocidad vendría dada por la expresión: $\ce{\textrm{v} = k * [HBr]^4 * [O2]}$

Sin embargo, se ha obtenido experimentalmente un orden de reacción dos para la ecuación de velocidad: 

$$\ce{\textrm{v} = k * [HBr] * [O2]}$$

Si el proceso se realizara según la ecuación de reacción sería necesario el choque simultáneo de cuatro moléculas de HBr y una de $\ce{O2}$, cosa prácticamente imposible. Por eso se ha propuesto un mecanismo en varias etapas:
 
$$\ce{HBr + O2 \rightarrow HBrOO \hspace{3.2cm} \textbf{lenta}}$$

$$\ce{ HBrOO + HBr \rightarrow 2 HBrO \hspace{2.3cm} r\textrm{á}pida}$$

$$\ce{ 2 HBrO + 2 HBr \rightarrow 2 H2O + 2 Br2 \hspace{0.8cm} r\textrm{á}pida}$$

Se observa que en todos los procesos son necesarios dos moléculas para verificarse y que la primera reacción de la cadena es lenta, determinando por tanto la velocidad global de la reacción.

**Ejemplo**

Indica la molecularidad y la ecuación de velocidad de las siguientes reacciones elementales:

**a)** $\ce{NO2 (g) + CO (g) \rightarrow NO (g) + CO2 (g)}$

**b)** $\ce{2 NO (g) + O2 (g) \rightarrow 2 NO2 (g)}$

**Solución**

a) Es una reacción elemental **bimolecular** (choque de dos moléculas). Su ecuación de velocidad es:

$$\ce{\textrm{v} = k*[NO2]*[CO]}$$

b) Es una reacción elemental **trimolecular** (choque simultáneo de tres moléculas: 2 de $\ce{NO}$ y 1 de $\ce{O2}$). Su ecuación de velocidad es:

$$\ce{\textrm{v} = k*[NO]^2*[O2]}$$

En ambos casos los órdenes parciales coinciden con los coeficientes estequiométricos, precisamente porque son elementales. Si experimentalmente se obtuviera otra ecuación de velocidad, habría que concluir que la reacción es **compleja** y transcurre en varias etapas.

## **4. Teoría de las colisiones**

En una **reacción química** se rompen enlaces de las moléculas de reactivos y se forman nuevos enlaces, dando lugar a las moléculas de los productos. Este **proceso** implica que **las moléculas reaccionantes entren en contacto**, es decir, **choquen**. Esta idea constituye la base de las distintas teorías de las reacciones químicas.

La **teoría de colisiones** fue enunciada por Lewis en 1918.

Según esta teoría para que las moléculas de dos reactivos reaccionen se debe producir un choque entre ellas. Ahora bien, dos moléculas pueden chocar entre si y no dar lugar a reacción alguna. Para que esto ocurra, el choque sea eficaz, debe cumplirse además:

1. Que las **moléculas posean** **suficiente energía cinética**, para que al chocar puedan romperse algunos enlaces. Las **moléculas** que cumplen esta condición se dice que están **activadas** y la **energía mínima** requerida se denomina **energía de activación**.
   
2. Que el **choque** se verifique en una **orientación adecuada**, para que sea eficaz.

![...](imagenes/tema05/cq3.png){style="display: block; margin: 0 auto; width: 60%; height: auto; border: 1px solid #333;"}

En el dibujo de arriba se aprecian dos tipos de choque:

- En el superior la orientación es adecuada, y dará lugar a dos moléculas de HI.

- En el inferior la orientación no es adecuada. Será un choque ineficaz y no dará lugar a la formación de HI.

**Ejemplo**

Explica, aplicando la teoría de colisiones, por qué la reacción: $\ce{\hspace{0.25cm} H2 (g) + I2 (g) \rightarrow 2 HI (g) \hspace{0.25cm}}$
es mucho más rápida a $500\ \ce{^\circ C}$ que a temperatura ambiente, aunque en ambos casos las moléculas chocan entre sí.

**Solución**

A temperatura ambiente la mayoría de las moléculas de $\ce{H2}$ e $\ce{I2}$ poseen una energía cinética media baja, inferior a la **energía de activación**, por lo que la mayoría de los choques son **ineficaces** (no rompen el enlace $\ce{H-H}$ ni el $\ce{I-I}$). Al elevar la temperatura a $500\ \ce{^\circ C}$ aumenta la energía cinética media y, por tanto, la **fracción de moléculas activadas** capaces de superar la energía de activación; además los choques son más frecuentes. El resultado es un aumento muy notable de la velocidad. (La orientación adecuada sigue siendo necesaria, pero el factor determinante aquí es la energía.)

## **5. Teoría del estado de transición (complejo activado)**

Esta teoría, complementaria a la de las colisiones, admite que la reacción transcurre con la formación de un complejo molecular en el cual aún no se han roto los enlaces de las moléculas reaccionantes y tampoco se han formado los enlaces de los compuestos resultantes.

A ese estado se le llama **estado de transición**, y al complejo molecular, **complejo activado**.

En el ejemplo de abajo (sustitución del I por OH para dar metanol a partir de yodometano) se especifica el complejo activado entre corchetes.

<!--
##latex id=yodometano sep=2em
\schemestart[0, 0.8, 1.5]
    \chemfig{H\charge{45:2pt=$\ominus$}{O}} + \ce{CH3I} \; $\longrightarrow$ \; $\left[ \quad \chemfig{[,1] \charge{35:6pt=$\delta\oplus$}{C}(-[:180,1.25,,,dotted]H\charge{45:4pt=$\delta\ominus$}{O})(-[:230]H)(-[:310]H)(-[:90]H)(-[:0,1.25,,,dotted]\charge{45:6pt=$\delta\ominus$}{I}) } \quad \quad \right]^{\verteq} $ \; $\rightarrow$ \; \ce{HOCH3} + \chemfig{\charge{45:2pt=$\ominus$}{I} \;}
\schemestop
-->

![...](imagenes/tema05/yodometano.svg){style="display: block; margin: 0 auto; width: 60%; height: auto;"}

El complejo activado es muy inestable debido a la alta Ep que contiene (Energía de activación proveniente de la Ec de las moléculas reaccionantes), y tiende a evolucionar a un estado de menor energía, desprendiendo ésta.

Según sea el valor de la energía desprendida, con respecto a la energía de activación, tendremos un proceso **exotérmico** o **endotérmico**.

![...](imagenes/tema05/cq5.png){style="display: block; margin: 0 auto; width: 80%; height: auto; border: 1px solid #333;"}

**Ejemplo**

Para la reacción $\ce{H2 (g) + I2 (g) \rightarrow 2 HI (g)}$ se sabe que la energía de los reactivos es $0\ \ce{kJ/mol}$, la del complejo activado es $170\ \ce{kJ/mol}$ y la de los productos es $-9\ \ce{kJ/mol}$.

**a)** Representa e identifica en un diagrama energético los reactivos, el complejo activado y los productos.

**b)** Indica la energía de activación directa y explica por qué el complejo activado es inestable.

**c)** Razona si la reacción directa es exotérmica o endotérmica.

**Solución**

a) En el diagrama, el eje vertical es la energía y el horizontal el transcurso de la reacción. Los reactivos se sitúan a $\ce{0 kJ/mol}$, el complejo activado en un máximo a $\ce{170 kJ/mol}$ (entre corchetes, $\ce{[H\cdots H\cdots I\cdots I]^{\ddagger}}$) y los productos a $\ce{- 9 kJ/mol}$.

![...](imagenes/tema05/complejo.png){style="display: block; margin: 0 auto; width: 50%; height: auto; border: 1px solid #333;"}

b) $\ce{E_{a,\text{directa}} = E_{\text{complejo}} - E_{\text{reactivos}} = 170 - 0 = 170\ \ce{kJ/mol}}$. El complejo activado es muy inestable porque acumula una gran energía potencial (la energía de activación procedente de la energía cinética de las moléculas que chocan) y tiende a evolucionar hacia un estado de menor energía.

c) $\ce{\Delta H = E_{\text{productos}} - E_{\text{reactivos}} = -9 - 0 = -9\ \ce{kJ/mol} < 0}$, luego la reacción directa es **exotérmica**, puesto que se desprende energía.

### **Energía de activación** {: .caja-subtitulo}

En 1899 Arrhenius propuso un interpretación cuantitativa de la variación de la velocidad de reacción con la temperatura. Propuso para la constante específica de velocidad la siguiente expresión:

<div class="arithmatex-box" style="
    width: fit-content;
    margin: 20px auto;
    background-color: #f0f7ff; 
    border: 1px solid #0056b3;
    padding: 0px 10px; 
    border-radius: 6px; 
    box-shadow: 0 5px 15px rgba(0, 86, 179, 0.15);
">
$$\ce{k = A * e^{ $\frac {\ce{-Ea}}{\ce{R * T}}$ } }$$
</div>

siendo **R** la **constante de los gases**, **A** una constante llamada **factor de frecuencia** y **Ea** la **energía de activación**.

Esta ecuación puede interpretarse de acuerdo con la teoría del complejo activado.

El **factor de frecuencia A** mide el **número de choques con la orientación adecuada**, mientras que $\text{e}^{ \frac {\ce{-Ea}}{\ce{R * T}} }$ determina la **fracción de moléculas que superan la energía de activación**.

**Ejemplo**

Para una reacción $\ce{A \rightarrow B}$ se conocen los siguientes datos: energía de los reactivos $\ce{= 50 kJ/mol}$, energía del complejo activado $\ce{= 130 kJ/mol}$ y energía de los productos $\ce{= 20 kJ/mol}$.

**a)** Calcula la energía de activación de la reacción directa.

**b)** Calcula la energía de activación de la reacción inversa.

**c)** Indica si la reacción es exotérmica o endotérmica y calcula $\ce{\Delta H}$.

**Solución**

a) $\ce{E_a(directa) = E_{complejo} - E_{reactivos} = 130 - 50 = 80\ kJ/mol}$

b) $\ce{E_a(inversa) = E_{complejo} - E_{productos} = 130 - 20 = 110\ kJ/mol}$

c) $\ce{\Delta H = E_{productos} - E_{reactivos} = 20 - 50 = -30\ kJ/mol}$

Como $\ce{\Delta H < 0}$, la reacción directa es **exotérmica**. Se cumple:

$$\ce{\Delta H = E_a(directa) - E_a(inversa) = 80 - 110 = -30\ kJ/mol}$$

## **6. Factores que influyen en la velocidad de reacción**

### **Efecto de la temperatura en la velocidad de una reacción** {: .caja-subtitulo}

La ecuación de Arrhenius es coherente con lo observado experimentalmente: la **velocidad de las reacciones químicas aumenta con la temperatura**. Lógico, ya que al aumentar T, aumenta la energía cinética media, ($\ce{Ec_m}$) de las moléculas, con lo que aumentará el número de choques eficaces.

Este efecto puede explicarse a partir de la teoría de colisiones, dado que al aumentar la temperatura aumenta la energía cinética media de las moléculas y con ello el número de choques.

El aumento de la energía cinética de las moléculas conlleva además un mayor número de moléculas que, en el choque, superan la barrera energética que supone la energía de activación, con lo que aumenta considerablemente la velocidad de reacción.

![...](imagenes/tema05/cq6.png){style="display: block; margin: 0 auto; width: 60%; height: auto; border: 1px solid #333;"}

La gráfica muestra cómo el número de moléculas que tienen una determinada energía de activación disminuye a medida que la energía de activación aumenta. A **temperatura más alta** (curva roja), la **proporción de moléculas con la energía suficiente** para producir colisiones eficaces es **más alta**.

![...](imagenes/tema05/cq7.png){style="display: block; margin: 0 auto; width: 80%; height: auto; border: 1px solid #333;"}

**Ejemplo**

La constante de velocidad de una reacción se duplica al pasar de $300\ \ce{K}$ a $310\ \ce{K}$. Razona, aplicando la teoría de colisiones y la ecuación de Arrhenius, por qué la velocidad de reacción aumenta con la temperatura.

**Solución**

Al aumentar la temperatura aumenta la energía cinética media de las moléculas ($\ce{E_{c,m} \propto T}$). Según la teoría de colisiones, esto tiene dos consecuencias: (1) los choques entre moléculas son más frecuentes y (2) una fracción mayor de moléculas posee energía cinética superior a la energía de activación, es decir, hay más moléculas activadas y, por tanto, más choques eficaces. En la ecuación de Arrhenius, $\ce{k = A\,e^{-E_a/(RT)}}$, al aumentar $\ce{T}$ el exponente $\ce{-E_a/(RT)}$ se hace menos negativo, el factor exponencial crece y $\ce{k}$ (y con ella la velocidad) aumenta. Por eso un pequeño incremento de temperatura (10 K) puede duplicar la velocidad.

### **Constante de velocidad a diferentes temperaturas** {: .caja-subtitulo}

Si tomamos logaritmos en la ecuación de Arrhenius:

$$\ce{ln k = ln A - \dfrac {\ce{Ea}}{\ce{R * T}}}$$

Que expresada para dos temperaturas diferentes $\ce{T_1}$ y $\ce{T_2}$:

$$\ce{ln \; k1 = ln \; A - $\dfrac {\ce{E_a}}{\ce{R*T1}}$} \hspace{3cm} \ce{ln \; k2 = ln \; A - $\dfrac {\ce{E_a}}{\ce{R*T2}}$}$$

Si las restamos miembro a miembro:

<div class="arithmatex-box" style="
    width: fit-content;
    margin: 20px auto;
    background-color: #f0f7ff; 
    border: 1px solid #0056b3;
    padding: 0px 10px; 
    border-radius: 6px; 
    box-shadow: 0 5px 15px rgba(0, 86, 179, 0.15);
">
$$\ce{ln \; \dfrac {\ce{k2}}{\ce{k1}} = - \dfrac {\ce{E_a}}{\ce{R}} * $\left( \dfrac {\ce{1}}{\ce{T2}} - \dfrac {\ce{1}}{\ce{T1}} \right)$ }$$
</div>

Ecuación que nos permite **calcular la energía de activación de una reacción química** si conocemos las constantes de velocidad a diferentes temperaturas.

**Ejemplo**

La constante de velocidad de una reacción es $\ce{k_1 = 2,0*10^{-3}\ \ce{s^{-1}}}$ a $\ce{300 K}$ y $\ce{k_2 = 8,0*10^{-3} s^{-1}}$ a $\ce{320 K}$. Calcula la energía de activación de la reacción. ($\ce{R = 8,314 \; J*mol^{-1}* K^{-1}}$)

**Solución**

Aplicando:

$$\ce{\ln\dfrac{\ce{k_2}}{\ce{k_1}} = -\dfrac{\ce{E_a}}{\ce{R}}\left(\dfrac{\ce{1}}{\ce{T_2}}-\dfrac{\ce{1}}{\ce{T_1}}\right)}$$

$$\ce{\ln\dfrac{\ce{8,0*10^{-3}}}{\ce{2,0*10^{-3}}} = -\dfrac{\ce{E_a}}{\ce{8,314}}\left(\dfrac{1}{320}-\dfrac{1}{300}\right)}$$

$$\ce{1,386 = -\dfrac{\ce{E_a}}{\ce{8,314}} (-2,083*10^{-4})}$$

$$\ce{E_a = \dfrac{\ce{1,386*8,314}}{\ce{2,083*10^{-4}}} \approx \; 5,53*10^{4} J/mol \approx \; 55,3 kJ/mol}$$

### **Influencia de la concentración y la presión** {: .caja-subtitulo}

De acuerdo con la teoría de colisiones, para que se produzca una reacción química tienen que chocar entre sí las moléculas reaccionantes. El número de choques será proporcional a la concentración de cada uno de los reactivos.

Este hecho viene recogido en la expresión de la ecuación de velocidad, ya que ésta es proporcional a las concentraciones elevadas a su orden de reacción.

$$\ce{\textrm{v} = k * [A]^{\alpha} * [B]^{\beta}}$$

En **reacciones entre gases** si **aumentamos la presión** también **aumentaremos** los choques entre las moléculas y con ello **la velocidad de reacción**.

En aquellas **reacciones** donde se **aplica un exceso de reactivo**, aunque no se consiga aumentar la cantidad total de producto, se consigue un **aumento de velocidad** al haber una **mayor concentración de reactivo**.

**Ejemplo**

Para la reacción en fase gaseosa $\ce{2 NO (g) + O2 (g) \rightarrow 2 NO2 (g)}$, cuya ecuación de velocidad es $\ce{\textrm{v} = k[NO]^2[O2]}$, razona cómo varía la velocidad de reacción si:

**a)** se duplica la concentración de $\ce{NO}$ manteniendo constante la de $\ce{O2}$;

**b)** se duplica la concentración de $\ce{O2}$;

**c)** se reduce el volumen del recipiente a la mitad a temperatura constante.

**Solución**

a) La nueva ecuación de velocidad pasaría a ser: $\ce{v' = k(2[NO])^2[O2] = 4\,k[NO]^2[O2] = 4v}$: la velocidad se **cuadruplica**.

b) En este caso la nueva ecuación de velocidad sería: $\ce{v' = k[NO]^2(2[O2]) = 2 k[NO]^2[O2] = 2v}$: la velocidad se **duplica**.

c) Al reducir el volumen a la mitad, todas las concentraciones se duplican (para un gas, $\ce{c = \frac {\ce{n}}{\ce{V}}}$). Entonces $\ce{v' = k(2[NO])^2(2[O2]) = 8v}$: la velocidad se **multiplica por 8**. Aumentar la presión (disminuyendo el volumen) aumenta los choques entre moléculas y, con ello, la velocidad.

### **Efecto del grado de división de los reactivos** {: .caja-subtitulo}

En las **reacciones heterogéneas**, donde los **reactivos** están en **diferentes fases**, la reacción se produce en la superficie de contacto. En estos casos **la velocidad de reacción dependerá del área de dicha superficie**.

En el caso de un **reactivo sólido**, la **velocidad** **aumentará** cuanto **mayor** sea el **grado de división**. Así las reacciones pueden ser muy rápidas si los reactivos sólidos están finamente divididos.

Las condiciones más propicias para que **una reacción sea rápida** es que se verifique entre **gases** o en **disolución**, ya que entonces la **división** alcanza su **grado máximo**.

**Ejemplo**

Se introduce un trozo de mármol ($\ce{CaCO3}$) en ácido clorhídrico:

$$\ce{CaCO3 (s) + 2 HCl (aq) \rightarrow CaCl2 (aq) + CO2 (g) + H2O (l)}$$

Explica razonadamente cómo varía la velocidad de reacción si:

**a)** se pulveriza el mármol;

**b)** se duplica la concentración de $\ce{HCl}$;

**c)** se calienta el sistema.

**Solución**

a) Al pulverizar aumenta la **superficie de contacto** entre el sólido y el ácido, por lo que la velocidad **aumenta** (reacción heterogénea).

b) Al duplicar $[\ce{HCl}]$ aumentan los choques eficaces entre el ácido y la superficie del sólido, por lo que la velocidad **aumenta**.

c) Al elevar la temperatura aumenta la fracción de moléculas con energía superior a $\ce{E_a}$, por lo que la velocidad **aumenta** (ecuación de Arrhenius).

### **Catálisis** {: .caja-subtitulo}

Un **catalizador** es una sustancia que, incluso en cantidades muy pequeñas, **modifica mucho la velocidad de una reacción**, sin sufrir ella misma ninguna alteración química permanente. Este fenómeno se denomina **catálisis**.

Aunque **el catalizador no se consume en la reacción** tiene un papel activo en la misma, ya que **cambia el mecanismo de la reacción**, proporcionando un mecanismo de reacción cuya **energía de activación es menor**.

![...](imagenes/tema05/cq8.png){style="display: block; margin: 0 auto; width: 60%; height: auto; border: 1px solid #333;"}

### **Catálisis homogénea** {: .caja-subtitulo2 }

Cuando un **catalizador** se encuentra en la** misma fase que los reactivos**, se habla de **catálisis homogénea**.

Ejemplo: la descomposición del peróxido de hidrógeno transcurre lentamente, en condiciones normales; sin embargo cuando se le añade yoduro de potasio en disolución, ocurre a gran velocidad.

$$\ce{H2O2 (aq) \rightarrow H2O (l) + 1/2 O2 (g)}$$

Es necesario indicar que **un catalizador disminuye la energía de activación** también de la reacción inversa, pero no alteran en absoluto los valores de la entalpía y energía libre de la reacción. Por tanto **no altera el equilibrio químico**, tan **sólo disminuye el tiempo en alcanzar ese equilibrio**.

### **Catálisis heterogénea** {: .caja-subtitulo2 }

En muchos procesos, sobre todo industriales, el **catalizador** se encuentra en una **fase distinta a la de los reactivos**. Se habla entonces de **catálisis heterogénea**.

En las reacciones catalizadas por catalizadores en estado sólido se produce la adsorción de las moléculas reactivas en unos puntos denominados puntos activos. Una vez las moléculas han quedado adsorbidas se produce una relajación de los enlaces y el choque con orientación adecuada de moléculas de los otros reactivos. Posteriormente se produce la desorción de los productos de reacción quedando el punto activo del catalizador libre para catalizar nuevamente el proceso.

![...](imagenes/tema05/cq9.png){style="display: block; margin: 0 auto; width: 90%; height: auto; border: 1px solid #333;"}

Los catalizadores heterogéneos pueden ser metales de transición finamente divididos, óxidos de dichos metales o zeolitas. Este tipo de catalizadores son muy específicos, así para unos mismos reactivos el cambio de catalizador da lugar a la formación de productos diferentes.

Ciertas sustancias, llamadas **venenos**, **interfieren** e **inutilizan los catalizadores**, bastando pequeñas cantidades de veneno para que el **catalizador pierda su efectividad**.

**Ejemplo**

La descomposición del peróxido de hidrógeno, $\ce{2 H2O2 (aq) \rightarrow 2 H2O (l) + O2 (g)}$, es lenta en condiciones normales, pero se acelera mucho al añadir unas gotas de disolución de $\ce{KI}$ o al añadir $\ce{MnO2 (s)}$.

**a)** Explica qué papel desempeña el $\ce{KI}$ y qué tipo de catálisis representa.

**b)** Explica qué papel desempeña el $\ce{MnO2}$ y qué tipo de catálisis representa.

**c)** Razona si el catalizador modifica el valor de $\ce{\Delta H}$ de la reacción o la posición del equilibrio.

**Solución**

a) El $\ce{KI}$ actúa como **catalizador homogéneo**, pues está disuelto en la misma fase (disolución acuosa) que el reactivo $\ce{H2O2}$. Proporciona un mecanismo alternativo con menor energía de activación.

b) El $\ce{MnO2}$ es un sólido y los reactivos están en disolución: actúa como **catalizador heterogéneo**. Las moléculas de $\ce{H2O2}$ se adsorben en los puntos activos de su superficie, se debilitan los enlaces y se facilita la reacción; luego los productos se desorben y el catalizador queda libre.

c) El catalizador **no altera** ni $\ce{\Delta H}$ ni la energía libre, por lo que **no modifica el equilibrio químico**; solo disminuye la energía de activación y, con ello, el tiempo necesario para alcanzar ese equilibrio. Tampoco se consume de forma permanente en la reacción.

### **Catálisis enzimática** {: .caja-subtitulo2 }

Las **reacciones bioquímicas** están **catalizados** por sustancias denominadas **enzimas**. Las enzimas son proteínas de elevado peso molecular y con una conformación determinada.

En la catálisis enzimática **el reactivo**, llamado **sustrato**, **encaja perfectamente** en un punto específico de la superficie de la enzima, tal como una **llave a la cerradura**. Una vez unida al sustrato la enzima cambia su configuración rompiendo así los enlaces del sustrato, produciéndose la reacción y liberándose los productos.

Las **enzimas presentan** una **gran especificidad** tanto respecto a los sustratos como a los productos. Esto es, cada enzima se une a un determinado sustrato y no a otro, a su vez cada enzima da lugar a unos determinados productos.

Las enzimas presentan además una **elevada actividad**.

