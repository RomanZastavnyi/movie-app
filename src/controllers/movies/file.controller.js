import { Movie } from '../../models/index.js';

export const importFile = async (req, res) => {
    try {
      // 1. Перевірка наявності файлу
      if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded' });
      }
  
      // 2. Отримуємо текст із буфера
      const fileContent = req.file.buffer.toString('utf8');
  
      // 3. Парсинг тексту
      const moviesToCreate = parseMoviesText(fileContent);
  
      if (moviesToCreate.length === 0) {
        return res.status(400).json({ message: 'No valid movies found in file' });
      }
  
      // 4. Масове збереження в БД  
      let importedCount = 0;
      
      // Зберігаємо по одному, щоб валідація моделі (наприклад ENUM формату) 
      // не вбила весь процес через одну помилку, або використовуємо bulkCreate
      for (const movieData of moviesToCreate) {
        try {
          // Перевіримо чи такий фільм вже є (Title + Year) - опціонально
          const exists = await Movie.findOne({ 
            where: { title: movieData.title, year: movieData.year } 
          });
  
          if (!exists) {
            await Movie.create(movieData);
            importedCount++;
          }
        } catch (err) {
          console.warn(`Skipping movie "${movieData.title}": ${err.message}`);
        }
      }
  
      return res.status(201).json({ 
        message: 'File processed', 
        imported: importedCount, 
        totalFound: moviesToCreate.length 
      });
  
    } catch (e) {
      console.error(e);
      return res.status(500).json({ message: 'Error importing file' });
    }
  };
  
  // --- Допоміжна функція парсингу ---
  function parseMoviesText(text) {
    const movies = [];
    
    // Розбиваємо текст на блоки, використовуючи подвійний перенос рядка
    // Регулярка /\n\s*\n/ враховує випадкові пробіли між пустими рядками
    const blocks = text.split(/\n\s*\n/);
  
    blocks.forEach(block => {
      const lines = block.split('\n');
      const movie = {};
  
      lines.forEach(line => {
        const cleanLine = line.trim();
        if (cleanLine.startsWith('Title:')) {
          movie.title = cleanLine.replace('Title:', '').trim();
        } else if (cleanLine.startsWith('Release Year:')) {
          movie.year = parseInt(cleanLine.replace('Release Year:', '').trim());
        } else if (cleanLine.startsWith('Format:')) {
          movie.format = cleanLine.replace('Format:', '').trim();
        } else if (cleanLine.startsWith('Stars:')) {
          movie.actors = cleanLine.replace('Stars:', '').trim();
        }
      });
  
      // Додаємо тільки якщо є хоча б назва
      if (movie.title && movie.year && movie.format && movie.actors) {
        movies.push(movie);
      }
    });
  
    return movies;
  }