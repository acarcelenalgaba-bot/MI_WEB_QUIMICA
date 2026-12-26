# Tema 6: Equilibrio químico

## **1. Concepto de equilibrio químico**

Con frecuencia, los productos que se forman en una reacción química comienzan a reaccionar entre sí para volver a dar los reactivos originales. A estas reacciones se las llama **reversibles**, y se significan con una **doble flecha** entre productos y reactivos:

$$
\ce{a A \hspace{0.2cm} + \hspace{0.2cm} b B \hspace{0.2cm} \leftrightarrows \hspace{0.2cm} c C \hspace{0.2cm} + \hspace{0.2cm} d D}
$$

Se suele denominar **proceso directo** al que va de izquierda a derecha, y **proceso inverso** al que va de derecha a izquierda.

Se dice que se ha **alcanzado el equilibrio químico** cuando la **velocidad** a la que ocurre el **proceso directo es igual** a la que se produce el **inverso**. De manera que la cantidad global de A, B, C y D permanece constante en el tiempo, aunque **la reacción química no se para en ningún momento**. Por eso se habla de “**equilibrio dinámico**”.

### **Ejemplo**: {: .caja-subtitulo2}

El tetraóxido de dinitrógeno gaseoso se descompone en dióxido de nitrógeno que a su vez vuelve a dar el óxido original.

$$\ce{\quad N2O4 (g) \leftrightarrows 2 NO2 (g)}$$

En la tabla que se facilita a continuación se observa la variación con el tiempo de las concentraciones de los compuestos implicados:

![...](imagenes/tema06/eq1.png){style="display: block; margin: 0 auto; width: 90%; height: auto; border: 1px solid #333;"}

En la tabla se puede observar:

• Que la **concentración** de $\ce{N2O4}$ **disminuye con el tiempo**(cada vez más lentamente)

• Que la **concentración** de $\ce{NO2}$ **aumenta con el tiempo** (cada vez más lentamente)

• Que a partir de determinado instante las **concentraciones de ambos compuestos permanecen inalteradas** (aunque no son iguales).

### **Gráficas c-t y v-t** {: .caja-subtitulo}

Los datos de la tabla anterior los podemos representar en gráficas como las siguientes, donde podemos apreciar las evoluciones de las concentraciones de reactivos y productos (izquierda), que acaban siendo constantes, aunque diferentes para cada sustancia, y las de las velocidades directa e inversa (derecha), que terminan siendo iguales.

![...](imagenes/tema06/eq2.png){style="display: block; margin: 0 auto; width: 90%; height: auto; border: 1px solid #333;"}

## **2. Constante de equilibrio Kc**

En la reacción $\ce{a A + b B \leftrightarrows c C + d D}$, suponiendo que tanto el proceso directo como el inverso son procesos **elementales**, las expresiones de las velocidades directa e inversa serían:

$$
\ce{v_d = k_d * [A]^a * [B]^b \quad y \quad v_i = k_i * [C]^c * [D]^d }
$$

cuando se alcanza el equilibrio $\ce{v_d = v_i}$, por lo tanto:

$\ce{k_d * [A]^a * [B]^b = k_i * [C]^c * [D]^d}$, que podemos expresar así:

<div class="arithmatex-box" style=" width: fit-content; font-weight: bold; margin: 20px auto; background-color: #f0f7ff; border: 1px solid #0056b3; padding: 0px 10px; border-radius: 2px; box-shadow: 0 5px 15px rgba(0, 86, 179, 0.15); ">

$$
\ce{Kc = \dfrac {\ce{[C]^c * [D]^d}}{\ce{[A]^a * [B]^b}} }
$$

</div>

Donde $\ce{Kc = \dfrac {\ce{K_d}}{\ce{K_i}}}$ es la **constante del equilibrio** referida a las **concentraciones**.

La constante **$\ce{Kc}$**, igual que ocurría con las constantes de velocidad **depende de la temperatura**, y por ello cuando dan el valor de $\ce{Kc}$ indican siempre la temperatura.

### **Significado químico del valor de la constante de equilibrio** {: .caja-subtitulo}

La constante de equilibrio de una reacción química, $\ce{Kc}$ o $\ce{Kp}$, indica en que **grado los reactivos se transforman en productos**, una vez alcanzado el equilibrio.

Si **$\ce{K}$ es muy grande**: La reacción directa progresa hasta que **prácticamente se agota alguno de los reactivos**.

Si **$\ce{K \approx 1}$**: En el equilibrio, las concentraciones de reactivos y productos son **similares**.

Si **$\ce{K}$ es muy pequeña**: La reacción está muy desplazada hacia los reactivos. **Apenas se forman productos**.

### **Ejemplos**: {: .caja-subtitulo2}

* **$\ce{K}$ muy grande**: $\ce{\quad 2 H2 (g) + O2 (g) \leftrightarrows 2 H2O (g)}$ tiene una $\ce{Kc = 3,5 * 10^{41}}$ a 298 K.
  
    Al ser un valor gigantesco, en el equilibrio prácticamente todo el hidrógeno y el oxígeno se han convertido en agua.

* **$\ce{K \approx 1}$**: $\ce{\quad N2O4 (g) \leftrightarrows 2 NO2 (g)}$ tiene una $\ce{Kc = 0,142}$ a 298 K.
  
    En el equilibrio coexisten cantidades apreciables y comparables tanto del reactivo ($\ce{N2O4}$) como del producto ($\ce{NO2}$).

* **$\ce{K}$ muy pequeña**: $\ce{\quad N2 (g) + O2 (g) \leftrightarrows 2 NO (g)}$ tiene una $\ce{Kc = 4,1 * 10^{-31}}$ a 298 K.
  
    Por suerte para nosotros, a temperatura ambiente el nitrógeno y el oxígeno del aire apenas reaccionan para formar monóxido de nitrógeno (un gas tóxico).

![...](imagenes/tema06/eq3.png){style="display: block; margin: 0 auto; width: 90%; height: auto; border: 1px solid #333;"}


### **Consideraciones sobre KC** {: .caja-subtitulo}

* Su **expresión** (y por tanto su valor numérico) **depende de la forma en la que esté ajustada la ecuación** correspondiente.

### **Ejemplos**: {: .caja-subtitulo2}

\begin{array}{lll} 
\ce{\dfrac {1}{2} N2 (g) + \dfrac {3}{2} H2 (g) \leftrightarrows NH3 (g)} & \hspace{1cm} & \ce{Kc = \dfrac {\ce{[NH3]}}{\ce{[N2]^{1/2} * [H2]^{3/2}}} } \\
 & & \\
\ce{ N2 (g) + 3 H2 (g) \leftrightarrows 2 NH3 (g)} & \hspace{1cm} & \ce{Kc = \dfrac {\ce{[NH3]^2}}{\ce{[N2] * [H2]^3}} } \\
  & & \\
\ce{2 NH3 (g) \leftrightarrows N2 (g) + 3 H2 (g) } & \hspace{1cm} & \ce{Kc = \dfrac {\ce{[N2] * [H2]^3}}{\ce{[NH3]^2}} } \\
\end{array}

* Si en la reacción **intervienen sólidos o líquidos puros** (reacción **heterogénea**), dado que su **concentración es constante**, se considera **incluida** en el valor de la constante de equilibrio.

### **Ejemplo**: {: .caja-subtitulo2}

$\ce{\quad CaCO3 (s) \leftrightarrows CaO (s) + CO2 (g)}$

$$
\ce{Kc^' = \dfrac {\ce{[CaO] * [CO2]}}{\ce{[CaCO3]}} }
$$

$$
\ce{Kc = Kc^' * \dfrac {\ce{[CaCO3]}}{\ce{[CaO]}} = [CO2]}
$$

$$
\ce{Kc = [CO2]}
$$

* Si se **invierte una reacción química**, la constante de equilibrio de la reacción es la **inversa** de la reacción directa.

### **Ejemplo**: {: .caja-subtitulo2}

$$
\left.
\begin{aligned}
\ce{N2 (g) + 3 H2 (g) \leftrightarrows 2 NH3 (g) } \quad & \quad \ce{Kc_1 = \dfrac{\ce{[NH3]^2}}{\ce{[N2] * [H2]^3}} } \\
\\
\ce{2 NH3 (g) \leftrightarrows \ N2 (g) + 3 \ H2 (g)  } \quad & \quad \ce{Kc_2 = \dfrac{\ce{[N2] * [H2]^3}}{\ce{[NH3]^2}} }
\end{aligned}
\right\}
\quad \ce{Kc_2 = \dfrac {\ce{1}}{\ce{Kc_1}} }
$$

* Si **multiplicamos** una ecuación química por un número, **n**, la constante de equilibrio de la nueva reacción es igual a la de la antigua **elevada a la n-ésima potencia**.

### **Ejemplo**: {: .caja-subtitulo2}

$$
\left.
\begin{aligned}
\ce{N2 (g) + 3 H2 (g) \leftrightarrows 2 NH3 (g) } \quad & \quad \ce{Kc_1 = \dfrac{\ce{[NH3]^2}}{\ce{[N2] * [H2]^3}} } \\
\\
\ce{\frac {1}{2} N2 (g) + \frac {3}{2} H2 (g) \leftrightarrows NH3 (g) } \quad & \quad \ce{Kc_2 = \dfrac{\ce{[NH3]}}{\ce{[N2]^{1/2} * [H2]^{3/2}}} }
\end{aligned}
\right\}
\quad \ce{Kc_2 = (Kc_1)^{1/2} }
$$

* Si **se suman dos ecuaciones** para dar una tercera, la constante de equilibrio de esta es el **producto** de las dos primeras.

### **Ejemplo**: {: .caja-subtitulo2}

$$
\begin{array}{lll}
(1) & \ce{C(s) + O2(g) \leftrightarrows CO2(g)} \quad & \quad \ce{Kc_1 = \dfrac{\ce{[CO2]}}{\ce{[O2]}}} \\[0.4em]
(2) & \ce{H2(g) + CO2(g) \leftrightarrows H2O(g) + CO(g)} \quad & \quad \ce{Kc_2 = \dfrac{\ce{[H2O] * [CO]}}{\ce{[H2] * [CO2]}}} \\[0.4em]
    & \ce{C(s) + H2(g) + O2(g) \leftrightarrows H2O(g) + CO(g)} \quad & \quad \ce{Kc = Kc_1 * Kc_2 = \dfrac{\ce{[H2O] * [CO]}}{\ce{[H2] * [O2]}}}
\end{array}
$$

* $\ce{Kc}$ puede tener unidades o no, dependerá de la ecuación considerada$^{(1)}$

### **Ejemplos**: {: .caja-subtitulo2}

$$
\begin{aligned}
\ce{H2 (g) + I2 (g) \leftrightarrows 2 HI (g) } \quad & \quad \ce{Kc = \dfrac{\ce{[HI]^2}}{\ce{[H2] * [I2]}} } & \ce{No tiene unidades} \\
\\
\ce{ N2 (g) + 3 H2 (g) \leftrightarrows 2 NH3 (g) } \quad & \quad \ce{Kc = \dfrac{\ce{[NH3]^2}}{\ce{[N2] * [H2]^3}} } & \ce{Unidades de Kc = \left(\frac {mol}{L}\right)^{-2} }\\
\end{aligned}
$$

En nuestro caso, **trabajaremos siempre SIN unidades**.

(1) Existe controversia sobre si $\ce{Kc}$ y $\ce{Kp}$ tienen dimensiones o son adimensionales. Para una justificación de esta postura ver el artículo de J. Quílez-Pardo y A. Quílez-Díaz publicado en Anales de Química (2013).

### **Cociente de reacción** {: .caja-subtitulo}

Se define el **cociente de reacción**, **Q**, como una expresión análoga a $\ce{Kc}$ pero en la que las concentraciones (en mol/L) no son las de equilibrio (representadas aquí con el subíndice "0"), tenemos, para la reacción genérica: $\ce{\quad a A + b B \leftrightarrows c C + d D}$

<div class="arithmatex-box" style=" width: fit-content; font-weight: bold; margin: 20px auto; background-color: #f0f7ff; border: 1px solid #0056b3; padding: 0px 10px; border-radius: 2px; box-shadow: 0 5px 15px rgba(0, 86, 179, 0.15); ">

$$
\ce{Q = \dfrac {\ce{[C]^c_0 * [D]^d_0}}{\ce{[A]^a_0 * [B]^b_0}} }
$$

</div>

En este caso, se pueden producir tres casos dependiendo donde se encuentre la reacción química. Si:

* $\ce{Q = Kc}$ el sistema está en equilibrio.

* $\ce{Q < Kc}$ el sistema no está en equilibrio. Evolucionará hacia el equilibrio aumentando las concentraciones de los productos (situadas en el numerador) y disminuyendo las de los reactivos (situadas en el denominador). Esto es: se **consumen los reactivos** para dar los productos **hasta alcanzar el equilibrio**.

* $\ce{Q > Kc}$ el sistema no está en equilibrio. Evolucionará hacia el equilibrio disminuyendo las concentraciones de los productos (situadas en el numerador) y aumentando las de los reactivos (situadas en el denominador). Esto es: se **consumen los productos** para dar los reactivos **hasta alcanzar el equilibrio**.

### **Ejemplo**: {: .caja-subtitulo2}

La reacción: $\ce{H2 (g) + I2 (g) \leftrightarrows  2 HI(g)}$ tiene una $\ce{Kc = 50,2}$, a 445 $^{\circ}$C. En un recipiente de 3,5 L, en el que previamente se ha realizado el vacío, se introducen 0,30 g de $\ce{H2}$ (g), 38,07 g de $\ce{I2}$ (g) y 19,18 g de HI (g) a 445 $^{\circ}$C.

Calcule las concentraciones de $\ce{H2}$ (g), $\ce{I2}$ (g) y HI (g) en el equilibrio.

DATOS: Masas atómicas: H = 1 u; I = 126,9 u

**Solución**: Obtenemos los moles de las sustancias que intervienen en la reacción:

$\ce{0,30 g H2 * \dfrac {\ce{1 mol H2}}{\ce{2,0 g H2}} = 0,15 mol H2 \quad \quad 38,07  g  I2*\dfrac {\ce{1  mol  I2}}{\ce{253,8  g  I2}} = 0,15  moles  I2 }$

$\ce{19,18  g  HI * \dfrac {\ce{1  mol  HI}}{\ce{127,9  g  HI}} = 0,15  moles  HI }$

Calculamos el cociente de reacción:

$$
\left.
\begin{aligned}
& [\ce{HI}] = \frac{0,15 \text{ mol}}{3,5 \text{ L}} \\
\\
& [\ce{H2}] = [\ce{I2}] = \frac{0,15 \text{ mol}}{3,5 \text{ L}}
\end{aligned}
\right\} 
\quad \ce{Q} = \frac{[\ce{HI}]^2}{\ce{[H2] * [I2]}} = \frac{\left( \dfrac{0,15 \text{ mol}}{3,5 \text{ L}} \right)^2}{\left( \dfrac{0,15 \text{ mol}}{3,5 \text{ L}} \right)^2} = 1
$$

Como $\ce{Q < Kc}$ el **sistema no está en equilibrio**. Evolucionará hacia el equilibrio desplazándose hacia la derecha (formación de HI) ya que de este modo aumentará el numerador y disminuirá el denominador hasta que $\ce{Q = Kc}$.

Supongamos ahora que reaccionan x moles de $\ce{H2}$, podríamos poner:

$$
\begin{array}{|c|c|c|c|}
\hline
\ce{Moles} & \ce{H2} & \ce{I2} & \ce{HI} \\ 
\hline
\ce{Iniciales} & \ce{0,15} & \ce{0,15} & \ce{0,15} \\ 
\hline
\ce{Reaccionan/se forman} & \ce{- x} & \ce{- x} & \ce{+ 2 * x} \\ 
\hline
\ce{Equilibrio} & \ce{0,15 - x} & \ce{0,15 - x} & \ce{0,15 + 2 * x} \\
\hline
\end{array}
$$

Para el equilibrio:

$\ce{[HI] = \dfrac {\ce{0,15 + 2x  mol}}{\ce{3,5  L}} \quad \quad [H2] = [I2] = \dfrac {\ce{0,15 - x  mol}}{\ce{3,5  L}}}$

$\ce{K_C = \dfrac {\ce{[HI]^2}}{\ce{[H2]*[I2]}}  = \dfrac {\ce{\left(\dfrac {n_{HI}}{V}\right)^2}}{\ce{\left(\dfrac {n_{H_2}}{V}\right) * \left(\dfrac {n_{I_2}}{V}\right)}} = \dfrac {\ce{ \left( \dfrac {\ce{0,15 + 2x  mol}}{\ce{3,5  L}} \right)^2 }}{\ce{\left( \dfrac {\ce{0,15 - x mol}}{\ce{3,5  L}} \right)^2}}  \quad \quad  50,2 = \dfrac {\ce{(0,15 + 2x)^2}}{\ce{(0,15 - x)^2}}  }$

Aplicamos raíz cuadrada en ambos términos:

$\ce{\sqrt{50,2} = \dfrac {\ce{0,15 + 2x}}{\ce{0,15 - x}} \quad \quad \longrightarrow  \quad \quad x = 0,10  mol }$

Por tanto las concentraciones en el equilibrio serán:

$\ce{[HI] = \dfrac {\ce{0,15 + 2 * x  mol}}{\ce{3,5  L }} = \dfrac {\ce{0,15 + 2 *0,100  mol}}{\ce{3,5  L }} = \boxed{\ce{0,100  \dfrac {mol}{L}}} }$

$\ce{[H2] = [I2] = \dfrac {\ce{0,15 - x  mol}}{\ce{3,5  L }} = \dfrac {\ce{0,15 - 0,100  mol}}{\ce{3,5  L }} = \boxed{\ce{ 0,014  \dfrac {mol}{L}}} }$

### **Ejemplo**: {: .caja-subtitulo2}

En un recipiente de 2 L, en el que inicialmente se ha realizado el vacío, se introducen 0,30 moles de $\ce{H2}$ (g), 0,20 moles de $\ce{NH3}$ (g) y 0,10 moles de $\ce{N2}$ (g). La mezcla se calienta hasta 400 $^{\circ}$C estableciéndose el equilibrio: $\ce{N2 (g) + 3 H2 (g) \leftrightarrows  2 NH3 (g)}$. La presión total de la mezcla gaseosa en el equilibrio es de 20 atmósferas.

a) Indique el sentido en que evoluciona el sistema inicial para alcanzar el estado de equilibrio. Justifique su respuesta.

b) Calcule el valor de la constante $\ce{Kc}$ para el equilibrio a 400 $^{\circ}$C.

DATOS: $\ce{R = 0,082 atm * L * mol^{-1} * K^{-1}}$

**Solución**:

a) El número total de moles gaseosos es: 0,30 + 0,20 + 0,10 = 0,60 moles.

Si suponemos comportamiento ideal la presión total de la mezcla será:

$\ce{ P = \dfrac {\ce{n_{Tot} * R * T}}{\ce{V}} = \dfrac {\ce{0,60  mol * 0,082 atm * L * mol^{-1} * K^{-1} * 673 K}}{\ce{2 L}} = 16,56 atm}$

En el enunciado se indica que la presión total de la mezcla es de 20 atm. El **sistema no está**, por tanto, en **equilibrio**. Evolucionará hacia él, aumentando la presión, lo que se consigue aumentando el número de moles gaseosos, luego la reacción tenderá a consumir amoniaco y producir nitrógeno e hidrógeno.

b)

Del apartado a) se deduce por tanto que la reacción que se llevará a cabo es: 

$$
\ce{ 2 NH3 (g) \leftrightarrows N2 (g) + 3 H2 (g)}
$$

Suponiendo que reaccionen $\ce{2 * x}$ moles de $\ce{NH3}$

$$
\begin{array}{|c|c|c|c|}
\hline
\ce{Moles} & \ce{NH3} & \ce{N2} & \ce{H2} \\ 
\hline
\ce{Iniciales} & \ce{0,20} & \ce{0,10} & \ce{0,30} \\ 
\hline
\ce{Reaccionan/se forman} & \ce{2 * x} & \ce{x} & \ce{3 * x} \\ 
\hline
\ce{Equilibrio} & \ce{0,20 - 2 * x} & \ce{0,10 + x} & \ce{0,30 + 3 * x} \\
\hline
\end{array}
$$

Luego en el equilibrio tendremos un total de: $\ce{(0,20 - 2 * x) + (0,10 + x) + (0,30 + 3 * x) = 2 * x + 0,60 mol}$.

Sabiendo la presión total (20 atm, según enunciado) podemos calcular el número total de moles gaseosos en el equilibrio:

$\ce{P * V = n_T * R * T  \quad \longrightarrow \quad  n_T = \dfrac {\ce{P * V}}{\ce{R * T}} = \dfrac {\ce{20  atm * 2  L}}{\ce{0,082  atm * L * mol^{-1} * K^{-1} * 673  K}} = 0,723  mol}$

Por tanto: $\ce{\quad 2 * x + 0,60 = 0,723 \quad \quad x = 0,062 mol}$. 

Para el equilibrio:

$\ce{[NH3] = \dfrac {\ce{n_{NH_3}}}{\ce{V}} = \dfrac {\ce{0,20 - 2 * 0,062  mol}}{\ce{2,0  L}} = 0,038 M \quad {;} \quad [N2]  = \dfrac {\ce{n_{N_2}}}{\ce{V}} = \dfrac {\ce{0,10 + 0,062  mol}}{\ce{2,0  L}}  = 0,081 M }$

$\ce{[H2]  = \dfrac {\ce{n_{H_2}}}{\ce{V}} = \dfrac {\ce{0,30 + 3 * 0,062  mol}}{\ce{2,0  L}}  = 0,24 M  }$

Sustituyendo en la ecuación de equilibrio:

$\ce{K_{C} = \dfrac {\ce{[N2] * [H2]^3}}{\ce{[NH3]^2}} = \dfrac {\ce{(0,081)  * (0,24)^3 }}{\ce{(0,038)^2 }} = \boxed{\ce{0,77}} }$

### **Ley de las presiones parciales** {: .caja-subtitulo}

La **ley de las presiones parciales** (conocida también como **ley de Dalton**) establece que la presión de una mezcla de gases, **que no reaccionan químicamente**, es igual a la suma de las presiones parciales que ejercería cada uno de ellos si sólo uno ocupase todo el volumen de la mezcla, sin variar la temperatura. La ley de Dalton es muy útil cuando deseamos determinar la relación que existe entre las presiones parciales y la presión total de una mezcla de gases:

$$
\ce{P_T = P_A + P_B + P_C}
$$

Se llama **fracción molar de un gas** en una mezcla de gases, $\ce{\chi_i}$ al cociente entre el número de moles del gas i y el número de moles totales.

<div class="arithmatex-box" style=" width: fit-content; font-weight: bold; margin: 20px auto; background-color: #f0f7ff; border: 1px solid #0056b3; padding: 0px 10px; border-radius: 2px; box-shadow: 0 5px 15px rgba(0, 86, 179, 0.15); ">

$$
\ce{\chi_i = \dfrac {\ce{n_i}}{\ce{n_T}} }
$$

</div>

La **presión parcial de un gas** se puede expresar como el producto de su fracción molar por la presión total:

<div class="arithmatex-box" style=" width: fit-content; font-weight: bold; margin: 20px auto; background-color: #f0f7ff; border: 1px solid #0056b3; padding: 0px 10px; border-radius: 2px; box-shadow: 0 5px 15px rgba(0, 86, 179, 0.15); ">

$$
\ce{p_i = \chi_i * P_T}
$$

</div>

### **Ejemplo**: {: .caja-subtitulo2}

En un recipiente cerrado tenemos una mezcla de 2 moles de $\ce{N2}$ y 3 moles de $\ce{O2}$ a una presión total de 10 atm. Calcule la presión parcial de cada gas.

* **Moles totales**: $\quad \quad \ce{n_T = 2 + 3 = 5\ mol}$

* **Fracciones molares**: $\quad \quad \ce{\chi_{N_2} = \dfrac{\ce{n_{N_2}}}{\ce{n_T}}  = \dfrac{2}{5} = 0,4 \quad \quad \quad \quad \chi_{O_2} = \dfrac{\ce{n_{O_2}}}{\ce{n_T}}  = \dfrac{3}{5} = 0,6}$

* **Presiones parciales**: $\quad \quad \ce{p_{N_2} = \chi_{N_2} * P_T = 0,4 * 10\ atm = 4\ atm \quad \quad \quad \quad p_{O_2} = \chi_{O_2} * P_T = 0,6 * 10\ atm = 6\ atm}$

**Comprobación: $\ce{P_T = 4\ atm + 6\ atm = 10\ atm}$**

### **Constante de equilibrio en función de las presiones parciales** {: .caja-subtitulo}

En las reacciones en las que intervengan únicamente gases es más cómodo medir presiones que concentraciones, por eso se define la **constante de equilibrio** $\ce{Kp}$ en función de las **presiones parciales**:

$$
\ce{\textrm{a} A (g) + \textrm{b} B (g) \leftrightarrows \textrm{c} C (g) + \textrm{d} D (g)}
$$

<div class="arithmatex-box" style=" width: fit-content; font-weight: bold; margin: 20px auto; background-color: #f0f7ff; border: 1px solid #0056b3; padding: 0px 10px; border-radius: 2px; box-shadow: 0 5px 15px rgba(0, 86, 179, 0.15); ">

$$
\ce{Kp = \dfrac {\ce{p_C^c * p_D^d}}{\ce{ p_A^a * p_B^b}} }
$$

</div>

donde, $\ce{p_A}$ = presión parcial del componente A; $\ce{p_B}$ = presión parcial del componente B; $\ce{p_C}$ = presión parcial del componente C; $\ce{p_D}$ = presión parcial del componente D

**Nota:** Al igual que ocurría con $\ce{Kc}$, en la expresión de $\ce{Kp}$ tampoco se incluyen los sólidos ni los líquidos puros, solo las sustancias en estado gaseoso.

### **Ejemplo**: {: .caja-subtitulo2}

Para la síntesis del amoníaco: $\ce{N2 (g) + 3 H2 (g) \leftrightarrows 2 NH3 (g)}$, si en el equilibrio a 400 $^{\circ}$C las presiones parciales son $\ce{p_{N_2} = 2\ atm}$, $\ce{p_{H_2} = 6\ atm}$ y $\ce{p_{NH_3} = 3\ atm}$, el valor de $\ce{Kp}$ será:

$$
\ce{Kp = \dfrac{\ce{p_{NH_3}^2}}{\ce{p_{N_2} * p_{H_2}^3}} = \dfrac{3^2}{\ce{2 * 6^3}} = \dfrac{9}{432} = 0,021}
$$

### **Relación entre Kp y Kc** {: .caja-subtitulo}

Para la reacción general: $\ce{\quad \quad \textrm{a} A (g) + \textrm{b} B (g) \leftrightarrows \textrm{c} C (g) + \textrm{d} D (g)}$

Usando la ecuación de los gases ideales podemos relacionar la presión parcial y la concentración (en mol/L) de cada componente:

Para el reactivo A tenemos: 

$$
\ce{p_A * V = n_A * R * T \hspace{1.5cm} p_A = \dfrac {\ce{n_A}}{\ce{V}} * R * T = c_A * R * T = [A] * R * T }
$$

$\ce{ [A] = concentraci\acute{\ce{o}}n  de  A  en  \dfrac {\ce{mol}}{\ce{L}} }$ 

Aplicando el mismo razonamiento para el resto de compuestos de la reacción se obtiene:

$$
\ce{K_P = \dfrac {\ce{P_C^c * P_D^d}}{\ce{P_A^a * P_B^b}} = \dfrac {\ce{([C] * R * T)^c * ([D] * R * T)^d}}{\ce{([A] * R * T)^a *([B] * R * T)^b}} = \dfrac {\ce{[C]^c * [D]^d}}{\ce{[A]^a * [B]^b}} * \dfrac {\ce{(RT)^c * (RT)^d}}{\ce{(RT)^a * (RT)^b}} }
$$

<div style="display: flex; align-items: center; justify-content: flex-start; gap: 1rem; flex-wrap: wrap; margin: 0.5em 0;">
  <div class="arithmatex">
    $$\ce{K_P = \dfrac{[\text{C}]^c \cdot [\text{D}]^d}{[\text{A}]^a \cdot [\text{B}]^b} \cdot (RT)^{(c+d)-(a+b)}}$$
  </div>

  <span style="font-size: 1.6rem; font-weight: bold; color: #010912;">→</span>

  <div class="arithmatex-box" style="width: fit-content; font-weight: bold; margin: 0; background-color: #f0f7ff; border: 1px solid #0056b3; padding: 2px 5px; border-radius: 2px; box-shadow: 0 5px 10px rgba(0, 86, 179, 0.15);">
    $$\ce{Kp = Kc \cdot (R \cdot T)^{\Delta n}}$$
  </div>
</div>

$\ce{\Delta n}$ = incremento del número de moles gaseosos

### **Ejemplo**: {: .caja-subtitulo2}

En un recipiente de 2,0 L, en el que previamente se ha realizado el vacío, se introducen 1,5 moles de $\ce{PCl5}$ (g), 0,5 moles de $\ce{PCl3}$ (g) y 1,0 mol de $\ce{Cl2}$ (g). La mezcla se calienta a 200 $^{\circ}$C, alcanzándose el equilibrio:

$$
\ce{PCl3 (g) + Cl2 (g) \leftrightarrows  PCl5 (g)}
$$

Si en el equilibrio el número total de moles de gas es 2,57 calcule los valores de $\ce{Kp}$ y $\ce{Kc}$ a 200 $^{\circ}$C.

DATO: $\ce{R = 0,082 atm * L * K^{-1} * mol^{-1}}$

**Solución**:

Comprobamos si el sistema se encuentra en el equilibrio en las condiciones (iniciales) dadas en el enunciado. Para ello calculamos el número de moles gaseosos y comparamos con los que existen en el equilibrio.

$\ce{(n_{tot})_0 = (1,5 + 0,5 + 1,0) moles = 3,0 moles (gaseosos)}$

Como en el equilibrio existen 2,57 moles de gas, deducimos que el sistema no está en equilibrio. Evolucionará hacia el equilibrio disminuyendo el número de moles gaseosos, lo que se conseguirá si reaccionan $\ce{PCl3}$ y $\ce{Cl2}$ para dar $\ce{PCl5}$ (disminuye el número de moles gaseosos)

$$
\begin{array}{|l|c|c|c|}
\hline
\ce{Moles} & \ce{PCl3} & \ce{Cl2} & \ce{PCl5} \\ 
\hline
\ce{Iniciales} & \ce{0,5} & \ce{1,0} & \ce{1,5} \\ 
\hline
\ce{Reaccionan/se forman} & \ce{- x} & \ce{- x} & \ce{+ x} \\ 
\hline
\ce{Equilibrio} & \ce{0,5 - x} & \ce{1,0 - x} & \ce{1,5 + x} \\
\hline
\end{array}
$$

En el equilibrio se debe de cumplir:

$$
\ce{n_{tot} = (0,5 - x) + (1,0 - x) + (1,5 + x) = 2,57}
$$

Por tanto: $\ce{\quad x = 0,43 moles}$

Y para el equilibrio:

$\ce{[PCl3] = \dfrac {\ce{n_{PCl_3}}}{\ce{V}} = \dfrac {\ce{0,5 - x}}{\ce{2,0 L}} = \dfrac {\ce{0,5 - 0,43  mol}}{\ce{2,0  L}} = 0,035  moles * L^{-1}}$

$\ce{[Cl2] = \dfrac {\ce{n_{Cl_2}}}{\ce{V}}  = \dfrac {\ce{1,0 - x}}{\ce{2,0 L}} = \dfrac {\ce{1,0 - 0,43  mol}}{\ce{2,0  L}} = 0,285  moles * L^{-1}}$

$\ce{[PCl5] = \dfrac {\ce{n_{PCl_5}}}{\ce{V}}  = \dfrac {\ce{1,5 + x}}{\ce{2,0 L}} = \dfrac {\ce{1,5 + 0,43  mol}}{\ce{2,0  L}} = 0,965  moles * L^{-1}}$

$\ce{Kc = \dfrac {\ce{[PCl5]}}{\ce{[PCl3] * [Cl2]}} = \dfrac {\ce{0,965  moles * L^{-1}}}{\ce{(0,035  moles * L^{-1}) * (0,285  moles * L^{-1})}} = \boxed{\ce{96,7 }} }$

Y ahora calculamos $\ce{Kp}$, sabiendo que $\ce{\Delta n = 1 - 2 = -1}$

$\ce{Kp = Kc * (RT)^{\Delta n} = 96,7 * ( 0,082 * 473)^{-1} = \boxed{\ce{2,49 }} }$

### **Ejemplo**: {: .caja-subtitulo2}

En un matraz de 1,75 L, en el que previamente se ha realizado el vacío, se introducen 0,1 moles de CO (g) y 1 mol de $\ce{COCl2}$ (g). A continuación se establece el equilibrio a 668 K: $\ce{\quad CO (g) + Cl2 (g) \leftrightarrows  COCl2 (g) \quad}$ Si en el equilibrio la presión parcial de $\ce{Cl2}$ (g) es 10 atm, calcule:

a) Las presiones parciales de CO (g) y de $\ce{COCl2}$ (g) en el equilibrio.

b) Los valores de $\ce{Kc}$ y $\ce{Kp}$ para la reacción a 668 K.

DATO: $\ce{R = 0,082 atm * L * K^{-1} * mol^{-1}}$

**Solución**:

Como en el enunciado se dice que no existe cloro inicialmente, el equilibrio, forzosamente, ha de establecerse gracias a la descomposición del $\ce{COCl2}$ (g), luego:

$$
\ce{COCl2 (g)  \leftrightarrows CO (g) + Cl2 (g) }
$$


$$
\begin{array}{|l|c|c|c|}
\hline
\ce{Moles} & \ce{COCl2} & \ce{CO} & \ce{Cl2} \\ 
\hline
\ce{Iniciales} & \ce{1,0} & \ce{0,1} & \ce{0} \\ 
\hline
\ce{Reaccionan/se forman} & \ce{- x} & \ce{+ x} & \ce{+ x} \\ 
\hline
\ce{Equilibrio} & \ce{1,0 - x} & \ce{0,1 + x} & \ce{x} \\
\hline
\end{array}
$$

Los moles de cloro (gas) en el equilibrio se pueden calcular a partir de su presión parcial:

$\ce{ P_{Cl_2} * V = n_{Cl_2} * R * T \quad \rightarrow \quad n_{Cl_2} = \dfrac {\ce{P_{Cl_2} * V}}{\ce{R * T}} = \dfrac {\ce{10 atm * 1,75 L}}{\ce{0,082 atm * L * K^{-1} * mol^{-1} * 668 K}} = 0,319 moles }$

Por tanto, x = 0,319 moles.

Para el equilibrio:

$\ce{n (CO) = 0,1 + x = 0,1 + 0,319 = 0,419 mol}$

$\ce{n (Cl2) = x = 0,319 mol}$

$\ce{n (COCl2) = 1,0 - x = 1,0 - 0,319 = 0,681 mol}$

$\ce{n_{tot} = (0,419 + 0,319 + 0,681) mol = 1,419 mol}$

Podemos calcular las presiones parciales en el equilibrio a partir de los moles en el equilibrio y la expresión: $\ce{P_i * V = n_i * R * T \quad \rightarrow \quad P_i = \dfrac {\ce{n_i * R * T}}{\ce{V}} }$

Para el CO:

$\ce{P_{CO} = \dfrac {\ce{n_{CO} * R * T}}{\ce{V}} = \dfrac {\ce{0,419 mol * 0,082 atm * L * K^{-1} * mol^{-1} * 668 K}}{\ce{1,75 L}} = 13,11 atm}$

Repitiendo el cálculo para el $\ce{COCl2}$, obtenemos: $\ce{\quad P_{COCl_2} = 21,32 atm}$

Las constantes de equilibrio valdrán:

$\ce{Kp = \dfrac {\ce{P_{\ce{COCl2}}}}{\ce{P_{CO} * P_{\ce{Cl2}}}} = \dfrac {\ce{21,32}}{\ce{13,11 * 10}} = \boxed{\ce{0,163}} }$

Y para calcular $\ce{Kc}$:    $\ce{\quad K_C = \dfrac {\ce{K_P}}{\ce{(RT)^{\Delta n}}} }$

$\ce{Kc = \dfrac {\ce{0,163}}{\ce{(0,082 * 668)^{-1}}} = \boxed{\ce{8,87}} }$

### **Relación entre Kc y el grado de disociación** {: .caja-subtitulo}

Una de las aplicaciones importantes de $\ce{Kc}$ es el cálculo del rendimiento de una reacción química, es decir, el grado de desplazamiento hacia los productos. Obviamente, cuanto mayor sea $\ce{Kc}$, mayor será ese desplazamiento hacia los productos.

Se define **grado de disociación**, en tanto por uno, de un proceso químico, al cociente entre el número de moles disociados dividido entre el número total de moles iniciales:

<div class="arithmatex-box" style=" width: fit-content; font-weight: bold; margin: 20px auto; background-color: #f0f7ff; border: 1px solid #0056b3; padding: 0px 10px; border-radius: 2px; box-shadow: 0 5px 15px rgba(0, 86, 179, 0.15); ">

$$
\ce{\alpha \; = \dfrac {\ce{x}}{\ce{n_0}} }
$$

</div>

Multiplicando el cociente por 100 obtendríamos el grado de disociación en porcentaje.

Hay que avisar que en este contexto, “disociación” puede no coincidir exactamente con una separación en dos partes de una sustancia, sino que en general, se refiere al grado de reacción.

### **Ejemplo**: {: .caja-subtitulo2}

En un recipiente de 2 L se introducen 0,5 moles de $\ce{PCl5}$ (g) y se calienta a 250 $^{\circ}$C, estableciéndose el equilibrio $\ce{PCl5 (g) \leftrightarrows PCl3 (g) + Cl2 (g)}$. Si el grado de disociación del $\ce{PCl5}$ es del 40 %, calcule el valor de $\ce{Kc}$.

**Solución**:

Los moles que se disocian son: $\ce{x = n_0 * \alpha \ = 0,5\ mol * 0,40 = 0,20\ mol}$.

$$
\begin{array}{|l|c|c|c|}
\hline
\ce{Moles} & \ce{PCl5} & \ce{PCl3} & \ce{Cl2} \\ 
\hline
\ce{Iniciales} & \ce{0,50} & \ce{0} & \ce{0} \\ 
\hline
\ce{Reaccionan/se forman} & \ce{- 0,20} & \ce{+ 0,20} & \ce{+ 0,20} \\ 
\hline
\ce{Equilibrio} & \ce{0,30} & \ce{0,20} & \ce{0,20} \\
\hline
\end{array}
$$

Dividiendo los moles en el equilibrio entre el volumen del recipiente (2 L), obtenemos las concentraciones:

$$
\ce{[PCl5] = \dfrac{\ce{0,30}}{\ce{2}} = 0,15\ M \quad ; \quad [PCl3] = \dfrac{\ce{0,20}}{\ce{2}} = 0,10\ M \quad ; \quad [Cl2] = \dfrac{\ce{0,20}}{\ce{2}} = 0,10\ M}
$$

Sustituyendo en la expresión de la constante de equilibrio:

$$
\ce{Kc = \dfrac{\ce{[PCl3] * [Cl2]}}{\ce{[PCl5]}} = \dfrac{\ce{0,10 * 0,10}}{\ce{0,15}} = 0,067}
$$

### **Estrategias de aproximación matemática en equilibrios** {: .caja-subtitulo}

Cuando la constante de equilibrio ($\ce{Kc}$ o $\ce{Kp}$) es **muy pequeña**, la cantidad de reactivo que se consume ($\ce{x}$ o $\ce{\alpha}$) suele ser despreciable frente a la cantidad inicial. Esta aproximación permite simplificar ecuaciones de segundo grado o de grado superior (cúbicas).

* **Criterio práctico**: suele ser válida si el valor de $\ce{x}$ (o $\ce{\alpha}$) obtenido es **inferior al 5 %** de la concentración o moles iniciales ($\ce{c_0 - x \approx c_0}$). Si supera ese límite, conviene resolver la ecuación exacta.

### **Ejemplo**: {: .caja-subtitulo2}

Aproximación en el equilibrio de disociación del agua

En un recipiente de 100 L se introduce 1,5 mol de agua y se calienta a 2600 K, estableciéndose el equilibrio: $\ce{\quad 2 H2O(g) \leftrightarrows \ 2 H2(g) + O2(g)}$

Sabiendo que $\ce{Kp = 4,2 \cdot 10^{-5}}$ a esa temperatura, calcula el grado de disociación $\alpha$ del agua en el equilibrio.

Dato: $\ce{R = 0,082 atm \cdot L \cdot mol^{-1} \cdot K^{-1}}$

**Solución:**

1. **Tabla en moles** (tomando $\ce{n_0 = 1,5 mol}$ de $\ce{H2O}$ y el convenio estándar $\ce{\alpha \; = \dfrac{n_{\text{disociado}}}{\ce{n_0}} = \dfrac{\ce{2x}}{\ce{1,5}} }$):

| Mol | $\ce{H2O}$ | $\ce{H2}$ | $\ce{O2}$ |
| :--- | :---: | :---: | :---: |
| Iniciales | $\ce{1,5}$ | $\ce{0}$ | $\ce{0}$ |
| Reaccionan / se forman | $\ce{- 1,5 * \alpha}$ | $\ce{+ 1,5 *\alpha}$ | $\ce{+ 0,75 * \alpha}$ |
| Equilibrio | $\ce{1,5 - 1,5 * \alpha}$ | $\ce{+ 1,5 * \alpha}$ | $\ce{+ 0,75 * \alpha}$ |

El número total de moles gaseosos en el equilibrio es:

$$\ce{n_T = 1,5 - 1,5 * \alpha \ + 1,5 * \alpha \ + 0,75 * \alpha \ = 1,5 + 0,75 * \alpha }$$

**Expresión de Kp en función de $\ce{\alpha}$ y $\ce{P_T}$:**

A partir de las presiones parciales en el equilibrio $\ce{p_i = \chi_i \cdot P_T = \dfrac{\ce{n_i}}{\ce{n_T}} \cdot P_T}$:

$$\ce{Kp = \dfrac{\ce{p^2_{H_2} \cdot p_{O_2}}}{\ce{p^2_{H_2O}}} = \dfrac{\left(\ce{\dfrac{\ce{1,5 * \alpha}}{\ce{1,5 + 0,75 * \alpha}} * P_T}  \right)^2 \cdot \left(\ce{\dfrac{\ce{0,75 * \alpha}}{\ce{1,5 + 0,75 * \alpha}} * P_T}\right)}{\left(\ce{\dfrac{\ce{1,5 - 1,5 * \alpha}}{\ce{1,5 + 0,75 * \alpha}} * P_T}\right)^2} = \frac{1,6875 * \alpha^3 \cdot P_T}{(1,5 - 1,5 * \alpha)^2 * (1,5 + 0,75 * \alpha)} }$$

**Sustitución de la presión total en el equilibrio:**

Aplicando la ecuación de los gases ideales en el equilibrio, $\ce{P_T = \dfrac{\ce{n_T * R * T}}{\ce{V}} = \dfrac{\ce{(1,5 + 0,75 * \alpha) * R * T}}{\ce{V}} }$:

$$\ce{Kp = \dfrac{\ce{1,6875 * \alpha^3 \cdot \dfrac{\ce{(1,5 + 0,75 * \alpha) R T}}{\ce{V}}}}{\ce{(1,5 - 1,5 * \alpha)^2 * (1,5 + 0,75 * \alpha)}} = \dfrac{\ce{1,6875 * \alpha^3 \cdot R \cdot T}}{\ce{(1,5 - 1,5 * \alpha)^2 * V }} }$$

**Aproximación matemática y comprobación:**

Como $\ce{Kp = 4,2 \cdot 10^{-5}}$ es muy pequeña, la disociación será muy baja ($\ce{\alpha \ll 1}$), por lo que aproximamos $\ce{1,5 - 1,5 * \alpha \approx 1,5}$:

$$\ce{Kp \approx \frac{1,6875 * \alpha^3 \cdot R \cdot T}{1,5^2 \cdot V} \implies \alpha \approx \sqrt[3]{\dfrac{\ce{1,5^2 \cdot Kp \cdot V}}{\ce{1,6875 * R * T}}} = \sqrt[3]{\dfrac{\ce{1,5^2 * 4,2*10^{-5} * 100}}{\ce{1,6875 * 0,082 * 2600}}} \approx 0,0297 \quad (2,97\,\%)}$$

Como el valor obtenido ($\ce{2,97 \,\%}$) es inferior al $\ce{5\,\%}$, la aproximación está validada. (La resolución exacta de la ecuación cúbica da $\ce{\alpha \approx 0,0291}$, es decir, $\ce{2,91\,\%}$.)

## **3. Factores que influyen en el equilibrio. Principio de Le Chatelier**

Una vez establecido el equilibrio en un sistema, éste **se puede ver alterado** debido a la influencia de condiciones externas, entonces el **sistema evolucionará para volver a restablecer el equilibrio**.

Según el **principio de Le Chatelier** (1884):

<div style="border: 2px solid #320d71; border-radius: 12px; padding: 15px; text-align: left; width: fit-content; margin: 20px 0; display: block; background-color: #d8f4f7;">
  Si un <strong>sistema en equilibrio es perturbado</strong> (se modifican alguno de los factores que influyen en el mismo: temperatura, presión o concentración), evolucionará en el sentido de <strong>anular (contrarrestar)</strong> la perturbación introducida hasta alcanzar de nuevo el equilibrio
</div>

### **3.1. Efecto de la temperatura** {: .caja-subtitulo}

**Es la única variable que, además de influir en el equilibrio, modifica el valor de su constante**.

Si una vez alcanzado **el equilibrio se aumenta la temperatura**, el sistema se opone a ese aumento de temperatura desplazándose en el sentido que absorba calor, es decir, en el sentido **endotérmico**.

Por ejemplo, en la reacción

$$
\ce{N2 (g) + 3 H2 (g) \leftrightarrows  2 NH3 (g) \quad \quad \Delta H = - 92 kJ}
$$

Si **aumentamos la temperatura** el sistema se desplazará hacia la izquierda (sentido **endotérmico**), y si la **disminuimos** hacia la derecha (sentido **exotérmico**).

### **3.2. Efecto de la presión y el volumen** {: .caja-subtitulo}

La **variación de presión en el equilibrio influye solo** si en el mismo intervienen **especies en estado gaseoso** o **disueltas** y hay **variación en el número de moles**, ya que **si $\ce{\Delta n = 0}$**, **no tiene ninguna influencia** las variaciones en la presión.

Si **aumenta la presión**, el sistema se desplazará hacia donde haya **menor número de moles gaseosos** -según la estequiometría de la reacción- para así contrarrestar el efecto de la disminución del volumen y viceversa.

En el ejemplo de la síntesis del amoníaco visto antes, si aumentamos la presión total, disminuirá el volumen, y el equilibrio se desplazará hacia donde menos moles de gas haya, es decir, hacia la formación de amoníaco.

### **3.3. Efecto de las concentraciones** {: .caja-subtitulo}

Las **variaciones de concentración** **no afectan** a la constante de equilibrio, $\ce{Kc}$.

Por eso mismo, cuando modificamos una concentración, por ejemplo, retirando el amoníaco que se va formando a partir de nitrógeno e hidrógeno, para mantener constante el valor de $\ce{Kc}$ el equilibrio se desplaza hacia la derecha, disminuyendo así también las concentraciones de $\ce{N2}$ y $\ce{H2}$.

$$
\ce{N2 (g) + 3 H2 (g) \leftrightarrows  2 NH3 (g) \hspace{2cm} Kc = \dfrac {\ce{[NH3]^2}}{\ce{[N2] * [H2]^3}} }
$$

Lo que sucede es que, según el principio de Le Chatelier, el sistema se desplazará en el sentido que contrarreste o neutralice esa modificación para volver a alcanzar un nuevo estado de equilibrio.

* Si inyectas más gas $\ce{N2}$ (reactivo), el sistema se desplaza a la derecha ($\rightarrow$) para gastarlo, produciendo más $\ce{NH3}$.

* Si vas retirando el $\ce{NH3}$ (producto) a medida que se forma, el sistema se desplaza a la derecha ($\rightarrow$) para reponerlo.

* Si quitas gas $\ce{H2}$ (reactivo), el sistema se desplaza a la izquierda ($\leftarrow$) para volver a generar el hidrógeno que se perdió.

Un error muy común es pensar que al cambiar las concentraciones cambia el valor de la constante de equilibrio. La **constante** $\ce{Kc}$ (o $\ce{Kp}$) **NO varía**. Cuando cambian las concentraciones, lo que cambia temporalmente es el cociente de reacción, $\ce{Q}$. El sistema se desplaza en una dirección u otra precisamente para que las nuevas concentraciones en el equilibrio vuelvan a dar exactamente el mismo valor matemático de $\ce{Kc}$. La única variable capaz de cambiar el valor real de una constante de equilibrio es la temperatura.

### **3.4. Efecto de un catalizador y de un gas inerte** {: .caja-subtitulo}

* **Adición de un catalizador**: Un catalizador disminuye la energía de activación de la reacción directa y de la inversa en la misma cuantía, acelerando ambas velocidades por igual. Por lo tanto, **NO modifica la posición del equilibrio** ni altera el valor de $\ce{Kc}$ o $\ce{Kp}$; únicamente consigue que el equilibrio se alcance en **menos tiempo**.

![...](imagenes/tema06/catalizador.png){style="display: block; margin: 0 auto; width: 50%; height: auto;"}

* **Adición de un gas inerte** (como argón, $\ce{Ar}$, o helio, $\ce{He}$, que no reaccionan con los componentes del equilibrio):

      - **A volumen y temperatura constantes**: Aunque la presión total del recipiente aumenta, los moles de los gases que participan en la reacción y el volumen que ocupan no cambian. Por tanto, sus **presiones parciales y concentraciones permanecen constantes**, y el equilibrio **NO se desplaza**.

      - **A presión y temperatura constantes**: Para mantener constante la presión total al introducir el gas inerte, el volumen del recipiente debe aumentar. Esto equivale a disminuir las presiones parciales de los gases reactivos, por lo que el equilibrio **se desplaza hacia donde haya mayor número de moles gaseosos** (no hay efecto si $\Delta n = 0$).

### **Síntesis del amoníaco** {: .caja-subtitulo}

Se trata de un buen ejemplo que combina los diferentes aspectos de la ley de Le Chatelier.

Es una reacción muy lenta, puesto que tiene una elevada energía de activación consecuencia de la estabilidad del $\ce{N2}$.

La solución al problema fue utilizar un catalizador (óxido de hierro) y aumentar la presión (entre 150-300 atm), ya que esto favorece la formación del producto. Aunque termodinámicamente la reacción transcurre mejor a bajas temperaturas, esta síntesis se realiza a altas temperaturas (400-500 $^{\circ}$C) para favorecer la energía cinética de las moléculas y aumentar así la velocidad de reacción. Además se va retirando el amoníaco a medida que se va produciendo para favorecer todavía más la síntesis de productos.

![...](imagenes/tema06/eq4.png){style="display: block; margin: 0 auto; width: 90%; height: auto; border: 1px solid #333;"}

## **4. Reacciones de precipitación: equilibrios heterogéneos sólido-líquido**

Las **reacciones de precipitación** son aquellas que tienen lugar entre **iones en disolución para formar sustancias insolubles**. A la sustancia que aparece se le llama **precipitado**, de ahí el nombre de estas reacciones. Nosotros nos limitaremos a estudiar casos de compuestos iónicos disueltos en agua.

![...](imagenes/tema06/eq5.png){style="display: block; margin: 0 auto; width: 50%; height: auto; border: 1px solid #333;"}

**Cuando ha aparecido un precipitado** y por lo tanto tenemos un sólido en el fondo del recipiente, **se establece un equilibrio entre el sólido y sus iones**. Por ejemplo, si tenemos yoduro de plomo precipitado en el fondo de un recipiente en el que tenemos agua e iones $\ce{Pb^{2+}}$ e $\ce{I^-}$, se establece el equilibrio:

$$
\ce{PbI2 (s) \leftrightarrows  Pb^{2+} (ac) + 2 I^- (ac)}
$$

Como ocurre en todos los equilibrios, aparentemente no ocurre nada, pues las cantidades sólidas y en disolución no varían, pero se trata de un proceso dinámico, en el que constantemente está disolviéndose sólido y precipitando éste. Para comprender mejor estos procesos debemos repasar el concepto de solubilidad.

### **4.1. Solubilidad** {: .caja-subtitulo}

Cuando echamos una pequeña cantidad de sólido al agua, si éste se disuelve decimos que tenemos una **disolución diluida**. Si seguimos añadiendo más sólido y se sigue disolviendo, la disolución se vuelve **concentrada**. Llega un momento en que ya no se puede disolver más sólido aunque sigamos añadiendo. Decimos que la disolución se ha **saturado**.

![...](imagenes/tema06/eq6.png){style="display: block; margin: 0 auto; width: 50%; height: auto; border: 1px solid #333;"}

Una **disolución saturada**, por lo tanto, es aquella que ya **no admite más soluto**. Pues bien, a la **concentración de una disolución saturada** de un determinado compuesto se le llama **solubilidad** de dicho compuesto. La solubilidad depende de la temperatura, por ello en las tablas de solubilidad se especifica la temperatura a la que está medida (habitualmente 20 $^{\circ}$C).

Podemos hablar de sustancias solubles e insolubles, pero es relativo, aunque sea poco, todas se disuelven algo. Por decir un número podemos considerar poco solubles a las sustancias con solubilidades menores de 0,01 mol/L.

### **Solubilidad y temperatura** {: .caja-subtitulo}

El aumento de temperatura proporciona una energía al cristal que favorece las vibraciones de los iones y resulta más sencillo al disolvente vencer las fuerzas que los mantiene unidos.

En la **mayoría de los compuestos** el **aumento de la temperatura** conlleva un **aumento en la solubilidad**, pero de muy diferente manera en unos y otros.

Aunque no es de este tema, recordad sin embargo que la **solubilidad de los gases disminuye con la temperatura**.

![...](imagenes/tema06/eq7.png){style="display: block; margin: 0 auto; width: 50%; height: auto; border: 1px solid #333;"}

### **Ejemplo**: {: .caja-subtitulo2}

* **Sólidos**: Es más fácil disolver azúcar en un vaso de leche caliente que en uno de leche fría, porque al aumentar la temperatura aumenta su solubilidad.

* **Gases**: Un refresco con gas pierde sus burbujas (se escapa el $\ce{CO2}$ disuelto) mucho más rápido si lo dejamos al sol que si lo guardamos frío en la nevera, ya que al subir la temperatura disminuye la solubilidad de los gases.

### **Espontaneidad de las disoluciones** {: .caja-subtitulo}

Recordemos que un proceso es espontáneo si la energía libre de Gibbs, $\ce{\Delta G}$, de valor $\ce{\Delta G = \Delta H - T * \Delta S}$ es negativa.

En cuanto al factor energético, $\ce{\Delta G}$, para ver si es positivo o negativo habremos de comparar la **energía reticular del cristal** con la **energía de solvatación** (cantidad de energía que se libera o se absorbe cuando las partículas de un soluto se disuelven en un disolvente y quedan completamente rodeadas por las moléculas de este). Por ejemplo, para el cloruro de litio:

$$
\begin{array}{ll}
\ce{LiCl  (s) \rightarrow  Li^+  (g) + Cl^-  (g)} & \ce{\quad \quad U = 827,6  kJ/mol} \\ 
\underline{\ce{Li^+  (g) + Cl^-  (g) \rightarrow  Li^+  (ac) + Cl^-  (ac)}} &  \quad \quad \underline{\ce{E_{solvatación} = - 882  kJ/mol}}  \\
\ce{LiCl  (s) \rightarrow  Li^+  (ac) + Cl^-  (ac)} & \ce{\quad \quad E_{disolución} = - 54,4  kJ/mol} \\
\end{array}
$$

El hecho de ser globalmente un proceso exotérmico favorece la espontaneidad de la disolución de la sal. A medida que se acrecienta el carácter covalente de un compuesto se dificulta la solvatación y por ello la solubilidad. Recordemos además cómo influían el radio iónico y la carga de los iones en el valor de la energía reticular y por lo tanto en la solubilidad de las sustancias iónicas.

Pero hay sustancias, como el $\ce{NH4Cl}$, que aunque su disolución es endotérmica, sin embargo es espontánea. Eso ocurre porque el factor entrópico es siempre favorable a la disolución, ya que el desorden aumenta mucho y por lo tanto $\ce{T * \Delta S > 0}$.

El conjunto de ambos factores determinará la solubilidad mayor o menor de una sustancia iónica.

### **4.2. Producto de solubilidad** {: .caja-subtitulo}

En el caso de sales poco solubles, una pequeña parte se encuentra disociada en sus iones, mientras que la mayor parte permanece en estado sólido, estableciéndose un **equilibrio dinámico entre la parte disuelta y la fase sólida o precipitado**.

Para un equilibrio general del tipo:

$$
\ce{AxBy (s) \quad \leftrightarrows \quad \textrm{x} A^+ (ac) \quad + \quad \textrm{y} B^- (ac)}
$$

Podemos escribir la expresión de la constante de equilibrio correspondiente que se reducirá al producto de las concentraciones de los iones en disolución.

La constante para este tipo de equilibrios recibe el nombre de **constante del producto de solubilidad** o, simplemente, **producto de solubilidad**:

<div class="arithmatex-box" style=" width: fit-content; font-weight: bold; margin: 20px auto; background-color: #f0f7ff; border: 1px solid #0056b3; padding: 0px 10px; border-radius: 2px; box-shadow: 0 5px 15px rgba(0, 86, 179, 0.15); ">

$$
\ce{Kps = [A^+]^x * [B^-]^y }
$$

</div>

### **Ejemplos**: {: .caja-subtitulo2}

$$
\begin{array}{ll}
\ce{AgCl  (s) \leftrightarrows  Ag^+  (ac) + Cl^-  (ac)} & \ce{\quad Kps = [Ag^+] * [Cl^-] }  \\
\\
\ce{PbI2  (s) \leftrightarrows  Pb^{2+}  (ac) + 2  I^-  (ac)} & \ce{\quad Kps = [Pb^{2+}] * [I^-]^2}  \\ 
\\
\ce{BaSO4  (s) \leftrightarrows  Ba^{2+}  (ac) + SO4^{2-}  (ac)} & \ce{\quad Kps = [Ba^{2+}] * [SO4^{2-}]}  \\
\\
\ce{CoCO3  (s) \leftrightarrows  Co^{2+}  (ac) + CO3^{2-}  (ac)} & \ce{\quad Kps = [Co^{2+}] * [CO3^{2-}]} \\
\\
\ce{Fe(OH)3  (s) \leftrightarrows  Fe^{3+}  (ac) + 3  OH^{-}  (ac)} & \ce{\quad Kps = [Fe^{3+}] * [OH^{-}]^3}  \\
\\
\ce{PbS  (s) \leftrightarrows  Pb^{2+}  (ac) + S^{2-} (ac)} & \ce{\quad Kps = [Pb^{2+}] * [S^{2-}]}
\end{array}
$$

### **Relación entre Kps y solubilidad** {: .caja-subtitulo}

La constante del producto de solubilidad (**Kps**) se puede relacionar fácilmente con la (muy pequeña) solubilidad de los compuestos (**s**).

Si suponemos que la solubilidad del AgCl es **s** (moles/L), podemos escribir:

$$
\ce{AgCl (s) \rightleftarrows} \ \underset{\rule{0pt}{1.3em}\text{S}}{\ce{Ag+ (ac)}} + \underset{\rule{0pt}{1.3em}\text{S}}{\ce{Cl- (ac)}}
$$

$$
\ce{Kps = [Ag+] * [Cl-] = s * s = s^2}
$$

Análogamente:

$$
\ce{PbI2 (s) \leftrightarrows  \underset{\rule{0pt}{1.3em}\text{S}}{Pb^{2+} (ac)} + \underset{\rule{0pt}{1.3em}2 * \text{S}}{2 I- (ac)} \hspace{2cm} Kps = [Pb^{2+}] * [I^-]^2 = s * (2 * s)^2 = 4 * s^3}
$$

$$
\ce{Fe(OH)3 (s) \leftrightarrows  \underset{\rule{0pt}{1.3em}\text{S}}{Fe^{3+} (ac)} + \underset{\rule{0pt}{1.3em}3 * \text{S}}{3 OH^- (ac)} \hspace{2cm}  Kps = [Fe^{3+}] * [OH-]^3 = s * (3 * s)^3 = 27 * s^4}
$$

Son muy frecuentes los ejercicios en los que a partir de s hay que calcular $\ce{Kps}$ o viceversa.

Veamos un par de ejemplos.

### **Ejemplo**: {: .caja-subtitulo2}

La solubilidad del cloruro de plata en agua es de $\ce{1,92 * 10^{-4}}$ g de compuesto por 100 mL de disolución. Calcule la constante de solubilidad del cloruro de plata.

DATOS: Masas atómicas: Ag = 107,8 u; Cl = 35,5 u

**Solución**:

El equilibrio de solubilidad para el cloruro de plata lo escribiremos en la forma:

$$
\ce{AgCl (s) \leftrightarrows  \underset{\rule{0pt}{1.3em}\text{S}}{Ag+ (ac)} + \underset{\rule{0pt}{1.3em}\text{S}}{Cl- (ac)}}
$$

A partir de la expresión de la constante del producto de solubilidad podemos establecer la relación con la solubilidad (en moles/L)

$$
\ce{Kps = [Ag^+] * [Cl^-] = s * s = s^2}
$$

Expresemos la solubilidad dada en moles/L:

$$
\ce{\dfrac {\ce{1,92 * 10^{-4} \text{g} AgCl}}{\ce{100 mL disol}}  *  \dfrac {\ce{1000 mL disol}}{\ce{1 L disol}} * \dfrac {\ce{1 mol AgCl}}{\ce{143,3 g AgCl}} = 1,34 * 10^{-5} mol * L^{-1}}
$$

Por tanto la constante del producto de solubilidad para el cloruro de plata valdrá:

$$
\ce{Kps = [Ag+] * [Cl-] = s * s = s^2 = (1,34 * 10^{-5})^2 = 1,80 * 10^{-10} }
$$

### **Ejemplo**: {: .caja-subtitulo2}

Se añaden 10 mg de carbonato de estroncio sólido, $\ce{SrCO3}$ (s), a 2 L de agua pura. Calcule la cantidad de SrCO3 (s) que queda sin disolver. Suponga que no hay variación de volumen al añadir el sólido al agua.

DATOS: Masas atómicas: $\ce{Sr = 87,6 u; C = 12 u; O = 16 u}$. $\ce{Kps (SrCO3) = 5,6 * 10^{-10}}$

**Solución**:

A partir de la expresión de la constante del producto de solubilidad podemos calcular la solubilidad del carbonato de estroncio:

$$
\ce{SrCO3 (s) \leftrightarrows \underset{\rule{0pt}{1.3em}\text{S}}{Sr^{2+} (ac)} + \underset{\rule{0pt}{1.3em}\text{S}}{CO3^{2-} (ac)}}
$$

$$
\ce{Kps = [Sr^{2+}] * [CO3^{2-}] = s * s = s^2}
$$

$$
\ce{s = \sqrt {Kps} = \sqrt {\ce{5,6*10^{-10} }} = 2,4*10^{-5} mol*L^{-1}}
$$

Luego los gramos de carbonato de estroncio disueltos en 2 L de agua serán:

$$
\ce{2 L * \dfrac {\ce{2,4*10^{-5} mol}}{\ce{1 L}} * \dfrac {\ce{147,6 g SrCO3}}{\ce{1 mol}} = 7,1 * 10^{-3} \text{g} SrCO3 = 7,1 mg SrCO3}
$$

Luego quedan sin disolver:

$$
\ce{(10 - 7,1) mg SrCO3 = 2,9 mg SrCO3}
$$

### **Relación entre solubilidad de hidróxidos y pH / pOH** {: .caja-subtitulo}

En el caso de hidróxidos poco solubles, la concentración de iones $\ce{OH-}$ en el equilibrio está directamente relacionada con el **pH** y el **pOH** de la disolución (a 25 $^{\circ}$C), medidas (normalmente en una escala logarítmica de 0 a 14) que indica qué tan ácida o básica (alcalina) es una disolución acuosa:

<div style="display: flex; justify-content: center; align-items: center; gap: 20px; flex-wrap: wrap; margin: 20px auto;">

  <div class="arithmatex-box" style="width: fit-content; font-weight: bold; background-color: #f0f7ff; border: 1px solid #0056b3; padding: 0px 10px; border-radius: 2px; box-shadow: 0 5px 15px rgba(0, 86, 179, 0.15);">

$$
\ce{pH = - \log \ [H3O+]}
$$

  </div>

  <div class="arithmatex-box" style="width: fit-content; font-weight: bold; background-color: #f0f7ff; border: 1px solid #0056b3; padding: 0px 10px; border-radius: 2px; box-shadow: 0 5px 15px rgba(0, 86, 179, 0.15);">

$$
\ce{pOH = - \log \ [OH-]}
$$

  </div>

  <div class="arithmatex-box" style="width: fit-content; font-weight: bold; background-color: #f0f7ff; border: 1px solid #0056b3; padding: 0px 10px; border-radius: 2px; box-shadow: 0 5px 15px rgba(0, 86, 179, 0.15);">

$$
\ce{pH + pOH = 14}
$$

  </div>

</div>

Así, conociendo el pH de una disolución saturada de un hidróxido podemos obtener $[\ce{OH-}]$ y calcular $\ce{Kps}$; o, a la inversa, conociendo la concentración de un catión metálico y $\ce{Kps}$, determinar el **pH mínimo** al que comienza su precipitación.

### **Ejemplo**: {: .caja-subtitulo2}

¿Cuál es el pH mínimo necesario para que comience a precipitar $\ce{Cd(OH)2}$ en una disolución con $\ce{[Cd^{2+}] = 7,38 * 10^{-9} M}$?

Dato: $\ce{Kps = 1,2 * 10^{-14}}$

La reacción de precipitación que ocurre en la disolución es: 

$$
\ce{Cd(OH)2 (s) \quad \leftrightarrows \quad \underset{\rule{0pt}{1.3em}\ce{S}}{Cd^{2+} (ac)} + \underset{\rule{0pt}{1.3em}\ce{2 * S}}{2 OH- (ac)}}
$$

Se deduce pues que la constante del producto de solubilidad será:

$$
\ce{Kps = [Cd^{2+}] * [OH-]^2 \quad \rightarrow \quad [OH-] = \sqrt{\dfrac{\ce{Kps}}{\ce{[Cd^{2+}]}} } = \sqrt{\dfrac{\ce{1,2 * 10^{-14}}}{\ce{7,38 * 10^{-9}}}} = 1,28 * 10^{-3} M}
$$

$$
\ce{pOH = -\log \ (1,28 * 10^{-3}) = 2,89 \quad \rightarrow \quad \ pH = 14 - 2,89 = 11,1}
$$

### **Relación entre Kps y Q** {: .caja-subtitulo}

La constante de solubilidad está relacionada con las concentraciones máximas de los iones en disolución, de tal manera que si definimos (de forma análoga a como se hizo en el tratamiento de la constante de equilibrio) un producto de concentraciones (**producto iónico**) análogo al producto de solubilidad, pero con concentraciones que no sean las correspondientes al equilibrio:

<div class="arithmatex-box" style=" width: fit-content; font-weight: bold; margin: 20px auto; background-color: #f0f7ff; border: 1px solid #0056b3; padding: 0px 10px; border-radius: 2px; box-shadow: 0 5px 15px rgba(0, 86, 179, 0.15); ">

$$
\ce{Q = [A]_0^x * [B]_0^y }
$$

</div>

...comparando $\ce{Q}$ con $\ce{Kps}$ podemos determinar si existirá precipitación o no:

* Si $\ce{Q < Kps}$ $\quad$ **No habrá precipitado**. La disolución no está saturada y puede disolver más compuesto.

* Si $\ce{Q = Kps}$ $\quad$ La **disolución está saturada**. Existirá precipitado y una pequeña parte de la sustancia se encuentra disuelta y en equilibrio con la fase sólida.

* Si $\ce{Q > Kps}$ $\quad$ Estamos **por encima del punto de saturación de la disolución**. Solo se disolverá sustancia hasta que la disolución se sature. El resto se depositará en el fondo.

### **Ejemplo**: {: .caja-subtitulo2}

Indique, de forma razonada, si se formará precipitado en una disolución que contenga las siguientes concentraciones: $\ce{[Ca^{2+}] = 0,0037; [CO3^{2-}] = 0,0068}$.

DATO: $\ce{Kps = 2,8 * 10^{-9}}$

**Solución**:

El equilibrio de solubilidad para el carbonato de calcio es:

$$
\ce{CaCO3 (s) \leftrightarrows \underset{\rule{0pt}{1.3em}\text{S}}{Ca^{2+} (ac)} + \underset{\rule{0pt}{1.3em}\text{S}}{CO3^{2-} (ac)}}
$$

La expresión de la constante del producto de solubilidad será:

$$
\ce{Kps = [Ca^{2+}] * [CO3^{2-}] = 2,8 * 10^{-9}}
$$

El producto iónico correspondiente a las concentraciones dadas en el enunciado será:

$$
\ce{Q = [Ca^{2+}]_0 * [CO3^{2-}]_0 = 3,7 * 10^{-3} * 6,8 * 10^{-3} = 2,5 * 10^{-5} (mol * L^{-1})^2}
$$

**Como $\ce{\textbf{Q > Kps}}$ se formará precipitado.**

### **Ejemplo**: {: .caja-subtitulo2}

Si mezclamos 10,0 mL de una disolución acuosa de $\ce{BaCl2}$ 0,10 M con 40,0 mL de una disolución acuosa de $\ce{Na2SO4}$ 0,025 M.

a) Determine si se formará precipitado de $\ce{BaSO4}$.

b) Calcule las concentraciones de $\ce{Ba^{2+}}$ (ac) y $\ce{SO4^{2-}}$ (ac) en la disolución después de producirse la precipitación.

Dato: $\ce{Kps (BaSO4) = 1,1 * 10^{-10}}$

**Solución**:

El equilibrio de solubilidad para el sulfato de bario lo escribiremos en la forma:

$$
\ce{BaSO4 (s) \leftrightarrows \underset{\rule{0pt}{1.3em}\text{S}}{Ba^{2+} (ac)} + \underset{\rule{0pt}{1.3em}\text{S}}{SO4^{2-} (ac)} }
$$

La expresión de la constante del producto de solubilidad será:

$$
\ce{Kps = [Ba^{2+}] * [SO4^{2-}]}
$$

Los moles de $\ce{Ba^{2+}}$ y $\ce{SO4^{2-}}$ presentes en cada una de las disoluciones que se van a mezclar son:

I) Disolución de $\ce{BaCl2}$ (sal soluble en agua):

$$
\ce{
\xcancel{\ce{BaCl2}} (s) \rightarrow Ba^{2+} (ac) + 2 Cl^{-} (ac) \quad \Rightarrow \quad [Ba^{2+}] = [BaCl2] {;} \quad [Cl^-] = 2 * [BaCl2]
}
$$

$$
\ce{10 mL disol * \dfrac {\ce{0,10 mol Ba^{2+}}}{\ce{1000 mL disol}} = 10^{-3} mol Ba^{2+}}
$$

II) Disolución de $\ce{Na2SO4}$ (sal soluble):

$$
\ce{
\xcancel{\ce{Na2SO4}} (s) \rightarrow 2 Na^+ (ac) + SO4^{2-} (ac) \quad \Rightarrow \quad [Na^+] = 2 * [Na2SO4] ; \quad [SO4^{2-}] = [Na2SO4]
}
$$

$$
\ce{40 mL disol * \dfrac {\ce{0,025 mol SO4^{2-}}}{\ce{1000 mL disol}} = 10^{-3} mol SO4^{2-}}
$$

Al mezclar las disoluciones tendremos un volumen total de 50 mL (suponiendo volúmenes aditivos). Las concentraciones de $\ce{Ba^{2+}}$ y $\ce{SO4^{2-}}$ serán por tanto (ambos son iguales):

$$
\ce{\dfrac {\ce{10^{-3} moles}}{\ce{50 mL}} * \dfrac {\ce{1000 mL}}{\ce{1 L}} = 2,0 * 10^{-2} mol * L^{-1} }
$$

El producto iónico (Q) correspondiente a estas concentraciones será:

$$
\ce{Q = [Ba^{2+}]_0 * [SO4^{2-}]_0 = 2,0 * 10^{-2} * 2,0 * 10^{-2} = 4,0 * 10^{-4} \; (mol * L^{-1})^2}
$$

Comparando este valor con el de $\ce{Kps}$ ($\ce{Kps (BaSO4) = 1,1 * 10^{-10}}$) vemos que es muy superior.

**Como $\ce{\textbf{Q > Kps}}$ aparecerá precipitado.**

Las concentraciones de $\ce{Ba^{2+}}$ y $\ce{SO4^{2-}}$ presentes en disolución vendrán dadas por la $\ce{Kps}$ según:

$$
\ce{Kps = [Ba^{2+}] * [SO4^{2-}] = s * s = s^2}
$$

$$
\ce{s = \sqrt {Kps} = \sqrt {\ce{1,1 * 10^{-10} }} = 1,1 * 10^{-5}  mol * L^{-1}}
$$

**Nota sobre aproximación en precipitaciones con ion en exceso**: Cuando se mezclan dos disoluciones en las que uno de los iones está en exceso estequiométrico, precipita casi todo el ion limitante. La concentración en el equilibrio del ion en exceso puede aproximarse restando la concentración que precipitó, **despreciando la pequeña contribución residual** que proviene de la solubilidad de la sal (ya que $\ce{Kps}$ es muy pequeña).

### **Precipitación selectiva (o fraccionada)** {: .caja-subtitulo}

Cuando en una misma disolución coexisten varios iones capaces de precipitar al añadir un reactivo precipitante común, **precipita primero la sal que requiera la menor concentración de dicho reactivo** para alcanzar su $\ce{Kps}$ (es decir, cuando su $Q$ iguala primero a su $\ce{Kps}$).

* Si las sales tienen la **misma estequiometría**, basta con comparar sus constantes: precipita primero la de **menor $\ce{Kps}$**.
* Si las sales tienen **distinta estequiometría**, no basta con mirar solo $\ce{Kps}$; hay que **calcular la concentración mínima** de agente precipitante necesaria para cada una.

### **Ejemplo**: {: .caja-subtitulo2}

Si a una disolución que contiene igual concentración de iones $\ce{CrO4^{2-}}$ y $\ce{SO4^{2-}}$ se le añade progresivamente $\ce{Ag+}$, las posibles sales son $\ce{Ag2CrO4}$ ($\ce{Kps = 1,9 * 10^{-12}}$) y $\ce{Ag2SO4}$ ($\ce{Kps = 1,6 * 10^{-5}}$). Como ambas tienen la misma estequiometría ($2:1$), se requiere una concentración mucho menor de $\ce{Ag+}$ para superar el $\ce{Kps}$ del cromato de plata, por lo que **precipitará primero $\ce{Ag2CrO4}$**.

### **4.5. Disolución de precipitados** {: .caja-subtitulo}

Una vez formados los precipitados pueden disolverse (desaparición de la fase sólida) desplazando el equilibrio de solubilidad hacia la derecha. De manera general lo conseguiremos haciendo que alguno de los iones en disolución sea retirado de la misma. La forma de hacerlo depende del equilibrio considerado.

Veamos algunos ejemplos.

**I) Disolución de hidróxidos.**

Los hidróxidos insolubles se disuelven añadiendo ácido, ya que el $\ce{OH-}$ se combina con los iones $\ce{H3O+}$ (catión oxonio) formados a partir de los protones procedentes de la ionización del ácido:

$$
\begin{align*} 
\ce{Mg(OH)2 (s) \leftrightarrows Mg^{2+} (ac) + 2 \; &OH^- (ac)} \\ 
&+ \\
\ce{2 \; &H3O+ \rightarrow 4 H2O}  
\end{align*}
$$

**II) Disolución de sales procedentes de ácidos débiles (carbonatos, la mayor parte de los sulfuros, cromatos...)**

Estas sales se disuelven también al añadir ácido a la disolución ya que se forma el ácido débil del cual provienen. Este método es especialmente efectivo en el caso de los carbonatos, ya que el ácido carbónico formado es muy inestable y se descompone de forma inmediata dando $\ce{CO2}$ que escapa de la disolución (formación de burbujas)

$$
\begin{align*}
\ce{CoCO3 (s) \leftrightarrows Co^{2+} (ac) + CO3^{2-} (ac)}  \\ 
\ce{CO3^{2-} (ac) + 2 H3O+ (ac) \leftrightarrows H2CO3 (ac) + 2 H2O (l)}  \\ 
\ce{H2CO3 (ac) \leftrightarrows CO2 (g) + H2O (l)}  \\ 
\rule{76mm}{0.2mm}  \\
\ce{CoCO3 (s) + 2 H3O+ (ac) \rightarrow CO2 (g) + 3 H2O (l) + Co^{2+} } 
\end{align*}
$$

Ecuación (molecular) global: $\ce{\quad CoCO3 (s) + 2 HCl (ac) \rightarrow CO2 (g) + CoCl2 (ac) + H2O (l)}$

La mayor parte de los sulfuros también se disuelven en ácidos formando $\ce{H2S (g)}$:

$$
\ce{CoS (s) + 2 HCl (ac) \rightarrow H2S (g) + CoCl2 (ac)}
$$

**III) Disolución de sales de plata por formación de un complejo**

Es típica la disolución del cloruro de plata al añadir amoniaco, ya que al formarse el complejo $\ce{[Ag(NH3)2]^+}$, el catión $\ce{Ag^+}$ es retirado de la disolución:

$$
\ce{AgCl (s) \leftrightarrows  Ag+ (ac) + Cl- (ac)}
$$

$$
\ce{Ag+ (ac) + 2 NH3 (ac) \leftrightarrows [Ag(NH3)2]^+ (ac)}
$$

### **Efecto del ion común** {: .caja-subtitulo}

De la definición de producto de solubilidad se deduce que, al aumentar la concentración de uno de los iones que forman el precipitado, la concentración del otro debe disminuir con el objetivo de que $\ce{Kps}$ permanezca constante.

Es el efecto conocido como “**ión común**”, que es de gran utilidad para el análisis químico, y concretamente para **reducir la solubilidad** de muchos precipitados, o para precipitar totalmente un ion usando un exceso de agente precipitante. Veámoslo con un ejemplo.

**Nota sobre ácidos débiles e ion común**: Aunque un ácido débil como el $\ce{HF}$ esté solo parcialmente disociado en disolución acuosa ($\ce{HF + H2O \leftrightarrows F- + H3O+}$), aporta iones $\ce{F-}$ al medio. Si añadimos $\ce{HF}$ a una disolución saturada de un fluoruro poco soluble (como $\ce{BaF2}$ o $\ce{MgF2}$), el aumento en $[\ce{F-}]$ produce igualmente el **efecto del ion común**, desplazando el equilibrio de solubilidad hacia la formación de sólido y disminuyendo su solubilidad.

### **Ejemplo**: {: .caja-subtitulo2}

A 25 $^{\circ}$C la solubilidad del $\ce{PbI2}$ en agua pura es 0,7 g/L. Calcule:

a) El producto de solubilidad.

b) La solubilidad del $\ce{PbI2}$ a esa temperatura en una disolución 0,1 M de $\ce{KI}$.

Masas atómicas: $\ce{I = 127; Pb = 207}$

**Solución**:

El apartado a) ya sabemos hacerlo. Lo novedoso es el b.

El equilibrio es: $\ce{\quad PbI2 (s) \leftrightarrows  Pb^{2+} (ac) + 2 I- (ac)}$

Si tuviéramos solo $\ce{PbI2}$ la concentración de yoduro sería justo el doble que la de plomo (II), pero como tenemos $\ce{KI}$, que es totalmente soluble, en este caso $\ce{[I-] = 0,1 M}$ (se desprecia por irrelevante la pequeña cantidad de iones yoduro provenientes de la sal insoluble). Así que podemos calcular la \[$\ce{Pb^{2+}}$\] en estas nuevas condiciones (el dato de $\ce{Kps}$ estaría1 calculado en el apartado a) $\ce{Kps = 1,37 * 10^{-8}}$:

$\ce{ Kps = [Pb^{2+}] * [I^-]^2 \quad \rightarrow \quad [Pb^{2+}] = \dfrac {\ce{Kps}}{\ce{[I^-]^2}} = \dfrac {\ce{1,37 * 10^{-8}}}{\ce{0,1^2}} = 1,37 * 10^{-6} \; mol * L^{-1} }$

$\ce{\dfrac {\ce{1,37 * 10^{-6} mol}}{\ce{1 L}} * \dfrac {\ce{461 g PbI2}}{\ce{1 mol PbI2}} = 6,34 * 10^{-4} g * L^{-1}}$

Si comparamos este resultado con la solubilidad que nos da el enunciado (0,7 g/l), podemos observar cómo influye en este caso el efecto del “ión común” ($\ce{I-}$)

<!-- ---

[Descargar Tema 5 en PDF](../pdfs/tema6-equilibrio/tema5-equilibrio.pdf){ .md-button .md-button--primary } -->