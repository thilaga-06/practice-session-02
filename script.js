function first() {
console.log("First function");
}

function second() {
console.log("Second function");
}

first();
second();


function asyncFunction() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Async task completed");
    }, 2000);
  });
}

console.log("Start");

asyncFunction().then((result) => {
  console.log(result);
});

console.log("End");

function asyncFunction() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Task finished");
    }, 2000);
  });
}

async function callFunction() {
  console.log("Start");
  const result = await asyncFunction();
  console.log(result);
  console.log("End");
}

callFunction();


