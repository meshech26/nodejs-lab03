const myPromise = new Promise((resolve) => {
  resolve("Async/Await Worked!");
});

async function myFunction() {
  try {
    const result = await myPromise;
    console.log("Result:", result);
  } catch (error) {
    console.log("Error:", error);
  }
}

myFunction();
