document.addEventListener("DOMContentLoaded", () => {
  // Theme Toggle
  const themeToggle = document.getElementById('theme-toggle');
  const currentTheme = localStorage.getItem('theme') || 'light';
  
  document.documentElement.setAttribute('data-theme', currentTheme);
  
  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });

  // Mobile Menu Toggle
  const mobileMenuButton = document.querySelector('.mobile-menu-button');
  const mainNav = document.querySelector('.main-nav');
  
  mobileMenuButton.addEventListener('click', () => {
    mainNav.classList.toggle('active');
    mobileMenuButton.innerHTML = mainNav.classList.contains('active') ? 
      '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
  });

  // Back to Top Button
  const backToTopButton = document.getElementById('back-to-top');
  
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      backToTopButton.classList.add('visible');
    } else {
      backToTopButton.classList.remove('visible');
    }
  });
  
  backToTopButton.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Animate Stats Counter
  const statNumbers = document.querySelectorAll('.stat-number');
  
  const animateCounters = () => {
    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-count'));
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;
      
      const counter = setInterval(() => {
        current += step;
        if (current >= target) {
          clearInterval(counter);
          current = target;
        }
        stat.textContent = Math.floor(current).toLocaleString();
      }, 16);
    });
  };
  
  // Intersection Observer for animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (entry.target.classList.contains('stats-section')) {
          animateCounters();
        }
        entry.target.classList.add('animate');
      }
    });
  }, { threshold: 0.1 });
  
  document.querySelectorAll('.stats-section, .city-card, .section-header').forEach(el => {
    observer.observe(el);
  });

  // View More Cities Button
  const viewMoreButton = document.getElementById('view-more-cities');
  const hiddenCities = [
    { name: "Pune", lat: 18.5204, lng: 73.8567, vehicles: 160, zones: 22, status: "limited" },
    { name: "Chandigarh", lat: 30.7333, lng: 76.7794, vehicles: 120, zones: 18, status: "premium" },
    { name: "Gurugram", lat: 28.4595, lng: 77.0266, vehicles: 140, zones: 20, status: "premium" },
    { name: "Ahmedabad", lat: 23.0225, lng: 72.5714, vehicles: 150, zones: 21, status: "available" },
    { name: "Jaipur", lat: 26.9124, lng: 75.7873, vehicles: 130, zones: 19, status: "available" },
    { name: "Goa", lat: 15.2993, lng: 74.124, vehicles: 110, zones: 15, status: "limited" }
  ];
  
  viewMoreButton.addEventListener('click', () => {
    const cityGrid = document.querySelector('.city-grid');
    
    hiddenCities.forEach(city => {
      const cityCard = document.createElement('div');
      cityCard.className = 'city-card';
      cityCard.setAttribute('data-city', city.name.toLowerCase());
      cityCard.setAttribute('data-lat', city.lat);
      cityCard.setAttribute('data-lng', city.lng);
      
      cityCard.innerHTML = `
        <div class="city-image" style="background-image: url('assets/cities/${city.name.toLowerCase()}.jpg')"></div>
        <div class="city-content">
          <h3 class="city-name">${city.name}</h3>
          <div class="city-stats">
            <span><i class="fas fa-car"></i> ${city.vehicles} vehicles</span>
            <span><i class="fas fa-map-marker-alt"></i> ${city.zones} zones</span>
          </div>
          <button class="city-button">View Details</button>
        </div>
      `;
      
      cityGrid.appendChild(cityCard);
      
      // Add click event to new city cards
      cityCard.addEventListener('click', (e) => {
        if (!e.target.classList.contains('city-button')) {
          map.panTo({ lat: city.lat, lng: city.lng });
          map.setZoom(12);
          
          // Find and open the corresponding marker's info window
          markers.forEach(marker => {
            if (marker.position.lat() === city.lat && marker.position.lng() === city.lng) {
              infoWindows.forEach(window => window.close());
              marker.infoWindow.open(map, marker);
            }
          });
        }
      });
    });
    
    viewMoreButton.style.display = 'none';
  });

  // Initialize Google Map
  let map;
  let markers = [];
  let infoWindows = [];
  
  function initMap() {
    // Default to center of India
    map = new google.maps.Map(document.getElementById("map"), {
      center: { lat: 23.5937, lng: 80.9629 },
      zoom: 5,
      styles: mapStyles, // Defined in map-styles.js
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: false
    });
    
    // Add cities data
    const cities = [
      { name: "Delhi", lat: 28.6139, lng: 77.209, vehicles: 320, zones: 45, status: "available" },
      { name: "Mumbai", lat: 19.076, lng: 72.8777, vehicles: 280, zones: 38, status: "available" },
      { name: "Bengaluru", lat: 12.9716, lng: 77.5946, vehicles: 240, zones: 32, status: "available" },
      { name: "Chennai", lat: 13.0827, lng: 80.2707, vehicles: 180, zones: 25, status: "limited" },
      { name: "Kolkata", lat: 22.5726, lng: 88.3639, vehicles: 200, zones: 28, status: "available" },
      { name: "Hyderabad", lat: 17.385, lng: 78.4867, vehicles: 190, zones: 26, status: "available" }
    ];
    
    // Create markers for each city
    cities.forEach(city => {
      addCityMarker(city);
    });
    
    // Add search functionality
    initSearchBox();
    
    // Add map controls
    initMapControls();
    
    // Add city card interactions
    initCityCardInteractions();
  }
  
  function addCityMarker(city) {
    let icon;
    if (city.status === 'available') {
      icon = {
        path: google.maps.SymbolPath.CIRCLE,
        fillColor: '#4cc9f0',
        fillOpacity: 1,
        strokeColor: '#fff',
        strokeWeight: 2,
        scale: 8
      };
    } else if (city.status === 'limited') {
      icon = {
        path: google.maps.SymbolPath.CIRCLE,
        fillColor: '#f72585',
        fillOpacity: 1,
        strokeColor: '#fff',
        strokeWeight: 2,
        scale: 8
      };
    } else {
      icon = {
        path: google.maps.SymbolPath.CIRCLE,
        fillColor: '#4895ef',
        fillOpacity: 1,
        strokeColor: '#fff',
        strokeWeight: 2,
        scale: 8
      };
    }
    
    const marker = new google.maps.Marker({
      position: { lat: city.lat, lng: city.lng },
      map: map,
      title: city.name,
      icon: icon
    });
    
    const infoWindow = new google.maps.InfoWindow({
      content: `
        <div class="map-popup">
          <h3>${city.name}</h3>
          <div class="popup-stats">
            <p><i class="fas fa-car"></i> ${city.vehicles} vehicles available</p>
            <p><i class="fas fa-map-marker-alt"></i> ${city.zones} service zones</p>
          </div>
          <button class="popup-button">View Details</button>
        </div>
      `
    });
    
    marker.infoWindow = infoWindow;
    
    marker.addListener('click', () => {
      infoWindows.forEach(window => window.close());
      infoWindow.open(map, marker);
    });
    
    markers.push(marker);
    infoWindows.push(infoWindow);
  }
  
  function initSearchBox() {
    const input = document.getElementById('map-search-input');
    const searchBox = new google.maps.places.SearchBox(input);
    
    map.addListener('bounds_changed', () => {
      searchBox.setBounds(map.getBounds());
    });
    
    searchBox.addListener('places_changed', () => {
      const places = searchBox.getPlaces();
      
      if (places.length === 0) return;
      
      // For each place, get the icon, name and location.
      const bounds = new google.maps.LatLngBounds();
      
      places.forEach(place => {
        if (!place.geometry) return;
        
        if (place.geometry.viewport) {
          bounds.union(place.geometry.viewport);
        } else {
          bounds.extend(place.geometry.location);
        }
      });
      
      map.fitBounds(bounds);
    });
    
    document.getElementById('map-search-button').addEventListener('click', () => {
      const geocoder = new google.maps.Geocoder();
      const address = input.value;
      
      if (address.trim() === '') return;
      
      geocoder.geocode({ address: address }, (results, status) => {
        if (status === 'OK' && results[0]) {
          map.panTo(results[0].geometry.location);
          map.setZoom(14);
        } else {
          alert('Location not found: ' + status);
        }
      });
    });
  }
  
  function initMapControls() {
    // Zoom in
    document.getElementById('zoom-in').addEventListener('click', () => {
      map.setZoom(map.getZoom() + 1);
    });
    
    // Zoom out
    document.getElementById('zoom-out').addEventListener('click', () => {
      map.setZoom(map.getZoom() - 1);
    });
    
    // Locate me
    document.getElementById('locate-me').addEventListener('click', () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
          const pos = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          
          map.panTo(pos);
          map.setZoom(14);
          
          // Add a marker at user's location
          new google.maps.Marker({
            position: pos,
            map: map,
            icon: {
              path: google.maps.SymbolPath.CIRCLE,
              fillColor: '#4361ee',
              fillOpacity: 1,
              strokeColor: '#fff',
              strokeWeight: 2,
              scale: 8
            }
          });
        }, () => {
          alert('Unable to retrieve your location');
        });
      } else {
        alert('Geolocation is not supported by your browser');
      }
    });
    
    // Map style toggle
    let currentStyle = 'default';
    document.getElementById('map-style-toggle').addEventListener('click', () => {
      if (currentStyle === 'default') {
        map.setOptions({ styles: mapStylesDark });
        currentStyle = 'dark';
      } else {
        map.setOptions({ styles: mapStyles });
        currentStyle = 'default';
      }
    });
  }
  
  function initCityCardInteractions() {
    document.querySelectorAll('.city-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (!e.target.classList.contains('city-button')) {
          const lat = parseFloat(card.getAttribute('data-lat'));
          const lng = parseFloat(card.getAttribute('data-lng'));
          
          map.panTo({ lat, lng });
          map.setZoom(12);
          
          // Find and open the corresponding marker's info window
          markers.forEach(marker => {
            if (marker.position.lat() === lat && marker.position.lng() === lng) {
              infoWindows.forEach(window => window.close());
              marker.infoWindow.open(map, marker);
            }
          });
        }
      });
    });
  }
});