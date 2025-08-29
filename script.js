  //dropdown
  function toggleDropdown() {
      document.getElementById("carsDropdown").classList.toggle("show");
    }

    // Close dropdown when clicking outside
    window.onclick = function(event) {
      if (!event.target.matches('a') || event.target.innerText.includes("Cars") === false) {
        let dropdown = document.getElementById("carsDropdown");
        if (dropdown.classList.contains("show")) {
          dropdown.classList.remove("show");
        }
      }
    }
    //footer
     // Single-click any "KNOW" column item redirects to about page
    document.getElementById('footer-know').addEventListener('dblclick', function() {
      window.location.href = 'about.html'; // your about page URL
    });
    // Double-click anywhere in the "CONTACT US" column redirects to contact page
    document.getElementById('footer-contact').addEventListener('dblclick', function() {
      window.location.href = 'contact.html'; // your contact page URL
    });