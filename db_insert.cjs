const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'db-1.cqpcwc6cytd2.us-east-1.rds.amazonaws.com',
  user: 'admin',
  password: 'admin123456',
  database: 'Backend'
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting: ' + err.stack);
    return;
  }
  console.log('Connected to AWS RDS DB');

  const insertProductsQuery = `
    INSERT INTO products (name, price, image_url, description, tribe, category, state_name, stock, customizable, materials, care_instructions)
    VALUES 
    ('Authentic Warli Painting', 1500, '/images/warli_painting.png', 'Traditional Warli art depicting village life, hand-painted on canvas.', 'Warli', 'Paintings', 'Maharashtra', 10, false, 'Canvas, Mud, Rice paste', 'Keep away from direct sunlight'),
    ('Dhokra Metal Horse', 3200, '/images/dhokra_craft.png', 'Ancient brass casting art form from Chhattisgarh, perfect for decor.', 'Dhokra', 'Metal Craft', 'Chhattisgarh', 5, false, 'Brass, Bronze', 'Wipe with dry cloth'),
    ('Handwoven Bamboo Basket', 850, '/images/bamboo_basket.png', 'Intricate bamboo basket handcrafted by artisans of North East India.', 'Bodo', 'Bamboo', 'Assam', 20, false, 'Bamboo, Cane', 'Keep in dry place'),
    ('Naga Beaded Necklace', 1200, '/images/traditional_bg.png', 'Vibrant traditional beaded necklace with brass bell pendants.', 'Naga', 'Jewelry', 'Nagaland', 15, true, 'Glass beads, Brass', 'Keep away from moisture'),
    ('Terracotta Cooking Handi', 600, '/images/traditional_bg.png', 'Earthen pot perfect for slow-cooking traditional Indian curries.', 'Bhils', 'Pottery', 'Rajasthan', 30, false, 'Clay, Terracotta', 'Soak in water before first use'),
    ('Handwoven Mizo Puan (Shawl)', 2500, '/images/traditional_bg.png', 'Beautifully woven traditional Mizo shawl with intricate geometric patterns.', 'Mizo', 'Textiles', 'Mizoram', 8, false, 'Cotton, Silk', 'Dry clean only'),
    ('Bamboo Water Bottle', 450, '/images/bamboo_basket.png', 'Eco-friendly water bottle crafted from naturally treated bamboo.', 'Khasi', 'Bamboo', 'Meghalaya', 50, true, 'Bamboo, Copper inner', 'Hand wash only'),
    ('Gond Art Canvas (Deer)', 1800, '/images/warli_painting.png', 'Vivid Gond tribal painting featuring intricate dot work and nature motifs.', 'Gond', 'Paintings', 'Madhya Pradesh', 12, false, 'Canvas, Acrylic', 'Avoid direct sunlight'),
    ('Dokra Brass Earrings', 850, '/images/dhokra_craft.png', 'Unique lost-wax cast brass earrings with antique finish.', 'Santhal', 'Jewelry', 'Odisha', 25, false, 'Brass', 'Polish with lemon and salt'),
    ('Sabai Grass Planter', 550, '/images/traditional_bg.png', 'Sturdy and beautiful hand-woven planter basket.', 'Santhal', 'Textiles', 'Odisha', 40, false, 'Sabai Grass', 'Keep dry, dust regularly'),
    ('Longpi Black Pottery Mug', 400, '/images/traditional_bg.png', 'Distinctive black pottery mug made without a potter\\'s wheel.', 'Tangkhul Naga', 'Pottery', 'Manipur', 35, false, 'Serpentine rock, Clay', 'Microwave safe')
  `;

  connection.query(insertProductsQuery, (error, results) => {
    if (error) {
      console.error('Error inserting products:', error);
    } else {
      console.log('Successfully inserted 11 diverse tribal products into AWS RDS!');
    }
    connection.end();
  });
});
