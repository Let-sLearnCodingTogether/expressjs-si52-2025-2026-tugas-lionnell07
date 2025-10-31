import mongoose from "mongoose";

const dreamSchema = new mongoose.Schema(
  {
    dreamDate: {
      type: Date,
      required: [true, "Isi tanggal mimpi"],
    },
    title: {
      type: String,
      trim: true,
      required: [true, "Judul mimpi diisi"],
    },
    description: {
      type: String,
      trim: true,
      required: [true, "Deskripsi mimpi  diisi"],
    },
  },
  {
    timestamps: true, 
  }
);

const dreamModel = mongoose.model("dream", dreamSchema);

export default dreamModel;
