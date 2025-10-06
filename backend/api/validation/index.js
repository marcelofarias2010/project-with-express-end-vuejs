module.exports = {
    existsOrError(value, msg) {
        if (!value) throw msg;
        if (Array.isArray(value) && value.length === 0) throw msg;
        if (typeof value === 'string' && !value.trim()) throw msg;
    },

    notexistsOrError(value, msg) {
        try {
            this.existsOrError(value, msg);
        } catch (msg) {
            return;
        }
        throw msg;
    },

    equalsOrError(valueA, valueB, msg) {
        if (valueA !== valueB) throw msg;
    }
};
