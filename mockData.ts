// app/constants/mockData.ts
// Mock data per testing locale senza backend

export const mockUser = {
  id: 'demo-user-id',
  email: 'demo@example.com',
  display_name: 'Marco',
  avatar_url: null,
  dietary_preferences: ['vegetariano'],
  allergies: ['lattosio'],
  health_goals: {
    calories: 2000,
    protein: 150,
    carbs: 200,
    fat: 70,
  },
};

export const mockFamilyGroup = {
  id: 'demo-group-id',
  name: 'Famiglia Rossi',
  created_by: 'demo-user-id',
  members: [
    { user_id: 'demo-user-id', role: 'admin', display_name: 'Marco' },
    { user_id: 'user-2', role: 'member', display_name: 'Sara' },
    { user_id: 'user-3', role: 'member', display_name: 'Luca' },
  ],
};

export const mockPantryItems = [
  {
    id: '1',
    group_id: 'demo-group-id',
    name: 'Pomodori',
    category: 'verdura-frutta',
    quantity: 5,
    unit: 'pz',
    expiry_date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), // Tra 2 giorni
    barcode: null,
    image_url: null,
    nutritional_info: { calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2 },
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    group_id: 'demo-group-id',
    name: 'Petto di pollo',
    category: 'carne-pesce',
    quantity: 500,
    unit: 'g',
    expiry_date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(), // Domani!
    barcode: '8001234567890',
    image_url: null,
    nutritional_info: { calories: 165, protein: 31, carbs: 0, fat: 3.6 },
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    group_id: 'demo-group-id',
    name: 'Pasta integrale',
    category: 'cereali-legumi',
    quantity: 1,
    unit: 'kg',
    expiry_date: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(), // Tra 1 anno
    barcode: null,
    image_url: null,
    nutritional_info: { calories: 348, protein: 12, carbs: 70, fat: 2.5 },
    created_at: new Date().toISOString(),
  },
  {
    id: '4',
    group_id: 'demo-group-id',
    name: 'Latte',
    category: 'latticini-uova',
    quantity: 1,
    unit: 'l',
    expiry_date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    barcode: null,
    image_url: null,
    nutritional_info: { calories: 42, protein: 3.4, carbs: 5, fat: 1 },
    created_at: new Date().toISOString(),
  },
  {
    id: '5',
    group_id: 'demo-group-id',
    name: 'Olio extravergine',
    category: 'condimenti-spezie',
    quantity: 750,
    unit: 'ml',
    expiry_date: null,
    barcode: null,
    image_url: null,
    nutritional_info: { calories: 884, protein: 0, carbs: 0, fat: 100 },
    created_at: new Date().toISOString(),
  },
  {
    id: '6',
    group_id: 'demo-group-id',
    name: 'Mele',
    category: 'verdura-frutta',
    quantity: 6,
    unit: 'pz',
    expiry_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    barcode: null,
    image_url: null,
    nutritional_info: { calories: 52, protein: 0.3, carbs: 14, fat: 0.2 },
    created_at: new Date().toISOString(),
  },
  {
    id: '7',
    group_id: 'demo-group-id',
    name: 'Uova',
    category: 'latticini-uova',
    quantity: 6,
    unit: 'pz',
    expiry_date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    barcode: null,
    image_url: null,
    nutritional_info: { calories: 155, protein: 13, carbs: 1.1, fat: 11 },
    created_at: new Date().toISOString(),
  },
];

export const mockShoppingItems = [
  {
    id: 's1',
    list_id: 'default-list',
    name: 'Pane integrale',
    category: 'cereali-legumi',
    quantity: 2,
    unit: 'pz',
    is_checked: false,
    priority: 1,
    notes: 'Preferibilmente biologico',
    filters: ['biologico', 'locale'],
    created_at: new Date().toISOString(),
  },
  {
    id: 's2',
    list_id: 'default-list',
    name: 'Zucchine',
    category: 'verdura-frutta',
    quantity: 3,
    unit: 'pz',
    is_checked: false,
    priority: 0,
    notes: null,
    filters: [],
    created_at: new Date().toISOString(),
  },
  {
    id: 's3',
    list_id: 'default-list',
    name: 'Yogurt greco',
    category: 'latticini-uova',
    quantity: 4,
    unit: 'pz',
    is_checked: true,
    priority: 0,
    notes: null,
    filters: [],
    checked_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
  },
  {
    id: 's4',
    list_id: 'default-list',
    name: 'Salmone fresco',
    category: 'carne-pesce',
    quantity: 400,
    unit: 'g',
    is_checked: false,
    priority: 2,
    notes: 'Per cena di sabato',
    filters: [],
    created_at: new Date().toISOString(),
  },
];

export const mockRecipes = [
  {
    id: 'r1',
    title: 'Pasta al pomodoro fresco',
    description: 'Un classico della cucina italiana, semplice e genuino',
    image_url: null,
    prep_time: 10,
    cook_time: 15,
    servings: 4,
    difficulty: 'facile',
    category: 'pranzo',
    cuisine_type: 'italiana',
    ingredients: [
      { name: 'Pasta', quantity: 400, unit: 'g' },
      { name: 'Pomodori freschi', quantity: 500, unit: 'g' },
      { name: 'Basilico', quantity: 10, unit: 'foglie' },
      { name: 'Aglio', quantity: 2, unit: 'spicchi' },
      { name: 'Olio EVO', quantity: 50, unit: 'ml' },
      { name: 'Sale', quantity: 1, unit: 'q.b.' },
    ],
    steps: [
      { order: 1, description: 'Metti a bollire acqua salata per la pasta' },
      { order: 2, description: 'Taglia i pomodori a dadini e il basilico a striscioline' },
      { order: 3, description: 'Cuoci la pasta secondo le istruzioni', timer_minutes: 10 },
      { order: 4, description: 'In una padella, soffriggi l\'aglio in olio', timer_minutes: 2 },
      { order: 5, description: 'Aggiungi i pomodori e il basilico, cuoci 5 minuti', timer_minutes: 5 },
      { order: 6, description: 'Scola la pasta e mantecala con il sugo' },
    ],
    nutritional_info: {
      calories: 420,
      protein: 12,
      carbs: 75,
      fat: 8,
      fiber: 4,
    },
    tags: ['veloce', 'vegetariano', 'italiano'],
    seasonal_months: [5, 6, 7, 8, 9], // Maggio-Settembre
    is_ai_generated: false,
    is_public: true,
    times_cooked: 5,
    is_favorite: true,
  },
  {
    id: 'r2',
    title: 'Pollo al forno con patate',
    description: 'Secondo piatto completo, perfetto per tutta la famiglia',
    image_url: null,
    prep_time: 15,
    cook_time: 50,
    servings: 4,
    difficulty: 'media',
    category: 'cena',
    cuisine_type: 'italiana',
    ingredients: [
      { name: 'Petto di pollo', quantity: 600, unit: 'g' },
      { name: 'Patate', quantity: 800, unit: 'g' },
      { name: 'Rosmarino', quantity: 2, unit: 'rametti' },
      { name: 'Olio EVO', quantity: 60, unit: 'ml' },
      { name: 'Sale e pepe', quantity: 1, unit: 'q.b.' },
    ],
    steps: [
      { order: 1, description: 'Preriscalda il forno a 200°C' },
      { order: 2, description: 'Taglia le patate a spicchi e il pollo a pezzi' },
      { order: 3, description: 'Condisci tutto con olio, sale, pepe e rosmarino' },
      { order: 4, description: 'Disponi in teglia e inforna', timer_minutes: 50 },
      { order: 5, description: 'Mescola a metà cottura per doratura uniforme' },
    ],
    nutritional_info: {
      calories: 380,
      protein: 35,
      carbs: 30,
      fat: 12,
      fiber: 3,
    },
    tags: ['forno', 'proteico', 'famiglia'],
    seasonal_months: [1, 2, 3, 4, 5, 9, 10, 11, 12],
    is_ai_generated: false,
    is_public: true,
    times_cooked: 3,
    is_favorite: false,
  },
  {
    id: 'r3',
    title: 'Pancakes proteici',
    description: 'Colazione energetica e nutriente per iniziare la giornata',
    image_url: null,
    prep_time: 5,
    cook_time: 10,
    servings: 2,
    difficulty: 'facile',
    category: 'colazione',
    cuisine_type: 'americana',
    ingredients: [
      { name: 'Uova', quantity: 2, unit: 'pz' },
      { name: 'Farina d\'avena', quantity: 80, unit: 'g' },
      { name: 'Banana', quantity: 1, unit: 'pz' },
      { name: 'Miele', quantity: 15, unit: 'ml' },
      { name: 'Latte', quantity: 100, unit: 'ml' },
    ],
    steps: [
      { order: 1, description: 'Frulla tutti gli ingredienti fino a ottenere un composto liscio' },
      { order: 2, description: 'Scalda una padella antiaderente a fuoco medio' },
      { order: 3, description: 'Versa un mestolo di impasto per pancake', timer_minutes: 2 },
      { order: 4, description: 'Quando compaiono bolle, gira il pancake', timer_minutes: 2 },
      { order: 5, description: 'Ripeti per tutti i pancakes' },
      { order: 6, description: 'Servi con frutta fresca e miele' },
    ],
    nutritional_info: {
      calories: 320,
      protein: 18,
      carbs: 45,
      fat: 8,
      fiber: 5,
    },
    tags: ['colazione', 'proteico', 'veloce', 'sano'],
    seasonal_months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    is_ai_generated: false,
    is_public: true,
    times_cooked: 8,
    is_favorite: true,
  },
];

export const mockCookingSessions = [
  {
    id: 'cs1',
    user_id: 'demo-user-id',
    recipe_id: 'r1',
    started_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    completed_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 30 * 60 * 1000).toISOString(),
    rating: 5,
    feedback: 'Ottima, molto fresca!',
    waste_reduced: true,
  },
  {
    id: 'cs2',
    user_id: 'demo-user-id',
    recipe_id: 'r3',
    started_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    completed_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 + 15 * 60 * 1000).toISOString(),
    rating: 4,
    feedback: 'Buoni ma un po\' dolci',
    waste_reduced: false,
  },
];

export const mockNotifications = [
  {
    id: 'n1',
    user_id: 'demo-user-id',
    type: 'expiry',
    title: '⚠️ Prodotto in scadenza',
    body: 'Il pollo scade domani! Trova una ricetta per usarlo.',
    data: { item_id: '2' },
    is_read: false,
    created_at: new Date().toISOString(),
  },
  {
    id: 'n2',
    user_id: 'demo-user-id',
    type: 'recipe_suggestion',
    title: '🍝 Nuova ricetta suggerita',
    body: 'Abbiamo trovato una ricetta perfetta con i tuoi ingredienti!',
    data: { recipe_id: 'r1' },
    is_read: true,
    created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
];

// Helper function per simulare delay API
export const mockDelay = (ms: number = 500) =>
  new Promise((resolve) => setTimeout(resolve, ms));

// Mock API calls
export const mockAPI = {
  // Pantry
  getPantryItems: async (groupId: string) => {
    await mockDelay();
    return mockPantryItems.filter((item) => item.group_id === groupId);
  },

  addPantryItem: async (item: any) => {
    await mockDelay();
    return { ...item, id: `item-${Date.now()}` };
  },

  // Shopping
  getShoppingItems: async (listId: string) => {
    await mockDelay();
    return mockShoppingItems.filter((item) => item.list_id === listId);
  },

  toggleShoppingItem: async (itemId: string) => {
    await mockDelay();
    const item = mockShoppingItems.find((i) => i.id === itemId);
    if (item) {
      item.is_checked = !item.is_checked;
      item.checked_at = item.is_checked ? new Date().toISOString() : null;
    }
    return item;
  },

  // Recipes
  getRecipes: async () => {
    await mockDelay();
    return mockRecipes;
  },

  getRecipeById: async (id: string) => {
    await mockDelay();
    return mockRecipes.find((r) => r.id === id);
  },

  // History
  getCookingSessions: async (userId: string) => {
    await mockDelay();
    return mockCookingSessions.filter((s) => s.user_id === userId);
  },
};
