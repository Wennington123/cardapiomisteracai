// Dados dos produtos - Mister Açaí MVP
const products = [
  // TAÇAS DE AÇAÍ GOURMET
  {
    id: "taca-kinder-bueno",
    name: "Kinder Bueno",
    category: "tacas",
    categoryLabel: "Taças de Açaí Gourmet",
    description: "Uma verdadeira explosão de sabor!! Escolha entre açaí cremoso ou sorvete de creme, acompanhados de: brigadeiro de ninho, mousse de ninho e mousse de nutella, creme chocobueno, finalizados com leite em pó, nutella, chantilly, morangos fresquinhos e pedaços de chocolate Kinder Bueno.",
    badge: "mais-vendido",
    badgeLabel: "Mais Vendido",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=400&fit=crop",
    sizes: [
      { label: "300ml", price: 34.90 },
      { label: "400ml", price: 39.90 }
    ],
    allergens: ["Leite", "Glúten", "Castanha", "Ovo"]
  },
  {
    id: "taca-ferrero",
    name: "Ferrero Rocher",
    category: "tacas",
    categoryLabel: "Taças de Açaí Gourmet",
    description: "Base de açaí ou sorvete de creme, acompanhada de brigadeiro preto feito com chocolate nobre e mousse de nutella. Castanha de caju triturada, leite em pó, chantilly, morangos frescos, nutella e chocolate Ferrero Rocher.",
    badge: null,
    badgeLabel: null,
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=400&fit=crop",
    sizes: [
      { label: "300ml", price: 34.90 },
      { label: "400ml", price: 39.90 }
    ],
    allergens: ["Leite", "Castanha"]
  },
  {
    id: "taca-nutella-bready",
    name: "Nutella B-ready",
    category: "tacas",
    categoryLabel: "Taças de Açaí Gourmet",
    description: "Açaí ou sorvete de creme acompanhando de: Brigadeiro de ninho, leite em pó, mousse de ninho, mousse de nutella, creme chocobueno, nutella, chantilly, morangos e chocolate Nutella b-ready.",
    badge: null,
    badgeLabel: null,
    image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=400&h=400&fit=crop",
    sizes: [
      { label: "300ml", price: 34.90 },
      { label: "400ml", price: 39.90 }
    ],
    allergens: ["Leite", "Glúten", "Castanha"]
  },
  {
    id: "taca-ovomaltine",
    name: "Ovomaltine",
    category: "tacas",
    categoryLabel: "Taças de Açaí Gourmet",
    description: "Açaí ou sorvete de creme acompanhando de: creme de ovomaltine, leite em pó, mousse de ovomaltine, chantilly, morangos e Ovomaltine rocks.",
    badge: null,
    badgeLabel: null,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop",
    sizes: [
      { label: "300ml", price: 34.90 },
      { label: "400ml", price: 39.90 }
    ],
    allergens: ["Leite", "Glúten"]
  },
  {
    id: "taca-oreo",
    name: "Óreo",
    category: "tacas",
    categoryLabel: "Taças de Açaí Gourmet",
    description: "Açaí ou sorvete de creme acompanhando de: Brigadeiro branco, leite em pó, mousse oreo, creme cookies, nutella, chantilly, morangos e biscoitos oreo.",
    badge: null,
    badgeLabel: null,
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=400&fit=crop",
    sizes: [
      { label: "300ml", price: 34.90 },
      { label: "400ml", price: 39.90 }
    ],
    allergens: ["Leite", "Glúten"]
  },
  {
    id: "taca-pistache",
    name: "Pistache",
    category: "tacas",
    categoryLabel: "Taças de Açaí Gourmet",
    description: "Camadas de brigadeiro de pistache artesanal, mousse de pistache e pistache levemente triturado. Acompanha açaí ou sorvete de creme à escolha, finalizada com chantilly e morangos frescos.",
    badge: "novo",
    badgeLabel: "Novo",
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&h=400&fit=crop",
    sizes: [
      { label: "300ml", price: 34.90 },
      { label: "400ml", price: 39.90 }
    ],
    allergens: ["Leite", "Castanha"]
  },
  {
    id: "taca-kitkat",
    name: "KitKat",
    category: "tacas",
    categoryLabel: "Taças de Açaí Gourmet",
    description: "Açaí ou sorvete de creme acompanhando de: Brigadeiro preto, leite em pó, mousse de nutella, creme kitkat, nutella, chantilly, morangos e chocolate kitkat.",
    badge: null,
    badgeLabel: null,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=400&fit=crop",
    sizes: [
      { label: "300ml", price: 34.90 },
      { label: "400ml", price: 39.90 }
    ],
    allergens: ["Leite", "Glúten"]
  },
  {
    id: "taca-rafaello",
    name: "Raffaello",
    category: "tacas",
    categoryLabel: "Taças de Açaí Gourmet",
    description: "Açaí ou sorvete de creme acompanhando de: Brigadeiro branco, leite em pó, mousse Rafaello, Beijinho de coco, castanha triturada, chantilly, morangos e bombom rafaello.",
    badge: null,
    badgeLabel: null,
    image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400&h=400&fit=crop",
    sizes: [
      { label: "300ml", price: 34.90 },
      { label: "400ml", price: 39.90 }
    ],
    allergens: ["Leite", "Castanha", "Coco"]
  },
  {
    id: "taca-sensacao",
    name: "Sensação",
    category: "tacas",
    categoryLabel: "Taças de Açaí Gourmet",
    description: "Açaí ou sorvete de creme acompanhando de: Brigadeiro preto, granulado de chocolate, leite em pó, mousse de morango, chantilly, morangos e chocolate sensação.",
    badge: null,
    badgeLabel: null,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop",
    sizes: [
      { label: "300ml", price: 34.90 },
      { label: "400ml", price: 39.90 }
    ],
    allergens: ["Leite", "Glúten"]
  },
  {
    id: "taca-red-velvet",
    name: "Red Velvet",
    category: "tacas",
    categoryLabel: "Taças de Açaí Gourmet",
    description: "Açaí ou sorvete de creme acompanhando de: Brigadeiro de ninho, pedaços de bolo red velvet, creme de ninho, geleia de morango, leite em pó, chantilly e morangos.",
    badge: null,
    badgeLabel: null,
    image: "https://images.unsplash.com/photo-1586788680434-30d5f5a5d6c2?w=400&h=400&fit=crop",
    sizes: [
      { label: "300ml", price: 34.90 },
      { label: "400ml", price: 39.90 }
    ],
    allergens: ["Leite", "Glúten", "Ovo"]
  },

  // TAPIOCA | OMELETE | CREPIOCA
  {
    id: "tapioca-carne-sol",
    name: "Carne de Sol",
    category: "tapiocas",
    categoryLabel: "Tapioca | Omelete | Crepioca",
    description: "Carne de sol desfiada chapeada na manteiga com cebola, tomate picado, requeijão cremoso e queijo coalho. (Escolha o sabor da massa)",
    badge: "mais-vendido",
    badgeLabel: "Mais Vendido",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=400&fit=crop",
    sizes: [
      { label: "Unidade", price: 25.90 }
    ],
    allergens: ["Leite", "Ovo"]
  },
  {
    id: "tapioca-queijo-presunto",
    name: "Queijo e Presunto",
    category: "tapiocas",
    categoryLabel: "Tapioca | Omelete | Crepioca",
    description: "Presunto e queijo muçarela ralados, envoltos em cream cheese com leve toque de orégano.",
    badge: null,
    badgeLabel: null,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=400&fit=crop",
    sizes: [
      { label: "Unidade", price: 23.90 }
    ],
    allergens: ["Leite", "Glúten"]
  },
  {
    id: "tapioca-frango-cremoso",
    name: "Frango Cremoso",
    category: "tapiocas",
    categoryLabel: "Tapioca | Omelete | Crepioca",
    description: "Frango desfiado cremoso e queijo muçarela.",
    badge: null,
    badgeLabel: null,
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&h=400&fit=crop",
    sizes: [
      { label: "Unidade", price: 23.90 }
    ],
    allergens: ["Leite"]
  },
  {
    id: "tapioca-3-queijos",
    name: "3 Queijos",
    category: "tapiocas",
    categoryLabel: "Tapioca | Omelete | Crepioca",
    description: "Queijos muçarela, coalho e cream cheese, pincelada com manteiga.",
    badge: null,
    badgeLabel: null,
    image: null,
    sizes: [
      { label: "Unidade", price: 24.90 }
    ],
    allergens: ["Leite"]
  },
  {
    id: "tapioca-frango-reino",
    name: "Frango com Queijo do Reino",
    category: "tapiocas",
    categoryLabel: "Tapioca | Omelete | Crepioca",
    description: "Frango desfiado cremoso e queijo do reino.",
    badge: null,
    badgeLabel: null,
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=400&fit=crop",
    sizes: [
      { label: "Unidade", price: 26.90 }
    ],
    allergens: ["Leite"]
  },

  // BEBIDAS QUENTES
  {
    id: "cafe-expresso",
    name: "Café Expresso",
    category: "bebidas",
    categoryLabel: "Bebidas Quentes",
    description: "Café expresso tradicional.",
    badge: null,
    badgeLabel: null,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefda?w=400&h=400&fit=crop",
    sizes: [
      { label: "Curto - 60mL", price: 7.00 },
      { label: "Longo - 120mL", price: 10.00 }
    ],
    allergens: []
  },
  {
    id: "cafe-expresso-leite",
    name: "Café Expresso com Leite",
    category: "bebidas",
    categoryLabel: "Bebidas Quentes",
    description: "Café expresso com leite vaporizado.",
    badge: null,
    badgeLabel: null,
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=400&fit=crop",
    sizes: [
      { label: "Curto", price: 7.00 },
      { label: "Longo", price: 10.00 }
    ],
    allergens: ["Leite"]
  },
  {
    id: "cafe-coado",
    name: "Café Coado",
    category: "bebidas",
    categoryLabel: "Bebidas Quentes",
    description: "Grãos moídos na hora e preparação no método clever.",
    badge: null,
    badgeLabel: null,
    image: null,
    sizes: [
      { label: "150ml", price: 9.00 }
    ],
    allergens: []
  },
  {
    id: "cappuccino-ovomaltine",
    name: "Cappuccino Ovomaltine",
    category: "bebidas",
    categoryLabel: "Bebidas Quentes",
    description: "Creme de Ovomaltine, espresso, leite e Ovomaltine.",
    badge: null,
    badgeLabel: null,
    image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400&h=400&fit=crop",
    sizes: [
      { label: "110ml", price: 12.90 },
      { label: "220ml", price: 14.90 }
    ],
    allergens: ["Leite", "Glúten"]
  },
  {
    id: "cappuccino-avela",
    name: "Cappuccino Avelã",
    category: "bebidas",
    categoryLabel: "Bebidas Quentes",
    description: "Expresso, raspas de chocolate, essência de avelã, borda de Nutella, leite e chantilly.",
    badge: null,
    badgeLabel: null,
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400&h=400&fit=crop",
    sizes: [
      { label: "110ml", price: 12.90 },
      { label: "220ml", price: 14.90 }
    ],
    allergens: ["Leite", "Castanha"]
  },
  {
    id: "cappuccino-especial",
    name: "Cappuccino Especial da Casa",
    category: "bebidas",
    categoryLabel: "Bebidas Quentes",
    description: "Chocolate quente, expresso, leite, toque de canela, chantilly e raspas de chocolate.",
    badge: "mais-vendido",
    badgeLabel: "Mais Vendido",
    image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400&h=400&fit=crop",
    sizes: [
      { label: "110ml", price: 14.90 },
      { label: "220ml", price: 16.90 }
    ],
    allergens: ["Leite"]
  },
  {
    id: "cappuccino-italiano",
    name: "Cappuccino Italiano",
    category: "bebidas",
    categoryLabel: "Bebidas Quentes",
    description: "Expresso, leite e crema de leite. Não adoçado!!",
    badge: null,
    badgeLabel: null,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefda?w=400&h=400&fit=crop",
    sizes: [
      { label: "110ml", price: 9.00 }
    ],
    allergens: ["Leite"]
  },
  {
    id: "cappuccino-trufado",
    name: "Cappuccino Trufado",
    category: "bebidas",
    categoryLabel: "Bebidas Quentes",
    description: "Brigadeiro de chocolate e brigadeiro branco, espresso, leite vaporizado e chantilly.",
    badge: null,
    badgeLabel: null,
    image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400&h=400&fit=crop",
    sizes: [
      { label: "110ml", price: 12.90 },
      { label: "220ml", price: 14.90 }
    ],
    allergens: ["Leite", "Ovo"]
  },
  {
    id: "affogatto-maltado",
    name: "Affogatto Maltado",
    category: "bebidas",
    categoryLabel: "Bebidas Quentes",
    description: "2 bolas de sorvete de creme, calda de chocolate, Ovomaltine, expresso e chantilly.",
    badge: null,
    badgeLabel: null,
    image: null,
    sizes: [
      { label: "Unidade", price: 16.00 }
    ],
    allergens: ["Leite", "Glúten"]
  },
  {
    id: "affogatto",
    name: "Affogatto",
    category: "bebidas",
    categoryLabel: "Bebidas Quentes",
    description: "2 bolas de sorvete de creme, calda de chocolate, expresso e chantilly.",
    badge: null,
    badgeLabel: null,
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=400&fit=crop",
    sizes: [
      { label: "Unidade", price: 15.00 }
    ],
    allergens: ["Leite"]
  },
  {
    id: "cappuccino-cremoso",
    name: "Cappuccino Cremoso",
    category: "bebidas",
    categoryLabel: "Bebidas Quentes",
    description: "Cappuccino tradicional cremoso com toque de canela. Uma boa pedida para quem gosta daquele cappuccino docinho.",
    badge: null,
    badgeLabel: null,
    image: null,
    sizes: [
      { label: "110ml", price: 12.90 },
      { label: "220ml", price: 14.90 }
    ],
    allergens: ["Leite"]
  },
  {
    id: "cappuccino-baileys",
    name: "Cappuccino Baileys",
    category: "bebidas",
    categoryLabel: "Bebidas Quentes",
    description: "Calda de chocolate, canela, expresso, leite e baileys. (Alcoólico)",
    badge: null,
    badgeLabel: null,
    image: null,
    sizes: [
      { label: "Unidade", price: 16.90 }
    ],
    allergens: ["Leite", "Álcool"]
  },
  {
    id: "chocolate-quente-tradicional",
    name: "Chocolate Quente Tradicional",
    category: "bebidas",
    categoryLabel: "Bebidas Quentes",
    description: "Chocolate quente tradicional cremoso.",
    badge: null,
    badgeLabel: null,
    image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&h=400&fit=crop",
    sizes: [
      { label: "110ml", price: 12.90 },
      { label: "220ml", price: 16.90 }
    ],
    allergens: ["Leite"]
  },
  {
    id: "chocolate-quente-avela",
    name: "Chocolate Quente Avelã",
    category: "bebidas",
    categoryLabel: "Bebidas Quentes",
    description: "Borda de nutella, essência de avelã, chocolate quente e chantilly.",
    badge: null,
    badgeLabel: null,
    image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&h=400&fit=crop",
    sizes: [
      { label: "110ml", price: 12.90 },
      { label: "220ml", price: 15.90 }
    ],
    allergens: ["Leite", "Castanha"]
  },
  {
    id: "chocolate-quente-ninho",
    name: "Chocolate Quente Ninho",
    category: "bebidas",
    categoryLabel: "Bebidas Quentes",
    description: "Creme de ninho, chocolate quente e chantilly.",
    badge: null,
    badgeLabel: null,
    image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&h=400&fit=crop",
    sizes: [
      { label: "110ml", price: 12.90 },
      { label: "220ml", price: 14.90 }
    ],
    allergens: ["Leite"]
  },
  {
    id: "expresso-gourmet",
    name: "Expresso Gourmet",
    category: "bebidas",
    categoryLabel: "Bebidas Quentes",
    description: "Expresso, leite vaporizado, Nutella e chantilly.",
    badge: null,
    badgeLabel: null,
    image: null,
    sizes: [
      { label: "Unidade", price: 12.90 }
    ],
    allergens: ["Leite", "Castanha"]
  },
  {
    id: "mocha-chocolate",
    name: "Mocha Chocolate",
    category: "bebidas",
    categoryLabel: "Bebidas Quentes",
    description: "Calda de chocolate, expresso e leite vaporizado.",
    badge: null,
    badgeLabel: null,
    image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400&h=400&fit=crop",
    sizes: [
      { label: "Unidade", price: 12.90 }
    ],
    allergens: ["Leite"]
  },
  {
    id: "mocha-especial",
    name: "Mocha Especial da Casa",
    category: "bebidas",
    categoryLabel: "Bebidas Quentes",
    description: "Brigadeiro, expresso, leite vaporizado e barrinha de KitKat.",
    badge: null,
    badgeLabel: null,
    image: null,
    sizes: [
      { label: "Unidade", price: 14.90 }
    ],
    allergens: ["Leite", "Glúten"]
  },
  {
    id: "mocha-nutella",
    name: "Mocha Nutella",
    category: "bebidas",
    categoryLabel: "Bebidas Quentes",
    description: "Nutella, expresso e leite vaporizado.",
    badge: null,
    badgeLabel: null,
    image: null,
    sizes: [
      { label: "Unidade", price: 14.90 }
    ],
    allergens: ["Leite", "Castanha"]
  },
  {
    id: "mocha-doce-leite",
    name: "Mocha Doce de Leite",
    category: "bebidas",
    categoryLabel: "Bebidas Quentes",
    description: "Doce de leite, expresso e leite vaporizado.",
    badge: null,
    badgeLabel: null,
    image: null,
    sizes: [
      { label: "Unidade", price: 12.90 }
    ],
    allergens: ["Leite"]
  },

  // SOBREMESAS
  {
    id: "brownie-recheado",
    name: "Brownie Recheado",
    category: "sobremesas",
    categoryLabel: "Sobremesas",
    description: "Fatia de Brownie meio amargo com cobertura: Brigadeiro, Ninho com Nutella, Casadinho, Doce de leite.",
    badge: null,
    badgeLabel: null,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=400&fit=crop",
    sizes: [
      { label: "Unidade", price: 15.00 }
    ],
    allergens: ["Leite", "Glúten", "Ovo"]
  },
  {
    id: "brownie-tradicional",
    name: "Brownie Tradicional",
    category: "sobremesas",
    categoryLabel: "Sobremesas",
    description: "Brownie de chocolate meio amargo, sem recheio.",
    badge: null,
    badgeLabel: null,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=400&fit=crop",
    sizes: [
      { label: "Unidade", price: 10.00 }
    ],
    allergens: ["Leite", "Glúten", "Ovo"]
  },
  {
    id: "brownie-vulcao-brigadeiro",
    name: "Brownie Vulcão Brigadeiro",
    category: "sobremesas",
    categoryLabel: "Sobremesas",
    description: "Mini vulcão de brownie, brigadeiro quente, morangos picados e uma bola de sorvete de creme.",
    badge: "novo",
    badgeLabel: "Novo",
    image: null,
    sizes: [
      { label: "Unidade", price: 25.90 }
    ],
    allergens: ["Leite", "Glúten", "Ovo"]
  },
  {
    id: "brownie-vulcao-ninho",
    name: "Brownie Vulcão Ninho com Nutella",
    category: "sobremesas",
    categoryLabel: "Sobremesas",
    description: "Mini vulcão de brownie, creme de ninho, morangos picados, Nutella e uma bola de sorvete de creme.",
    badge: null,
    badgeLabel: null,
    image: null,
    sizes: [
      { label: "Unidade", price: 25.90 }
    ],
    allergens: ["Leite", "Glúten", "Ovo", "Castanha"]
  },
  {
    id: "fatias-bolo",
    name: "Fatias de Bolo",
    category: "sobremesas",
    categoryLabel: "Sobremesas",
    description: "Sabores: Red Velvet, Ninho com Morango, Ninho com Nutella, Chocolatuda.",
    badge: null,
    badgeLabel: null,
    image: null,
    sizes: [
      { label: "Unidade", price: 15.00 }
    ],
    allergens: ["Leite", "Glúten", "Ovo"]
  },
  {
    id: "pudim",
    name: "Pudim",
    category: "sobremesas",
    categoryLabel: "Sobremesas",
    description: "Delicioso pudim de leite condensado, cremoso e leve que derrete na boca.",
    badge: null,
    badgeLabel: null,
    image: null,
    sizes: [
      { label: "Unidade", price: 10.00 }
    ],
    allergens: ["Leite", "Ovo"]
  },
  {
    id: "sandubrownie-brigadeiro",
    name: "Sandubrownie Brigadeiro",
    category: "sobremesas",
    categoryLabel: "Sobremesas",
    description: "Sanduíche de brownie com recheio e cobertura de brigadeiro e granulados de chocolate.",
    badge: null,
    badgeLabel: null,
    image: null,
    sizes: [
      { label: "Unidade", price: 23.90 }
    ],
    allergens: ["Leite", "Glúten", "Ovo"]
  },
  {
    id: "sandubrownie-ninho",
    name: "Sandubrownie Ninho",
    category: "sobremesas",
    categoryLabel: "Sobremesas",
    description: "Sanduíche de brownie com recheio e cobertura de Ninho com morangos. Servido com uma bola de sorvete de creme e uma incrível calda de chocolate!",
    badge: "mais-vendido",
    badgeLabel: "Mais Vendido",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=400&fit=crop",
    sizes: [
      { label: "Unidade", price: 23.90 }
    ],
    allergens: ["Leite", "Glúten", "Ovo"]
  },
  {
    id: "sorvebrownie-kitkat",
    name: "Sorvebrownie KitKat",
    category: "sobremesas",
    categoryLabel: "Sobremesas",
    description: "Sorvete de chocolate, brigadeiro, brownie, Kitkat e morangos.",
    badge: null,
    badgeLabel: null,
    image: null,
    sizes: [
      { label: "Unidade", price: 18.90 }
    ],
    allergens: ["Leite", "Glúten", "Ovo"]
  },
  {
    id: "sorvebrownie-ninho",
    name: "Sorvebrownie Ninho com Nutella",
    category: "sobremesas",
    categoryLabel: "Sobremesas",
    description: "Sorvete de ninho, creme de ninho, brownie, Nutella e morangos.",
    badge: null,
    badgeLabel: null,
    image: null,
    sizes: [
      { label: "Unidade", price: 18.90 }
    ],
    allergens: ["Leite", "Glúten", "Ovo", "Castanha"]
  },
  {
    id: "sorvebrownie-sensacao",
    name: "Sorvebrownie Sensação",
    category: "sobremesas",
    categoryLabel: "Sobremesas",
    description: "Sorvete de morango, brigadeiro de chocolate meio amargo e brownie.",
    badge: null,
    badgeLabel: null,
    image: null,
    sizes: [
      { label: "Unidade", price: 18.90 }
    ],
    allergens: ["Leite", "Glúten", "Ovo"]
  },
  {
    id: "sorvebrownie-oreo",
    name: "Sorvebrownie Óreo",
    category: "sobremesas",
    categoryLabel: "Sobremesas",
    description: "Sorvete de creme, brigadeiro de chocolate, brownie, biscoito oreo e morangos.",
    badge: null,
    badgeLabel: null,
    image: null,
    sizes: [
      { label: "Unidade", price: 18.90 }
    ],
    allergens: ["Leite", "Glúten", "Ovo"]
  }
];

const categories = [
  { id: "todos", label: "Todos os Produtos", icon: "🏠" },
  { id: "tacas", label: "Taças de Açaí", icon: "🍨" },
  { id: "tapiocas", label: "Tapiocas & Omeletes", icon: "🌮" },
  { id: "bebidas", label: "Bebidas Quentes", icon: "☕" },
  { id: "sobremesas", label: "Sobremesas", icon: "🍰" }
];
