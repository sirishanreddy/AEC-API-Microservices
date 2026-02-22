// Question 10

function fetchUser() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({
                name: "Sirisha",
                age: 20
            });
        }, 2000);
    });
}

async function getUserData() {
    console.log("Fetching user...");
    let user = await fetchUser();
    console.log("User Data:", user);
}

getUserData();