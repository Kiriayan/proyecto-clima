const axios = require("axios");

exports.getWeather = async (req, res) => {
  try {
    const city = req.query.city || "Guadalajara";
    const apiKey = process.env.OPENWEATHER_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: "API key no configurada" });
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=es`;
    const response = await axios.get(url);

    res.json({
      ciudad: response.data.name,
      temperatura: response.data.main.temp,
      descripcion: response.data.weather[0].description,
      humedad: response.data.main.humidity,
      viento: response.data.wind.speed
    });
  } catch (error) {
    res.status(500).json({ error: "No se pudo obtener el clima" });
  }
};