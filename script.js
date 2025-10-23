// 🌍 Live Book Search using Google Books API (with cover, genre, rating)
async function searchBook() {
  const query = document.getElementById("bookQuery").value.trim();
  const resultsDiv = document.getElementById("bookResults");

  if (!query) {
    resultsDiv.innerHTML = "⚠️ Please enter a book name.";
    return;
  }

  resultsDiv.innerHTML = `🔎 Searching for "${query}"...`;

  try {
    // Fetch data from Google Books API
    const response = await fetch(
      `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}`
    );
    const data = await response.json();

    if (!data.items || data.items.length === 0) {
      resultsDiv.innerHTML = `❌ No books found for "${query}".`;
      return;
    }

    const book = data.items[0].volumeInfo; // First result
    const title = book.title || "Unknown Title";
    const author = book.authors ? book.authors.join(", ") : "Unknown Author";
    const genre = book.categories ? book.categories.join(", ") : "Unknown Genre";
    const description = book.description
      ? book.description.slice(0, 250) + "..."
      : "No description available.";
    const cover = book.imageLinks ? book.imageLinks.thumbnail : "https://via.placeholder.com/128x192?text=No+Cover";
    const rating = book.averageRating || "Not Rated";
    const ratingStars = rating !== "Not Rated" ? "⭐".repeat(Math.round(rating)) : "☆ ☆ ☆ ☆ ☆";

    // 🧠 Display book details beautifully
    resultsDiv.innerHTML = `
      <div class="book-card">
        <img src="${cover}" alt="Book Cover" class="book-cover" />
        <div class="book-info">
          <h3>📖 ${title}</h3>
          <p><strong>👤 Author:</strong> ${author}</p>
          <p><strong>🏷️ Genre:</strong> ${genre}</p>
          <p><strong>⭐ Rating:</strong> ${rating} (${ratingStars})</p>
          <p><strong>📝 Description:</strong> ${description}</p>
        </div>
      </div>
    `;
  } catch (error) {
    console.error(error);
    resultsDiv.innerHTML = "⚠️ Error fetching book data. Try again later.";
  }
}

// 💫 3D Mouse Movement Effect for Main Card
document.addEventListener("mousemove", (e) => {
  const main = document.querySelector("main");
  const xAxis = (window.innerWidth / 2 - e.pageX) / 50;
  const yAxis = (window.innerHeight / 2 - e.pageY) / 50;
  main.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

document.addEventListener("mouseleave", () => {
  const main = document.querySelector("main");
  main.style.transform = `rotateY(0deg) rotateX(0deg)`;
});
