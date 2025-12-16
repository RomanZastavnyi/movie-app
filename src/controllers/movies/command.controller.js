import { Movie } from '../../models/index.js';

export const create = async (req, res) => {
  try {
    let { title, year, format, actors } = req.body;

    if (Array.isArray(actors)) {
      actors = actors.join(', ');
    }

    const movie = await Movie.create({ title, year, format, actors });
    return res.status(201).json(movie);
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: 'Error creating movie' });
  }
};

export const update = async (req, res) => {
  try {
    const { id } = req.params;
    let { title, year, format, actors } = req.body;

    const updateData = {};
    if (title) updateData.title = title;
    if (year) updateData.year = year;
    if (format) updateData.format = format;
    if (actors) {
      updateData.actors = Array.isArray(actors) ? actors.join(', ') : actors;
    }

    const [updateCount] = await Movie.update(updateData, { where: { id } });
    if (updateCount === 0) {
      return res.status(404).json({ message: 'Movie not found or no changes made' });
    }

    return res.status(200).json({ message: 'Movie updated successfully' });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: 'Error updating movie' });
  }
};

export const remove = async (req, res) => {
  try {
    const deletedCount = await Movie.destroy({ where: { id: req.params.id } });
    if (deletedCount === 0) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    return res.status(200).json({ message: 'Movie deleted successfully' });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: 'Error deleting movie' });
  }
};