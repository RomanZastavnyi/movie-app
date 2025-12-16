import multer from 'multer';

// Зберігаємо файл в буфері (RAM), а не на диску
const storage = multer.memoryStorage();

const upload = multer({ 
  storage,
  // (Опціонально) Обмеження на розмір файлу та тип
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
});

export default upload;