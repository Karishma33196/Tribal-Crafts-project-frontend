const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'database-1.cqpcwc6cytd2.us-east-1.rds.amazonaws.com',
  user: 'admin',
  password: 'admin123456',
  database: 'database_1'
});

connection.query('SELECT * FROM products', function(err, results, fields) {
  if (err) {
    console.error('Error fetching products:', err.message);
  } else {
    console.log('Products:', JSON.stringify(results, null, 2));
  }
  
  connection.query('SELECT * FROM users WHERE role = "ROLE_ARTISAN"', function(err, users) {
      if (err) {
          console.error('Error fetching users:', err.message);
      } else {
          console.log('Artisans:', JSON.stringify(users, null, 2));
      }
      connection.end();
  });
});
