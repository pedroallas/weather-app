// --- REFERÊNCIAS AOS ELEMENTOS ---
const cityForm = document.getElementById("city-form");
const cityInput = document.getElementById("city-input");
const weatherResultDiv = document.getElementById("weather-result");

// --- EVENT LISTENER ---
// Ouve o evento de 'submit' do formulário
cityForm.addEventListener("submit", (event) => {
  // Impede o comportamento padrão de recarregar a página
  event.preventDefault();

  // Pega o nome da cidade do input, removendo espaços extras
  const city = cityInput.value.trim();

  // Se o campo não estiver vazio, busca os dados do clima
  if (city) {
    getWeatherData(city);
  }
});

// --- FUNÇÃO PRINCIPAL PARA BUSCAR DADOS DA API ---
async function getWeatherData(city) {
  // Mostra um indicador de carregamento
  displayLoading();

  try {
    // Constrói a URL da API com a cidade e a chave (e parâmetros extras)
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&lang=pt_br&units=metric`;

    // Faz a chamada à API
    const response = await fetch(apiUrl);

    // Se a resposta não for 'ok' (ex: erro 404), lança um erro
    if (!response.ok) {
      throw new Error(
        "Cidade não encontrada. Verifique o nome e tente novamente."
      );
    }

    // Converte a resposta para JSON
    const data = await response.json();

    // Exibe os dados do clima na tela
    displayWeatherData(data);
  } catch (error) {
    // Se ocorrer qualquer erro, exibe a mensagem de erro
    displayError(error.message);
  }
}

// --- FUNÇÕES AUXILIARES PARA MANIPULAR A TELA ---

// Função para exibir os dados do clima
function displayWeatherData(data) {
  // Limpa o conteúdo anterior da div de resultados
  weatherResultDiv.innerHTML = "";

  // Extrai os dados relevantes do objeto JSON da API
  const cityName = data.name;
  const temperature = Math.round(data.main.temp); // Arredonda a temperatura
  const description = data.weather[0].description;
  const iconCode = data.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  // Cria os elementos HTML dinamicamente
  const weatherInfoDiv = document.createElement("div");
  weatherInfoDiv.className = "weather-info";

  const nameElement = document.createElement("h2");
  nameElement.textContent = cityName;

  const iconElement = document.createElement("img");
  iconElement.className = "weather-icon";
  iconElement.src = iconUrl;
  iconElement.alt = description;

  const tempElement = document.createElement("p");
  tempElement.className = "temperature";
  tempElement.textContent = `${temperature}°C`;

  const descElement = document.createElement("p");
  descElement.className = "description";
  descElement.textContent = description;

  // Adiciona os elementos criados à div de informações
  weatherInfoDiv.appendChild(nameElement);
  weatherInfoDiv.appendChild(iconElement);
  weatherInfoDiv.appendChild(tempElement);
  weatherInfoDiv.appendChild(descElement);

  // Adiciona a div de informações completa à div principal de resultados
  weatherResultDiv.appendChild(weatherInfoDiv);
}

// Função para exibir a mensagem de "Carregando..."
function displayLoading() {
  weatherResultDiv.innerHTML = '<p class="feedback-message">Buscando...</p>';
}

// Função para exibir mensagens de erro
function displayError(message) {
  weatherResultDiv.innerHTML = `<p class="error-message">${message}</p>`;
}
