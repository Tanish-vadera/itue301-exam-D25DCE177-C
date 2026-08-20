// In-Memory Book Schema Definition
module.exports = {
  title: 'String (required)',
  author: 'String (required)',
  category: 'String (required)',
  isbn: 'String (required, unique)',
  available: 'Boolean (default true)'
};
