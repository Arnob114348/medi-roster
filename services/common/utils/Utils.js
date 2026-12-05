export function mapByProperty(key) {
	return (map, record) => {
		if (!record || typeof record !== 'object') {
			return map;
		}
		map[record[key]] = record;
		return map;
	};
}
