      // Custom cursor - FIXED VERSION
      let cursor = document.getElementById("cursor");

      if (cursor) {
          document.addEventListener('mousemove', function(e) {
              // Use clientX and clientY instead of pageX and pageY
              cursor.style.left = e.clientX + "px";
              cursor.style.top = e.clientY + "px";
          });
      }

      // Social Media Dropdown Functionality
      document.addEventListener('DOMContentLoaded', function () {
          const socialBtn = document.getElementById('socialBtn');
          const dropdown = document.getElementById('socialDropdown');

          if (socialBtn && dropdown) {
              socialBtn.addEventListener('click', function (e) {
                  e.stopPropagation();
                  dropdown.classList.toggle('show');
              });

              document.addEventListener('click', function (e) {
                  if (!socialBtn.contains(e.target) && !dropdown.contains(e.target)) {
                      dropdown.classList.remove('show');
                  }
              });

              dropdown.querySelectorAll('a').forEach(link => {
                  link.addEventListener('click', function () {
                      dropdown.classList.remove('show');
                  });
              });

              document.addEventListener('keydown', function (e) {
                  if (e.key === 'Escape') {
                      dropdown.classList.remove('show');
                  }
              });
          }

          // GSAP Animations for cards
          if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
              gsap.registerPlugin(ScrollTrigger);

              // Animate cards on scroll
              gsap.utils.toArray('.card-body').forEach((card, i) => {
                  gsap.fromTo(card,
                      {
                          y: 100,
                          opacity: 0,
                          rotationX: 15
                      },
                      {
                          y: 0,
                          opacity: 1,
                          rotationX: 0,
                          duration: 1,
                          ease: "power3.out",
                          scrollTrigger: {
                              trigger: card,
                              start: "top 80%",
                              end: "bottom 20%",
                              toggleActions: "play none none reverse"
                          }
                      }
                  );
              });

              // Animate main section
              gsap.from('.main', {
                  duration: 1.5,
                  y: 50,
                  opacity: 0,
                  ease: "power3.out"
              });

              // Animate new sections
              gsap.utils.toArray('.about-card, .skill-card, .service-card, .art-deco-card').forEach((card, i) => {
                  gsap.fromTo(card,
                      {
                          y: 50,
                          opacity: 0
                      },
                      {
                          y: 0,
                          opacity: 1,
                          duration: 0.8,
                          ease: "power2.out",
                          scrollTrigger: {
                              trigger: card,
                              start: "top 85%",
                              toggleActions: "play none none reverse"
                          }
                      }
                  );
              });
          }
      });