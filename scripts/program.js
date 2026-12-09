fetch("./data/program.json")
  .then(response => response.json())
  .then(({ program, people }) => {
    document.title = program.title;
    
    // Вставляем карточки людей
    document.querySelector("#people-list").innerHTML = people
      .map(person => `
        <div class="col-md-6 mb-4">
          <div class="card h-100 shadow-sm border-0 text-center">
            <div class="card-body">
              <img src="${person.photo}" class="rounded-circle mb-3 border border-3 border-info" style="width: 120px; height: 120px; object-fit: cover;" alt="${person.alt}">
              <p class="card-subtitle text-secondary mb-1">${person.role}</p>
              <h5 class="card-title">${person.name}</h5>
              <p class="card-text text-muted">${person.note}</p>
              <a href="mailto:${person.email}" class="btn btn-sm btn-outline-primary mb-2">Написать</a>
              <br>
              ${person.role === "Студент программы" ? `
              <a href="${person.kr1Url}" target="_blank" class="btn btn-sm btn-outline-secondary me-1">КР1</a>
              <a href="${person.kr2Url}" target="_blank" class="btn btn-sm btn-outline-secondary">КР2</a>
               ` : `
              <a href="${person.siteUrl}" target="_blank" class="btn btn-sm btn-outline-secondary">Страница ВШЭ</a>`}
            </div>
          </div>
        </div>
      `)
      .join("");
  })
  .catch(error => console.error("Ошибка загрузки программы:", error));