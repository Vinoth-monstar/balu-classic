CREATE TABLE IF NOT EXISTS menu_categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  blurb TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '',
  position INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS menu_items (
  id TEXT PRIMARY KEY,
  category_id TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  price_rupees INTEGER,
  jain INTEGER NOT NULL DEFAULT 0,
  greatest_hit INTEGER NOT NULL DEFAULT 0,
  image_url TEXT NOT NULL DEFAULT '',
  position INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS shops (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  seating TEXT NOT NULL DEFAULT '',
  address TEXT NOT NULL,
  phone TEXT NOT NULL DEFAULT '',
  latitude REAL NOT NULL,
  longitude REAL NOT NULL,
  image_url TEXT NOT NULL DEFAULT '',
  position INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS site_settings (
  id TEXT PRIMARY KEY,
  value TEXT NOT NULL DEFAULT ''
);
INSERT OR IGNORE INTO menu_categories (id, name, blurb, image_url, position) VALUES
 ('sandwiches', 'Sandwiches & toasts', 'Classic Bombay-style sandwiches on soft white bread, served plain or toasted.', 'https://files.monstarx.app/u9oloanbc0/public/images/cat-sandwiches.webp', 1),
 ('grills', 'Grills', 'Big triple-layer sandwiches on jumbo bread, grilled crisp on the outside and packed with filling.', 'https://files.monstarx.app/u9oloanbc0/public/images/cat-grills.webp', 2),
 ('frankies', 'Frankies', 'Hot, freshly rolled wraps packed with vegetables, paneer or cheese, with Balu''s secret frankie masala.', 'https://files.monstarx.app/u9oloanbc0/public/images/cat-frankies.webp', 3),
 ('pizzas', 'Pizzas', 'Thin, crispy base with Balu''s own tomato sauce, topped with fresh vegetables and melted cheese.', 'https://files.monstarx.app/u9oloanbc0/public/images/cat-pizzas.webp', 4),
 ('juices', 'Juices & shakes', 'Freshly squeezed seasonal juices, milkshakes, and cold drinks to wash it all down.', 'https://files.monstarx.app/u9oloanbc0/public/images/cat-juices.webp', 5),
 ('hot-drinks', 'Hot drinks', 'Cutting chai, special tea and hot coffee, made fresh throughout the day.', 'https://files.monstarx.app/u9oloanbc0/public/images/cat-hot-drinks.webp', 6);
INSERT OR IGNORE INTO menu_items (id, category_id, name, description, jain, greatest_hit, image_url, position) VALUES
 ('veg-sandwich', 'sandwiches', 'Veg sandwich', '', 0, 0, '', 1),
 ('veg-cheese-sandwich', 'sandwiches', 'Veg cheese sandwich', 'The classic Bombay veg sandwich. Mint and coriander chutney, sliced cucumber, beetroot and tomato, boiled potato, amul butter, and cheese on top.', 0, 1, 'https://files.monstarx.app/u9oloanbc0/public/images/hit-veg-cheese-sandwich.webp', 2),
 ('cheese-toast-sandwich', 'sandwiches', 'Cheese toast sandwich', 'The same classic sandwich, toasted until the bread is crisp and the cheese melts into the vegetables.', 0, 1, 'https://files.monstarx.app/u9oloanbc0/public/images/hit-cheese-toast.webp', 3),
 ('balus-special-toast', 'sandwiches', 'Balu''s special toast', '', 0, 0, '', 4),
 ('veg-cheese-grill', 'grills', 'Veg cheese grill', '', 0, 0, '', 1),
 ('balus-special-grill', 'grills', 'Balu''s special grill', '', 0, 0, '', 2),
 ('chocolate-cheese-grill', 'grills', 'Chocolate cheese grill', '', 0, 0, '', 3),
 ('paneer-tikka-grill', 'grills', 'Paneer tikka grill', '', 0, 0, '', 4),
 ('veg-frankie', 'frankies', 'Veg frankie', '', 0, 0, '', 1),
 ('cheese-frankie', 'frankies', 'Cheese frankie', '', 0, 0, '', 2),
 ('schezwan-frankie', 'frankies', 'Schezwan frankie', '', 0, 0, '', 3),
 ('paneer-cheese-frankie', 'frankies', 'Paneer cheese frankie', '', 0, 0, '', 4),
 ('veg-paneer-frankie', 'frankies', 'Veg paneer frankie', 'Spiced paneer and crunchy onions, rolled in a fresh roti with Balu''s frankie masala and tangy green chutney.', 0, 1, 'https://files.monstarx.app/u9oloanbc0/public/images/hit-paneer-frankie.webp', 5),
 ('margherita-pizza', 'pizzas', 'Margherita pizza', '', 0, 0, '', 1),
 ('veg-cheese-pizza', 'pizzas', 'Veg cheese pizza', '', 0, 0, '', 2),
 ('balus-special-pizza', 'pizzas', 'Balu''s special pizza', '', 0, 0, '', 3),
 ('jain-veg-pizza', 'pizzas', 'Jain veg pizza', '', 1, 0, '', 4),
 ('mosambi-juice', 'juices', 'Mosambi juice', '', 0, 0, '', 1),
 ('ganga-jamuna', 'juices', 'Ganga jamuna', '', 0, 0, '', 2),
 ('mango-milkshake', 'juices', 'Mango milkshake', '', 0, 0, '', 3),
 ('cold-coffee', 'juices', 'Cold coffee', '', 0, 0, '', 4),
 ('special-tea', 'hot-drinks', 'Special tea', '', 0, 0, '', 1),
 ('masala-chai', 'hot-drinks', 'Masala chai', '', 0, 0, '', 2),
 ('hot-coffee', 'hot-drinks', 'Hot coffee', '', 0, 0, '', 3),
 ('nescafe', 'hot-drinks', 'Nescafe', '', 0, 0, '', 4);
INSERT OR IGNORE INTO shops (id, name, seating, address, phone, latitude, longitude, image_url, position) VALUES
 ('gokhale-road', 'Gokhale Road', 'Chairs outside', 'Shop 18, Om Siddhi (SRA) CHS, Gokhale Road (South) and Shankar Gharekar Marg, Dadar West, Mumbai 400028', '93228 66652', 19.0212, 72.8382, 'https://files.monstarx.app/u9oloanbc0/public/images/shop-gokhale-road.webp', 1),
 ('kamgar-stadium', 'Kamgar Stadium', 'Stand and eat, or take away', 'Shop 3, Bohari Chawl, opposite Kamgar Stadium, S. B. Marg, Dadar, Mumbai 400028', '', 19.0124, 72.8387, 'https://files.monstarx.app/u9oloanbc0/public/images/shop-kamgar-stadium.webp', 2),
 ('dadar-east', 'Dadar East', 'Stand and eat, or take away', 'Aarey stall, near Bharatkshetra Sarees, Dada Saheb Phalke Marg, Dadar East, Mumbai 400014', '', 19.0171, 72.8448, 'https://files.monstarx.app/u9oloanbc0/public/images/shop-dadar-east.webp', 3);
INSERT OR IGNORE INTO site_settings (id, value) VALUES
 ('phone', '93228 66652'),
 ('whatsapp', '93228 66652'),
 ('hours', 'Every day, 11 am to 11.30 pm'),
 ('fssai_number', ''),
 ('party_advance', '');
