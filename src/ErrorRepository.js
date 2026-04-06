export default class ErrorRepository {
    constructor() {
        this.errors = new Map([
            [100, 'Invalid request'],
            [200, 'Access denied'],
            [300, 'Not found'],
            [400, 'Internal server error'],
        ]);
    }

    translate(code) {
        if (this.errors.has(code)) {
            return this.errors.get(code);
        }

        return 'Unknown error';
    }
}