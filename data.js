// Cardápio Norival Bar 2026 — dados extraídos do PDF oficial.
// Item: { n: nome, d: descrição, p: preço }  ou  { n, d, ps: [preço, preço...] } quando a tabela tem colunas.
window.MENU = [
  {
    id: 'porcoes', nav: 'Porções', script: 'Para beliscar', title: 'Porções',
    img: 'img/carne.webp', side: 'img/bolinhos.webp',
    groups: [
      { title: 'Porções quentes', items: [
        { n: 'Anéis de Cebola Frita', p: 44.90 },
        { n: 'Batata Frita Palito', p: 36.90 },
        { n: 'Batata Palito com Cheddar e Bacon', p: 44.90 },
        { n: 'Bolinho de Bacalhau', d: '10 unidades', p: 54.90 },
        { n: 'Bolinho de Carne Seca', d: '10 unidades', p: 51.90 },
        { n: 'Bolinho de Feijoada', d: '10 unidades', p: 44.90 },
        { n: 'Bolinho de Calabresa Cremoso', d: '18 unidades', p: 42.90 },
        { n: 'Contra Filé com Mandioca e Fritas', p: 70.90 },
        { n: 'Dadinho de Tapioca', p: 46.90 },
        { n: 'Dadinho de Tapioca e Provolone à Milanesa', p: 54.90 },
        { n: 'Filé Mignon com Mandioca e Fritas', p: 84.90 },
        { n: 'Frango à Passarinho', p: 53.90 },
        { n: 'Frango à Passarinho com Mandioca', p: 60.90 },
        { n: 'Iscas de Frango Empanadas', p: 53.90 },
        { n: 'Iscas de Frango à Milanesa com Fritas', p: 61.90 },
        { n: 'Iscas de Peixe', d: 'Tilápia', p: 64.90 },
        { n: 'Iscas de Peixe à Milanesa com Anéis de Cebola', d: 'Tilápia', p: 72.90 },
        { n: 'Iscas de Carne ao Molho Gorgonzola', d: 'Baby beef', p: 108.90, hot: 1 },
        { n: 'Iscas de Carne ao Molho Madeira', d: 'Baby beef', p: 92.90 },
        { n: 'Iscas de Carne Acebolado com Tomate', d: 'Baby beef', p: 99.90 },
        { n: 'Mini Salgados Mix', d: 'Coxinhas, kibe e bolinha de queijo · 18 unidades', p: 52.90 },
        { n: 'Pastel', d: 'Queijo, carne, calabresa ou mix · 10 unidades', p: 51.90 },
        { n: 'Pastel Carne Seca', d: 'Com requeijão cremoso · 8 unidades', p: 53.90 },
        { n: 'Pastel Filé Mignon', d: 'Com requeijão cremoso · 8 unidades', p: 63.90 },
        { n: 'Picanha com Mandioca e Fritas', p: 95.90 },
        { n: 'Porção Norival', d: 'Carne seca com mandioca · a porção da casa', p: 78.90, star: 1 },
        { n: 'Provolone à Milanesa', p: 60.90 },
        { n: 'Torresmo', d: 'Pururuca', p: 40.90 },
        { n: 'Barrinha de Cereal', d: 'Panceta', p: 43.90 }
      ]},
      { title: 'Porções frias', items: [
        { n: 'Amendoim', p: 12.90 },
        { n: 'Azeitonas', d: 'Chilenas com orégano', p: 24.90 },
        { n: 'Frios', d: 'Parmesão, gorgonzola, caponata e azeitonas · acompanha pão', p: 49.90 }
      ]}
    ]
  },
  {
    id: 'chapa', nav: 'Chapa & Grelhados', script: 'Na brasa', title: 'Chapa & Grelhados',
    img: 'img/grelhados.webp',
    groups: [
      { title: 'Porções na chapa', note: 'Aprox. 600 g · acompanha pão, farofa e vinagrete', items: [
        { n: 'Picanha', p: 164.90, star: 1 },
        { n: 'Filé Mignon', p: 145.90 },
        { n: 'Contra Filé', p: 105.90 },
        { n: 'Calabresa', p: 59.90 },
        { n: 'Chapa Mista', d: 'Contra filé, calabresa e frango', p: 93.90 },
        { n: 'Chapa com Fritas', d: 'Filé, frango e fritas', p: 91.90 },
        { n: 'Linguiça de Metro', p: 71.90 },
        { n: 'Adicional de Catupiry no rechaud', p: 12.90, extra: 1 }
      ]},
      { title: 'Grelhados', items: [
        { n: 'Contra-filé', d: 'Arroz, fritas e salada', p: 50.90 },
        { n: 'Picanha', d: 'Arroz, fritas, farofa e salada', p: 72.90 },
        { n: 'Filé Mignon', d: 'Arroz, fritas e salada', p: 61.90 },
        { n: 'Filé de Frango', d: 'Arroz, fritas e salada', p: 40.90 },
        { n: 'Salmão', d: 'Arroz e legumes', p: 61.90 }
      ]}
    ]
  },
  {
    id: 'pratos', nav: 'Pratos', script: 'À mesa', title: 'Pratos & Lanches',
    img: 'img/strogonoff.webp',
    groups: [
      { title: 'Pratos', items: [
        { n: 'Frango à Parmegiana', d: 'Arroz e fritas', p: 44.90 },
        { n: 'Filé Mignon à Parmegiana', d: 'Arroz e fritas', p: 60.90 },
        { n: 'Tilápia à Parmegiana', d: 'Arroz e fritas', p: 46.90 },
        { n: 'Strogonoff de Frango', d: 'Arroz e batata palha', p: 42.90 },
        { n: 'Strogonoff de Mignon', d: 'Arroz e batata palha', p: 57.90 },
        { n: 'Omelete da Casa', d: 'Recheado com muçarela e salada', p: 33.90 }
      ]},
      { title: 'Massa', items: [
        { n: 'Espaguete', d: 'Sugo, bolonhesa, 4 queijos ou alho e óleo', p: 43.90 }
      ]},
      { title: 'Lanches', items: [
        { n: 'Lanche de Picanha', d: 'Queijo, tomate, alface, pão francês', p: 42.90 },
        { n: 'Lanche de Filé Mignon', d: 'Queijo, tomate, alface, pão francês', p: 39.90 }
      ]},
      { title: 'Saladas', items: [
        { n: 'Caesar', d: 'Alface americana, tiras de frango, croutons, molho caesar e parmesão', p: 41.90 },
        { n: 'Mediterrânea', d: 'Alface americana, tomate cereja e iscas de salmão', p: 43.90 }
      ]},
      { title: 'Kids', items: [
        { n: 'Carninha', d: 'Baby beef com fritas e arroz', p: 35.90 },
        { n: 'Espaguete', d: 'Molho vermelho e tiras de frango', p: 32.90 },
        { n: 'Franguinho', d: 'Iscas de frango com fritas e arroz', p: 32.90 }
      ]},
      { title: 'Molhos extras', note: 'Cada molho R$ 5,90', items: [
        { n: 'Geleia de Pimenta', p: 5.90 },
        { n: 'Molho Chimichurri', p: 5.90 },
        { n: 'Maionese de Ervas', p: 5.90 },
        { n: 'Maionese ao Alho', p: 5.90 },
        { n: 'Molho Barbecue de Goiaba', p: 5.90 }
      ]}
    ]
  },
  {
    id: 'pizzas', nav: 'Pizzas', script: 'Pizzas', title: 'Pizzas',
    img: 'img/pizza.webp', side: 'img/pizzadoce.webp',
    groups: [
      { title: 'Salgadas', cols: ['Broto · 6 ped.', 'Grande · 12 ped.'], items: [
        { n: 'Aliche', d: 'Muçarela, aliche, tomate cereja e parmesão', ps: [80.90, 106.90] },
        { n: 'Abobrinha', d: 'Molho de tomate, muçarela, abobrinha, catupiry e batata palha', ps: [75.90, 101.90] },
        { n: 'Atum', d: 'Molho de tomate, atum em pedaços, cebola fatiada', ps: [75.90, 101.90] },
        { n: 'Berinjela', d: 'Molho de tomate, berinjela à milanesa, muçarela, parmesão', ps: [73.90, 95.90] },
        { n: 'Brasileira', d: 'Molho de tomate, atum, ovos, palmito e muçarela', ps: [75.90, 101.90] },
        { n: 'Brócolis', d: 'Molho de tomate, brócolis, muçarela, catupiry e bacon frito', ps: [75.90, 101.90] },
        { n: 'Calabresa', d: 'Molho de tomate, calabresa fatiada, cebola fatiada', ps: [73.90, 95.90] },
        { n: 'Calabresa com Muçarela', d: 'Molho de tomate, calabresa fatiada, cebola fatiada', ps: [73.90, 95.90] },
        { n: 'Carne Seca', d: 'Molho de tomate, carne seca, muçarela e catupiry', ps: [75.90, 101.90] },
        { n: 'Frango com Catupiry', d: 'Molho de tomate, frango desfiado, catupiry', ps: [73.90, 95.90] },
        { n: 'Filé Mignon', d: 'Molho de tomate, iscas de filé mignon, muçarela, catupiry e tomate cereja', ps: [80.90, 106.90], star: 1 },
        { n: 'Gratinata', d: 'Muçarela, catupiry e parmesão', ps: [75.90, 101.90] },
        { n: 'Italiana', d: 'Molho de tomate, muçarela, alho poró, gorgonzola', ps: [75.90, 101.90] },
        { n: 'Lombo Canadense', d: 'Molho de tomate, lombo canadense, catupiry, cebola', ps: [75.90, 101.90] },
        { n: 'Marguerita', d: 'Molho de tomate, muçarela, tomate cereja, parmesão, manjericão', ps: [75.90, 101.90] },
        { n: 'Moda do Chef', d: 'Molho de tomate, frango, catupiry, milho, muçarela, bacon e batata chips', ps: [75.90, 101.90], star: 1 },
        { n: 'Muçarela', d: 'Molho de tomate fresco, muçarela', ps: [75.90, 101.90] },
        { n: 'Napolitana', d: 'Molho de tomate, muçarela, tomates em pedaços, parmesão', ps: [73.90, 95.90] },
        { n: 'Palmito', d: 'Molho de tomate, palmito, muçarela', ps: [75.90, 101.90] },
        { n: 'Peperone', d: 'Molho de tomate, peperone, muçarela', ps: [75.90, 101.90] },
        { n: 'Portuguesa', d: 'Molho de tomate, presunto, ovos, ervilha, palmito, cebola, azeitona', ps: [75.90, 101.90] },
        { n: '4 Queijos', d: 'Molho de tomate, muçarela, requeijão, provolone e gorgonzola', ps: [75.90, 101.90] },
        { n: 'Rúcula', d: 'Búfala, tomate seco e orégano', ps: [75.90, 101.90] },
        { n: 'Salmão', d: 'Molho de tomate, iscas de salmão, muçarela de búfala e tomate cereja', ps: [80.90, 106.90] },
        { n: 'Siciliana', d: 'Molho de tomate, champignon, bacon, muçarela e rodelas de tomate', ps: [75.90, 101.90] }
      ]},
      { title: 'Doces', cols: ['Broto · 6 ped.', 'Grande · 12 ped.'], items: [
        { n: 'Banana Rústica', d: 'Banana, leite condensado e canela', ps: [70.90, 91.90] },
        { n: 'Banoffee', d: 'Banana, doce de leite e canela', ps: [73.90, 91.90] },
        { n: 'Brigadeiro', d: 'Chocolate, leite condensado e granulado', ps: [73.90, 91.90] },
        { n: 'Don Romeu', d: 'Catupiry e goiabada cascão', ps: [70.90, 91.90] },
        { n: 'Chocolate ao Leite com Morango', ps: [80.90, 101.90] }
      ]}
    ]
  },
  {
    id: 'sobremesas', nav: 'Sobremesas', script: 'Doce final', title: 'Sobremesas',
    img: 'img/petit.webp',
    groups: [
      { items: [
        { n: 'Petit Gâteau', d: 'Acompanha sorvete de creme', p: 35.90, star: 1 },
        { n: 'Brigadeiro Empanado', d: 'Acompanha sorvete de creme', p: 35.90 },
        { n: 'Brownie', d: 'Acompanha sorvete de creme', p: 32.90 },
        { n: 'Sorvete 2 bolas', d: 'Chocolate, creme ou morango', p: 19.90 },
        { n: 'Abacaxi Flambado', d: 'Acompanha sorvete de creme', p: 31.90 }
      ]}
    ]
  },
  {
    id: 'bebidas', nav: 'Bebidas & Chopp', script: 'Gelado', title: 'Bebidas, Chopp & Cervejas',
    img: 'img/vinho.webp', hideImg: 1,
    groups: [
      { title: 'Chopp', items: [
        { n: 'Caldereta', d: '300 ml', p: 14.90 },
        { n: 'Caneca', d: '340 ml', p: 16.90 },
        { n: 'Chopp de Vinho', d: '300 ml', p: 14.90 }
      ]},
      { title: 'Cervejas', items: [
        { n: 'Amstel', d: '600 ml', p: 20.90 },
        { n: 'Budweiser', d: '600 ml', p: 21.90 },
        { n: 'Heineken', d: '600 ml', p: 23.90 },
        { n: 'Original', d: '600 ml', p: 22.90 },
        { n: 'Eisenbahn', d: '600 ml', p: 21.90 },
        { n: 'Spaten', d: '600 ml', p: 22.90 },
        { n: 'Stella Artois', d: '600 ml', p: 22.90 },
        { n: 'Stella Artois sem glúten', d: '600 ml', p: 24.90 },
        { n: 'Serramalte', d: '600 ml', p: 22.90 },
        { n: 'Corona', d: '600 ml', p: 24.90 },
        { n: 'Long Neck', d: 'Heineken, Stella, Budweiser ou Spaten', p: 13.90 },
        { n: 'Long Neck 0%', d: 'Heineken ou Budweiser', p: 15.90 },
        { n: 'Corona Long Neck', p: 16.90 }
      ]},
      { title: 'Sem álcool & outras', items: [
        { n: 'Água', d: 'Com ou sem gás', p: 7.90 },
        { n: 'Refrigerantes', p: 11.90 },
        { n: 'Schweppes Citrus / Tônica', p: 11.90 },
        { n: 'H2O!', p: 13.90 },
        { n: 'Suco', d: 'Morango, laranja, maracujá, abacaxi ou melancia', p: 14.90 },
        { n: 'Suco com leite', d: 'Frutas a escolher', p: 15.90 },
        { n: 'Sucos mistos', p: 16.90 },
        { n: 'Limonada Suíça', p: 17.90 },
        { n: 'Água de coco', p: 10.90 },
        { n: 'Café Expresso', p: 8.90 },
        { n: 'Red Bull', p: 20.40 },
        { n: 'Smirnoff Ice', p: 17.90 },
        { n: 'Skol Beats', p: 17.90 },
        { n: 'Xeque Mate', p: 17.90 }
      ]}
    ]
  },
  {
    id: 'drinks', nav: 'Drinks', script: 'Drinks', title: 'Caipirinhas & Coquetéis',
    img: 'img/mule.webp', side: 'img/gin.webp',
    groups: [
      { title: 'Caipirinhas', note: 'Abacaxi, morango, kiwi, limão, melancia, lima da pérsia ou frutas vermelhas', items: [
        { n: 'Caipirinha de Cachaça', p: 28.90 },
        { n: 'Caipirinha de Saquê', p: 32.90 },
        { n: 'Caipirinha Vodka Smirnoff', p: 32.90 },
        { n: 'Caipirinha Vodka Premium', d: 'Absolut, Ketel One ou Stolichnaya', p: 38.90 }
      ]},
      { title: 'Coquetéis', items: [
        { n: 'Clássicos', d: 'Alexander, Espanhola, Piña Colada, Margarita, Mojito ou Sex on the Beach', p: 36.90 },
        { n: 'Aperol Spritz', d: 'Aperol, prosecco e água com gás', p: 36.90 },
        { n: 'Coquetel sem álcool', p: 32.90 },
        { n: 'Negroni', d: 'Campari, gin e vermute rosso', p: 41.90 },
        { n: 'Moscow Mule', d: 'Vodka, xarope de açúcar, suco de limão e espuma de gengibre artesanal', p: 38.90, star: 1 },
        { n: 'Pink Mule', d: 'Vodka, xarope de açúcar, suco de limão e espuma de frutas vermelhas artesanal', p: 39.90 },
        { n: 'Whisky Mule', d: 'Jack Daniel’s, xarope de açúcar, suco de limão e espuma de gengibre artesanal', p: 40.90 },
        { n: '43 Tropical', d: 'Licor 43, Red Bull Tropical e suco de laranja', p: 45.90 }
      ]},
      { title: 'Coquetéis de gin', items: [
        { n: 'G&T', d: 'Gin, água tônica + fruta a escolher', p: 37.90 },
        { n: 'G&T Fresh', d: 'Gin, pepino, limão e água tônica', p: 37.90 },
        { n: 'G&T Pink', d: 'Gin, geleia de morango e framboesa, xarope de morango e água tônica', p: 39.90 },
        { n: 'G&T Esmerald', d: 'Gin, geleia e xarope de maçã verde, alecrim e água tônica', p: 39.90 },
        { n: 'G&T 3 Limões', d: 'Gin, limão siciliano, tahiti e lima da pérsia e água tônica', p: 37.90 },
        { n: 'G&T Norival', d: 'Gin, morango, maracujá, fatia de laranja e Red Bull Tropical', p: 42.90, star: 1 },
        { n: 'G&T Energy', d: 'Gin + fruta a escolher e Red Bull (consulte sabores)', p: 42.90 },
        { n: 'Gin Fruit Gourmet', d: 'Gin premium, tônica, hortelã, pimenta rosa, cravo, mel e frutas a escolha', p: 41.90 },
        { n: 'Gin Red Mule', d: 'Gin premium, frutas vermelhas, Red Bull de melancia, xarope de morango e espuma de gengibre artesanal', p: 45.90 }
      ]}
    ]
  },
  {
    id: 'destilados', nav: 'Destilados', script: 'Destilados', title: 'Cachaças, Gin, Vodka & Whisky',
    img: 'img/tinto.webp', hideImg: 1,
    groups: [
      { title: 'Gin', cols: ['Dose', 'Garrafa', 'Combo*'], items: [
        { n: 'Nacional', ps: [24.90, 249.90, null] },
        { n: 'Importado', d: 'Tanqueray, Beefeater ou Bombay', ps: [32.90, 319.90, 369.90] }
      ]},
      { title: 'Vodka', cols: ['Dose', 'Garrafa', 'Combo*'], items: [
        { n: 'Smirnoff', ps: [20.90, 209.90, 259.90] },
        { n: 'Absolut', ps: [29.90, 299.90, 349.90] },
        { n: 'Ciroc', ps: [42.90, 429.90, 479.90] },
        { n: 'Grey Goose', ps: [38.90, 389.90, 439.90] }
      ]},
      { title: 'Whisky', cols: ['Dose', 'Garrafa', 'Combo*'], note: '*Combo: garrafa + 4 energéticos', items: [
        { n: 'Jack Daniel’s', ps: [37.90, 379.90, 429.90] },
        { n: 'Jack Daniel’s Honey', ps: [37.90, 379.90, 429.90] },
        { n: 'Red Label', d: '8 anos', ps: [31.90, 319.90, 369.90] },
        { n: 'Black Label', d: '12 anos', ps: [41.90, 419.90, 469.90] },
        { n: 'Blue Label', d: '21 anos', ps: [125.90, 1499.00, null] }
      ]},
      { title: 'Cachaças', items: [
        { n: 'Boazinha', d: 'Minas Gerais', p: 14.90 },
        { n: 'Busca Vida', d: 'São Paulo', p: 18.90 },
        { n: 'Germana', d: 'Minas Gerais', p: 18.90 },
        { n: 'Orgulho Mineiro', d: 'Minas Gerais', p: 14.90 },
        { n: 'Salinas', d: 'Minas Gerais', p: 14.90 },
        { n: 'Seleta', d: 'Minas Gerais', p: 14.90 },
        { n: 'Vale Verde', d: 'Minas Gerais', p: 18.90 }
      ]},
      { title: 'Aperitivos', items: [
        { n: 'Amarula', p: 28.90 },
        { n: 'Baileys', p: 25.90 },
        { n: 'Campari', p: 19.90 },
        { n: 'Conhaque Domecq', p: 14.90 },
        { n: 'Conhaque Fundador', p: 36.90 },
        { n: 'Cointreau', p: 27.90 },
        { n: 'Jägermeister', p: 30.90 },
        { n: 'Licor 43', p: 31.90 },
        { n: 'Rum Bacardi', p: 13.90 },
        { n: 'Steinhäger Becosa', p: 17.90 },
        { n: 'Tequila Ouro / Prata', p: 31.90 }
      ]}
    ]
  },
  {
    id: 'vinhos', nav: 'Vinhos', script: 'Adega', title: 'Vinhos',
    img: 'img/tinto.webp', side: 'img/branco.webp',
    wine: true,
    groups: [
      { title: 'Tintos', items: [
        { n: 'Cabernet Sauvignon Varietal', w: 'Viento del Mar · Seco', c: 'cl', p: 80,
          d: 'Vinho fácil e agradável de beber. Corpo médio, aroma típico da variedade Cabernet Sauvignon. Persistência leve e intensidade média. Equilibrado.',
          h: 'Grelhados, como filé mignon, baby beef e linguiça toscana.' },
        { n: 'Cabernet Sauvignon Reserva', w: 'Los Riscos · Seco', c: 'cl', p: 90,
          d: 'Vinho macio e elegante. Levemente encorpado e bem aromático. A presença do carvalho é sutil e arredonda o vinho, tornando-o equilibrado, gentil e de boa drinkability.',
          h: 'Massas ao molho vermelho, carnes com pouca gordura e petiscos.' },
        { n: 'Malbec Varietal', w: 'Náufrago · Seco', c: 'ar', p: 95,
          d: 'Vinho fácil e agradável de beber. Corpo médio, aroma típico da variedade Malbec. Persistência leve, intensidade média e uma agradável acidez.',
          h: 'Carnes, como bananinha, picanha e contra filé.' },
        { n: 'Cabernet Malbec Reserva', w: 'DV Catena · Seco', c: 'ar', p: 170, star: 1,
          d: 'Vinho de entrada da premiada Vinícola Catena Zapata. Intenso, espirituoso, encorpado e persistente. Um dos grandes representantes da melhor expressão da emblemática uva Malbec.',
          h: 'Pratos de sabor intenso e carnes gordurosas, como bananinha e picanha. Excelente também para uma apreciação solitária.' },
        { n: 'Carmenere', w: 'Viento del Mar', c: 'cl', p: 80,
          d: 'Ícone da vinicultura chilena, nos brinda com um tinto macio e muito agradável de beber. Com tanino levíssimo e bom corpo, sem deixar de ter a estrutura que se espera em um tinto.' }
      ]},
      { title: 'Brancos & Espumantes', items: [
        { n: 'Sauvignon Blanc', w: 'Viento del Mar', c: 'cl', p: 80,
          d: 'Aroma complexo que remete a frutas tropicais de polpa branca. Acidez potente e extremamente agradável.',
          h: 'Sabores persistentes, como tilápia empanada, bolinhos de bacalhau e anéis de cebola.' },
        { n: 'Chardonnay Varietal', w: 'Viento del Mar · Seco', c: 'cl', p: 90,
          d: 'Vinho elegante e agradável de beber. Aroma e nuances típicas da Chardonnay. Corpo médio e bem estruturado. Boa persistência e intensidade de sabor.',
          h: 'Sua acidez garante harmonização com saladas, peixes grelhados, peixes empanados ou simplesmente para bebericar.' },
        { n: 'Prosecco', w: 'Panizzon / Salton · Seco', c: 'br', p: 90,
          d: 'O terroir do sul do Brasil garante um bom desenvolvimento da variedade Prosecco. Espumante versátil de perlage fino, intenso e contínuo. Leve amargor lhe garante perfeita drinkability: jovial e fácil de agradar.' },
        { n: 'Moscatel', w: 'Salton · Suave', c: 'br', p: 90,
          d: 'Adocicado, e o moscatel nacional está entre os melhores do mundo. Agradável e delicioso. Sempre bem gelado, servido em pequenas porções para manter a temperatura. Perfeito para bebericar ou celebrar.' }
      ]}
    ]
  }
];

window.RODIZIO = {
  salgadas: ['Abobrinha', 'Brócolis com Catupiry', 'Brócolis com Mussarela', 'Calabresa Acebolada', 'Calabresa Acebolada com Ovo',
    'Calabresa com Catupiry', 'Calabresa com Mussarela', 'Dois Queijos', 'Milho com Mussarela', 'Milho com Mussarela e Bacon',
    'Mussarela', 'Napolitana', 'Peperone', 'Peperone com Catupiry', 'Portuguesa', 'Quatro Queijos', 'Escarola',
    'Frango com Catupiry', 'Frango com Catupiry e Milho', 'Frango com Catupiry e Mussarela', 'Lombo Canadense com Catupiry',
    'Lombo Canadense com Mussarela', 'Marguerita'],
  doces: ['Banana Rústica', 'Abacaxi', 'Chocolate ao Leite', 'Brigadeiro', 'Romeu e Julieta']
};
