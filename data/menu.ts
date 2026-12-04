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
  { key: "lunes",     label: "Lunes", holiday: true },
  { key: "martes",    label: "Martes" },
  { key: "miercoles", label: "Miércoles" },
  { key: "jueves",    label: "Jueves" },
  { key: "viernes",   label: "Viernes" },
];

export const weeklyMenu: MenuItem[] = [

  /* ── PLATOS PRINCIPALES ── */

  // LUNES: feriado por las fiestas de Quito (sin platos)

  // MARTES
  {
    id: "mar-p1",
    name: "Cuadritos de pollo al ajonjolí con arroz y brócoli",
    image: "/images/Fotos-menu/Cuadritos de pollo al ajonjolí con arroz y brócoli.webp",
    calories: 402,
    macros: { protein: 28, carbs: 50, fat: 10 },
    allergens: ["Sésamo", "Soya", "Gluten"],
    ingredients: "Este plato está hecho con: Un plato de inspiración asiática, equilibrado y lleno de sabor. Jugosos cuadritos de pechuga de pollo dorados a la perfección y envueltos en una salsa agridulce y ligeramente espesa a base de salsa de soya (que aporta soja y gluten). El toque distintivo lo aportan las semillas de ajonjolí (sésamo) tostadas espolvoreadas por encima, que añaden una textura ligeramente crujiente y un aroma inconfundible. Se sirve acompañado de una base de arroz blanco suelto y arbolitos de brócoli cocinados al vapor, manteniendo su color verde vibrante y una firmeza ideal que equilibra perfectamente la riqueza de la salsa. Alérgenos: Sésamo, soya y gluten. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "martes",
  },
  {
    id: "mar-p2",
    name: "Lomo fino de cerdo en salsa BBQ casera con puré de papa",
    image: "/images/Fotos-menu/Lomo fino de cerdo en salsa BBQ casera con puré de papa.webp",
    calories: 378,
    macros: { protein: 28, carbs: 35, fat: 14 },
    allergens: ["Soya", "Gluten", "Mostaza", "Lácteos"],
    ingredients: "Este plato está hecho con: Un corte premium y extra suave de lomo fino de cerdo, sellado a la perfección para mantener todos sus jugos y bañado en una irresistible salsa BBQ casera. Esta salsa, elaborada a fuego lento, aporta profundas notas ahumadas, dulces y ligeramente avinagradas (entre sus ingredientes tradicionales incluye salsa de soya y mostaza, aportando soja y gluten). Para equilibrar la intensidad de la carne, se acompaña de un reconfortante y clásico puré de papa, preparado con una textura sumamente cremosa gracias a la incorporación de mantequilla y un toque de leche (fuentes de lácteos), creando un plato redondo y lleno de sabor. Alérgenos: Soya, gluten, mostaza y lácteos. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "martes",
  },
  {
    id: "mar-p3",
    name: "Guiso de lentejas casero con arroz",
    image: "/images/Fotos-menu/Guiso de lentejas casero con arroz.webp",
    calories: 533,
    macros: { protein: 28, carbs: 85, fat: 9 },
    allergens: [],
    ingredients: "Este plato está hecho con: Un reconfortante clásico de la comida casera, lleno de nutrición y sabor. Un guiso espeso de lentejas cocinadas a fuego lento hasta alcanzar una textura suave y cremosa, preparado sobre la base de un refrito tradicional criollo con cebolla, pimiento, ajo, tomate y un toque de comino. Se sirve en su forma más clásica: acompañado de una porción de arroz blanco suelto, ideal para absorber todo el jugo del guiso y disfrutar de una comida cálida, saciante y con auténtico sabor a hogar. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "martes",
  },
  // MIÉRCOLES
  {
    id: "mie-p1",
    name: "Pechuga en salsa pomodoro sobre cama de espagueti",
    image: "/images/Fotos-menu/Pechuga en salsa pomodoro sobre cama de espagueti.webp",
    calories: 412,
    macros: { protein: 28, carbs: 48, fat: 12 },
    allergens: ["Gluten"],
    ingredients: "Este plato está hecho con: Una jugosa pechuga de pollo cocinada a la plancha hasta alcanzar el punto perfecto, bañada generosamente en una clásica y vibrante salsa pomodoro casera. Esta salsa se elabora a fuego lento con tomates maduros, ajo, aceite de oliva y el aroma inconfundible de la albahaca fresca, logrando un sabor profundo y natural. Todo esto se sirve sobre una reconfortante cama de espagueti tradicional de trigo (fuente de gluten), creando un plato de inspiración italiana que resulta nutritivo, saciante y muy familiar. Alérgenos: Gluten. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "miercoles",
  },
  {
    id: "mie-p2",
    name: "Filete de res a la parrilla con papa al horno a las finas hierbas",
    image: "/images/Fotos-menu/Filete de res a la parrilla con papa al horno a las finas hierbas.webp",
    calories: 382,
    macros: { protein: 28, carbs: 36, fat: 14 },
    allergens: [],
    ingredients: "Este plato está hecho con: Un corte tierno y jugoso de filete de res, preparado a la parrilla para sellar todo su sabor y lograr un irresistible toque ahumado. Se acompaña de una reconfortante papa horneada hasta alcanzar un centro suave y esponjoso, aderezada con una aromática mezcla de finas hierbas y un chorrito de aceite de oliva para realzar su sabor natural. Un plato clásico, alto en proteínas y sumamente saciante, perfecto para disfrutar de un almuerzo equilibrado y con auténtico sabor a asado. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "miercoles",
  },
  {
    id: "mie-p3",
    name: "Estofado de carve (carne de soya) estilo criollo con porción de arroz",
    image: "/images/Fotos-menu/Estofado de carve (carne de soya) estilo criollo con porción de arroz.webp",
    calories: 484,
    macros: { protein: 28, carbs: 66, fat: 12 },
    allergens: ["Soya"],
    ingredients: "Este plato está hecho con: Una alternativa 100% vegetal llena de tradición y sabor casero. El protagonista es el carve o carne de soja, cuidadosamente hidratado y cocinado a fuego lento hasta lograr una textura suave y reconfortante. Se estofa en una rica y espesa salsa de estilo criollo, elaborada a partir de un refrito tradicional con tomate fresco, cebolla, pimientos, ajo y un toque de especias locales. Este jugoso guiso se sirve acompañado de una porción de arroz blanco suelto, perfecto para absorber todo el sabor de la salsa y disfrutar de un almuerzo saciante y nutritivo. Alérgenos: Soya. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "miercoles",
  },
  // JUEVES
  {
    id: "jue-p1",
    name: "Pechuga a la mostaza antigua con yuca cocida al mojo",
    image: "/images/Fotos-menu/Pechuga a la mostaza antigua con yuca cocida al mojo.webp",
    calories: 476,
    macros: { protein: 28, carbs: 55, fat: 16 },
    allergens: ["Mostaza", "Sulfitos"],
    ingredients: "Este plato está hecho con: Una jugosa pechuga de pollo dorada a la plancha, bañada en una elegante y aromática salsa de mostaza antigua (ingrediente que contiene mostaza y sulfitos), la cual destaca por sus semillas enteras que aportan un ligero toque rústico, avinagrado y vibrante. Como guarnición, se acompaña de una suave y reconfortante yuca cocida hasta quedar tierna, aderezada con un clásico \"mojo\" criollo a base de ajo, aceite y un toque cítrico que realza todos los sabores. Una combinación perfecta que equilibra la intensidad de la salsa con la suavidad de la guarnición. Alérgenos: Mostaza y sulfitos. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "jueves",
  },
  {
    id: "jue-p2",
    name: "Carne molida de res guisada con arroz verde",
    image: "/images/Fotos-menu/Carne molida de res guisada con arroz verde.webp",
    calories: 439,
    macros: { protein: 28, carbs: 48, fat: 15 },
    allergens: [],
    ingredients: "Este plato está hecho con: Un reconfortante guiso casero lleno de sabor y tradición. La protagonista es una jugosa carne molida de res cocinada a fuego lento en un rico sofrito criollo de tomates maduros, cebolla, ajo y especias, logrando una textura suave y una salsa sustanciosa. Se sirve acompañada de un aromático y suelto arroz verde, preparado con un licuado de hierbas frescas (como cilantro o espinaca) que no solo le aporta su característico color vibrante, sino también un toque herbal que equilibra perfectamente la intensidad del guiso de carne. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "jueves",
  },
  {
    id: "jue-p3",
    name: "Tabulé casero",
    image: "/images/Fotos-menu/Tabulé casero.webp",
    calories: 357,
    macros: { protein: 8, carbs: 52, fat: 13 },
    allergens: ["Gluten"],
    ingredients: "Este plato está hecho con: Una ensalada fresca, vibrante y llena de aromas herbales. En esta versión, el trigo en grano (fuente de gluten) reemplaza al tradicional burgol, aportando una textura tierna y saciedad. La verdadera estrella de este plato es el perejil fresco, utilizado en abundancia como ingrediente principal y no solo como adorno, acompañado de hojas de menta que elevan la frescura. Todo esto se mezcla con un picadillo muy fino y jugoso de tomate, pepino crujiente y cebolla. Se adereza de forma sencilla y clásica con abundante jugo de limón, aceite de oliva virgen y sal. Alérgenos: Gluten. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "jueves",
  },
  // VIERNES
  {
    id: "vie-p1",
    name: "Guatita con arroz y huevo duro",
    image: "/images/Fotos-menu/Guatita con arroz y huevo duro.webp",
    calories: 550,
    macros: { protein: 28, carbs: 60, fat: 22 },
    allergens: ["Maní", "Lácteos", "Huevo"],
    ingredients: "Este plato está hecho con: Un clásico indiscutible y reconfortante de la gastronomía ecuatoriana. El protagonista es el mondongo (panza de res) finamente picado y cocinado a fuego lento hasta alcanzar una textura sumamente tierna, guisado junto a papas suaves. La esencia del plato está en su salsa espesa y cremosa, elaborada a partir de un refrito criollo con achiote y especias, licuado con leche, mantequilla (ambos ingredientes lácteos) y una generosa base de pasta de maní. Se sirve en su forma más tradicional y contundente: acompañado de una porción de arroz blanco suelto y huevo duro. Alérgenos: Maní, lácteos y huevo. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "viernes",
  },
  {
    id: "vie-p2",
    name: "Filete de pescado a la plancha al ajillo con majado de verde",
    image: "/images/Fotos-menu/Filete de pescado a la plancha al ajillo con majado de verde.webp",
    calories: 474,
    macros: { protein: 28, carbs: 50, fat: 18 },
    allergens: ["Pescado", "Lácteos"],
    ingredients: "Este plato está hecho con: Un plato costeño irresistible que resalta los sabores más tradicionales del Ecuador. Protagonizado por un jugoso filete de pescado blanco cocinado a la plancha hasta alcanzar el punto perfecto, bañado en una rica y aromática salsa al ajillo a base de ajo fresco doradito, toques cítricos y mantequilla (fuente de lácteos). Se sirve acompañado de un tradicional majado de plátano verde, suave y reconfortante, preparado con un refrito criollo que le aporta una textura rústica y un sabor profundo, complementando a la perfección la frescura del pescado. Alérgenos: Pescado y lácteos. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "viernes",
  },
  {
    id: "vie-p3",
    name: "Chili vegetariano (frijoles y carve) acompañado de arroz con quinua",
    image: "/images/Fotos-menu/Chili vegetariano (frijoles y carve) acompañado de arroz con quinua.webp",
    calories: 470,
    macros: { protein: 28, carbs: 67, fat: 10 },
    allergens: ["Soya"],
    ingredients: "Este plato está hecho con: Un reconfortante y sabroso guiso de inspiración tex-mex en su versión 100% basada en plantas. Este chili combina la cremosidad de los frijoles con el carve (carne de soja), cocinados a fuego lento en una espesa y vibrante salsa de tomates maduros, pimientos, cebolla y una cuidada mezcla de especias cálidas que le otorgan su profundo sabor característico. Para acompañar y equilibrar la intensidad del guiso, se sirve con una nutritiva guarnición de arroz blanco suelto mezclado con quinua, aportando textura y haciendo de este un almuerzo sumamente completo, energético y saciante. Alérgenos: Soya. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "viernes",
  },

  /* ── ENSALADAS ── */

  // LUNES: feriado por las fiestas de Quito (sin platos)

  // MARTES
  {
    id: "mar-e1",
    name: "Ensalada de lechuga romana y chochos",
    image: "/images/Fotos-menu/Ensalada de lechuga romana y chochos.webp",
    calories: 85,
    macros: { protein: 7, carbs: 9, fat: 2 },
    allergens: ["Chochos"],
    ingredients: "Este plato está hecho con: Una ensalada fresca, nutritiva y con un toque andino muy especial. Su base consiste en una crujiente y generosa cama de lechuga romana, seleccionada por sus hojas tersas y su textura firme. Se complementa con vibrantes tiras de pimiento rojo fresco, que aportan un toque dulce y crujiente, y se enriquece con un toque ligero de chochos (altramuces), una leguminosa tradicional sumamente nutritiva y rica en proteínas (fuente de chochos). Una opción ligera, colorida y llena de vitalidad para acompañar cualquier platillo. Alérgenos: Chochos. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "martes",
  },
  {
    id: "mar-e2",
    name: "Ensalada crujiente de espinaca y brócoli",
    image: "/images/Fotos-menu/Ensalada crujiente de espinaca y brócoli.webp",
    calories: 40,
    macros: { protein: 3, carbs: 6, fat: 0 },
    allergens: [],
    ingredients: "Este plato está hecho con: Una ensalada fresca, nutritiva y llena de textura. Su base está compuesta por una tierna y saludable cama de hojas de espinaca fresca, seleccionadas por su suavidad y gran perfil nutricional. Se complementa con pequeños arbolitos de brócoli crujientes, cocinados al punto exacto para conservar todo su color verde vibrante y sus propiedades, junto a una delicada cebolla perla cortada en pluma, que aporta un toque fresco y sutilmente aromático que equilibra perfectamente el conjunto. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "martes",
  },
  // MIÉRCOLES
  {
    id: "mie-e1",
    name: "Ensalada de lechuga de seda con zuquini y zanahoria",
    image: "/images/Fotos-menu/Ensalada de lechuga de seda con zuquini y zanahoria.webp",
    calories: 42,
    macros: { protein: 2, carbs: 6, fat: 0 },
    allergens: [],
    ingredients: "Este plato está hecho con: Una ensalada fresca, ligera y con un toque cálido muy original. Su base consiste en una delicada y suave cama de lechuga de seda, seleccionada por la textura tersa y tierna de sus hojas. Se complementa con tiernos cubitos de zuquini pasados a la plancha, que aportan una textura suave y un sutil toque asado, junto a finos bastones de zanahoria fresca que añaden un atractivo contraste crujiente y colorido, logrando una combinación equilibrada, saludable y muy apetitosa. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "miercoles",
  },
  {
    id: "mie-e2",
    name: "Ensalada de lechuga morada y choclo tierno",
    image: "/images/Fotos-menu/Ensalada de lechuga morada y choclo tierno.webp",
    calories: 80,
    macros: { protein: 3, carbs: 16, fat: 0 },
    allergens: [],
    ingredients: "Este plato está hecho con: Una ensalada colorida, fresca y con un toque tradicional muy especial. Su base se compone de una crujiente y vistosa cama de lechuga morada, seleccionada por sus hojas tersas y su atractivo color. Se complementa con dulce choclo tierno desgranado, que aporta una textura jugosa y un reconfortante toque de dulzor natural, junto a un delicado rábano rallado que añade un contraste crujiente y un perfil ligeramente picante, logrando un equilibrio perfecto, vibrante y muy apetitoso. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "miercoles",
  },
  // JUEVES
  {
    id: "jue-e1",
    name: "Ensalada crujiente de lechuga crespa y col morada",
    image: "/images/Fotos-menu/Ensalada crujiente de lechuga crespa y col morada.webp",
    calories: 36,
    macros: { protein: 2, carbs: 6, fat: 0 },
    allergens: [],
    ingredients: "Este plato está hecho con: Una ensalada vibrante, colorida y sumamente crujiente. Su base consiste en una generosa y fresca cama de lechuga crespa verde, seleccionada por sus hojas tersas. Se complementa con una fina selección de col morada picada, que aporta un atractivo contraste de color y una textura firme, junto a frescos cubitos de pepino que suman una gran jugosidad y ligereza, logrando una combinación refrescante, equilibrada y muy apetitosa. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "jueves",
  },
  {
    id: "jue-e2",
    name: "Ensalada fresca de espinaca y arvejas tiernas",
    image: "/images/Fotos-menu/Ensalada fresca de espinaca y arvejas tiernas.webp",
    calories: 68,
    macros: { protein: 4, carbs: 12, fat: 0 },
    allergens: [],
    ingredients: "Este plato está hecho con: Una ensalada fresca, nutritiva y llena de color. Su base está compuesta por una tierna y saludable cama de hojas de espinaca fresca, seleccionadas por su suavidad y gran perfil nutricional. Se complementa con dulces arvejas tiernas cocidas al punto exacto, que aportan una textura suave y reconfortante, y finas julianas de cebolla paiteña que suman un toque crujiente, vibrante y con un característico matiz fresco que equilibra perfectamente el conjunto. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "jueves",
  },
  // VIERNES
  {
    id: "vie-e1",
    name: "Ensalada de lechuga romana con vainitas y garbanzos",
    image: "/images/Fotos-menu/Ensalada de lechuga romana con vainitas y garbanzos.webp",
    calories: 85,
    macros: { protein: 5, carbs: 14, fat: 1 },
    allergens: [],
    ingredients: "Este plato está hecho con: Una ensalada nutritiva, equilibrada y con texturas muy interesantes. Su base consiste en una crujiente y generosa cama de lechuga romana, seleccionada por sus hojas tersas y su firmeza característica. Se complementa con tiernas vainitas salteadas, que aportan un toque cálido y un sabor ligeramente tostado, y se enriquece con una porción de garbanzos que suman una agradable textura y un gran aporte de saciedad, logrando una combinación reconfortante, original y muy completa. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "viernes",
  },
  {
    id: "vie-e2",
    name: "Ensalada fresca de espinaca, pimiento y zanahoria",
    image: "/images/Fotos-menu/Ensalada fresca de espinaca, pimiento y zanahoria.webp",
    calories: 38,
    macros: { protein: 2, carbs: 6, fat: 0 },
    allergens: [],
    ingredients: "Este plato está hecho con: Una ensalada ligera, colorida y llena de vitalidad. Su base se compone de una tierna y nutritiva cama de hojas de espinaca fresca, seleccionadas por su suavidad y gran perfil nutricional. Se complementa con coloridos dados de pimiento que aportan un toque dulce y crujiente, junto a una dulce zanahoria recién rallada que suma una textura fresca y un atractivo contraste visual, logrando una combinación perfectamente equilibrada y saludable. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "viernes",
  },

  /* ── POSTRES (toda la semana) ── */
  {
    id: "pos-1",
    name: "Torta de Zanahoria",
    image: "/images/Fotos-menu/Torta de Zanahoria.webp",
    calories: 280,
    macros: { protein: 4, carbs: 32, fat: 9 },
    allergens: ["Gluten", "Huevo", "Lácteos"],
    ingredients: "Este plato está hecho con: Rebanada de torta de zanahoria (carrot cake) de miga esponjosa y húmeda, elaborada con abundante zanahoria rallada fresca y una mezcla de especias cálidas (como canela). La masa base se prepara con harina de trigo (que aporta gluten), huevos frescos y aceite o mantequilla. Está cubierta por una generosa capa de frosting o glaseado cremoso de queso (elaborado con queso crema, mantequilla y azúcar, que aporta los lácteos). Alérgenos: Gluten, huevo y lácteos. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "postre", day: null,
  },
  {
    id: "pos-2",
    name: "Brownie Moccachino",
    image: "/images/Fotos-menu/Brownie Moccachino.webp",
    calories: 360,
    macros: { protein: 4, carbs: 46, fat: 19 },
    allergens: ["Gluten", "Huevo", "Lácteos", "Soya", "Maní"],
    ingredients: "Este plato está hecho con: Una versión sofisticada e intensa del brownie clásico que fusiona el profundo sabor del chocolate con el aroma del café espresso (moccachino) y maní. Su masa densa y húmeda se elabora con harina de trigo (fuente de gluten), huevos y mantequilla (lácteos). El chocolate utilizado para la base contiene lecitina de soja como emulsionante, y la receta incorpora café real, lo que añade su característico sabor y contenido de cafeína. Alérgenos: Gluten, huevo, lácteos, soya y maní. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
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
