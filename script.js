const usersApi = "https://jsonplaceholder.typicode.com/users";
let users = [];

async function fetchUsers() {
  try {
    const responce = await fetch(usersApi);
    console.log(responce);

    if (!responce.ok) {
      throw new Error("failed to fetch users");
    }
    users = await responce.json();
    console.log("list of users", users);
    // USING LENGTH METHOD TO GET TOTAL USERS
    let userLength = users.length;
    console.log(userLength);

    //  USING FOREACH METHOD TO RETURN NAMES
    users.forEach((user) => {
      console.log("this is the username", user.name);
    });

    //   GET ONLY USERNAME USING MAP
    const userNames = users.map((user) => user.name);

    console.log("userNames", userNames);

    // FILTER USERS FROM GWENBOUROUGH
    const filteredUsers = users.filter(
      (user) => user.address.city === "McKenziehaven",
    );
    console.log("filtered users", filteredUsers);

    // FIND A USER WITH ID 5
    const userId5 = users.find((user) => user.id === 5);
    console.log("return a user whose id is 5", userId5);
    displayUsers();
  } catch (error) {
    console.error("Error:", error.message);
  }
}

fetchUsers();

function displayUsers() {
  const container = document.getElementById("users_container");

  container.style.backgroundColor = " rgb(255, 255, 255)";
  container.style.padding = "1rem";

  console.log("this is the container", container);
  container.innerHTML = ""

  container.innerHTML = `
            <div class= "user_header">
            <p><strong>Name</strong></p>
            <p><strong>Email</strong></p>
            <p><strong>Phone</strong></p>
            <p><strong>City</strong></p>
            <p><strong>Company</strong></p>
            
            </div>
            `;

  users.forEach((user) => {
    container.innerHTML += `
        <div class="user_card">
        <p>${user.name}</p>
        <p>${user.email} </p> 
        <p>${user.phone}</p>
        <p>${user.address.city} </p>
        <P>${user.company.name}</P>
        </div>
        `;
  });
  // const cards = document.querySelectorAll(".user_card")
  // cards.forEach(card => {
  //   card.style.backgroundColor = "rgb(194, 191, 191)"
  //   card.style.padding = "1rem"
  //   card.style.margin = "1rem"
  //   card.style.borderRadius = "1rem"
  // })
}
