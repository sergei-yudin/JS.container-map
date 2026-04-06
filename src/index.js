import ErrorRepository from './ErrorRepository.js';

const repository = new ErrorRepository();

console.log(repository.translate(100));
console.log(repository.translate(999));