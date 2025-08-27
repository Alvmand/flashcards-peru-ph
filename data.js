// === data.js ===
// Banco de 30 preguntas sobre el Perú Prehispánico (Lítico, Arcaico Inferior y Superior)

const WORDS = [
  // ===== PERIODO LÍTICO =====
  {
    palabra: "Chivateros (Lítico)",
    pregunta: "¿Por qué es importante Chivateros?",
    opciones: [
      "Cantera lítica más antigua del Perú (c. 13,000 a. n. e.)",
      "Aldea costera más antigua",
      "Textiles de algodón decorados",
      "Primer templo con manos cruzadas"
    ],
    correcta: "A",
    explicacion: "Chivateros (río Chillón, Lima), excavado por Edward Lanning, es reconocido como la cantera lítica más antigua del Perú (~13,000 a. n. e.). Allí se fabricaban herramientas de piedra, siendo fundamental para entender las primeras tecnologías de subsistencia."
  },
  {
    palabra: "Toquepala (Lítico)",
    pregunta: "¿Qué la caracteriza?",
    opciones: [
      "Pinturas rupestres con escenas de caza (chaku)",
      "Primer domesticador del cuy",
      "Primer pastor de camélidos",
      "Textiles y mates pirograbados"
    ],
    correcta: "A",
    explicacion: "La cueva de Toquepala (Tacna) conserva pinturas rupestres (c. 9,000 a. n. e.) que representan escenas de chaku o cacería colectiva de camélidos. Fue excavada por Emilio González y constituye una de las evidencias simbólicas más antiguas del país."
  },
  {
    palabra: "Paiján (Lítico)",
    pregunta: "¿Qué hallazgo clave tiene?",
    opciones: [
      "Restos humanos muy antiguos y puntas bifaciales",
      "Cantera de obsidiana más grande",
      "Primer Estado prístino",
      "Primeras terrazas agrícolas"
    ],
    correcta: "A",
    explicacion: "Paiján (La Libertad), excavado por Rafael Larco Hoyle, entregó restos humanos muy antiguos y puntas bifaciales características. Es clave para estudiar la adaptación costera y las tecnologías de caza tempranas."
  },
  {
    palabra: "Lauricocha (Lítico)",
    pregunta: "¿Qué evidencia aporta?",
    opciones: [
      "Restos humanos más antiguos de la sierra con deformaciones craneanas",
      "Aldea costera con flautas de hueso",
      "Textiles de algodón decorados",
      "Templo con manos cruzadas"
    ],
    correcta: "A",
    explicacion: "Lauricocha (Huánuco), excavada por Augusto Cardich, conserva restos humanos muy antiguos (~8,000 a. n. e.) con evidencias de deformaciones craneanas. Es fundamental para la prehistoria altoandina."
  },
  {
    palabra: "Guitarrero I (Lítico)",
    pregunta: "¿Qué se halló principalmente?",
    opciones: [
      "Instrumentos líticos y carbones de fogatas",
      "Primer pastor de camélidos",
      "Primera arquitectura pública de piedra",
      "Primer horticultor de América"
    ],
    correcta: "A",
    explicacion: "La cueva Guitarrero I (Áncash), excavada por Thomas Lynch, contenía instrumentos líticos y restos de carbón de fogatas, mostrando evidencias tempranas del uso del fuego en los Andes."
  },
  {
    palabra: "Pacaicasa (Lítico)",
    pregunta: "¿Qué caracteriza al sitio de Pacaicasa (Ayacucho)?",
    opciones: [
      "Herramientas líticas más antiguas del Perú (c. 18,000 a. n. e.)",
      "Textiles decorados con figuras",
      "Primeras esculturas de manos cruzadas",
      "Primer horticultor del Perú"
    ],
    correcta: "A",
    explicacion: "Pacaicasa (Ayacucho), excavado por Richard MacNeish, presentó herramientas líticas atribuidas al 18,000 a. n. e., consideradas por algunos como las más antiguas del Perú, aunque su origen natural ha sido debatido."
  },
  {
    palabra: "Economía Lítica",
    pregunta: "¿Cuál fue el modo de subsistencia predominante en el Lítico?",
    opciones: [
      "Agricultura intensiva y tribus sedentarias",
      "Economía depredatoria (caza y recolección)",
      "Comercio interregional",
      "Domesticación de camélidos"
    ],
    correcta: "B",
    explicacion: "Durante el Lítico, las comunidades eran nómadas en bandas y subsistían mediante caza y recolección, apoyándose en la cooperación comunal."
  },

  // ===== PERIODO ARCAICO INFERIOR =====
  {
    palabra: "Santo Domingo (Arcaico Inferior)",
    pregunta: "¿Qué lo hace clave?",
    opciones: [
      "Aldea costera más antigua con chozas circulares y flautas de hueso",
      "Cantera lítica más antigua",
      "Templo con manos cruzadas",
      "Frisos polícromos monumentales"
    ],
    correcta: "A",
    explicacion: "Santo Domingo (Paracas, Ica), excavado por Federico Engels, es la aldea costera más antigua (~5500 a. n. e.), con chozas circulares y flautas de hueso. Refleja horticultura inicial y pesca organizada."
  },
  {
    palabra: "Piquimachay (Arcaico Inferior)",
    pregunta: "¿Qué aporte económico dio?",
    opciones: [
      "Primer domesticador del cuy (c. 5500 a. n. e.)",
      "Primer uso de algodón en textiles",
      "Primeras esculturas religiosas",
      "Ciudades planificadas"
    ],
    correcta: "A",
    explicacion: "Piquimachay (Ayacucho), excavado por Richard MacNeish, registra la domesticación temprana del cuy, aportando a la transición hacia una economía productiva."
  },
  {
    palabra: "Telarmachay (Arcaico Inferior)",
    pregunta: "¿Qué evidencia ganadera muestra?",
    opciones: [
      "Primer pastor de camélidos (llamas y alpacas) y corrales",
      "Domesticación del cuy",
      "Alfarería policroma",
      "Metalurgia temprana"
    ],
    correcta: "A",
    explicacion: "Telarmachay (Junín), estudiado por Danielle Lavallée, muestra el pastoreo temprano de llamas y alpacas (~6000 a. n. e.) con corrales. Es clave para la historia de la ganadería andina."
  },
  {
    palabra: "Guitarrero II (Arcaico Inferior)",
    pregunta: "¿Qué cultivaban?",
    opciones: [
      "Ají, frijol y pallares",
      "Papa y maíz",
      "Algodón y coca",
      "Quinua y yuca"
    ],
    correcta: "A",
    explicacion: "Guitarrero II (Áncash), excavado por Thomas Lynch, registró horticultura de ají, frijol y pallares, evidenciando diversificación temprana de cultivos."
  },
  {
    palabra: "Nanchoc (Arcaico Inferior)",
    pregunta: "¿Por qué es un hito continental?",
    opciones: [
      "Primer horticultor del Perú y de América",
      "Primer centro urbano planificado",
      "Primeras terrazas agrícolas",
      "Primeros orfebres"
    ],
    correcta: "A",
    explicacion: "Nanchoc (Cajamarca), excavado por Tom Dillehay, documentó horticultura temprana de calabaza, maní, quinua y algodón. Es considerado el primer horticultor del Perú y de América."
  },
  {
    palabra: "Cultivo Nanchoc",
    pregunta: "¿Qué plantas domesticó tempranamente Nanchoc?",
    opciones: [
      "Calabaza, maní, quinua y algodón",
      "Papa y maíz",
      "Yuca y coca",
      "Arroz y cebada"
    ],
    correcta: "A",
    explicacion: "En Nanchoc se domesticaron plantas clave para la dieta andina, como calabaza, maní, quinua y algodón, marcando el inicio de la horticultura continental."
  },
  {
    palabra: "Santo Domingo",
    pregunta: "¿Qué hallazgo musical destaca en Santo Domingo?",
    opciones: [
      "Flautas de hueso",
      "Redes de pesca",
      "Puntas bifaciales",
      "Tejidos de algodón"
    ],
    correcta: "A",
    explicacion: "En Santo Domingo se encontraron flautas de hueso, evidencia del desarrollo temprano de música y ritualidad en la costa peruana."
  },

  // ===== PERIODO ARCAICO SUPERIOR =====
  {
    palabra: "Cerro Paloma (Arcaico Superior)",
    pregunta: "Innovación arquitectónica:",
    opciones: [
      "Primera construcción pública rectangular/cuadrangular de piedra",
      "Primeras pirámides escalonadas de adobe",
      "Primer observatorio solar",
      "Primer templo subterráneo"
    ],
    correcta: "A",
    explicacion: "Cerro Paloma (Pucusana, Lima), excavado por Federico Engels, contiene las primeras construcciones públicas rectangulares de piedra (~4000 a. n. e.)."
  },
  {
    palabra: "Caral (Arcaico Superior)",
    pregunta: "Relevancia de Caral:",
    opciones: [
      "Civilización más antigua del Perú y de América; estado prístino",
      "Cantera lítica más antigua",
      "Necrópolis con fardos",
      "Frisos polícromos monumentales"
    ],
    correcta: "A",
    explicacion: "Caral (Supe, Lima), estudiado por Ruth Shady, es la civilización más antigua de América (~3000 a. n. e.), considerada un estado prístino con arquitectura monumental."
  },
  {
    palabra: "Huaca Prieta (Arcaico Superior)",
    pregunta: "Rasgos materiales clave:",
    opciones: [
      "Textiles de algodón decorados y mates pirograbados",
      "Pinturas rupestres",
      "Relieves de guerreros",
      "Cerámica polícroma"
    ],
    correcta: "A",
    explicacion: "Huaca Prieta (La Libertad), excavada por Junius Bird, muestra textiles decorados con figuras zoomorfas (cóndores) y mates pirograbados (~2500 a. n. e.)."
  },
  {
    palabra: "Kotosh (Arcaico Superior)",
    pregunta: "¿Qué recinto es célebre aquí?",
    opciones: [
      "Templo de las Manos Cruzadas",
      "Garagay: frisos polícromos",
      "Sechín: relieves líticos",
      "Paracas: necrópolis"
    ],
    correcta: "A",
    explicacion: "Kotosh (Huánuco), excavado por Seichi Izumi, alberga el Templo de las Manos Cruzadas (~2200 a. n. e.), considerada la escultura religiosa más antigua del Perú."
  },
  {
    palabra: "Caral sociedad",
    pregunta: "¿Qué tipo de sociedad representa Caral?",
    opciones: [
      "Un estado prístino",
      "Una sociedad de bandas nómadas",
      "Un imperio expansivo",
      "Un cacicazgo metalúrgico"
    ],
    correcta: "A",
    explicacion: "Caral es reconocida como un estado prístino, una de las pocas sociedades que surgieron de manera autónoma en el mundo."
  },

  // ===== SÍNTESIS Y ORGANIZACIÓN SOCIAL =====
  {
    palabra: "Modo de vida (Lítico)",
    pregunta: "Combina economía y organización social:",
    opciones: [
      "Economía depredatoria; nomadismo en bandas",
      "Agricultura y ganadería; tribus sedentarias",
      "Señoríos urbanos metalúrgicos",
      "Estados teocráticos regionales"
    ],
    correcta: "A",
    explicacion: "Durante el Lítico se practicaba una economía depredatoria, con grupos nómadas organizados en bandas."
  },
  {
    palabra: "Modo de vida (Arcaico Inferior)",
    pregunta: "Síntesis social y económica:",
    opciones: [
      "Horticultura y domesticación; vida seminómada en clanes",
      "Metalurgia y ciudades",
      "Imperios expansivos",
      "Bandas nómadas exclusivas"
    ],
    correcta: "A",
    explicacion: "En el Arcaico Inferior se inicia la horticultura y domesticación de animales, con organización en clanes seminómadas."
  },
  {
    palabra: "Modo de vida (Arcaico Superior)",
    pregunta: "Tendencia predominante:",
    opciones: [
      "Agricultura y ganadería; sedentarismo y tribus",
      "Caza-recolección exclusiva",
      "Metalurgia del bronce",
      "Ciudades estatales"
    ],
    correcta: "A",
    explicacion: "En el Arcaico Superior se consolida la agricultura y ganadería, con sedentarismo y organización en tribus."
  },
  {
    palabra: "Transición Arcaica",
    pregunta: "¿Qué cambio social marca el paso del Lítico al Arcaico Inferior?",
    opciones: [
      "De nomadismo en bandas a clanes seminómadas",
      "De agricultura intensiva a caza",
      "De estados prístinos a bandas cazadoras",
      "De imperios regionales a aldeas"
    ],
    correcta: "A",
    explicacion: "El Arcaico Inferior representa la transición hacia horticultura y domesticación, pasando de bandas nómadas a clanes seminómadas."
  },
  {
    palabra: "Organización Arcaico Superior",
    pregunta: "¿Cómo se organizaban las comunidades en el Arcaico Superior?",
    opciones: [
      "En tribus sedentarias con base en agricultura y ganadería",
      "En imperios centralizados",
      "En señoríos metalúrgicos",
      "En confederaciones de estados"
    ],
    correcta: "A",
    explicacion: "En el Arcaico Superior las comunidades se consolidaron en tribus sedentarias, sustentadas en agricultura y ganadería."
  },

  // ===== POBLAMIENTO Y FAUNA =====
  {
    palabra: "Poblamiento temprano",
    pregunta: "¿Cuándo llegaron los primeros pobladores al Perú?",
    opciones: [
      "Hace 15,000–20,000 años",
      "Hace 3,000–4,000 años",
      "Hace 35,000–40,000 años",
      "Hace 2,000–2,500 años"
    ],
    correcta: "A",
    explicacion: "Los primeros pobladores habrían llegado hacia fines del Pleistoceno, hace entre 15,000 y 20,000 años."
  },
  {
    palabra: "Megafauna extinta",
    pregunta: "¿Cuál aparece en la síntesis del curso?",
    opciones: [
      "Tigre dientes de sable",
      "Caballo andino",
      "Bisonte andino",
      "Vicuña gigante"
    ],
    correcta: "A",
    explicacion: "La megafauna encontrada por los primeros habitantes incluía paleollama, megaterio, tigre dientes de sable y mastodonte."
  },

  // ===== PERIODIZACIÓN =====
  {
    palabra: "Periodización",
    pregunta: "¿Qué autores la sustentan?",
    opciones: [
      "John Rowe y Guillermo Lumbreras",
      "Max Uhle y Julio C. Tello",
      "María Rostworowski y Wachtel",
      "Rowe y Ruth Shady"
    ],
    correcta: "A",
    explicacion: "La periodización del Perú Prehispánico está basada en John Rowe (1962) y Guillermo Lumbreras (1974)."
  }
];

