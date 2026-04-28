const mysql = require('mysql2/promise');

async function updateImages() {
  const connection = await mysql.createConnection({
    host: 'db-1.cqpcwc6cytd2.us-east-1.rds.amazonaws.com',
    user: 'admin',
    password: 'admin123456',
    database: 'Backend'
  });

  console.log('Connected to AWS RDS DB for Image Update');

  const updates = [
    { name: 'Naga Beaded Necklace', img: '/images/naga_necklace.png' },
    { name: 'Terracotta Cooking Handi', img: '/images/terracotta_handi.png' },
    { name: 'Handwoven Mizo Puan (Shawl)', img: '/images/mizo_shawl.png' },
    { name: 'Bamboo Water Bottle', img: '/images/bamboo_bottle.png' },
    { name: 'Gond Art Canvas (Deer)', img: '/images/gond_canvas.png' },
    { name: 'Dokra Brass Earrings', img: '/images/dokra_earrings.png' },
    { name: 'Sabai Grass Planter', img: '/images/sabai_planter.png' },
    { name: 'Longpi Black Pottery Mug', img: '/images/longpi_mug.png' }
  ];

  for (const update of updates) {
    const [result] = await connection.execute(
      'UPDATE products SET image_url = ? WHERE name = ?',
      [update.img, update.name]
    );
    console.log(`Updated ${update.name}: ${result.affectedRows} rows affected`);
  }

  await connection.end();
  console.log('Finished updating image URLs!');
}

updateImages().catch(err => {
  console.error("Error updating images", err);
});
