import { model, models, Schema } from "mongoose";

const orderSchema = new Schema({
    // 1. Linking the human-readable ID we discussed
    orderId: { type: String, required: true, unique: true },

    // 2. Linking the User (Refers to your User model)
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },

    // 3. Delivery & Contact Details (From your Zod form)
    customer: {
        email: { type: String, required: true },
        firstName: { type: String, required: true },
        lastName: { type: String, required: true },
        address: { type: String, required: true },
        city: { type: String, required: true },
        postalCode: { type: String, required: true },
    },

    // 4. The Items Snapshot
    items: [
        {
            productId: { type: Schema.Types.ObjectId, ref: 'Product' },
            name: { type: String, required: true },
            price: { type: Number, required: true },
            quantity: { type: Number, required: true },
            selectedSize: { type: String },
            selectedColor: { type: String },
            image: { type: String } // Store a single image URL for the receipt
        }
    ],

    // 5. Financials & Status
    totalAmount: { type: Number, required: true },
    paymentMethod: { type: String, enum: ['stripe', 'cod'], default: 'cod' },
    status: { 
        type: String, 
        enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'], 
        default: 'Pending' 
    }
}, { timestamps: true }); // Automatically adds 'createdAt' and 'updatedAt'

export default models.Order || model('Order', orderSchema);