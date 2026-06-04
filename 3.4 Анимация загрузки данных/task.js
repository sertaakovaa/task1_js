const loaderElement = document.getElementById('loader');
const itemsElement = document.getElementById('items');

const request = new XMLHttpRequest();

request.open(
  'GET',
  'https://students.netoservices.ru/nestjs-backend/slow-get-courses'
);

request.send();

request.addEventListener('readystatechange', function () {
  if (request.readyState !== request.DONE) {
    return;
  }

  const responseData = JSON.parse(request.responseText);
  const valutes = responseData.response.Valute;

  Object.values(valutes).forEach(function (valute) {
    const itemElement = document.createElement('div');

    itemElement.className = 'item';

    itemElement.innerHTML = `
      <div class="item__code">
        ${valute.CharCode}
      </div>
      <div class="item__value">
        ${valute.Value}
      </div>
      <div class="item__currency">
        руб.
      </div>
    `;

    itemsElement.appendChild(itemElement);
  });

  loaderElement.classList.remove('loader_active');
});