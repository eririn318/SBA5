//load posts from localStorage
document.addEventListener("DOMContentLoaded", function () {
  //DOM Element
  const postForm = document.getElementById("post-form");
  const postTitleInput = document.getElementById("post-title");
  const postContentTextarea = document.getElementById("post-content");
  const postsContainer = document.getElementById("posts-container");
  const titleErrorSpan = document.getElementById("title-error");
  const contentErrorSpan = document.getElementById("content-error");
  const submitButton = document.getElementById("submit-button");

  let posts = [];
  let isEditing = false;
  let postToEditId = null;

  const loadPosts = () => {
    const storePosts = localStorage.getItem("blogPosts");
    if (storePosts) {
      try {
        posts = JSON.parse(storePosts);
      } catch (error) {
        console.error("Error parsing posts from localStorage:", error);
        posts = []; //reset on error
      }
    }
  };
  //save the current 'posts' array to localstorage
  const savePosts = () => {
    //remember to JSON.stringfy before saving
    localStorage.setItem("blogPosts", JSON.stringify(posts));
  };
  //generate a uniqueID
  const generateUniqueId = () => {
    return Date.now().toString();
  };
  console.log(generateUniqueId());

  // render Posts function
  const renderPosts = () => {
    //clear previous content
    postsContainer.innerHTML = "";

    //if no post, display message
    if (posts.length === 0) {
      postsContainer.innerHTML = "<p> No post yet. Be the first publish!</p>";
      return;
    }

    //sort posts by timestamp(newest first)
    posts.sort((a, b) => b.timestamp - a.timestamp);

    posts.forEach((post) => {
      const postElement = document.createElement("div");
      postElement.classList.add("post-card");
      postElement.setAttribute("data-post-id", post.id);

      const date = new Date(post.timestamp).toLocaleString();
      console.log(date);

      postElement.innerHTML = `
        <h3>${post.title}</h3>
        <p class="timestamp">Published: ${date}</p>
        <p class="content">${post.content}</p>
        <div class="actions">
        <button class="edit-btn" data-id="${post.id}">Edit</button>
        <button class="delete-btn" data-id="${post.id}">Delete</button>
        </div>
        `;

      //display the new post at the container
      postsContainer.appendChild(postElement);
    });
  };

  //Validation
  const validateForm = (title, content) => {
    let isValid = true;

    titleErrorSpan.textContent = "";
    contentErrorSpan.textContent = "";

    if (title.trim() === "") {
      titleErrorSpan.textContent = "Title is required.";
      isValid = false;
    }

    if (content.trim() === "") {
      contentErrorSpan.textContent = "Content is required.";
      isValid = false;
    }

    return isValid;
  };

  //new post form submission & update

  postForm.addEventListener("submit", (event) => {
    event.preventDefault(); //prevent the default form submission

    const title = postTitleInput.value.trim();
    const content = postContentTextarea.value.trim();

    if (!validateForm(title, content)) {
      return; //stop if validation fails
    }

    if (isEditing) {
      const postIndex = posts.findIndex((p) => p.id === postToEditId);

      if (postIndex !== -1) {
        //update the existing post object
        posts[postIndex].title = title;
        posts[postIndex].content = content;
      }

      //Reset editing state
      isEditing = false;
      postToEditId = null;
      submitButton.textContent = "Publish Post"; //Rest button text
    } else {
      const newPost = {
        id: generateUniqueId(),
        title: title,
        content: content,
        timestamp: Date.now(), //use timestamp for sorting/display
      };
      //Add the new post to the local array
      posts.push(newPost);
    }
    //save the updated array to localStorage
    savePosts();
    //re-render the list of posts on the page
    renderPosts();

    //clear the form field
    postForm.reset();

    //place the cursor back in the title field, ready for the user to start typing their next post
    postTitleInput.focus();
  });

  //Delete and Edit button clicks
  postsContainer.addEventListener("click", function (event) {
    const target = event.target;
    // The property target.dataset.id retrieves the value of that custom data-id attribute from the element that was clicked.
    const postId = target.dataset.id;

    if (!postId) return; //not a button with a data-id

    if (target.classList.contains("delete-btn")) {
      handleDeletePost(postId);
    } else if (target.classList.contains("edit-btn")) {
      handleEditPost(postId);
    }
  });

  //delete the post
  const handleDeletePost = function (postId) {
    if (!confirm("Are you sure you want to delete this post?")) {
      return;
    }

    //remove the post from local array
    posts = posts.filter((post) => post.id !== postId);

    //Update localstorage and re-render
    savePosts();
    renderPosts();
  };

  //form to edit the post
  const handleEditPost = function (postId) {
    const post = posts.find((p) => p.id === postId);

    if (post) {
      //populate the form with the selected post's data
      postTitleInput.value = post.title;
      postContentTextarea.value = post.content;

      isEditing = true;
      postToEditId = postId;

      //change the button text to editing mode
      submitButton.textContent = "Save Changes";

      //scroll to the form
      window.scrollTo({ top: 0, behavior: "smooth" });
      postTitleInput.focus();
    }
  };

  loadPosts();
  renderPosts();
});

// post             -parameter forEach line52
// postId           -line147 const
// post.id          -line55&line65 parameter, any
// p.id             -line109 parameter, any
// post.title       -line61 parameter, any
// post.content     -line63 parameter, any
