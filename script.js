
    // Load Services
    function loadServices() {
      const services = [
        {
          icon: 'fas fa-tint',
          title: 'Dewatering Permits',
          time: 'Express: 2 working days',
          description: 'Complete dewatering permit applications online',
          image: 'Assets/dewatering.png'
        },
        {
          icon: 'fas fa-gas-pump',
          title: 'Diesel Tank Permit',
          time: 'Standard: 1-7 hours',
          description: 'Owning a diesel tank permits',
          image: 'Assets/tanker.png'
        },
        {
          icon: 'fas fa-industry',
          title: 'Industrial Permits',
          time: 'Express: 2 working days',
          description: 'Environmental permits for industrial operations',
          image: 'Assets/industrailpermit.png'
        },
        {
          icon: 'fas fa-recycle',
          title: 'Waste Management',
          time: 'Express: 3 working days',
          description: 'Waste disposal and recycling permits',
          image: 'Assets/waste.png'
        },
        
        {
          icon: 'fas fa-vial',
          title: 'Chemicals Importing Permits',
          time: 'Express: 2 working days',
          description: 'Complete chemicals importing permits',
          image: "Assets/chemical.png"
        },
        {
          icon: 'fas fa-seedling',
          title: 'Environmental License Renewal',
          time: 'Express: 1-7 working days',
          description: 'Complete Environmental License Renewal',
          image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=600'
        }
      ];

      const grid = document.getElementById('servicesGrid');
      services.forEach((service, index) => {
        const card = document.createElement('div');
        card.className = 'service-card';
        card.style.animationDelay = `${index * 0.15}s`;
        
        card.innerHTML = `
          <div class="service-image" style="background-image: url('${service.image}')">
            <div class="service-icon">
              <i class="${service.icon}"></i>
            </div>
          </div>
          <div class="service-content">
            <h3>${service.title}</h3>
            <div class="service-time">${service.time}</div>
            <p>${service.description}</p>
            <div class="service-actions">
              <button class="btn-small btn-demo">
                <i class="fas fa-eye"></i> Preview
              </button>
              <button class="btn-small btn-request">
                <i class="fas fa-paper-plane"></i> Apply Now
              </button>
            </div>
          </div>
        `;
        
        grid.appendChild(card);
      });
    }

  
// Load Videos
function loadVideos() {
  const videos = [
    {
      title: 'Check out our Digital Platform',
      description: 'We create digital transformation to enhance the quality of services.',
      thumbnail: 'Assets/testimonial.png',
      videoUrl: 'Assets/video.mp4' // Ensure the path is correct for local videos
      // OR
      // videoUrl: 'https://example.com/path/to/video1.mp4' // For external URL
    },
  ];

  const grid = document.getElementById('videoGrid');
  videos.forEach((video, index) => {
    const card = document.createElement('div');
    card.className = 'video-card';
    
    card.innerHTML = `
      <div class="video-placeholder" style="background-image: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('${video.thumbnail}')" onclick="playVideo(this, '${video.videoUrl}')">
        <div class="play-button">
          <i class="fas fa-play"></i>
        </div>
      </div>
      <div class="video-info">
        <h4 class="video-title">${video.title}</h4>
        <p class="video-description">${video.description}</p>
      </div>
    `;
    
    grid.appendChild(card);
  });
}

// Load Videos
function loadVideos() {
  const videos = [
    {
      title: 'Check out our Digital Platform',
      description: 'We create digital transformation to enhance the quality of services.',
      thumbnail: 'Assets/testimonial.png',
      videoUrl: 'Assets/video.mp4' // Ensure the path is correct for local videos
      // OR
      // videoUrl: 'https://example.com/path/to/video1.mp4' // For external URL
    },
  ];

  const grid = document.getElementById('videoGrid');
  videos.forEach((video, index) => {
    const card = document.createElement('div');
    card.className = 'video-card';
    
    card.innerHTML = `
      <div class="video-placeholder" style="background-image: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('${video.thumbnail}')" onclick="playVideo(this, '${video.videoUrl}')">
        <div class="play-button">
          <i class="fas fa-play"></i>
        </div>
      </div>
      <div class="video-info">
        <h4 class="video-title">${video.title}</h4>
        <p class="video-description">${video.description}</p>
      </div>
    `;
    
    grid.appendChild(card);
  });
}

// Play video
function playVideo(element, videoUrl) {
  const playButton = element.querySelector('.play-button i');
  playButton.classList.remove('fa-play');
  playButton.classList.add('fa-spinner', 'fa-spin');

  setTimeout(() => {
    const videoContainer = document.createElement('div');
    videoContainer.className = 'video-container';
    videoContainer.innerHTML = `
      <div class="video-overlay" onclick="closeVideo(event)">
        <div class="close-btn" onclick="forceCloseVideo(event)" aria-label="Close video">
          <i class="fas fa-times"></i>
        </div>
        <video class="video-player" controls autoplay>
          <source src="${videoUrl}" type="video/mp4">
          Your browser does not support the video tag.
        </video>
      </div>
    `;
    
    document.body.appendChild(videoContainer);
    playButton.classList.remove('fa-spinner', 'fa-spin');
    playButton.classList.add('fa-play');
  }, 800);
}

// Close video player
function closeVideo(event) {
  // If the click is inside the video player (not on the overlay), do nothing
  if (event.target !== event.currentTarget) return;

  const videoContainer = document.querySelector('.video-container');
  if (videoContainer) {
    videoContainer.remove();
  }
}

// Close video via explicit close button
function forceCloseVideo(event) {
  if (event && typeof event.stopPropagation === 'function') {
    event.stopPropagation();
  }
  const videoContainer = document.querySelector('.video-container');
  if (videoContainer) {
    videoContainer.remove();
  }
}











    // FAQ Toggle
    function toggleFAQ(element) {
      const allFaqs = document.querySelectorAll('.faq-item');
      allFaqs.forEach(faq => {
        if (faq !== element) {
          faq.classList.remove('active');
        }
      });
      element.classList.toggle('active');
    }

    // Handle form submit
    function handleSubmit(e) {
      e.preventDefault();
      showToastNotification('✅ Thank you for your suggestion! We will review it shortly.');
      e.target.reset();
    }

    // Scroll animations
    function handleScrollAnimations() {
      const sections = document.querySelectorAll('.section');
      const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      }, observerOptions);

      sections.forEach(section => {
        observer.observe(section);
      });
    }

    // Scroll to top
    function scrollToTop() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }

    // Show/hide scroll button
    function handleScrollButton() {
      const scrollBtn = document.getElementById('scrollTop');
      if (window.pageYOffset > 300) {
        scrollBtn.classList.add('visible');
      } else {
        scrollBtn.classList.remove('visible');
      }
    }

    // Initialize
    document.addEventListener('DOMContentLoaded', () => {
      loadServices();
      loadVideos();
      handleScrollAnimations();
      
      // Animate stats when visible
      const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateNumbers();
            statsObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.3 });
      
      const statsSection = document.getElementById('stats-section');
      if (statsSection) {
        statsObserver.observe(statsSection);
      }

      // Smooth scroll
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
          e.preventDefault();
          const target = document.querySelector(this.getAttribute('href'));
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      });

      // Handle scroll button
      window.addEventListener('scroll', handleScrollButton);
    });
  
    document.addEventListener('DOMContentLoaded', () => {
      Chart.defaults.font.family = "'Poppins', sans-serif";
      Chart.defaults.color = '#64748b';

      const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
          duration: 2000,
          easing: 'easeInOutQuart'
        },
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            backgroundColor: 'rgba(0, 161, 174, 0.95)',
            padding: 12,
            cornerRadius: 10,
            titleFont: {
              size: 14,
              weight: '600'
            },
            bodyFont: {
              size: 13
            }
          }
        }
      };

      // Data sets for animation
      const completedDataSets = [
        [47, 312, 1847],
        [52, 340, 1920],
        [45, 298, 1805],
        [58, 365, 1985]
      ];

      const completionRates = [92, 88, 95, 90];

      const pendingDataSets = [
        [23, 100, 400],
        [28, 115, 435],
        [20, 92, 380],
        [31, 122, 455]
      ];

      const activityDataSets = [
        [30, 70],
        [35, 65],
        [28, 72],
        [32, 68]
      ];

      let currentIndex = 0;

      // Completed Requests Chart
      const completedChart = new Chart(document.getElementById('completedRequestsChart'), {
        type: 'bar',
        data: {
          labels: ['Today', 'This Week', 'This Month'],
          datasets: [{
            data: completedDataSets[0],
            backgroundColor: [
              'rgba(0, 196, 212, 0.8)',
              'rgba(0, 161, 174, 0.8)',
              'rgba(0, 122, 132, 0.8)'
            ],
            borderRadius: 10,
            borderSkipped: false
          }]
        },
        options: {
          ...chartOptions,
          scales: {
            y: {
              beginAtZero: true,
              grid: {
                color: 'rgba(0, 0, 0, 0.03)',
                drawBorder: false
              },
              ticks: {
                font: {
                  weight: '500'
                }
              }
            },
            x: {
              grid: {
                display: false,
                drawBorder: false
              },
              ticks: {
                font: {
                  weight: '600'
                }
              }
            }
          }
        }
      });

      // Completion Rate Chart
      const completionChart = new Chart(document.getElementById('completionRateChart'), {
        type: 'doughnut',
        data: {
          labels: ['Completed', 'Remaining'],
          datasets: [{
            data: [completionRates[0], 100 - completionRates[0]],
            backgroundColor: [
              'rgba(0, 161, 174, 1)',
              'rgba(229, 231, 235, 1)'
            ],
            borderWidth: 0,
            cutout: '75%'
          }]
        },
        options: {
          ...chartOptions,
          plugins: {
            ...chartOptions.plugins,
            legend: {
              display: true,
              position: 'bottom',
              labels: {
                padding: 15,
                font: {
                  size: 13,
                  weight: '600'
                },
                usePointStyle: true,
                pointStyle: 'circle'
              }
            }
          }
        }
      });

      // Pending Requests Chart
      const pendingChart = new Chart(document.getElementById('pendingRequestsChart'), {
        type: 'line',
        data: {
          labels: ['Today', 'This Week', 'This Month'],
          datasets: [{
            data: pendingDataSets[0],
            backgroundColor: 'rgba(0, 161, 174, 0.1)',
            borderColor: 'rgba(0, 161, 174, 1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#00a1ae',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            pointRadius: 5,
            pointHoverRadius: 7
          }]
        },
        options: {
          ...chartOptions,
          scales: {
            y: {
              beginAtZero: true,
              grid: {
                color: 'rgba(0, 0, 0, 0.03)',
                drawBorder: false
              }
            },
            x: {
              grid: {
                display: false,
                drawBorder: false
              },
              ticks: {
                font: {
                  weight: '600'
                }
              }
            }
          }
        }
      });

      // Most Requested Activities Chart
      const activityChart = new Chart(document.getElementById('mostRequestedActivitiesChart'), {
        type: 'pie',
        data: {
          labels: ['Individuals', 'Companies'],
          datasets: [{
            data: activityDataSets[0],
            backgroundColor: [
              'rgba(0, 161, 174, 1)',
              'rgba(243, 156, 18, 1)'
            ],
            borderWidth: 0
          }]
        },
        options: {
          ...chartOptions,
          plugins: {
            ...chartOptions.plugins,
            legend: {
              display: true,
              position: 'bottom',
              labels: {
                padding: 15,
                font: {
                  size: 13,
                  weight: '600'
                },
                usePointStyle: true,
                pointStyle: 'circle'
              }
            }
          }
        }
      });

      // Animate charts in loop
      function updateCharts() {
        currentIndex = (currentIndex + 1) % completedDataSets.length;

        // Update Completed Requests
        completedChart.data.datasets[0].data = completedDataSets[currentIndex];
        completedChart.update('active');
        document.getElementById('completedValue').textContent = 
          completedDataSets[currentIndex][2].toLocaleString();

        // Update Completion Rate
        completionChart.data.datasets[0].data = [
          completionRates[currentIndex], 
          100 - completionRates[currentIndex]
        ];
        completionChart.update('active');
        document.getElementById('completionValue').textContent = 
          completionRates[currentIndex] + '%';

        // Update Pending Requests
        pendingChart.data.datasets[0].data = pendingDataSets[currentIndex];
        pendingChart.update('active');
        document.getElementById('pendingValue').textContent = 
          pendingDataSets[currentIndex][2].toLocaleString();

        // Update Activity Chart
        activityChart.data.datasets[0].data = activityDataSets[currentIndex];
        activityChart.update('active');
      }

      // Update every 4 seconds
      setInterval(updateCharts, 4000);
    });

    // Toast Notification Code
    function showToastNotification(message, options = {}) {
      const { durationMs = 5000 } = options;
      const toast = document.createElement('div');
      toast.className = 'toast-simple';
      const textEl = document.createElement('span');
      textEl.className = 'toast-text';
      textEl.textContent = message;
      const closeBtn = document.createElement('button');
      closeBtn.className = 'toast-close';
      closeBtn.setAttribute('aria-label', 'Close');
      closeBtn.innerHTML = '&times;';
      toast.appendChild(textEl);
      toast.appendChild(closeBtn);
      document.body.appendChild(toast);

      requestAnimationFrame(() => {
        toast.classList.add('show');
      });

      const remove = () => {
        toast.classList.remove('show');
        toast.addEventListener('transitionend', () => toast.remove(), { once: true });
      };

      const timeoutId = setTimeout(remove, durationMs);
      closeBtn.addEventListener('click', () => {
        clearTimeout(timeoutId);
        remove();
      });
    }
  