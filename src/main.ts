import { series } from './data/data';
import './style.css';

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <header id="header" class="header"></header>
    <table id="series-table" class="table"></table>
    <h3 id='average-seasons' class="average-seasons"></h3>
  </div>
`;

document.querySelector<HTMLHeadElement>('#header')!.innerHTML = `
  <h1>TV Series</h1>
`;

document.querySelector<HTMLTableElement>('#series-table')!.innerHTML = `
  <thead>
    <tr>
      <th>ID</th>
      <th>Name</th>
      <th>Channel</th>
      <th>Seasons</th>
      <th>Description</th>
      <th>Link</th>
      <th>Image</th>
    </tr>
  </thead>
  <tbody>
    <!-- Table rows will be inserted here -->
  </tbody>
`;

let averageSeasons = 0;

series.map((serie) => {
  const tableBody = document.querySelector<HTMLTableElement>(
    '#series-table tbody'
  )!;
  const row = document.createElement('tr');

  row.innerHTML = `
    <td>${serie.id}</td>
    <td>${serie.name}</td>
    <td>${serie.channel}</td>
    <td>${serie.seasons}</td>
    <td>${serie.description}</td>
    <td><a href="${serie.link}" target="_blank">More Info</a></td>
    <td><img src="${serie.image}" alt="${serie.name}" width="100"></td>
  `;

  averageSeasons += serie.seasons;

  tableBody.appendChild(row);
});

averageSeasons = averageSeasons / series.length;

document.querySelector<HTMLHeadingElement>(
  '#average-seasons'
)!.innerHTML = `Seasons Average: ${averageSeasons.toFixed(2)}`;

