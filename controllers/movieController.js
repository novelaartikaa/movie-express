import MovieModel from "../models/movieModel.js";

export const listMovie = async (req, res) => {
  try {
    const data = await MovieModel.find({});
    res.status(200).json({
      message: "List movie berhasil diambil",
      data: data,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      data: null,
    });
  }
};

export const getMovieById = async (req, res) => {
  try {
    const { id } = req.params;
    const found = await MovieModel.findById(id);
    if (!found) {
      return res.status(404).json({
        message: "Movie tidak ditemukan",
        data: null,
      });
    }
    res.status(200).json({
      message: "Movie ditemukan",
      data: found,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      data: null,
    });
  }
};

export const createMovie = async (req, res) => {
  try {
    const { judul, tahunRilis, sutradara } = req.body;

    if (!judul || !tahunRilis || !sutradara) {
      return res.status(400).json({
        message: "Field 'judul', 'tahunRilis', dan 'sutradara' wajib diisi",
      });
    }

    const response = await MovieModel.create({ judul, tahunRilis, sutradara });

    res.status(201).json({
      message: "Movie berhasil dibuat",
      data: response,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      data: null,
    });
  }
};

export const updateMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const { judul, tahunRilis, sutradara } = req.body;

    const updated = await MovieModel.findByIdAndUpdate(
      id,
      { judul, tahunRilis, sutradara },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        message: "Movie tidak ditemukan",
      });
    }

    res.status(200).json({
      message: "Movie berhasil diperbarui",
      data: updated,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      data: null,
    });
  }
};

export const deleteMovie = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await MovieModel.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({
        message: "Movie tidak ditemukan",
      });
    }

    res.status(200).json({
      message: "Movie berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      data: null,
    });
  }
};
