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
    name: "Pollo parmesano crocante con arroz",
    image: "/images/Fotos-menu/Pollo parmesano crocante con arroz.webp",
    calories: 592,
    macros: { protein: 39, carbs: 67, fat: 17 },
    allergens: ["Gluten", "Huevo", "Lácteos"],
    ingredients: "Este plato está hecho con: Filete de pechuga de pollo apanado con pan rallado y queso parmesano, horneado hasta quedar crocante, bañado en salsa de tomate casera (tomate riñón, pasta de tomate, ajo y orégano), arroz blanco graneado, aceite vegetal, sal y pimienta. Alérgenos: Gluten, huevo y lácteos. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "lunes",
  },
  {
    id: "lun-p2",
    name: "Chorizo cuencano con mote pillo",
    image: "/images/Fotos-menu/Chorizo cuencano con mote pillo.webp",
    calories: 524,
    macros: { protein: 29, carbs: 33, fat: 31 },
    allergens: ["Huevo", "Lácteos"],
    ingredients: "Este plato está hecho con: Chorizo cuencano asado a la plancha acompañado de mote pillo (mote cocido salteado con huevo, un toque de leche, cebolla blanca, achiote y culantro) y sal. Alérgenos: Huevo y lácteos. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "lunes",
  },
  {
    id: "lun-p3",
    name: "Arroz cremoso de verduras con queso",
    image: "/images/Fotos-menu/Arroz cremoso de verduras con queso.webp",
    calories: 534,
    macros: { protein: 20, carbs: 68, fat: 21 },
    allergens: ["Lácteos", "Leguminosas"],
    ingredients: "Este plato está hecho con: Arroz cocido en caldo de vegetales (cebolla y zanahoria) con leche, queso fresco y mantequilla, arvejas, choclo tierno, zanahoria, brócoli, pimiento y cebolla perla, aceite vegetal, sal y perejil. Alérgenos: Lácteos y leguminosas (arvejas). Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "lunes",
  },
  // MARTES
  {
    id: "mar-p1",
    name: "Pollo al ajillo con papas doradas y brócoli",
    image: "/images/Fotos-menu/Pollo al ajillo con papas doradas y brócoli.webp",
    calories: 415,
    macros: { protein: 33, carbs: 43, fat: 13 },
    allergens: [],
    ingredients: "Este plato está hecho con: Pechuga de pollo en trozos salteada al ajillo (ajo, aceite vegetal, perejil y unas gotas de limón), papas en cubos doradas al horno, brócoli al vapor, sal y pimienta. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "martes",
  },
  {
    id: "mar-p2",
    name: "Lomo fino de cerdo en salsa de mora con quinoa",
    image: "/images/Fotos-menu/Lomo fino de cerdo en salsa de mora con quinoa.webp",
    calories: 466,
    macros: { protein: 35, carbs: 50, fat: 15 },
    allergens: [],
    ingredients: "Este plato está hecho con: Medallones de lomo fino de cerdo sellados a la plancha y bañados en salsa de mora (mora, cebolla perla, ajo, una pizca de azúcar morena y maicena), quinoa graneada y vegetales salteados (zanahoria, vainitas y brócoli), aceite vegetal, sal y pimienta. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "martes",
  },
  {
    id: "mar-p3",
    name: "Tofu en salsa agridulce con arroz y vegetales",
    image: "/images/Fotos-menu/Tofu en salsa agridulce con arroz y vegetales.webp",
    calories: 548,
    macros: { protein: 26, carbs: 69, fat: 20 },
    allergens: ["Soya"],
    ingredients: "Este plato está hecho con: Dados de tofu dorados a la plancha en salsa agridulce casera (piña, pasta de tomate, jugo de limón, una pizca de azúcar morena, ajo y maicena) con pimiento, cebolla perla y zanahoria salteados, arroz blanco graneado, aceite vegetal y sal. Alérgenos: Soya. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "martes",
  },
  // MIÉRCOLES
  {
    id: "mie-p1",
    name: "Fajitas de pollo con tortillas de verde",
    image: "/images/Fotos-menu/Fajitas de pollo con tortillas de verde.webp",
    calories: 516,
    macros: { protein: 31, carbs: 71, fat: 14 },
    allergens: [],
    ingredients: "Este plato está hecho con: Tiras de pechuga de pollo salteadas con pimientos, cebolla perla, ajo, comino, páprika y limón, acompañadas de tortillas de plátano verde doradas a la plancha, aceite vegetal, sal y culantro fresco. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "miercoles",
  },
  {
    id: "mie-p2",
    name: "Pastel de papa relleno de carne molida",
    image: "/images/Fotos-menu/Pastel de papa relleno de carne molida.webp",
    calories: 525,
    macros: { protein: 30, carbs: 52, fat: 22 },
    allergens: ["Lácteos", "Leguminosas"],
    ingredients: "Este plato está hecho con: Puré de papa con leche y mantequilla relleno de carne molida de res guisada con cebolla perla, pimiento, zanahoria, arvejas, pasta de tomate, ajo y comino, gratinado al horno con queso fresco rallado, aceite vegetal, sal y pimienta. Alérgenos: Lácteos y leguminosas (arvejas). Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "miercoles",
  },
  {
    id: "mie-p3",
    name: "Milanesa de berenjena gratinada con arroz y menestra",
    image: "/images/Fotos-menu/Milanesa de berenjena gratinada con arroz y menestra.webp",
    calories: 623,
    macros: { protein: 27, carbs: 84, fat: 21 },
    allergens: ["Gluten", "Huevo", "Lácteos", "Leguminosas"],
    ingredients: "Este plato está hecho con: Rodajas de berenjena apanadas (harina de trigo, huevo y pan rallado) y horneadas, cubiertas con salsa de tomate casera y queso fresco gratinado, acompañadas de arroz blanco y menestra de lenteja (cebolla perla, pimiento y culantro), aceite vegetal, sal y orégano. Alérgenos: Gluten, huevo, lácteos y leguminosas (lenteja). Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "miercoles",
  },
  // JUEVES
  {
    id: "jue-p1",
    name: "Pollo en salsa de champiñones con arroz",
    image: "/images/Fotos-menu/Pollo en salsa de champiñones con arroz.webp",
    calories: 513,
    macros: { protein: 35, carbs: 57, fat: 15 },
    allergens: ["Lácteos"],
    ingredients: "Este plato está hecho con: Pechuga de pollo en tiras salteada en salsa de champiñones (champiñones, cebolla perla, ajo, leche, un toque de mantequilla y maicena), arroz blanco graneado, vegetales salteados (zanahoria y zuquini), aceite vegetal, sal, pimienta y perejil fresco. Alérgenos: Lácteos. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "jueves",
  },
  {
    id: "jue-p2",
    name: "Chuleta de cerdo al horno con hierbas y yuca al perejil",
    image: "/images/Fotos-menu/Chuleta de cerdo al horno con hierbas y yuca al perejil.webp",
    calories: 551,
    macros: { protein: 30, carbs: 59, fat: 22 },
    allergens: [],
    ingredients: "Este plato está hecho con: Chuleta de cerdo marinada con ajo, limón, romero y orégano, asada al horno, yuca cocida salteada con perejil, vegetales salteados (zanahoria y vainitas), aceite vegetal, sal y pimienta. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "jueves",
  },
  {
    id: "jue-p3",
    name: "Guiso de garbanzos con espinaca, queso fresco y arroz",
    image: "/images/Fotos-menu/Guiso de garbanzos con espinaca, queso fresco y arroz.webp",
    calories: 590,
    macros: { protein: 27, carbs: 81, fat: 19 },
    allergens: ["Lácteos", "Leguminosas"],
    ingredients: "Este plato está hecho con: Garbanzos guisados con espinaca, cebolla perla, tomate riñón, ajo, comino y achiote, terminados con queso fresco en cubos, arroz blanco graneado, aceite vegetal, sal y culantro fresco. Alérgenos: Lácteos y leguminosas (garbanzo). Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "jueves",
  },
  // VIERNES
  {
    id: "vie-p1",
    name: "Pollo en salsa brava con puré de papa, picante",
    image: "/images/Fotos-menu/Pollo en salsa brava con puré de papa.webp",
    calories: 456,
    macros: { protein: 33, carbs: 46, fat: 16 },
    allergens: ["Gluten", "Lácteos", "Picante"],
    ingredients: "Este plato está hecho con: Pechuga de pollo a la plancha bañada en salsa brava (tomate riñón, pasta de tomate, cebolla perla, ajo, pimentón, ají y un toque de harina), puré de papa con leche y mantequilla, aceite vegetal, sal y pimienta. Picante. Alérgenos: Gluten y lácteos. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "viernes",
  },
  {
    id: "vie-p2",
    name: "Arroz meloso de carne de res",
    image: "/images/Fotos-menu/Arroz meloso de carne de res.webp",
    calories: 526,
    macros: { protein: 31, carbs: 65, fat: 15 },
    allergens: ["Leguminosas"],
    ingredients: "Este plato está hecho con: Carne de res para guiso cocinada lentamente con arroz meloso en caldo de res, cebolla perla, pimiento, zanahoria, arvejas, tomate riñón, pasta de tomate, ajo, achiote y comino, aceite vegetal, sal y culantro fresco. Alérgenos: Leguminosas (arvejas). Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "viernes",
  },
  {
    id: "vie-p3",
    name: "Pimientos rellenos de carve gratinados con papas al horno",
    image: "/images/Fotos-menu/Pimientos rellenos de carve gratinados con papas al horno.webp",
    calories: 555,
    macros: { protein: 33, carbs: 68, fat: 18 },
    allergens: ["Soya", "Lácteos"],
    ingredients: "Este plato está hecho con: Pimientos rellenos de carve (carne de soya) guisado con cebolla perla, tomate riñón, zanahoria, pasta de tomate, ajo y comino, mezclado con arroz y gratinados con queso fresco, acompañados de papas al horno con orégano, aceite vegetal y sal. Alérgenos: Soya y lácteos. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "principal", day: "viernes",
  },

  /* ── ENSALADAS ── */

  // LUNES
  {
    id: "lun-e1",
    name: "Ensalada de coliflor, zanahoria y perejil",
    image: "/images/Fotos-menu/Ensalada de coliflor, zanahoria y perejil.webp",
    calories: 34,
    macros: { protein: 2, carbs: 7, fat: 0 },
    allergens: [],
    ingredients: "Este plato está hecho con: Floretes de coliflor blanqueada, zanahoria en bastones finos, perejil picado y unas gotas de limón. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "lunes",
  },
  {
    id: "lun-e2",
    name: "Ensalada de lechuga morada, pepino y fréjol rojo",
    image: "/images/Fotos-menu/Ensalada de lechuga morada, pepino y fréjol rojo.webp",
    calories: 61,
    macros: { protein: 4, carbs: 11, fat: 0 },
    allergens: ["Leguminosas"],
    ingredients: "Este plato está hecho con: Base de lechuga morada, pepino en cubos, fréjol rojo cocido, culantro y unas gotas de limón. Alérgenos: Leguminosas. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "lunes",
  },
  // MARTES
  {
    id: "mar-e1",
    name: "Ensalada de vainitas, tomate y cebolla perla",
    image: "/images/Fotos-menu/Ensalada de vainitas, tomate y cebolla perla.webp",
    calories: 33,
    macros: { protein: 2, carbs: 7, fat: 0 },
    allergens: [],
    ingredients: "Este plato está hecho con: Vainitas tiernas blanqueadas, tomate riñón en cubos, cebolla perla en corte pluma y culantro. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "martes",
  },
  {
    id: "mar-e2",
    name: "Ensalada de espinaca, manzana verde y pimiento amarillo",
    image: "/images/Fotos-menu/Ensalada de espinaca, manzana verde y pimiento amarillo.webp",
    calories: 42,
    macros: { protein: 2, carbs: 9, fat: 0 },
    allergens: [],
    ingredients: "Este plato está hecho con: Cama de hojas de espinaca, manzana verde en láminas, tiras de pimiento amarillo y unas gotas de limón. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "martes",
  },
  // MIÉRCOLES
  {
    id: "mie-e1",
    name: "Ensalada de choclo, pimiento rojo y lechuga morada",
    image: "/images/Fotos-menu/Ensalada de choclo, pimiento rojo y lechuga morada.webp",
    calories: 60,
    macros: { protein: 3, carbs: 14, fat: 1 },
    allergens: [],
    ingredients: "Este plato está hecho con: Base de lechuga morada, choclo tierno desgranado y cocido, pimiento rojo en cubos, culantro y limón. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "miercoles",
  },
  {
    id: "mie-e2",
    name: "Ensalada de lechuga crespa, zuquini y tomate cherry",
    image: "/images/Fotos-menu/Ensalada de lechuga crespa, zuquini y tomate cherry.webp",
    calories: 20,
    macros: { protein: 1, carbs: 4, fat: 0 },
    allergens: [],
    ingredients: "Este plato está hecho con: Base de lechuga crespa, zuquini en bastones finos y tomate cherry en mitades. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "miercoles",
  },
  // JUEVES
  {
    id: "jue-e1",
    name: "Ensalada de col con piña y zanahoria",
    image: "/images/Fotos-menu/Ensalada de col con piña y zanahoria.webp",
    calories: 42,
    macros: { protein: 1, carbs: 10, fat: 0 },
    allergens: [],
    ingredients: "Este plato está hecho con: Col blanca picada finamente, piña en cubos pequeños, zanahoria rallada, perejil y unas gotas de limón. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "jueves",
  },
  {
    id: "jue-e2",
    name: "Ensalada de lechuga romana, pepino y rábano",
    image: "/images/Fotos-menu/Ensalada de lechuga romana, pepino y rábano.webp",
    calories: 19,
    macros: { protein: 1, carbs: 4, fat: 0 },
    allergens: [],
    ingredients: "Este plato está hecho con: Base de lechuga romana, pepino en medias lunas y rábano en láminas finas. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "jueves",
  },
  // VIERNES
  {
    id: "vie-e1",
    name: "Ensalada de tomate, pepino y habas tiernas",
    image: "/images/Fotos-menu/Ensalada de tomate, pepino y habas tiernas.webp",
    calories: 38,
    macros: { protein: 2, carbs: 7, fat: 0 },
    allergens: ["Leguminosas"],
    ingredients: "Este plato está hecho con: Tomate riñón y pepino en cubos con habas tiernas cocidas, orégano y unas gotas de limón. Alérgenos: Leguminosas. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "viernes",
  },
  {
    id: "vie-e2",
    name: "Ensalada mixta de lechugas con tomate y cebolla curtida",
    image: "/images/Fotos-menu/Ensalada mixta de lechugas con tomate y cebolla curtida.webp",
    calories: 23,
    macros: { protein: 1, carbs: 5, fat: 0 },
    allergens: [],
    ingredients: "Este plato está hecho con: Mezcla de lechuga crespa y morada, tomate riñón en cubos y cebolla perla curtida en limón. Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "ensalada", day: "viernes",
  },

  /* ── POSTRES (toda la semana) ── */

  {
    id: "pos-1",
    name: "Galletas de avena con pasas y canela",
    image: "/images/Fotos-menu/Galletas de avena con pasas y canela.webp",
    calories: 262,
    macros: { protein: 6, carbs: 40, fat: 9 },
    allergens: ["Gluten", "Huevo", "Lácteos"],
    ingredients: "Este plato está hecho con: Galletas horneadas de avena en hojuelas y harina de trigo, con mantequilla, azúcar morena, huevo, pasas, canela, esencia de vainilla y una pizca de sal. Crocantes por fuera y suaves por dentro. Alérgenos: Gluten, huevo y lácteos. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "postre", day: null,
  },
  {
    id: "pos-2",
    name: "Biscotti de naranja y ajonjolí",
    image: "/images/Fotos-menu/Biscotti de naranja y ajonjolí.webp",
    calories: 209,
    macros: { protein: 5, carbs: 33, fat: 7 },
    allergens: ["Gluten", "Huevo", "Sésamo"],
    ingredients: "Este plato está hecho con: Biscotti horneados dos veces, hechos con harina de trigo, azúcar, huevo, ralladura de naranja, ajonjolí tostado, un toque de aceite vegetal, esencia de vainilla y una pizca de sal. Secos y crocantes. Alérgenos: Gluten, huevo y ajonjolí (sésamo). Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "postre", day: null,
  },
  {
    id: "pos-3",
    name: "Mix de Frutas Frescas (Del día)",
    image: "/images/Fotos-menu/Mix de Frutas Frescas (Del día).webp",
    calories: 59,
    macros: { protein: 1, carbs: 15, fat: 0 },
    allergens: [],
    ingredients: "Este plato está hecho con: Selección de fruta fresca del día según temporada, en cubos (puede incluir papaya, piña, sandía y melón). Alérgenos: Ninguno. Este plato puede contener otros alérgenos ya que, por el momento, todos los platos se elaboran artesanalmente en el mismo obrador.",
    category: "postre", day: null,
  },
];
