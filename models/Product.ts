import { model, models, Schema } from "mongoose";

const productSchema = new Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true, enum: ["Electronics", "Clothing", "Home", "Beauty", "Sports", "Books"] },
    images: [{ type: String, required: true }], // Array of URLs (Unsplash links)
    sizes: [{ type: String, enum: ["S", "M", "L", "XL"] }],
    colors: [{ type: String }],
    stock: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: false },
}, { timestamps: true })

export default models.Product || model('Product', productSchema)