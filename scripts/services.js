fetch("./data/services.json")
  .then(response => response.json())
  .then(services => {
    const container = document.querySelector("#services-list");
    container.innerHTML = services.map(service => `
      <div class="col-md-6 col-lg-4 mb-4">
        <div class="card h-100 shadow-sm border-0">
          <img src="${service.image}" class="card-img-top p-3" style="height: 200px; object-fit: contain;" alt="${service.title}">
          <div class="card-body text-center d-flex flex-column">
            <h5 class="card-title fw-bold">${service.title}</h5>
            <p class="card-text text-muted small flex-grow-1">${service.description}</p>
            <h6 class="text-primary fw-bold mb-3">${service.price} ₽ / сеанс</h6>
            <a href="form.html" class="btn btn-outline-primary w-100 mt-auto">Записаться</a>
          </div>
        </div>
      </div>
    `).join("");
  })
  .catch(error => console.error("Ошибка загрузки услуг:", error));