// Запрашиваем и загружаем данные о местах из файла places.json.
fetch("./data/places.json")
  // Когда сервер ответил, разбираем ответ как JSON.
  .then(response => response.json())
  // Параметр data — массив объектов-мест (в places.json их 9).
  .then(data => {
    // Отладочный вывод в консоль браузера (F12).
    console.log(data)
    // Находим на странице places.html список, в который нужно добавить места.
    document.querySelector("#node_for_insert").innerHTML = data
      // Метод map() для каждого места возвращает строку с HTML-разметкой карточки.
      .map(place => `
        <li>
          <img src="${place.img}" alt="${place.title}">
          <h6>${place.title}</h6>
          <p class="margin_01rem">${place.type}. Метро: ${place.metro}</p>
          <p class="margin_01rem">${place.description}</p>
          <p class="margin_01rem">Время на прогулку: ${place.time}</p>
        </li>
      `)
      // Объединяем массив строк в одну строку без запятых.
      .join("");
  })
  // Если загрузить файл или обработать данные не удалось, выводим ошибку в консоль.
  .catch(error => console.error("Не удалось загрузить список мест:", error));
