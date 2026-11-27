export type DayKey = "lunes" | "martes" | "miercoles" | "jueves" | "viernes";
export type CategoryKey = "principal" | "ensalada" | "postre";

export interface Macros {
  protein: number;
  carbs: number;
  fat: number;
}

export interface MenuItem {
  id: string;
  name: string;
  image: string;
  calories: number;
  macros: Macros;
  allergens: string[];
  ingredients: string;
  category: CategoryKey;
  day: DayKey | null; // null = disponible toda la semana (postres)
}

export interface DayDescriptor {
  key: DayKey;
  label: string;
  holiday?: boolean; // true = feriado, el día se muestra vacío en el menú
}

export const DAYS: DayDescriptor[] = [
  { key: "lunes",     label: "Lunes" },
  { key: "martes",    label: "Martes" },
  { key: "miercoles", label: "Miércoles" },
  { key: "jueves",    label: "Jueves" },
  { key: "viernes",   label: "Viernes" },
];

export const weeklyMenu: MenuItem[] = [

  /* ── PLATOS PRINCIPALES ── */

  // LUNES
  {
    id: "lun-p1",
    name: "Pollo en salsa de maní con papas",
    image: "/images/Fotos-menu/Pollo en salsa de maní con papas.webp",
    calories: 730,
    macros: { protein: 29, carbs: 50, fat: 46 },
    allergens: ["Maní", "Lácteos"],
    ingredients: "Este plato está hecho con: Presas de pollo (pierna o pechuga), papas cholas peladas y cocinadas, pasta de maní (base de la salsa), leche entera (para la cremosidad de la salsa), maní tostado y quebrado, caldo de pollo (agua, huesos de pollo, cebolla blanca, zanahoria, tallos de cilantro y sal), refrito de cebolla blanca picada, achiote, ajo en pasta, comino, sal, pimienta y cilantro (yerbita) fresco picado. Alérgenos: Maní y lácteos. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "lunes",
  },
  {
    id: "lun-p2",
    name: "Medallón de lomo fino de cerdo en reducción de tamarindo con arroz",
    image: "/images/Fotos-menu/Medallón de lomo fino de cerdo en reducción de tamarindo con arroz.webp",
    calories: 640,
    macros: { protein: 28, carbs: 41, fat: 30 },
    allergens: ["Gluten", "Sulfitos", "Lácteos", "Huevo"],
    ingredients: "Este plato está hecho con: Lomo de cerdo abierto y enrollado, relleno de espinaca fresca, pimientos rojos asados y queso mozzarella fundido, huevo (usado para ligar el relleno), pan rallado (harina de trigo, para dar consistencia al relleno), salsa de carne (fondo oscuro reducido), tamarindo (base aromática de la salsa), harina de trigo (para espesar la salsa) y arroz blanco. Alérgenos: Gluten, sulfitos, lácteos y huevo. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "lunes",
  },
  {
    id: "lun-p3",
    name: "Guiso de mix de fréjoles con arroz",
    image: "/images/Fotos-menu/Guiso de mix de fréjoles con arroz.webp",
    calories: 574,
    macros: { protein: 20, carbs: 56, fat: 30 },
    allergens: ["Apio"],
    ingredients: "Este plato está hecho con: Mix de fréjoles cocinados a fuego lento hasta espesar, arroz blanco cocido, trozos de papa chola y zanahoria tierna integrados en el guiso, sofrito base (cebolla paiteña, pimiento, tomate y ajo), caldo de vegetales (que suele contener apio en su base aromática), comino, orégano, hoja de laurel, aceite vegetal (o achiote para el color), sal, pimienta y cilantro fresco para decorar. Alérgenos: Apio. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "lunes",
  },

  // MARTES
  {
    id: "mar-p1",
    name: "Pollo en salsa de durazno con arroz",
    image: "/images/Fotos-menu/Pollo en salsa de durazno con arroz.webp",
    calories: 550,
    macros: { protein: 30, carbs: 62, fat: 20 },
    allergens: ["Sulfitos", "Gluten", "Apio"],
    ingredients: "Este plato está hecho con: Pechuga de pollo fileteada, arroz blanco cocido, duraznos en almíbar (conserva), caldo de pollo (agua, carcasa de pollo, cebolla blanca, zanahoria, apio y sal), cebolla perla picada finamente, harina de trigo (para espesar la salsa), vino blanco, vinagre blanco, aceite, una pizca de azúcar morena, sal, pimienta blanca y perejil fresco para decorar. Alérgenos: Sulfitos, gluten y apio. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "martes",
  },
  {
    id: "mar-p2",
    name: "Fritada de cerdo acompañado con mote",
    image: "/images/Fotos-menu/Fritada de cerdo acompañado con mote.webp",
    calories: 490,
    macros: { protein: 28, carbs: 45, fat: 22 },
    allergens: ["Lácteos"],
    ingredients: "Este plato está hecho con: Trozos de fritada cocinados lentamente en sus propios jugos y sellados hasta obtener ese dorado característico, acompañados de mote salteado con cebolla. Se sirve con maduro horneado. Alérgenos: Lácteos. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "martes",
  },
  {
    id: "mar-p3",
    name: "Guiso de lentejas con vegetales, orégano yuca",
    image: "/images/Fotos-menu/Guiso de lentejas con vegetales, orégano yuca.webp",
    calories: 652,
    macros: { protein: 30, carbs: 61, fat: 32 },
    allergens: ["Apio"],
    ingredients: "Este plato está hecho con: Lentejas estofadas con variedad de vegetales, hojas de espinaca fresca integradas al final para mantener su color, trozos de yuca y zanahoria tierna, sofrito base aromático de cebolla, ajo y apio (que aporta sabor y el alérgeno). Alérgenos: Apio. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "martes",
  },

  // MIÉRCOLES
  {
    id: "mie-p1",
    name: "Pechuga de pollo glaseado en miel con arroz verde",
    image: "/images/Fotos-menu/Pechuga de pollo glaseado en miel con arroz verde.webp",
    calories: 624,
    macros: { protein: 28, carbs: 65, fat: 28 },
    allergens: ["Lácteos"],
    ingredients: "Este plato está hecho con: Filete de pechuga de pollo jugosa, sellada a la plancha para mantener sus jugos y glaseada en miel, servida junto a una porción de arroz verde graneado, aceite vegetal, sal, pimienta negra y perejil fresco picado para decorar. Alérgenos: Lácteos. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "miercoles",
  },
  {
    id: "mie-p2",
    name: "Cazuela de pescado con patacones",
    image: "/images/Fotos-menu/Cazuela de pescado con patacones.webp",
    calories: 722,
    macros: { protein: 35, carbs: 60, fat: 38 },
    allergens: ["Pescado", "Maní"],
    ingredients: "Este plato está hecho con: Trozos de pescado fresco, masa de plátano verde (base de la cazuela), caldo de pescado, pasta de maní, patacones (plátano verde frito), maní tostado entero (decoración), refrito de cebolla paiteña, pimiento verde y tomate riñón; achiote, ajo en pasta, comino, sal, pimienta y cilantro fresco. Alérgenos: Pescado y maní. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "miercoles",
  },
  {
    id: "mie-p3",
    name: "Spaghetti a la boloñesa de carve",
    image: "/images/Fotos-menu/Spaghetti a la boloñesa de carve.webp",
    calories: 720,
    macros: { protein: 24, carbs: 77, fat: 25 },
    allergens: ["Gluten", "Lácteos", "Soya"],
    ingredients: "Este plato está hecho con: Fideos tipo Spaghetti cocidos al dente, carne de soya texturizada (Carve) hidratada y condimentada, queso parmesano rallado (espolvoreado encima), salsa de tomate casera (tomate riñón, cebolla perla, zanahoria rallada, apio), pasta de tomate, caldo de vegetales, mantequilla, vino tinto, salsa china (soya), ajo en pasta, aceite de oliva, orégano seco, laurel, una pizca de azúcar, sal, pimienta negra y hojas de albahaca fresca para decorar. Alérgenos: Gluten, lácteos y soya. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "miercoles",
  },

  // JUEVES
  {
    id: "jue-p1",
    name: "Tiras de pechuga a la páprika ahumada con limón con papas doradas en cubos",
    image: "/images/Fotos-menu/Tiras de pechuga a la páprika ahumada con limón con papas doradas en cubos.webp",
    calories: 607,
    macros: { protein: 28, carbs: 52, fat: 27 },
    allergens: [],
    ingredients: "Este plato está hecho con: Tiras de pechuga sazonada con páprika y limón, acompañado de papas doradas cortadas en cubos, jugo de limón (para el marinado), pimentón dulce (paprika) para el color, sal marina y pimienta negra recién molida. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "jueves",
  },
  {
    id: "jue-p2",
    name: "Carne mongoliana con quinoa tostada con ajonjolí",
    image: "/images/Fotos-menu/Carne mongoliana con quinoa tostada con ajonjolí.webp",
    calories: 515,
    macros: { protein: 30, carbs: 65, fat: 15 },
    allergens: ["Soya", "Gluten", "Sésamo", "Mariscos"],
    ingredients: "Este plato está hecho con: Láminas finas de lomo de res, quinoa tostada, tallos de cebolla blanca cortados en bastones, salsa china (soya), salsa de ostión, aceite de ajonjolí, azúcar morena, caldo de res (agua, huesos, cebolla perla, zanahoria, sal), maicena (fécula de maíz), ajo picado, jengibre fresco rallado, vinagre, aceite vegetal, sal y pimienta negra. Alérgenos: Soya, gluten, sésamo y mariscos (salsa de ostión). Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "jueves",
  },
  {
    id: "jue-p3",
    name: "Tofu salteado tipo oriental con vegetales sobre cama de espagueti",
    image: "/images/Fotos-menu/Tofu salteado tipo oriental con vegetales sobre cama de espagueti.webp",
    calories: 532,
    macros: { protein: 28, carbs: 60, fat: 20 },
    allergens: ["Soya", "Gluten"],
    ingredients: "Este plato está hecho con: Un salteado oriental lleno de sabor y texturas, ideal como una opción ligera y basada en plantas. Protagonizado por firmes dados de tofu (elaborado a base de soja) dorados al wok junto a una colorida selección de vegetales frescos y crujientes, como pimientos, zanahoria y brócoli. Todo el conjunto se envuelve en una sabrosa salsa de estilo asiático, rica en notas umami gracias a la salsa de soya (que aporta más soja y gluten). Este vibrante salteado se sirve sobre una reconfortante cama de espagueti tradicional de trigo (fuente de gluten), logrando una fusión deliciosa y muy saciante. Alérgenos: Soja y gluten. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "jueves",
  },

  // VIERNES
  {
    id: "vie-p1",
    name: "Pollo a la putanesca con papas",
    image: "/images/Fotos-menu/Pollo a la putanesca con papas.webp",
    calories: 650,
    macros: { protein: 28, carbs: 59, fat: 26 },
    allergens: ["Sulfitos", "Gluten"],
    ingredients: "Este plato está hecho con: Filete de pechuga de pollo a la plancha, papas en cubos asadas al horno con hierbas, salsa puttanesca (tomate triturado, aceitunas negras, alcaparras, ajo en láminas, ají rojo fresco), vino blanco (aporta acidez y sulfitos), harina de trigo (para sellar el pollo o dar cuerpo a la salsa), aceite de oliva, orégano seco, perejil fresco picado, sal y pimienta negra. Alérgenos: Sulfitos y gluten. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "viernes",
  },
  {
    id: "vie-p2",
    name: "Hamburguesa artesanal de carne molida de res a la plancha con cebolla caramelizada y tortillas de yuca",
    image: "/images/Fotos-menu/Hamburguesa artesanal de carne molida de res a la plancha con cebolla caramelizada y tortillas de yuca.webp",
    calories: 439,
    macros: { protein: 28, carbs: 48, fat: 15 },
    allergens: [],
    ingredients: "Este plato está hecho con: Una sustanciosa y jugosa hamburguesa artesanal elaborada exclusivamente con carne molida magra de res seleccionada, sazonada con hierbas aromáticas y especias naturales, y cocinada a la plancha en su punto óptimo para conservar toda su ternura, jugosidad y un exterior ligeramente dorado. Se corona con cebolla cocinada pacientemente a fuego lento hasta caramelizarse en sus propios azúcares naturales, aportando una textura melosa y un delicado contraste dulce que realza el sabor intenso de la carne. Se acompaña de tortillas elaboradas artesanalmente a base de masa de yuca, doradas a la plancha hasta lograr una superficie suavemente crocante y un interior tierno, conformando un almuerzo balanceado, rico en proteína y sumamente reconfortante. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "viernes",
  },
  {
    id: "vie-p3",
    name: "Croquetas de garbanzo con quinua al limón",
    image: "/images/Fotos-menu/Croquetas de garbanzo con quinua al limón.webp",
    calories: 590,
    macros: { protein: 28, carbs: 88, fat: 14 },
    allergens: ["Gluten"],
    ingredients: "Este plato está hecho con: Una deliciosa alternativa basada en plantas, con texturas crujientes y sabores frescos. Las protagonistas son unas doradas croquetas elaboradas con una base de garbanzos triturados, sazonadas con hierbas frescas, ajo y especias aromáticas (ligadas con un toque de harina de trigo, que aporta gluten, para lograr la textura perfecta). Se sirven acompañadas de una guarnición de quinua suelta y esponjosa, aderezada con un refrescante y vibrante toque de jugo de limón que aporta acidez y ligereza al plato, creando el equilibrio ideal para un almuerzo nutritivo y lleno de contrastes. Alérgenos: Gluten. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "viernes",
  },

  /* ── ENSALADAS ── */

  // LUNES
  {
    id: "lun-e1",
    name: "Ensalada fresca",
    image: "/images/Fotos-menu/Ensalada fresca.webp",
    calories: 20,
    macros: { protein: 0, carbs: 4, fat: 0 },
    allergens: [],
    ingredients: "Este plato está hecho con: Ensalada crujiente que combina lechuga común (o crespa), tomate cherry, pepinillo y zanahoria. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "lunes",
  },
  {
    id: "lun-e2",
    name: "Ensalada Verde",
    image: "/images/Fotos-menu/Ensalada Verde.webp",
    calories: 15,
    macros: { protein: 1, carbs: 3, fat: 0 },
    allergens: ["Apio"],
    ingredients: "Este plato está hecho con: Ensalada ligera y refrescante con una base de lechuga común, pimiento verde, apio, pepinillo, pera (o manzana verde). Alérgenos: Apio. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "lunes",
  },

  // MARTES
  {
    id: "mar-e1",
    name: "Ensalada de Remolacha",
    image: "/images/Fotos-menu/Ensalada de Remolacha.webp",
    calories: 30,
    macros: { protein: 2, carbs: 6, fat: 0 },
    allergens: [],
    ingredients: "Este plato está hecho con: Mezcla colorida y llena de textura lleva remolacha, zanahoria, cebolla blanca, culantro y limón. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "martes",
  },
  {
    id: "mar-e2",
    name: "Ensalada de granos",
    image: "/images/Fotos-menu/Ensalada de granos.webp",
    calories: 100,
    macros: { protein: 6, carbs: 20, fat: 2 },
    allergens: ["Apio"],
    ingredients: "Este plato está hecho con: Ensalada divertida lleva choclo tierno, fréjol tierno, arvejas, hojas de apio y tomate riñón. Alérgenos: Apio. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "martes",
  },

  // MIÉRCOLES
  {
    id: "mie-e1",
    name: "Ensalada Tricolor",
    image: "/images/Fotos-menu/Ensalada Tricolor.webp",
    calories: 32,
    macros: { protein: 1, carbs: 7, fat: 0 },
    allergens: [],
    ingredients: "Este plato está hecho con: Ensalada vibrante y crujiente en una cama de pimientos de 3 colores (rojo, amarillo y verde), tomate cherry, chayota, cebollín y perejil. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "miercoles",
  },
  {
    id: "mie-e2",
    name: "Pico de Gallo",
    image: "/images/Fotos-menu/Pico de Gallo.webp",
    calories: 24,
    macros: { protein: 1, carbs: 5, fat: 0 },
    allergens: [],
    ingredients: "Este plato está hecho con: Una combinación deliciosa y nutritiva de tomate riñón en cubos pequeños, cebolla perla, pintado con pimiento verde y culantro. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "miercoles",
  },

  // JUEVES
  {
    id: "jue-e1",
    name: "Ensalada de quinoa",
    image: "/images/Fotos-menu/Ensalada de quinoa.webp",
    calories: 57,
    macros: { protein: 2, carbs: 10, fat: 1 },
    allergens: ["Leguminosas"],
    ingredients: "Este plato está hecho con: Ensalada de contrastes una cama de quinoa, espinaca, tomate cherry (o riñón) y pepino, pintado con zanahoria y cebolla perla. Alérgenos: Leguminosas (arvejas). Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "jueves",
  },
  {
    id: "jue-e2",
    name: "Ensalada de brócoli",
    image: "/images/Fotos-menu/Ensalada de brócoli.webp",
    calories: 22,
    macros: { protein: 1, carbs: 4, fat: 0 },
    allergens: [],
    ingredients: "Este plato está hecho con: Opción con muy buena estructura a base de brócoli blanqueados. Gana frescura al mezclarse con cebolla paiteña en juliana, choclo dulce y toques de culantro. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "jueves",
  },

  // VIERNES
  {
    id: "vie-e1",
    name: "La sencilla",
    image: "/images/Fotos-menu/La sencilla.webp",
    calories: 38,
    macros: { protein: 1, carbs: 8, fat: 0 },
    allergens: ["Pimienta"],
    ingredients: "Este plato está hecho con: Ensalada con mucha identidad y textura sobre una abundante base verde de hojas de lechuga, un toque crocante con las rodajas de pepinillo, y para terminar tomate cherry (o riñón) con un toque de pimienta negra. Alérgenos: Pimienta. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "viernes",
  },
  {
    id: "vie-e2",
    name: "Ensalada Parmesana",
    image: "/images/Fotos-menu/Ensalada Parmesana.webp",
    calories: 200,
    macros: { protein: 4, carbs: 10, fat: 16 },
    allergens: ["Lácteos"],
    ingredients: "Este plato está hecho con: Ensalada voluminosa y extremadamente crujiente. Utiliza una base abundante de lechuga crespa y común, acompañada de zanahoria rallada que aportan un ligero dulzor y un toque sutil de queso parmesano. Alérgenos: Lácteos. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "viernes",
  },

  /* ── POSTRES (toda la semana) ── */
  {
    id: "pos-1",
    name: "Pastel de coco",
    image: "/images/Fotos-menu/Pastel de coco.webp",
    calories: 260,
    macros: { protein: 6, carbs: 32, fat: 12 },
    allergens: ["Gluten", "Huevo", "Lácteos"],
    ingredients: "Este plato está hecho con: Un bizcocho esponjoso, húmedo y delicadamente aromático, horneado artesanalmente en su punto óptimo para lograr una miga suave, tierna y reconfortante. Se elabora a partir de harina de trigo seleccionada (fuente de gluten), huevos frescos (fuente de huevo), leche (fuente de lácteos) y coco natural rallado que aporta jugosidad y un dulzor tropical equilibrado en su interior. Se corona con trocitos de coco seco encima, que brindan un agradable contraste crujiente y un sutil aroma tostado en cada bocado, conformando un cierre dulce, casero y lleno de textura. Alérgenos: Gluten, huevo y lácteos. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "postre", day: null,
  },
  {
    id: "pos-2",
    name: "Flan de vainilla",
    image: "/images/Fotos-menu/Flan de vainilla.webp",
    calories: 125,
    macros: { protein: 6, carbs: 14, fat: 5 },
    allergens: ["Huevo", "Lácteos"],
    ingredients: "Este plato está hecho con: Un postre clásico, delicado y reconfortante, elaborado de manera artesanal mediante una cocción lenta y cuidadosa al baño María que garantiza una textura sedosa, cremosa y perfectamente firme. Se prepara a base de leche fresca (fuente de lácteos) y huevos seleccionados (fuente de huevo), aromatizados con un sutil toque de vainilla natural que aporta calidez y un dulzor equilibrado. Se corona con un ligero baño de caramelo dorado que aporta notas suavemente tostadas y brillantes, logrando un cierre suave y lleno de sabor casero. Alérgenos: Huevo y lácteos. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "postre", day: null,
  },
  {
    id: "pos-3",
    name: "Mix de Frutas Frescas (Del día)",
    image: "/images/Fotos-menu/Mix de Frutas Frescas (Del día).webp",
    calories: 70,
    macros: { protein: 0, carbs: 15, fat: 0 },
    allergens: [],
    ingredients: "Este plato está hecho con: Selección del Chef según temporada (puede incluir: melón, papaya, piña, sandía). Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "postre", day: null,
  },
];
