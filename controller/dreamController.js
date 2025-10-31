import dreamSchema from "../model/dreamSchema.js";

export const createDream = async (req, res) => {
  try {
    const request = req.body;

    const response = await dreamSchema.create({
      dreamDate: request.dreamDate,
      title: request.title,
      description: request.description,
    });

    res.status(201).json({
      message: "jurnal mimpi berhasil dibuat",
      data: response,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      data: null,
    });
  }
};


export const listDream = async (req, res) => {
  try {
    const data = await dreamSchema.find({});

    res.status(200).json({
      message: "daftar jurnal mimpi",
      data: data,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      data: null,
    });
  }
};

export const updateDream = async (req, res) => {
  try {
    const id = req.params?.id;
    const request = req.body;

    if (!id) {
      return res.status(400).json({
        message: "ID salah atau tidak ditemukan",
        data: null,
      });
    }

    const response = await dreamSchema.findByIdAndUpdate(id, {
      dreamDate: request.dreamDate,
      title: request.title,
      description: request.description,
    });

    if (!response) {
      return res.status(404).json({
        message: "Data jurnal mimpi tidak ditemukan",
        data: null,
      });
    }

    res.status(200).json({
      message: "Data jurnal mimpi berhasil diperbarui",
      data: null,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      data: null,
    });
  }
};

export const deleteDream = async (req, res) => {
  try {
    const id = req.params.id;

    if (!id) {
      return res.status(400).json({
        message: "ID tidak ditemukan",
        data: null,
      });
    }

    const response = await dreamSchema.findByIdAndDelete(id);

    if (!response) {
      return res.status(404).json({
        message: "Data jurnal mimpi tidak ditemukan",
        data: null,
      });
    }

    res.status(200).json({
      message: "Data jurnal mimpi berhasil dihapus",
      data: null,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      data: null,
    });
  }
};
