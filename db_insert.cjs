const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'klus59'
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting: ' + err.stack);
    return;
  }
  console.log('Connected to DB');

  const insertProductsQuery = `
    INSERT INTO products (name, price, image_url, description, tribe, category, state_name, stock, customizable, materials, care_instructions)
    VALUES 
    ('Authentic Warli Painting', 1500, '/images/warli_painting.png', 'Traditional Warli art depicting village life, hand-painted on canvas.', 'Warli', 'Art', 'Maharashtra', 10, false, 'Canvas, Mud, Rice paste', 'Keep away from direct sunlight'),
    ('Dhokra Metal Horse', 3200, '/images/dhokra_craft.png', 'Ancient brass casting art form from Chhattisgarh, perfect for decor.', 'Dhokra', 'Metal Craft', 'Chhattisgarh', 5, false, 'Brass, Bronze', 'Wipe with dry cloth'),
    ('Handwoven Bamboo Basket', 850, '/images/bamboo_basket.png', 'Intricate bamboo basket handcrafted by artisans of North East India.', 'Bodo', 'Bamboo', 'Assam', 20, false, 'Bamboo, Cane', 'Keep in dry place')
  `;

  connection.query(insertProductsQuery, (error, results) => {
    if (error) {
      console.error('Error inserting products:', error);
    } else {
      console.log('Successfully inserted mock products!');
    }
    connection.end();
  });
});
