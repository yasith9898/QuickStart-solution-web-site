
  
  window.onload = function() {
      // Select elements
      const title = document.getElementById('hero-title');
      const subtitle = document.getElementById('hero-subtitle');
      const image = document.getElementById('hero-image');

      // Add fade-in class to trigger animation
      title.classList.add('visible');
      subtitle.classList.add('visible');
      image.classList.add('visible');
  };

  document.addEventListener('DOMContentLoaded', function () {
    const fadeElements = document.querySelectorAll('.fade-up, .fade-up-paragraph, .fade-up-image');

    const observerOptions = {
        root: null, // Use the viewport as the root
        threshold: 0.1 // Trigger when 10% of the element is visible
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Stop observing once the animation is triggered
            }
        });
    }, observerOptions);

    fadeElements.forEach(element => {
        observer.observe(element);
    });

    // Smooth scroll and animation on navbar link click
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Prevent default anchor click behavior
            const targetId = this.getAttribute('href'); // Get the target section ID
            const targetSection = document.querySelector(targetId); // Select the target section

            // Scroll to the target section smoothly
            targetSection.scrollIntoView({ behavior: 'smooth' });

            // Optionally, you can reset the visibility for all sections
            document.querySelectorAll('section').forEach(section => {
                section.classList.remove('active'); // Reset visibility class
            });

            // Add the animation class to the target section
            targetSection.classList.add('active');
        });
    });
});

// Existing image change function
function changeImage(imageSrc) {
    const featureImage = document.getElementById('feature-image');
    featureImage.src = imageSrc;

    // Hide all images and only show the selected one
    const images = document.querySelectorAll('.feature-image');
    images.forEach(img => img.style.display = 'none');

    featureImage.style.display = 'block'; // Show the selected image
}
document.addEventListener('DOMContentLoaded', function () {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('nav a');

        // Function to add active class to the section
        function activateSection(section) {
            section.classList.add('active');
        }

        // Function to handle click on nav links
        navLinks.forEach(link => {
            link.addEventListener('click', function (e) {
                e.preventDefault(); // Prevent default anchor behavior
                const targetId = this.getAttribute('href'); // Get target ID
                const targetSection = document.querySelector(targetId); // Select target section
                
                // Scroll to the target section
                targetSection.scrollIntoView({ behavior: 'smooth' });

                // Remove active class from all sections
                sections.forEach(sec => sec.classList.remove('active'));

                // Add active class to the target section
                activateSection(targetSection);
            });
        });
    });
//add testimonals
    $(document).ready(function(){
        $('.owl-carousel').owlCarousel({
            loop: true,
            margin: 10,
            responsiveClass: true,
            nav: true, // Keep navigation
            center: true,
          
            responsive: {
                0: {
                    items: 1,
                },
                600: {
                    items: 3,
                },
                1000: {
                    items: 3,
                }
            },
            autoplay: true, // Enable autoplay
            autoplayTimeout: 2500, // Duration in milliseconds (3 seconds)
            autoplayHoverPause: true, // Pause on hover
            onChanged: function(event) {
                $('.owl-item').removeClass('center'); // Reset center class
                var currentIndex = event.item.index; // Index of the current item
                $('.owl-item').eq(currentIndex).addClass('center'); // Set the new center item
            }
        }); 
    });
    

