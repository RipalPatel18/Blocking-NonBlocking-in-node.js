
console.log("Script start");

// === Blocking code ====
console.log("Blocking example:");
for (let i = 0; i < 3; i++) {
  console.log("Blocking loop:", i);
}
console.log("After blocking loop");

// === Non-blocking code =====
console.log("Non-blocking example:");
console.log("Before setTimeout");

setTimeout(() => {
  console.log("Inside setTimeout (non-blocking)"); 
}, 1000);

console.log("End of blocking Example");
