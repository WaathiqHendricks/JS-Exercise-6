// TODO: Create a Promise that simulates fetching user data 
// - The Promise should resolve after 1.5 seconds 
// - If userId is positive, resolve with user data object 
// - If userId is negative or zero, reject with an error 
// - User data should include: id, name, email, and registrationDate
const fetchUserData = (userId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId > 0) {
        resolve({
          id: userId,
          name: `User ${userId}`,
          email: `user${userId}@example.com`,
          registrationDate: new Date().toISOString()
        });
      } else {
        reject(new Error("Invalid userId: must be positive."));
      }
    }, 1500);
  });
};

// TODO: Create a function that uses template literals for HTML generation 
const generateUserHTML = (user) => `
  <div class="user-card">
    <h2>${user.name}</h2>
    <p>Email: ${user.email}</p>
    <p>Registered: ${user.registrationDate}</p>
  </div>
`;

// TODO: Create a Promise that simulates fetching user posts 
// - Should resolve after 1 second 
// - Return an array of post objects 
// - Each post should have: id, title, content, and userId 
// - If userId doesn't exist, reject with error 
const fetchUserPosts = (userId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId > 0) {
        resolve([
          { id: 1, title: "Post A", content: "Content A", userId },
          { id: 2, title: "Post B", content: "Content B", userId }
        ]);
      } else {
        reject(new Error("Cannot fetch posts: invalid userId."));
      }
    }, 1000);
  });
};

// TODO: Create a function that chains multiple Promises together 
// - First fetch user data 
// - Then fetch their posts 
// - Combine the data into a single object 
// - Handle any errors that occur in the chain 
const getUserAndPosts_PromiseChain = (userId) => {
  return fetchUserData(userId)
    .then(user => {
      console.log("Fetched user:", user);
      return fetchUserPosts(userId).then(posts => {
        console.log("Fetched posts:", posts);
        return { user, posts };
      });
    })
    .catch(err => {
      console.error("Error in Promise chain:", err.message);
      throw err;
    });
};

// TODO: Convert the above Promise chain to use async/await 
// - Use try/catch for error handling 
// - Log each step of the process 
// - Return combined user and posts data 
const getUserAndPosts_Async = async (userId) => {
  try {
    console.log("Fetching user...");
    const user = await fetchUserData(userId);
    console.log("User loaded:", user);

    console.log("Fetching posts...");
    const posts = await fetchUserPosts(userId);
    console.log("Posts loaded:", posts);

    return { user, posts };
  } catch (err) {
    console.error("Async/Await Error:", err.message);
    throw err;
  }
};

// TODO: Create a function that fetches multiple users in parallel 
// - Take an array of userIds 
// - Fetch all users simultaneously using Promise.all 
// - Handle errors for individual user fetches 
// - Return array of successfully fetched users 
const fetchMultipleUsers = async (userIds) => {
  const settled = await Promise.allSettled(
    userIds.map(id => fetchUserData(id))
  );

  return settled
    .filter(result => result.status === "fulfilled")
    .map(result => result.value);
};

// TODO: Create a function that fetches users and their posts in parallel 
// - Fetch user data for multiple users 
// - Once user data is received, fetch all their posts in parallel 
// - Combine user and posts data 
// - Handle errors appropriately 
const fetchUsersAndPosts = async (userIds) => {
  const users = await fetchMultipleUsers(userIds);

  const postsSettled = await Promise.allSettled(
    users.map(user => fetchUserPosts(user.id))
  );

  return users.map((user, index) => ({
    user,
    posts: postsSettled[index].status === "fulfilled"
      ? postsSettled[index].value
      : []
  }));
};

// TODO: Test success cases 
// - Test single user fetch 
// - Test multiple user fetch 
// - Test error handling 
getUserAndPosts_Async(1)
  .then(data => console.log("Single user result:", data))
  .catch(err => console.log("Error:", err.message));

fetchMultipleUsers([1, 2, -1, 3])
  .then(users => console.log("Multiple users:", users));

fetchUsersAndPosts([1, 2])
  .then(data => console.log("Users with posts:", data));

getUserAndPosts_Async(-5)
  .catch(err => console.log("Handled error:", err.message));