import { Op } from 'sequelize';
import { Movie } from '../../models/index.js';

export const getOne = async (req, res) => {
  try {
    const movie = await Movie.findByPk(req.params.id);
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    return res.json(movie);
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: 'Error fetching movie' });
  }
};

export const getMany = async (req, res) => {
  try {

    let { sort, order, limit, offset } = req.query;

    limit = parseInt(limit) || 20;
    // Якщо offset не передали, беремо 0 (початок списку)
    offset = parseInt(offset) || 0;

    // Я б краще зробив валідацію вхідних данних, наприклад за допомогою zod описати схему вхідного обєкта, та перевіряти
    // Або хоча б функцію, для перевірки на точність данних, наприклад щоб не прийшло order=ASC1111
    sort = req.query.sort ?? 'createdAt';
    order = req.query.order ?? 'DESC';

    const whereQuery = getQuery(req.query);
    const movies = await Movie.findAndCountAll({
      where: whereQuery,
      limit,
      offset,
      order: [[sort, order]]
    });

    return res.json({
      data: movies.rows,
      meta: {
        total: movies.count,
        limit,
        offset
      }
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: 'Error fetching movies' });
  }
};

const getQuery = (query) => {
  const {
    actor,
    title,
    search,
  } = query;

  const resultQuery = {};

  if (search) {
    resultQuery[Op.or] = [
      { title: { [Op.like]: `%${search}%` } },
      { actors: { [Op.like]: `%${search}%` } }
    ];
  } else {
    if (actor) {
      resultQuery.actors = {
        [Op.like]: `%${actor}%`
      };
    }

    if (title) {
      resultQuery.title = {
        [Op.like]: `%${title}%`
      };
    }
  }

  return resultQuery;
};