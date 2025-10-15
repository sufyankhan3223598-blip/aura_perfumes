
// blog.js
document.addEventListener("DOMContentLoaded", function() {
  const blogContainer = document.getElementById('blog-container');
  
  if (blogContainer && blogData.length) {
    blogData.forEach(post => {
      const card = document.createElement('article');
      card.className = 'blog-card';
      
      card.innerHTML = `
    
        <div class="blog-content">
          <h3>${post.title}</h3>
          <p>${post.description}</p>
          <a href="${post.link}" class="read-more">
            Read More <i class="fas fa-arrow-right"></i>
          </a>
        </div>
      `;
      
      blogContainer.appendChild(card);
    });
  }
  
  // Add hover effects dynamically
  const cards = document.querySelectorAll('.blog-card');
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      const randomColor = getRandomNeonColor();
      this.style.setProperty('--hover-color', randomColor);
      this.querySelector('.blog-date').style.color = randomColor;
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.setProperty('--hover-color', 'var(--neon-blue)');
      this.querySelector('.blog-date').style.color = 'var(--neon-blue)';
    });
  });
  
  function getRandomNeonColor() {
    const colors = [
      'var(--neon-blue)',
      'var(--neon-pink)',
      'var(--neon-green)',
      'var(--neon-purple)',
      'var(--neon-orange)'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }
});