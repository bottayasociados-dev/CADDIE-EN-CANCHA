window.DEFAULT_PACK = {
  pack_version: 2,
  course: {
    name: "El Terrón Golf Club",
    location: "Villa Allende, Córdoba, Argentina",
    tees: { name: "Azul", units: "yards", total_yards: 6406, par_total: 72 }
  },

  default_player: {
    handicap: 18,
    level: "intermedio",
    driver_total_yards_range: [250, 300],
    units: "yards"
  },

  holes: [
    {
      number: 1, par: 4, yards: 359,
      key_features: ["Fuera de límites (FDL) izquierda", "Fuera de límites (FDL) derecha"],
      notes: "Inicio corto pero con fuera de límites a ambos lados. Prioridad: fairway; approach franco si estás en juego.",
      strategy: {
        quick: "Hoyo corto, pero tramposo: si te salís del juego (FDL), arrancás con doble. Acá la consigna es calle primero, green después.",
        planA: [
          "Salida: driver al 75–80% con target al centro del fairway. No busques metros: buscá control.",
          "Segundo golpe: desde fairway, palo al centro del green. Si la bandera está “tentadora”, ignorala.",
          "Resultado “bueno”: green en regulación o alrededor, dos putts y par/bogey limpio."
        ],
        planB: [
          "Salida: madera 3 / híbrido a centro del fairway. Tu objetivo es eliminar el gran número.",
          "Segundo: hierro cómodo a centro del green. Aceptá putt largo."
        ],
        forbidden: [
          "Fuera de límites (FDL) a cualquier lado: no se negocia.",
          "Swing fuerte de primer hoyo: el ritmo manda.",
          "Atacar banderas desde mal ángulo: porcentaje bajo."
        ],
        checklist: [
          "Target: centro del fairway (no a la línea).",
          "Ritmo: 80%, terminá balanceado.",
          "Miss aceptable: corta y en juego."
        ],
        scramble: "Si quedás incómodo: volvé a fairway primero y jugá a centro. Este hoyo se pierde por penalidad, no por falta de talento.",
        mental: "“Primer hoyo: construí la vuelta, no la destruyas.”"
      }
    },

    {
      number: 2, par: 3, yards: 128,
      key_features: [],
      notes: "Par 3 corto: elegí palo al centro y evitá complicarte buscando bandera.",
      strategy: {
        quick: "Par 3 corto de control. Ganás con una decisión simple: centro del green y dos putts.",
        planA: [
          "Elegí el palo para llegar cómodo al centro (no para “clavarla”). Swing completo y suave.",
          "Objetivo: dejarte un putt largo antes que un chip difícil."
        ],
        planB: [
          "Palo de más y swing 80% al centro. Evitá quedarte corto si el golpe corto te complica."
        ],
        forbidden: [
          "Apuntar a la bandera por ego: tu score no vive ahí.",
          "Cambiar el swing por miedo: rutina normal."
        ],
        checklist: [
          "Elegí un punto de aterrizaje al centro.",
          "Respirá y ejecutá un swing completo.",
          "Aceptá putt largo: no pasa nada."
        ],
        scramble: "Si fallaste el green: chip simple al centro del green y asegurá dos putts máximos.",
        mental: "“Hoy no necesitás magia: necesitás precisión tranquila.”"
      }
    },

    {
      number: 3, par: 5, yards: 495,
      key_features: [],
      notes: "Par 5: planificá en 3 golpes si hace falta; objetivo: wedge cómodo.",
      strategy: {
        quick: "Par 5 para construir. No es obligatorio llegar en 2: el objetivo es dejarte un wedge que te guste.",
        planA: [
          "Salida: driver controlado a centro. Prioridad: quedar en juego.",
          "Segundo: si no tenés tiro claro, layup a tu distancia favorita (80–110 yds ideal).",
          "Tercero: wedge al centro del green, y a puttear."
        ],
        planB: [
          "Tres golpes “fáciles”: largo-control / medio a calle / wedge al centro. Par o bogey sólido."
        ],
        forbidden: [
          "Forzar el segundo golpe largo desde mal lie o con obstáculos: te compra doble.",
          "Ir a la bandera con wedge si el green no te lo pide: centro y listo."
        ],
        checklist: [
          "Decidí antes: ¿voy en 3? (casi siempre sí).",
          "Layup a distancia favorita.",
          "Wedge al centro, sin banderas heroicas."
        ],
        scramble: "Si el segundo se complica: sacá a calle y asegurá que el tercero sea desde buen lie.",
        mental: "“Par 5: pensá como contador: evitá el gasto grande.”"
      }
    },

    {
      number: 4, par: 4, yards: 402,
      key_features: [],
      notes: "Par 4 medio-largo: salida sólida y centro de green.",
      strategy: {
        quick: "Par 4 de “hacer los deberes”: buen tee shot y approach al centro. Nada raro.",
        planA: [
          "Salida: driver controlado al centro del fairway.",
          "Approach: centro del green. Si quedás largo, priorizá el lado seguro."
        ],
        planB: [
          "Si estás disperso: madera/híbrido a calle y segundo a centro aunque sea con palo más largo."
        ],
        forbidden: [
          "Buscar precisión milimétrica sin tenerla: jugá a la zona grande.",
          "Atacar banderas complicadas: hoy par vale oro."
        ],
        checklist: [
          "Centro de fairway.",
          "Centro de green.",
          "Dos putts con paciencia."
        ],
        scramble: "Si errás el green: chip al centro del green y asegurá dos putts.",
        mental: "“Hoyo 4: el score se construye con rutina, no con hazañas.”"
      }
    },

    {
      number: 5, par: 3, yards: 180,
      key_features: [],
      notes: "Par 3 largo: centro de green, aceptá putt largo.",
      strategy: {
        quick: "Par 3 largo: acá el error típico es querer hacerlo perfecto. Centro y dos putts.",
        planA: [
          "Elegí el palo para llegar al centro con swing completo (no forzado).",
          "Objetivo: green o alrededor en la zona simple."
        ],
        planB: [
          "Palo de más y swing 80% al centro: mejor largo controlado que corto con complicación."
        ],
        forbidden: [
          "Cambiar el swing para “pegar más”: te desarma la cara del palo.",
          "Atacar banderas que te obligan a precisión que hoy no está."
        ],
        checklist: [
          "Palo correcto (no el más optimista).",
          "Swing completo y suave.",
          "Centro del green."
        ],
        scramble: "Si quedás corto/afuera: jugá el approach corto a la zona más amplia y aceptá bogey.",
        mental: "“En los par 3 largos, bogey no es fracaso: es gestión.”"
      }
    },

    {
      number: 6, par: 4, yards: 415,
      key_features: [],
      notes: "Par 4 largo: posicionamiento + green al centro.",
      strategy: {
        quick: "Par 4 largo: necesitás dos tiros sólidos. No persigas banderas; perseguí posiciones.",
        planA: [
          "Salida: driver controlado a centro. Si pegás calle, ya ganaste medio hoyo.",
          "Segundo: centro del green. Si no llegás cómodo, apuntá a la parte más amplia."
        ],
        planB: [
          "Madera/híbrido a calle si el driver está rebelde. Preferible llegar con palo más largo desde calle."
        ],
        forbidden: [
          "Tiro heroico al green desde mal lie.",
          "Apurar el ritmo por ser largo: la paciencia manda."
        ],
        checklist: [
          "Prioridad: calle.",
          "Segundo a centro.",
          "Aceptá putt largo."
        ],
        scramble: "Si quedás lejos: jugalo como 'par 5 mental' y asegurá bogey limpio.",
        mental: "“Largo no es difícil: difícil es perder la paciencia.”"
      }
    },

    {
      number: 7, par: 4, yards: 390,
      key_features: ["Bunker largo izquierda del green", "Laguna derecha del green"],
      notes: "Peligroso: salida en juego. Approach evitando izquierda y especialmente derecha.",
      strategy: {
        quick: "Este hoyo se decide en el approach: izquierda bunker profundo, derecha agua. Tu blanco tiene que ser el centro.",
        planA: [
          "Salida: driver/madera controlada a calle (lo que te deje el mejor segundo).",
          "Approach: apuntá al centro del green. Si la bandera está cerca del agua, ignorala.",
          "Miss aceptable: corto o centro-izquierda (nunca derecha al agua)."
        ],
        planB: [
          "Salida conservadora a calle. Segundo: jugá a la parte más segura del green aunque te deje putt largo."
        ],
        forbidden: [
          "Derecha del green: agua/laguna (error caro).",
          "Atacar bandera cerca de laguna.",
          "Pasarte de green si el fondo te complica el regreso."
        ],
        checklist: [
          "Elegí el lado seguro antes de pegar.",
          "Centro del green con un swing controlado.",
          "Aceptá 2 putts: par o bogey."
        ],
        scramble: "Si te quedás mal posicionado: jugá corto a la zona seca, chip y asegurá bogey.",
        mental: "“En hoyos con agua, el ego paga en efectivo.”"
      }
    },

    {
      number: 8, par: 4, yards: 290,
      key_features: [],
      notes: "Par 4 corto: decisión ataque vs posicionamiento. Definí target.",
      strategy: {
        quick: "Par 4 corto: la trampa es confundir 'corto' con 'gratis'. Ganás definiendo un plan claro.",
        planA: [
          "Si tenés un tiro largo controlable: salida agresiva pero a un target grande. No a la línea.",
          "Luego: wedge al centro del green, sin complicarte."
        ],
        planB: [
          "Salida: hierro largo/madera a calle para dejarte un wedge favorito. Después, centro del green."
        ],
        forbidden: [
          "Decidir tarde (en la postura): el plan tiene que estar antes.",
          "Atacar sin un miss aceptable definido."
        ],
        checklist: [
          "Definí: ¿ataque o posición?",
          "Elegí el target grande.",
          "Wedge al centro."
        ],
        scramble: "Si te pasás de agresivo: volvé a calle y salvá bogey con cabeza.",
        mental: "“Corto no significa apurado. Significa preciso.”"
      }
    },

    {
      number: 9, par: 5, yards: 485,
      key_features: [],
      notes: "Par 5: si no llegás en 2, layup a tu distancia favorita.",
      strategy: {
        quick: "Par 5 para cerrar la ida: construí en 3 golpes y evitá un error tonto antes del 10.",
        planA: [
          "Salida: driver controlado a calle.",
          "Segundo: layup a 80–110 yds si no tenés tiro claro a green.",
          "Tercero: wedge al centro del green."
        ],
        planB: [
          "Tres golpes conservadores y un putt largo. Par o bogey sólido."
        ],
        forbidden: [
          "Forzar el segundo largo desde mala postura/mentira.",
          "Ir a bandera con wedge si no es un blanco evidente."
        ],
        checklist: [
          "¿Voy en 3? (sí).",
          "Layup a distancia favorita.",
          "Centro del green."
        ],
        scramble: "Si te salís de calle: recuperá a calle primero y seguí el plan en 3.",
        mental: "“Cerrá la ida con orden: el 10 arranca otra vuelta.”"
      }
    },

    {
      number: 10, par: 4, yards: 420,
      key_features: [],
      notes: "Inicio de vuelta: par 4 largo, priorizá fairway y centro de green.",
      strategy: {
        quick: "Arranca la vuelta con un par 4 largo. Acá la clave es calle y un segundo golpe sin drama.",
        planA: [
          "Salida: driver controlado al centro del fairway.",
          "Segundo: centro del green. Si no llegás cómodo, apuntá a la parte más amplia."
        ],
        planB: [
          "Si estás frío: madera/híbrido a calle. Preferible palo más largo desde buen lie."
        ],
        forbidden: [
          "Acelerar por 'arrancar de nuevo': rutina normal.",
          "Héroes con el segundo golpe."
        ],
        checklist: [
          "Fairway primero.",
          "Centro de green.",
          "Dos putts con paciencia."
        ],
        scramble: "Si el segundo es difícil: jugá corto a zona segura y asegurá bogey.",
        mental: "“Vuelta nueva, misma disciplina.”"
      }
    },

    {
      number: 11, par: 5, yards: 488,
      key_features: [],
      notes: "Par 5: construí el hoyo hacia un tercer golpe wedge.",
      strategy: {
        quick: "Par 5: tu mejor amigo es el wedge del tercer golpe. Armá el hoyo para eso.",
        planA: [
          "Salida: driver controlado a calle.",
          "Segundo: avanzá a buena zona de layup (no hace falta máximo).",
          "Tercero: wedge al centro del green."
        ],
        planB: [
          "Si la salida no fue ideal: recuperá a calle y mantené el plan de 3 golpes."
        ],
        forbidden: [
          "Forzar el segundo golpe largo con riesgo innecesario.",
          "Jugar el layup a una distancia incómoda para vos."
        ],
        checklist: [
          "Pensá el hoyo en 3.",
          "Layup a distancia favorita.",
          "Wedge al centro."
        ],
        scramble: "Si te complicás: priorizá dejar el tercer golpe desde calle, aunque sea más lejos.",
        mental: "“Los par 5 se ganan con inteligencia, no con fuerza.”"
      }
    },

    {
      number: 12, par: 4, yards: 426,
      key_features: ["Cross bunker", "Laguna", "Agua izquierda del green", "Agua fondo del green"],
      notes: "Exigente: evitá cross bunker y laguna desde el tee. Green semi-isla: no izquierda ni pasado.",
      strategy: {
        quick: "De los más exigentes: la salida tiene que evitar bunker cruzado y agua. Y el green castiga: izquierda y fondo son malos lugares.",
        planA: [
          "Salida: driver al 80% a la zona más amplia/segura. Tu objetivo es llegar con un segundo golpe controlable.",
          "Segundo: centro del green sí o sí. Si estás entre palos, elegí el que te deje corto antes que pasado.",
          "Resultado bueno: green o zona corta y seca para chip fácil."
        ],
        planB: [
          "Salida: madera/híbrido para asegurar calle y quitar el gran error.",
          "Luego: jugalo como par 5 mental (centro del green y a puttear)."
        ],
        forbidden: [
          "Agua a la izquierda del green.",
          "Pasarte del green (agua al fondo).",
          "Atacar bandera si está cerca del agua."
        ],
        checklist: [
          "Salida a porcentaje (no máximo).",
          "Segundo al centro, y preferí corto antes que pasado.",
          "Aceptá putt largo."
        ],
        scramble: "Si quedás incómodo: jugá corto a zona seca, chip al centro del green y bogey inteligente.",
        mental: "“Este hoyo no se pelea: se negocia.”"
      }
    },

    {
      number: 13, par: 4, yards: 363,
      key_features: [],
      notes: "Par 4 medio: objetivo es quedar con approach controlable; centro de green suele ser el porcentaje.",
      strategy: {
        quick: "Par 4 medio para recuperar confianza: buen target de salida y approach al centro.",
        planA: [
          "Salida: driver/madera controlada a centro de fairway.",
          "Approach: centro del green; si dudás, lado más amplio."
        ],
        planB: [
          "Salida conservadora a calle y jugalo en 2 golpes simples."
        ],
        forbidden: [
          "Buscar bandera con hierro medio si no hay margen.",
          "Apurar el ritmo: tu mejor swing es el tranquilo."
        ],
        checklist: [
          "Elegí target grande en el fairway.",
          "Centro del green.",
          "Dos putts."
        ],
        scramble: "Si errás green: chip seguro a zona amplia y asegurá bogey.",
        mental: "“Volvé a lo básico: calle + centro + putt.”"
      }
    },

    {
      number: 14, par: 4, yards: 321,
      key_features: ["Cross bunkers", "Fuera de límites (FDL) derecha cerca del green"],
      notes: "Corto en bajada: hierro para sacar bunkers o driver agresivo. Ojo FDL derecha cerca del green.",
      strategy: {
        quick: "Hoyo de decisión real: podés atacar, pero la derecha cerca del green tiene castigo (FDL). No te enamores del golpe perfecto.",
        planA: [
          "Si atacás: palo que te deje ventaja sin acercarte a la derecha peligrosa. Target grande, no a la línea.",
          "Segundo: wedge/pitch al centro del green. Bandera solo si está muy jugable."
        ],
        planB: [
          "Salida: hierro/madera para pasar la zona de bunkers y dejarte wedge cómodo.",
          "Después: centro del green y a puttear."
        ],
        forbidden: [
          "Derecha cerca del green: Fuera de límites (FDL).",
          "Atacar sin saber cuál es tu miss aceptable."
        ],
        checklist: [
          "Definí antes: ¿ataque o posición?",
          "Si atacás, evitá el lado derecho.",
          "Centro de green."
        ],
        scramble: "Si quedás en mala zona: jugá a dejarte chip simple y salvá bogey.",
        mental: "“La mejor decisión es la que todavía podés repetir bajo presión.”"
      }
    },

    {
      number: 15, par: 3, yards: 140,
      key_features: [],
      notes: "Par 3 de control: apuntá al centro y jugá a dos putts.",
      strategy: {
        quick: "Par 3 de control: este es para ejecutar, no para inventar.",
        planA: [
          "Palo para el centro con swing completo.",
          "Objetivo: green o alrededor con chip simple."
        ],
        planB: [
          "Palo de más y swing 80% al centro."
        ],
        forbidden: [
          "Apuntar a bandera por ansiedad.",
          "Cambiar el swing: rutina normal."
        ],
        checklist: [
          "Punto de aterrizaje al centro.",
          "Ritmo suave.",
          "Aceptá putt largo."
        ],
        scramble: "Si fallás green: chip al centro y asegurá dos putts.",
        mental: "“Este hoyo te devuelve calma si vos se la das primero.”"
      }
    },

    {
      number: 16, par: 5, yards: 551,
      key_features: [],
      notes: "Par 5 largo: estrategia a tres golpes. Prioridad: mantener la pelota en juego.",
      strategy: {
        quick: "Par 5 largo: no es de fuerza, es de orden. Tres golpes sólidos y un wedge al centro.",
        planA: [
          "Salida: driver controlado a calle (prioridad absoluta).",
          "Segundo: avanzá sin meterte en problemas; elegí un palo que puedas repetir.",
          "Tercero: wedge al centro del green."
        ],
        planB: [
          "Si el tee no fue bueno: recuperá a calle y mantené el objetivo de dejar un wedge desde buen lie."
        ],
        forbidden: [
          "Segundo golpe forzado desde mala mentira.",
          "Layup a distancia incómoda para vos."
        ],
        checklist: [
          "Calle primero.",
          "Avance sin riesgos en el segundo.",
          "Wedge al centro."
        ],
        scramble: "Si te complicás: 1) volver a calle, 2) dejar un wedge, 3) bogey limpio.",
        mental: "“Los hoyos largos premian al que no se desespera.”"
      }
    },

    {
      number: 17, par: 3, yards: 165,
      key_features: [],
      notes: "Par 3 medio: centro del green y evitá el lado corto equivocado.",
      strategy: {
        quick: "Par 3 medio: definí el centro y viví con el putt largo.",
        planA: [
          "Elegí palo para llegar al centro con swing completo.",
          "Si dudás: palo de más y control."
        ],
        planB: [
          "Centro de green obligatorio. Evitá “lado corto equivocado” aunque no sepamos el detalle: centro manda."
        ],
        forbidden: [
          "Golpe corto por miedo (si te deja un approach difícil).",
          "Apuntar a bandera si no hay margen."
        ],
        checklist: [
          "Centro del green.",
          "Ritmo 80–90%.",
          "Dos putts con calma."
        ],
        scramble: "Si errás: chip seguro al centro del green y evitá tres putts con rutina.",
        mental: "“Un buen par 3 es el que no te roba energía.”"
      }
    },

    {
      number: 18, par: 4, yards: 388,
      key_features: ["3 cross bunkers", "Green ciego", "Bunker profundo cerca del green"],
      notes: "Cierre: evitá 3 cross bunkers. Segundo a green ciego; cuidado bunker profundo.",
      strategy: {
        quick: "Cierre con riesgo: la salida tiene que evitar bunkers cruzados. El segundo es a green ciego: jugá a porcentaje y evitá el bunker profundo.",
        planA: [
          "Salida: palo que te deje antes/después de la zona de bunkers cruzados sin quedar en ellos. Target grande a calle.",
          "Segundo: como el green es ciego, apuntá al centro del green y no te pases de agresivo.",
          "Resultado bueno: green o alrededor del lado fácil, dos putts."
        ],
        planB: [
          "Salida: madera/híbrido para asegurar que no te comés los bunkers cruzados.",
          "Segundo: jugalo conservador a centro (aunque te quede putt largo)."
        ],
        forbidden: [
          "Caer en los bunkers cruzados de salida.",
          "Buscar bandera a green ciego sin control del vuelo.",
          "Bunker profundo cerca del green (evitalo apuntando a centro)."
        ],
        checklist: [
          "Elegí palo con el que evites los bunkers cruzados.",
          "Segundo a centro del green, sin héroes.",
          "Cerrá con cabeza: dos putts."
        ],
        scramble: "Si te metés en bunker/complicación: salí a calle primero y asegurá bogey. El hoyo 18 no merece un triple.",
        mental: "“Cerrá como pro: disciplina hasta el último swing.”"
      }
    }
  ]
};
