import mongoose from 'mongoose';
import validator from 'validator';

const schema = new mongoose.Schema(
	{
		username: {
			type: String,
			unique: true,
			required: [true, 'Username is required'],
			lowercase: true,
		},
		password: {
			type: String,
			required: [true, 'Password is required'],
		},
		firstName: String,
		lastName: String,
		email: {
			type: String,
			lowercase: true,
			validate: [
				(value) => {
					if (value) {
						return validator.isEmail(value);
					} else {
						return true;
					}
				},
				'Please provide a valid email address',
			],
		},
		employeeNumber: Number,
		roles: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: 'Role',
			},
		],
		phone: String,
		dateOfBirth: Date,
		dateOfEntry: { type: Date, default: null },
		dateOfLeaving: { type: Date, default: null },
		superuser: { type: Boolean, default: false },
		supervisors: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: 'User',
			},
		],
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
