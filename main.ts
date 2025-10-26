import {Serie} from './serie.js';
import {dataSeries} from './data.js';

const seriesTBody: HTMLElement = document.getElementById("series")!;
const totalCreditsElement: HTMLElement = document.getElementById("promedio-temporadas")!;
renderSeriesInTable(dataSeries);
getAverageSeasons(dataSeries);

function renderSeriesInTable(series: Serie[]):void{
    series.forEach(serie =>{
        let trElement = document.createElement("tr");
        trElement.innerHTML = `<td>${serie.id}</td>
                                <td>${serie.nombre}</td>
                                <td>${serie.canal}</td>
                                <td>${serie.temporadas}</td>`;
        seriesTBody.appendChild(trElement);
    });
}

function getAverageSeasons(series: Serie[]):void{
    let temporadas: number = 0;
    series.forEach(serie =>{
        temporadas = temporadas + serie.temporadas;
    })
    const promedio = temporadas/ series.length
    totalCreditsElement.innerHTML = `<strong>Seasons average:</strong> ${promedio.toFixed(0)}`;
}