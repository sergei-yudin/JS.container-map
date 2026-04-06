import ErrorRepository from '../src/ErrorRepository.js';

describe('ErrorRepository', () => {
    test('должен создавать хранилище ошибок типа Map', () => {
        const repository = new ErrorRepository();

        expect(repository.errors).toBeInstanceOf(Map);
    });

    test('translate должен возвращать текст ошибки по существующему коду', () => {
        const repository = new ErrorRepository();

        expect(repository.translate(100)).toBe('Invalid request');
        expect(repository.translate(200)).toBe('Access denied');
    });

    test('translate должен возвращать Unknown error для неизвестного кода', () => {
        const repository = new ErrorRepository();

        expect(repository.translate(999)).toBe('Unknown error');
    });
});