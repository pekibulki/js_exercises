//async fetch function

async function getUserName(id) {
  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

    if (!res.ok) throw new Error(`Status ${res.status}`);
    const userData = await res.json();
    const userName = userData.name;
    return userName;
  } catch (err) {
    console.log("Error:", err.message);
    return null;
  }
}

//async retry helper-function

let calls = 0;

async function flaky() {
  calls++;
  if (calls < 3) throw new Error(`Failed on attempt №${calls}`);
  return "success";
}

async function retry(fn, attempts) {
  let lastErr;
  if (attempts < 1) throw new Error("Attempts must be at least 1");
  for (let i = 1; i <= attempts; i++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      console.log(`Attempt ${i} of ${attempts} failed`);
    }
  }
  throw lastErr;
}

async function mainFuncCall() {
  console.log(await getUserName(1));
  console.log(await getUserName(9999));

  try {
    await retry(flaky, 3).then((result) => console.log("Result:", result));
  } catch (err) {
    console.log("Final error:", err.message);
  }

  calls = 0;

  try {
    await retry(flaky, 2).then((result) => console.log("Result:", result));
  } catch (err) {
    console.log("Final error:", err.message);
  }
}

mainFuncCall();
