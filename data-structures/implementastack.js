function initStack() {
  return {
    collection: [],
  };
}

function push(obj, element) {
  obj.collection.push(element);
}

function pop(obj) {
  return obj.collection.pop();
}

function peek(obj) {
  return obj.collection[obj.collection.length - 1];
}

function isEmpty(obj) {
  return obj.collection.length === 0;
}

function clear(obj) {
  obj.collection = [];
}

const myStack = initStack();
push(myStack, 1);
push(myStack, 2);
pop(myStack, 1);
console.log(myStack.collection);
console.log(peek(myStack));
clear(myStack);
push(myStack, undefined);
console.log(isEmpty(myStack));
