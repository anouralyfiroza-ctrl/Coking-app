import { Recipe } from './types';

export const recipes: Recipe[] = [
  {
    id: '1',
    title: 'Boeuf Bourguignon',
    description: 'Un classique de la gastronomie française, mijoté lentement au vin rouge avec des champignons et des petits oignons.',
    prepTime: '30 min',
    cookTime: '3 h',
    servings: 4,
    difficulty: 'Moyen',
    imageUrl: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&q=80&w=800',
    ingredients: [
      { name: 'Viande de boeuf (paleron)', amount: '800 g' },
      { name: 'Vin rouge corsé', amount: '75 cl' },
      { name: 'Lardons fumés', amount: '150 g' },
      { name: 'Champignons de Paris', amount: '250 g' },
      { name: 'Oignons grelots', amount: '15' },
      { name: 'Carottes', amount: '3' },
      { name: 'Bouquet garni', amount: '1' },
      { name: 'Beurre', amount: '30 g' },
    ],
    instructions: [
      "Coupez la viande en cubes de 4 cm environ.",
      "Faites rissoler les morceaux de viande dans une cocotte avec un peu d'huile et de beurre. Retirez-les une fois dorés.",
      "Dans la même cocotte, faites revenir les carottes en rondelles et les lardons.",
      "Remettez la viande, saupoudrez de farine, mélangez.",
      "Mouillez avec le vin rouge, ajoutez le bouquet garni, salez, poivrez.",
      "Couvrez et laissez mijoter à feu très doux pendant 3 heures.",
      "Pendant ce temps, faites revenir les champignons coupés et les petits oignons, ajoutez-les 30 minutes avant la fin de la cuisson."
    ]
  },
  {
    id: '2',
    title: 'Gratin Dauphinois',
    description: "Le véritable gratin dauphinois crémeux, sans fromage, avec une pointe d'ail et de la noix de muscade.",
    prepTime: '20 min',
    cookTime: '1 h',
    servings: 6,
    difficulty: 'Facile',
    imageUrl: 'https://images.unsplash.com/photo-1628198751522-861c8f1067e5?auto=format&fit=crop&q=80&w=800',
    ingredients: [
      { name: 'Pommes de terre à chair fondante', amount: '1.5 kg' },
      { name: 'Lait entier', amount: '50 cl' },
      { name: 'Crème liquide entière', amount: '50 cl' },
      { name: "Gousse d'ail", amount: '1' },
      { name: 'Noix de muscade', amount: '1 pincée' },
      { name: 'Beurre', amount: '20 g' },
      { name: 'Sel et poivre', amount: 'à votre goût' },
    ],
    instructions: [
      "Épluchez les pommes de terre et coupez-les en rondelles régulières de 3 mm d'épaisseur. Ne les lavez pas après les avoir coupées.",
      "Frottez le fond et les bords de votre plat à gratin avec la gousse d'ail coupée en deux, puis beurrez-le généreusement.",
      "Disposez les rondelles de pommes de terre en couches superposées dans le plat.",
      "Dans une casserole, portez à ébullition le lait avec la crème, l'ail écrasé, le sel, le poivre et la muscade.",
      "Versez le mélange bouillant sur les pommes de terre.",
      "Enfournez à 150°C (thermostat 5) pendant environ 1 heure. Le dessus doit être bien doré."
    ]
  },
  {
    id: '3',
    title: 'Tarte au Citron Meringuée',
    description: "L'équilibre parfait entre l'acidité de la crème au citron et la douceur de la meringue italienne.",
    prepTime: '40 min',
    cookTime: '30 min',
    servings: 8,
    difficulty: 'Difficile',
    imageUrl: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&q=80&w=800',
    ingredients: [
      { name: 'Pâte sablée', amount: '1 rouleau' },
      { name: 'Citrons (jus et zeste)', amount: '4' },
      { name: 'Oeufs (pour la crème)', amount: '4' },
      { name: 'Sucre en poudre (pour la crème)', amount: '150 g' },
      { name: 'Beurre (pour la crème)', amount: '100 g' },
      { name: "Blancs d'oeufs (pour la meringue)", amount: '3' },
      { name: 'Sucre en poudre (pour la meringue)', amount: '150 g' },
    ],
    instructions: [
      "Cuisez le fond de tarte à blanc à 180°C pendant 20 minutes.",
      "Préparez la crème : fouettez les oeufs avec le sucre. Ajoutez le jus des citrons et leurs zestes.",
      "Faites épaissir le mélange au bain-marie sans cesser de remuer.",
      "Hors du feu, incorporez le beurre coupé en petits morceaux. Versez sur le fond de tarte cuit. Laissez refroidir.",
      "Préparez la meringue : montez les blancs en neige ferme. Ajoutez le sucre petit à petit tout en fouettant, jusqu'à obtenir une meringue brillante.",
      "Pochez la meringue sur la tarte au citron refroidie.",
      "Dorez la meringue à l'aide d'un chalumeau de cuisine ou quelques minutes sous le gril du four."
    ]
  }
];
