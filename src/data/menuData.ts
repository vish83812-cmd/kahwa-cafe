import { MenuItem } from '../types';

export const MENU_ITEMS: MenuItem[] = [
  // --- HOT DRINKS ---
  {
    id: 'hot-karak-chai',
    name: 'Authentic Karak Chai',
    category: 'hot-drinks',
    price: '$6.50',
    description: 'Traditional slow-simmered Middle Eastern black tea infused with evaporated milk, cardamom pods, and saffron threads.',
    isSignature: true,
    isPopular: true,
    dietaryTags: ['Middle Eastern Specialty', 'Gluten-Free'],
    flavorProfile: ['Cardamom', 'Creamy', 'Warm Spice'],
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hot-pistachio-latte',
    name: 'Pistachio Latte',
    category: 'hot-drinks',
    price: '$7.50',
    description: 'Double shot of artisan espresso combined with house-crafted roasted pistachio cream and silky steamed microfoam.',
    isSignature: true,
    isPopular: true,
    dietaryTags: ['Signature Item', 'Nutty'],
    flavorProfile: ['Pistachio', 'Rich Espresso', 'Silky'],
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hot-nutty-latte',
    name: 'Nutty Latte',
    category: 'hot-drinks',
    price: '$7.25',
    description: 'Specialty espresso blended with hazelnut-almond reduction, velvety steamed milk, and toasted hazelnut dust.',
    isSignature: true,
    dietaryTags: ['Signature Item', 'Nutty'],
    flavorProfile: ['Hazelnut', 'Roasted Almond', 'Balanced'],
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hot-spanish-latte',
    name: 'Spanish Latte',
    category: 'hot-drinks',
    price: '$6.95',
    description: 'Rich dark espresso sweetened with condensed milk and folded into texturized steamed milk.',
    isPopular: true,
    dietaryTags: ['Sweet & Creamy'],
    flavorProfile: ['Caramelized Milk', 'Dark Roast', 'Smooth'],
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hot-espresso',
    name: 'Espresso',
    category: 'hot-drinks',
    price: '$4.50',
    description: 'Concentrated double shot pulled from single-origin Arabica beans with a thick, golden crema.',
    dietaryTags: ['Vegan', 'Gluten-Free', 'Zero Sugar'],
    flavorProfile: ['Dark Chocolate', 'Citrus Zest', 'Crema'],
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hot-macchiato',
    name: 'Espresso Macchiato',
    category: 'hot-drinks',
    price: '$4.75',
    description: 'Double espresso marked with a dollop of velvety hot milk foam.',
    dietaryTags: ['Classic'],
    flavorProfile: ['Bold Espresso', 'Foam Touch'],
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hot-piccolo',
    name: 'Espresso Piccolo',
    category: 'hot-drinks',
    price: '$4.75',
    description: 'Single ristretto shot topped with warm silky steamed milk in a small demitasse.',
    dietaryTags: ['Classic'],
    flavorProfile: ['Intense', 'Creamy'],
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hot-cortado',
    name: 'Cortado',
    category: 'hot-drinks',
    price: '$5.00',
    description: 'Equal parts dark espresso and warm steamed milk to reduce acidity while maintaining bean clarity.',
    dietaryTags: ['Classic'],
    flavorProfile: ['Balanced', 'Smooth', 'Coffee Forward'],
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hot-americano',
    name: 'Americano',
    category: 'hot-drinks',
    price: '$5.25',
    description: 'Rich double espresso diluted with hot water for a smooth, deep coffee flavor.',
    dietaryTags: ['Vegan', 'Gluten-Free'],
    flavorProfile: ['Deep Bean', 'Clean Finish'],
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hot-flat-white',
    name: 'Flat White',
    category: 'hot-drinks',
    price: '$5.75',
    description: 'Double ristretto poured over microfoam steamed milk with a velvet mouthfeel.',
    dietaryTags: ['Classic'],
    flavorProfile: ['Silky', 'Nutty Espresso'],
    image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hot-cappuccino',
    name: 'Cappuccino',
    category: 'hot-drinks',
    price: '$5.75',
    description: 'Espresso balanced with equal parts steamed milk and light aerated milk foam, dusted with cocoa powder.',
    dietaryTags: ['Classic'],
    flavorProfile: ['Fluffy Foam', 'Cocoa', 'Rich Espresso'],
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hot-latte',
    name: 'Caffè Latte',
    category: 'hot-drinks',
    price: '$6.25',
    description: 'Smooth espresso layered with abundant steamed milk and a delicate top layer of latte art.',
    dietaryTags: ['Classic'],
    flavorProfile: ['Creamy', 'Mellow'],
    image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hot-mocha',
    name: 'Mocha w/D',
    category: 'hot-drinks',
    price: '$6.75',
    description: 'Rich dark Dutch cocoa paste melted into hot espresso and steamed milk, finished with whipped cream.',
    dietaryTags: ['Chocolate Lover'],
    flavorProfile: ['Dark Chocolate', 'Espresso', 'Indulgent'],
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hot-caramel-macchiato',
    name: 'Caramel Macchiato / Salted',
    category: 'hot-drinks',
    price: '$6.95',
    description: 'Freshly steamed milk with vanilla syrup, marked with espresso and drizzled with warm sea-salt caramel.',
    dietaryTags: ['Popular Sweet'],
    flavorProfile: ['Salted Caramel', 'Vanilla', 'Espresso'],
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hot-matcha',
    name: 'Ceremonial Japanese Matcha',
    category: 'hot-drinks',
    price: '$6.75',
    description: 'Whisked Uji ceremonial grade green tea matcha combined with silky warm steamed oat or dairy milk.',
    dietaryTags: ['Antioxidant Rich', 'Japanese Matcha'],
    flavorProfile: ['Umani', 'Earthy', 'Smooth Sweet'],
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hot-drip-coffee',
    name: 'Kahwa House Drip Coffee',
    category: 'hot-drinks',
    price: '$4.25',
    description: 'Daily batch brewed medium dark roast coffee with notes of cocoa, toasted hazelnut, and dried date.',
    dietaryTags: ['Vegan'],
    flavorProfile: ['Smooth', 'Medium Body'],
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hot-chocolate',
    name: 'Gourmet Hot Chocolate w/D',
    category: 'hot-drinks',
    price: '$5.75',
    description: 'Melted Belgian milk chocolate whisked into warm milk and topped with fresh whipped cream and chocolate shavings.',
    flavorProfile: ['Creamy Chocolate', 'Comforting'],
    image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hot-tea',
    name: 'Artisanal Hot Tea',
    category: 'hot-drinks',
    price: '$4.50',
    description: 'Loose-leaf selection: Earl Grey, Jasmine Green, Chamomile Blossom, or Moroccan Mint.',
    flavorProfile: ['Aromatic Herbal', 'Refreshing'],
    image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=800&q=80'
  },

  // --- COLD DRINKS ---
  {
    id: 'iced-pistachio-latte',
    name: 'Iced Pistachio Latte',
    category: 'cold-drinks',
    price: '$7.75',
    description: 'Chilled espresso over ice with house pistachio praline paste, cold milk, topped with pistachio cold foam.',
    isSignature: true,
    isPopular: true,
    dietaryTags: ['Signature Item', 'Nutty'],
    flavorProfile: ['Pistachio Foam', 'Iced Espresso', 'Praline'],
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'iced-bliss-matcha',
    name: 'Iced Bliss Matcha',
    category: 'cold-drinks',
    price: '$7.50',
    description: 'Uji Matcha cold-whisked over ice milk with a cloud of sweet vanilla cold foam and a sprinkle of organic matcha powder.',
    isSignature: true,
    isPopular: true,
    dietaryTags: ['Matcha Specialty', 'Cold Foam'],
    flavorProfile: ['Vanilla Foam', 'Uji Matcha', 'Refreshing'],
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'iced-spanish-latte',
    name: 'Iced Spanish Latte',
    category: 'cold-drinks',
    price: '$7.25',
    description: 'Double espresso poured over ice and sweetened condensed milk, shaken for a velvet froth.',
    isPopular: true,
    flavorProfile: ['Sweet Milk', 'Bold Iced Coffee'],
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'iced-latte',
    name: 'Iced Latte',
    category: 'cold-drinks',
    price: '$6.50',
    description: 'Fresh espresso over ice cubes and cold whole or oat milk.',
    flavorProfile: ['Clean Espresso', 'Cold Milk'],
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'iced-americano',
    name: 'Iced Americano',
    category: 'cold-drinks',
    price: '$5.50',
    description: 'Double espresso poured over cold purified spring water and ice.',
    dietaryTags: ['Vegan'],
    flavorProfile: ['Crisp', 'Dark Roast'],
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'iced-caramel-macchiato',
    name: 'Iced Caramel Macchiato',
    category: 'cold-drinks',
    price: '$7.25',
    description: 'Chilled milk and vanilla over ice, layered with double espresso and rich caramel drizzle.',
    flavorProfile: ['Caramel Drizzle', 'Vanilla', 'Iced Espresso'],
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'iced-salted-caramel',
    name: 'Iced Salted Caramel Coffee',
    category: 'cold-drinks',
    price: '$7.25',
    description: 'Iced espresso with artisanal sea-salted caramel syrup and creamy cold milk.',
    flavorProfile: ['Sea Salt', 'Caramel', 'Rich'],
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'iced-mocha',
    name: 'Iced Mocha w/D',
    category: 'cold-drinks',
    price: '$7.00',
    description: 'Chilled dark chocolate espresso milk served over ice, topped with whipped cream and cocoa.',
    flavorProfile: ['Dark Chocolate', 'Cold Espresso'],
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'iced-matcha',
    name: 'Iced Ceremonial Matcha',
    category: 'cold-drinks',
    price: '$7.00',
    description: 'Freshly whisked Japanese matcha poured over ice and cold milk of your choice.',
    flavorProfile: ['Green Tea', 'Smooth', 'Cold'],
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'iced-affogato',
    name: 'Kahwa Affogato',
    category: 'cold-drinks',
    price: '$7.25',
    description: 'A scoop of artisanal Madagascar vanilla bean ice cream drowned in hot, freshly pulled double espresso.',
    isPopular: true,
    flavorProfile: ['Vanilla Bean', 'Hot Espresso', 'Contrast'],
    image: 'https://images.unsplash.com/photo-1592663527359-cf6642f54cff?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'iced-frappe',
    name: 'Espresso Frappe',
    category: 'cold-drinks',
    price: '$7.50',
    description: 'Blended espresso, ice, sweet milk, and vanilla foam, crowned with chocolate drizzle.',
    flavorProfile: ['Blended Ice', 'Espresso', 'Creamy'],
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'iced-smoothie',
    name: 'Fresh Fruit Smoothie',
    category: 'cold-drinks',
    price: '$7.50',
    description: '100% natural blended real fruit smoothie with mango, passionfruit, or wild berry puree.',
    dietaryTags: ['Vegan', 'Gluten-Free', '100% Real Fruit'],
    flavorProfile: ['Tropical Fruit', 'Refreshing'],
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'iced-chocolate-milk',
    name: 'Iced Chocolate Milk w/D',
    category: 'cold-drinks',
    price: '$6.25',
    description: 'Chilled Dutch chocolate milk served over ice with whipped cream and cocoa dust.',
    flavorProfile: ['Sweet Cocoa', 'Creamy'],
    image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=800&q=80'
  },

  // --- MOJITO COLLECTION ---
  {
    id: 'mojito-classic',
    name: 'Classic Mint & Lime Mojito',
    category: 'mojitos',
    price: '$7.25',
    description: 'Muddled fresh mint leaves, key lime juice, sparkling soda water, and cane sugar over crushed ice.',
    isSignature: true,
    isPopular: true,
    dietaryTags: ['Non-Alcoholic', 'Refreshing', 'Vegan'],
    flavorProfile: ['Fresh Mint', 'Lime Zest', 'Sparkling'],
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'mojito-berry-raspberry',
    name: 'Raspberry Berry Mojito',
    category: 'mojitos',
    price: '$7.50',
    description: 'Fresh muddled raspberries, garden mint, squeezed lime juice, and sparkling elixir over crushed ice.',
    dietaryTags: ['Berry Series', 'Non-Alcoholic'],
    flavorProfile: ['Tart Raspberry', 'Mint', 'Lime'],
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'mojito-berry-strawberry',
    name: 'Strawberry Berry Mojito',
    category: 'mojitos',
    price: '$7.50',
    description: 'Sweet field strawberries crushed with fresh mint, lime, and sparkling soda.',
    dietaryTags: ['Berry Series', 'Non-Alcoholic'],
    flavorProfile: ['Sweet Strawberry', 'Mint Fresh'],
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'mojito-berry-blueberry',
    name: 'Blueberry Berry Mojito',
    category: 'mojitos',
    price: '$7.50',
    description: 'Muddled wild blueberries, fresh lime rounds, garden mint, and crisp sparkling tonic.',
    dietaryTags: ['Berry Series', 'Non-Alcoholic'],
    flavorProfile: ['Wild Blueberry', 'Lime Zest'],
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'mojito-berry-mixed',
    name: 'Mixed Berry Mojito',
    category: 'mojitos',
    price: '$7.75',
    description: 'A triple berry mash of strawberries, raspberries, and blueberries with crushed mint and citrus lime.',
    isPopular: true,
    dietaryTags: ['Berry Series', 'Non-Alcoholic'],
    flavorProfile: ['Berry Blast', 'Mint', 'Sparkling'],
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'mojito-tropical-mango',
    name: 'Mango Tropical Mojito',
    category: 'mojitos',
    price: '$7.50',
    description: 'Ripe Alphonso mango puree crushed with mint, lime, and chilled sparkling soda water.',
    isPopular: true,
    dietaryTags: ['Tropical Series', 'Non-Alcoholic'],
    flavorProfile: ['Sweet Mango', 'Lime', 'Crisp'],
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'mojito-tropical-passion',
    name: 'Passion Fruit Tropical Mojito',
    category: 'mojitos',
    price: '$7.50',
    description: 'Exotic passionfruit nectar with seeds, fresh mint, squeezed lime, and fizzy soda over ice.',
    isSignature: true,
    dietaryTags: ['Tropical Series', 'Non-Alcoholic'],
    flavorProfile: ['Exotic Passionfruit', 'Tangy Mint'],
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'mojito-tropical-peach',
    name: 'Peach Tropical Mojito',
    category: 'mojitos',
    price: '$7.50',
    description: 'Sun-ripened white peach extract crushed with garden mint and lime slices.',
    dietaryTags: ['Tropical Series', 'Non-Alcoholic'],
    flavorProfile: ['Juicy Peach', 'Minty'],
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'mojito-tropical-pineapple',
    name: 'Pineapple Tropical Mojito',
    category: 'mojitos',
    price: '$7.50',
    description: 'Fresh golden pineapple juice crushed with mint leaves and fresh lime juice.',
    dietaryTags: ['Tropical Series', 'Non-Alcoholic'],
    flavorProfile: ['Sweet Pineapple', 'Citrus'],
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'mojito-fresh-green-apple',
    name: 'Green Apple Crisp Mojito',
    category: 'mojitos',
    price: '$7.50',
    description: 'Tart Granny Smith green apple nectar with mint sprigs, lime, and sparkling soda.',
    dietaryTags: ['Fresh Series', 'Non-Alcoholic'],
    flavorProfile: ['Tart Green Apple', 'Refreshing'],
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'mojito-custom',
    name: 'Create Your Own Mojito',
    category: 'mojitos',
    price: '$7.95',
    description: 'Mix any two handcrafted flavor series (e.g., Mango + Passionfruit, Raspberry + Green Apple) over mint & lime.',
    isSignature: true,
    dietaryTags: ['Custom Combination', 'Non-Alcoholic'],
    flavorProfile: ['Dual Flavors', 'Custom Made'],
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80'
  },

  // --- HOUSE ICED TEAS ---
  {
    id: 'iced-tea-jasmine-strawberry',
    name: 'Jasmine Strawberry Iced Tea',
    category: 'iced-teas',
    price: '$6.25',
    description: 'Fragrant steeped Jasmine green tea infused with real strawberry reduction over ice.',
    isSignature: true,
    isPopular: true,
    dietaryTags: ['House Special', 'Vegan'],
    flavorProfile: ['Floral Jasmine', 'Sweet Strawberry', 'Crisp'],
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'iced-tea-mango',
    name: 'Mango House Iced Tea',
    category: 'iced-teas',
    price: '$6.25',
    description: 'Slow-brewed black tea lightly sweetened with Alphonso mango nectar and fresh lemon.',
    dietaryTags: ['House Special'],
    flavorProfile: ['Black Tea', 'Tropical Mango'],
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'iced-tea-peach',
    name: 'Peach House Iced Tea',
    category: 'iced-teas',
    price: '$6.25',
    description: 'Classic cold black tea steeped with natural peach puree and mint leaves.',
    dietaryTags: ['House Special'],
    flavorProfile: ['Juicy Peach', 'Clean Tea'],
    image: 'https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'iced-tea-green-apple',
    name: 'Green Apple Iced Tea',
    category: 'iced-teas',
    price: '$6.25',
    description: 'Crisp green tea shaken with tart green apple syrup and ice.',
    dietaryTags: ['House Special'],
    flavorProfile: ['Tart Apple', 'Green Tea'],
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80'
  },

  // --- MILKSHAKES ---
  {
    id: 'shake-biscoff',
    name: 'Biscoff Cookie Butter Milkshake',
    category: 'milkshakes',
    price: '$7.50',
    description: 'Creamy vanilla ice cream spun with Lotus Biscoff speculoos spread, topped with crushed Biscoff cookies and caramel.',
    isPopular: true,
    isSignature: true,
    flavorProfile: ['Speculoos Spice', 'Caramel', 'Rich Ice Cream'],
    image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'shake-pistachio',
    name: 'Pistachio Dream Milkshake',
    category: 'milkshakes',
    price: '$7.50',
    description: 'Artisanal pistachio gelato blended with whole milk and house pistachio paste, crowned with whipped cream and crushed nuts.',
    isSignature: true,
    flavorProfile: ['Pure Pistachio', 'Thick Gelato', 'Nutty'],
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'shake-oreo',
    name: 'Oreo Cookies & Cream Milkshake',
    category: 'milkshakes',
    price: '$7.50',
    description: 'Vanilla bean ice cream blended with crushed Oreo biscuits, topped with chocolate fudge sauce.',
    flavorProfile: ['Cookies & Cream', 'Chocolate'],
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'shake-vanilla',
    name: 'Madagascar Vanilla Milkshake',
    category: 'milkshakes',
    price: '$7.50',
    description: 'Classic thick shake prepared with pure Madagascar vanilla bean gelato and fresh cream.',
    flavorProfile: ['Pure Vanilla Bean', 'Smooth'],
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'shake-chocolate',
    name: 'Dutch Cocoa Chocolate Milkshake',
    category: 'milkshakes',
    price: '$7.50',
    description: 'Decadent Belgian chocolate ice cream blended with rich dark cocoa fudge sauce.',
    flavorProfile: ['Dark Fudge', 'Thick Chocolate'],
    image: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'shake-strawberry',
    name: 'Real Strawberry Milkshake',
    category: 'milkshakes',
    price: '$7.50',
    description: 'Fresh garden strawberries blended with sweet cream ice cream and berry reduction.',
    flavorProfile: ['Fresh Berry', 'Creamy Sweet'],
    image: 'https://images.unsplash.com/photo-1553787499-6f9133860278?auto=format&fit=crop&w=800&q=80'
  },

  // --- SPECIALTY COFFEE ---
  {
    id: 'spec-v60',
    name: 'Single Origin V60 Pour-Over (Ice/Hot)',
    category: 'specialty-coffee',
    price: '$7.50',
    description: 'Hand-poured precision drip extraction highlighting floral, citrus, and stone fruit notes of rotating single-origin micro-lots.',
    isSignature: true,
    isPopular: true,
    dietaryTags: ['Micro-Lot Specialty', 'Precision Brew'],
    flavorProfile: ['Jasmine Floral', 'Peach Blossom', 'Clean Acidity'],
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'spec-chemex',
    name: 'Chemex Artisanal Pour (Serves 2)',
    category: 'specialty-coffee',
    price: '$12.50',
    description: 'Elegant glass decanter pour using heavy bonded filters for an extraordinarily clean, sweet, and aromatic brew meant for sharing.',
    isSignature: true,
    dietaryTags: ['Serves Two', 'Specialty Craft'],
    flavorProfile: ['Ultra-Clean', 'Sweet Caramel Notes', 'Aromatic'],
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'spec-cold-brew',
    name: '24-Hour Nitro Cold Brew',
    category: 'specialty-coffee',
    price: '$6.75',
    description: 'Slow-steeped for 24 hours in ice cold spring water for low acidity, velvety body, and deep dark chocolate notes.',
    dietaryTags: ['Low Acidity', '24h Steep'],
    flavorProfile: ['Dark Cocoa', 'Malt', 'Naturally Sweet'],
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80'
  },

  // --- BAKERY CASE ---
  {
    id: 'bakery-pistachio-croissant',
    name: 'Pistachio Cream Croissant',
    category: 'bakery',
    price: '$7.50',
    description: 'Flaky double-baked French croissant filled with house pistachio praline diplomat cream and topped with roasted pistachios.',
    isSignature: true,
    isPopular: true,
    isRaw: false,
    dietaryTags: ['House Baked', 'Pistachio Specialty'],
    flavorProfile: ['Flaky Butter', 'Pistachio Cream', 'Decadent'],
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'bakery-raw-ferrero-cake',
    name: 'Raw Ferrero Hazelnut Cake Slice',
    category: 'bakery',
    price: '$9.50',
    description: '100% Raw vegan cake made with organic dates, roasted hazelnut butter, raw cacao, and hazelnut crunchy crust.',
    isSignature: true,
    isPopular: true,
    isRaw: true,
    dietaryTags: ['Raw Dessert', 'Vegan', 'Gluten-Free', 'No Refined Sugar'],
    flavorProfile: ['Raw Cacao', 'Crunchy Hazelnut', 'Natural Sweetness'],
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'bakery-raw-pistachio-tart',
    name: 'Raw Pistachio & Cardamom Tart',
    category: 'bakery',
    price: '$9.25',
    description: 'Artisanal raw tart with almond crust, filled with lush raw pistachio cream infused with Middle Eastern cardamom.',
    isSignature: true,
    isRaw: true,
    dietaryTags: ['Raw Dessert', 'Vegan', 'Gluten-Free', 'Middle Eastern Spice'],
    flavorProfile: ['Raw Pistachio', 'Cardamom', 'Nut Crust'],
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'bakery-black-forest-cake',
    name: 'Black Forest Specialty Cake Slice',
    category: 'bakery',
    price: '$8.95',
    description: 'Layers of moist dark chocolate sponge cake, sour cherry compote, and light whipped vanilla cream.',
    isPopular: true,
    dietaryTags: ['Fresh Baked'],
    flavorProfile: ['Dark Chocolate', 'Tart Cherries', 'Whipped Cream'],
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'bakery-almond-croissant',
    name: 'Double Baked Almond Croissant',
    category: 'bakery',
    price: '$6.75',
    description: 'Classic butter croissant filled with frangipane almond cream and baked with toasted sliced almonds.',
    dietaryTags: ['Fresh Baked'],
    flavorProfile: ['Toasted Almond', 'Butter Flakes'],
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'bakery-chocolate-croissant',
    name: 'Pain au Chocolat',
    category: 'bakery',
    price: '$6.25',
    description: 'French butter croissant folded around two batons of dark Valrhona chocolate.',
    dietaryTags: ['Classic'],
    flavorProfile: ['Valrhona Chocolate', 'Flaky Pastry'],
    image: 'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'bakery-plain-croissant',
    name: 'Artisanal Butter Croissant',
    category: 'bakery',
    price: '$5.25',
    description: 'Hand-laminated pure butter French croissant with golden honeycomb interior layers.',
    dietaryTags: ['Classic'],
    flavorProfile: ['Pure Butter', 'Golden Honeycomb'],
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80'
  }
];

export const MENU_CATEGORIES = [
  { id: 'hot-drinks', name: 'Hot Drinks', count: 18, icon: 'Flame' },
  { id: 'cold-drinks', name: 'Cold Drinks', count: 16, icon: 'Sparkles' },
  { id: 'mojitos', name: 'Mojito Collection', count: 11, icon: 'GlassWater' },
  { id: 'iced-teas', name: 'House Iced Teas', count: 4, icon: 'CupSoda' },
  { id: 'milkshakes', name: 'Milkshakes', count: 6, icon: 'IceCream' },
  { id: 'specialty-coffee', name: 'Specialty Coffee', count: 3, icon: 'Coffee' },
  { id: 'bakery', name: 'Bakery & Raw Desserts', count: 7, icon: 'Cake' }
] as const;
