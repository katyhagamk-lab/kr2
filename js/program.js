// Отправляем запрос за файлом с данными о программе.
fetch("./data/program.json")
  // Когда сервер ответил, разбираем ответ как JSON.
  .then(response => response.json())
  // В data лежит готовый объект: data.program — программа, data.people — люди.
  .then(data => {
    // Отладочный вывод в консоль браузера (F12).
    console.log(data.program)
    console.log(data.people)
    // Записываем название программы в заголовок страницы.
    document.querySelector("#program-title").textContent = data.program.title;
    // Записываем краткое описание программы.
    document.querySelector("#program-description").textContent = data.program.description;
    // Записываем подробности в раздел «О программе».
    document.querySelector("#program-details").textContent = data.program.details;
    // Вставляем ссылку на сайт программы.
    document.querySelector("#programUrl").innerHTML =
      `<a href="${data.program.programUrl}" target="_blank"><br>${data.program.programUrl}</a>`;
    // Находим блок для карточек и заполняем его.
    document.querySelector("#people-list").innerHTML = data.people
      // Метод map() для каждого человека возвращает строку с разметкой карточки.
      // Внутренний map() делает то же самое для списка ссылок человека.
      .map(person => `
        <div>
          <img src="${person.photo}" alt="${person.alt}">
          <p class="margin_01rem">${person.role}</p>
          <h6>${person.name}</h6>
          <p class="margin_01rem">${person.note}</p>
          <a href="mailto:${person.email}">${person.email}</a>
          ${person.links.map(link => `<a href="${link.url}" target="_blank">${link.text}</a>`).join("")}
        </div>
      `)
      // Объединяем массив строк в одну строку без запятых.
      .join("");
  })
  // Если загрузить файл или обработать данные не удалось, выводим ошибку в консоль.
  .catch(error => console.error("Не удалось загрузить данные о программе:", error));
