# 🌤️ Aplicativo de Clima

Um aplicativo web simples e responsivo para consultar a previsão do tempo de qualquer cidade do mundo.

## ✨ Funcionalidades

- 🔍 Busca por nome da cidade
- 🌡️ Exibição da temperatura atual em Celsius
- 🌤️ Descrição das condições climáticas
- 🎨 Interface moderna e responsiva
- 📱 Design adaptável para dispositivos móveis
- 🇧🇷 Interface em português brasileiro

## 🚀 Como usar

1. **Clone o repositório:**

   ```bash
   git clone <https://github.com/pedroallas/weather-app>
   cd weather-app
   ```

2. **Configure sua API Key:**

   - Abra o arquivo `config.js`
   - Substitua a `API_KEY` pela sua chave da OpenWeatherMap
   - Para obter uma chave gratuita, acesse: [OpenWeatherMap API](https://openweathermap.org/api)

3. **Abra o projeto:**

   - Abra o arquivo `index.html` em seu navegador
   - Ou use um servidor local:

     ```bash
     # Com Python 3
     python -m http.server 8000

     # Com Node.js (npx)
     npx serve .

     # Com Live Server (VS Code)
     # Instale a extensão Live Server e clique em "Go Live"
     ```

4. **Use o aplicativo:**
   - Digite o nome de uma cidade no campo de busca
   - Clique em "Buscar" ou pressione Enter
   - Visualize as informações climáticas da cidade

## 🛠️ Tecnologias utilizadas

- **HTML5** - Estrutura da página
- **CSS3** - Estilização e responsividade
- **JavaScript (ES6+)** - Lógica e interatividade
- **OpenWeatherMap API** - Dados meteorológicos

## 📁 Estrutura do projeto

```
weather-app/
├── index.html          # Página principal
├── style.css           # Estilos CSS
├── script.js           # Lógica JavaScript
├── config.js           # Configurações (API Key)
├── img/                # Diretório de imagens
│   └── logo-padevs.svg # Logo do projeto
└── README.md           # Este arquivo
```

## 🔧 Configuração da API

O aplicativo utiliza a API gratuita da OpenWeatherMap. Para configurar:

1. Acesse [OpenWeatherMap](https://openweathermap.org/api)
2. Crie uma conta gratuita
3. Obtenha sua API Key
4. Substitua no arquivo `config.js`:
   ```javascript
   const API_KEY = "sua_api_key_aqui";
   ```

## 📱 Responsividade

O aplicativo foi desenvolvido com design responsivo, funcionando perfeitamente em:

- 📱 Dispositivos móveis
- 💻 Tablets
- 🖥️ Desktops

## 🎨 Características do design

- Paleta de cores moderna e profissional
- Tipografia clara e legível
- Sombras e bordas arredondadas
- Transições suaves
- Feedback visual para interações

## 🚧 Limitações

- Requer conexão com a internet
- Limite de 1000 chamadas por dia na versão gratuita da API
- Suporte apenas para cidades reconhecidas pela API

## 🤝 Contribuindo

Contribuições são bem-vindas! Para contribuir:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Desenvolvedor

Desenvolvido com ❤️ por [Pedro Allas dos Santos Borges]

## 📞 Suporte

Se você encontrar algum problema ou tiver sugestões, abra uma [issue](../../issues) no repositório.

---

⭐ Se este projeto foi útil para você, considere dar uma estrela!
