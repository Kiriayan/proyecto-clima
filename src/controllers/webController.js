exports.home = (req, res) => {
  res.render("index", {
    title: "API del Clima",
    message: "Consulta el clima en tu ciudad"
  });
};

exports.showWeather = (req, res) => {
  res.render("weather", {
    title: "Consulta del Clima"
  });
};