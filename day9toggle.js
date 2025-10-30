document.getElementById("toggleBtn").addEventListener("click", function() { 
      let body = document.body;
      let btn = document.getElementById("toggleBtn");

      // Toggle the dark-mode class
      body.classList.toggle("dark-mode");

      // Change button text
      if (body.classList.contains("dark-mode")) {
        btn.textContent = "☀️ Light Mode";
      } else {
        btn.textContent = "🌙 Dark Mode";
      }
    });