import { dataSeries } from './data.js';
var seriesTBody = document.getElementById("series");
var totalCreditsElement = document.getElementById("promedio-temporadas");
renderSeriesInTable(dataSeries);
getAverageSeasons(dataSeries);
function renderSeriesInTable(series) {
    series.forEach(function (serie) {
        var trElement = document.createElement("tr");
        trElement.innerHTML = "<td>".concat(serie.id, "</td>\n                                <td>").concat(serie.nombre, "</td>\n                                <td>").concat(serie.canal, "</td>\n                                <td>").concat(serie.temporadas, "</td>");
        seriesTBody.appendChild(trElement);
    });
}
function getAverageSeasons(series) {
    var temporadas = 0;
    series.forEach(function (serie) {
        temporadas = temporadas + serie.temporadas;
    });
    var promedio = temporadas / series.length;
    totalCreditsElement.innerHTML = "<strong>Seasons average:</strong> ".concat(promedio.toFixed(0));
}
