CREATE DATABASE IF NOT EXISTS vibes_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE vibes_db;

-- Users
CREATE DATABASE IF NOT EXISTS vibes_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE vibes_db;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  address TEXT,
  phone_number VARCHAR(20),
  role ENUM('user', 'admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- Artists
CREATE TABLE artists (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  bio TEXT,
  country VARCHAR(50)
);

-- Categories
CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  description TEXT
);

-- Styles
CREATE TABLE styles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL
);

-- Products
CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  artist_id INT,
  category_id INT,
  release_year INT,
  format ENUM('Vinilo', 'CD', 'Cassette') NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  stock INT NOT NULL,
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (artist_id) REFERENCES artists(id),
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE TABLE tracks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  product_id INT NOT NULL,
  track_number INT NOT NULL,
  title VARCHAR(200) NOT NULL,
  duration VARCHAR(10),
  FOREIGN KEY (product_id) REFERENCES products(id)
);


-- Insert artists
INSERT INTO artists (name, bio, country) VALUES
('The Beatles', 'Banda británica icónica de los 60', 'UK'),
('Pink Floyd', 'Pioneros del rock progresivo', 'UK'),
('Michael Jackson', 'Rey del pop', 'USA'),
('Los Prisioneros', 'Banda chilena de new wave/post-punk', 'Chile'),
('Guns N’ Roses', 'Banda de hard rock de Los Ángeles', 'USA'),
('Pearl Jam', 'Banda de grunge de Seattle', 'USA'),
('Nirvana', 'Banda de grunge, ícono de los 90', 'USA'),
('Tears For Fears', 'Dúo británico de new wave', 'UK'),
('Depeche Mode', 'Banda de synth-pop electrónico', 'UK'),
('Erasure', 'Dúo de synth-pop de los 80', 'UK'),
('Daft Punk', 'Dúo francés de house/electrónica', 'France'),
('The Cure', 'Banda de post-punk/gótico', 'UK');

-- Insert categories
INSERT INTO categories (name, description) VALUES
('Rock', 'Álbumes de rock clásico, progresivo, alternativo'),
('Pop', 'Álbumes pop de diversas épocas'),
('Electronic', 'Música electrónica, house, synth-pop');

-- Insert styles
INSERT INTO styles (name) VALUES
('Classic Rock'), ('Prog Rock'), ('Pop Rock'), ('Synth-pop'),
('Grunge'), ('New Wave'), ('Post-Punk'), ('House'), ('Disco');

-- Insert products (15 álbumes con rutas locales)
INSERT INTO products (title, artist_id, category_id, release_year, format, price, stock, image_url) VALUES
('Abbey Road', 1, 1, 1969, 'Vinilo', 44990, 10, '/img/albums/abbey_road.jpg'),
('The Dark Side of the Moon', 2, 1, 1973, 'Vinilo', 39990, 8, '/img/albums/dark_side.jpg'),
('The Wall', 2, 1, 1979, 'CD', 15990, 12, '/img/albums/the_wall.jpg'),
('Thriller', 3, 2, 1982, 'CD', 14990, 15, '/img/albums/thriller.jpg'),
('La voz de los 80', 4, 1, 1984, 'Cassette', 9990, 6, '/img/albums/voz_80.jpg'),
('Corazones', 4, 2, 1990, 'CD', 12990, 9, '/img/albums/corazones.jpg'),
('Appetite for Destruction', 5, 1, 1987, 'Vinilo', 29990, 7, '/img/albums/appetite.jpg'),
('Ten', 6, 1, 1991, 'CD', 13990, 11, '/img/albums/ten.jpg'),
('Nevermind', 7, 1, 1991, 'Vinilo', 32990, 5, '/img/albums/nevermind.jpg'),
('Songs from the Big Chair', 8, 2, 1985, 'CD', 14990, 10, '/img/albums/big_chair.jpg'),
('Violator', 9, 3, 1990, 'CD', 15990, 8, '/img/albums/violator.jpg'),
('Greatest Hits', 10, 3, 2003, 'CD', 13990, 12, '/img/albums/erasure_hits.jpg'),
('Discovery', 11, 3, 2001, 'Vinilo', 34990, 6, '/img/albums/discovery.jpg'),
('Greatest Hits', 12, 1, 2001, 'CD', 12990, 9, '/img/albums/cure_hits.jpg'),
('Sgt. Pepper’s Lonely Hearts Club Band', 1, 1, 1967, 'Vinilo', 38990, 4, '/img/albums/sgt_peppers.jpg');

INSERT INTO tracks (product_id, track_number, title, duration) VALUES
(1, 1, 'Come Together', '4:19'),
(1, 2, 'Something', '3:03'),
(1, 3, "Maxwell's Silver Hammer", '3:27'),
(1, 4, 'Oh! Darling', '3:26'),
(1, 5, "Octopus\'s Garden", '2:51'),
(1, 6, "I Want You (She\'s So Heavy)", '7:47'),
(1, 7, 'Here Comes the Sun', '3:05'),
(1, 8, 'Because', '2:45'),
(1, 9, 'You Never Give Me Your Money', '4:02'),
(1, 10, 'Sun King', '2:26'),
(1, 11, 'Mean Mr. Mustard', '1:06'),
(1, 12, 'Polythene Pam', '1:12'),
(1, 13, 'She Came in Through the Bathroom Window', '1:57'),
(1, 14, 'Golden Slumbers', '1:31'),
(1, 15, 'Carry That Weight', '1:36'),
(1, 16, 'The End', '2:05'),
(1, 17, 'Her Majesty', '0:23');