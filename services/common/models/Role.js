import mongoose from 'mongoose';

const schema = new mongoose.Schema(
	{
		name: {
			type: String,
			unique: true,
			required: true,
		},
		description: String,
		permissions: [String],
		default: Boolean,
		deleted: { type: Boolean, default: false },
		deletedAt: Date,
		deletedBy: String,
		createdBy: String,
		updatedBy: String,
	},
	{
		timestamps: true,
		toObject: {
			virtuals: true,
		},
		toJSON: {
			virtuals: true,
		},
	}
);

export default schema;
