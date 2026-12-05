import HttpStatusCodes from './utils/HttpStatusCodes.js';
import { mapByProperty } from './utils/Utils.js';

const TAG = 'Controller';

class Controller {
	constructor(repository) {
		this.repository = repository;

		this.find = this.find.bind(this);
		this.get = this.get.bind(this);
		this.create = this.create.bind(this);
		this.createMany = this.createMany.bind(this);
		this.delete = this.delete.bind(this);
		this.deleteMany = this.deleteMany.bind(this);
		this.update = this.update.bind(this);
		this.updateMany = this.updateMany.bind(this);
		this.validateCreate = this.validateCreate.bind(this);
		this.validateUpdate = this.validateUpdate.bind(this);
		this.validateDelete = this.validateDelete.bind(this);
	}

	async find(req, res, next) {
		try {
			const records = await this.repository
				.tenant(req.tenant)
				.find(req.query.sort, req.query.from, req.query.to, req.query.day, req.query.user, req.query.deleted === 'true', req.query.fields);

			if (req.query.by) {
				const recordMap = records.reduce(mapByProperty(req.query.by), {});
				res.status(HttpStatusCodes.OK).json(recordMap);
			} else {
				res.status(HttpStatusCodes.OK).json(records);
			}
		} catch (err) {
			next(err);
		}
	}

	async get(req, res, next) {
		try {
			const record = await this.repository.tenant(req.tenant).findById(req.params.id, req.query.fields);
			if (record) {
				res.status(HttpStatusCodes.OK).json(record);
			} else {
				res.status(HttpStatusCodes.NotFound).end();
			}
		} catch (err) {
			next(err);
		}
	}

	async create(req, res, next) {
		try {
			await this.validateCreate(req.tenant, req.body);
			const createdBy = req.user ? req.user.id : null;
			const record = await this.repository.tenant(req.tenant).create(req.body, createdBy);
			res.status(HttpStatusCodes.Created).json(record);
			return record;
		} catch (err) {
			next(err);
		}
	}

	async createMany(req, res, next) {
		try {
			await Promise.all(req.body.map((data) => this.validateCreate(req.tenant, data)));
			const createdBy = req.user ? req.user.id : null;
			const records = await this.repository.tenant(req.tenant).createMany(req.body, createdBy);
			res.status(HttpStatusCodes.Created).json(records);
		} catch (err) {
			next(err);
		}
	}

	async delete(req, res, next) {
		try {
			await this.validateDelete(req.tenant, req.params.id, req.body);
			const deletedBy = req.user ? req.user.id : null;
			const result = await this.repository.tenant(req.tenant).delete(req.params.id, deletedBy);
			if (result) {
				res.status(HttpStatusCodes.NoContent).end();
			} else {
				res.status(HttpStatusCodes.NotFound).end();
			}
		} catch (err) {
			next(err);
		}
	}

	async deleteMany(req, res, next) {
		try {
			await Promise.all(req.body.map((data) => this.validateDelete(req.tenant, data.id, data)));
			const deletedBy = req.user ? req.user.id : null;
			await this.repository.tenant(req.tenant).deleteMany(req.body, deletedBy);
			res.status(HttpStatusCodes.NoContent).end();
		} catch (err) {
			next(err);
		}
	}

	async update(req, res, next) {
		try {
			await this.validateUpdate(req.tenant, req.params.id, req.body);
			const updatedBy = req.user ? req.user.id : null;
			const status = await this.repository.tenant(req.tenant).update(req.params.id, req.body, updatedBy);
			if (status) {
				res.status(HttpStatusCodes.OK).json(req.body);
				return req.body;
			} else {
				res.status(HttpStatusCodes.NotFound).end();
				return null;
			}
		} catch (err) {
			next(err);
		}
	}

	async updateMany(req, res, next) {
		try {
			await Promise.all(req.body.map((data) => this.validateUpdate(req.tenant, data.id, data)));
			const updatedBy = req.user ? req.user.id : null;
			const status = await this.repository.tenant(req.tenant).updateMany(req.body, updatedBy);
			if (status.length > 0) {
				res.status(HttpStatusCodes.OK).end();
			} else {
				res.status(HttpStatusCodes.NotFound).end();
			}
		} catch (err) {
			next(err);
		}
	}

	async validateCreate(tenant, data) {
		return null;
	}

	async validateUpdate(tenant, id, data) {
		return null;
	}

	async validateDelete(tenant, id, data) {
		return null;
	}
}

export default Controller;
