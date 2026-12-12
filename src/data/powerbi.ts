export interface PowerBIReport {
  id: string;
  indexLabel: string;
  title: string;
  collection: "Finanzas & Gestión" | "Operaciones & KPIs" | "Analítica Comercial";
  embedUrl: string;
}

const RAW_POWERBI_URLS = [
  "https://app.powerbi.com/view?r=eyJrIjoiZjNjYjBjNmQtN2FhZi00YzFlLWEzZTQtNjE4MGNjYzIzOTcxIiwidCI6IjEwYWE5MTJkLTJjNzYtNGI5YS1iZmI2LWJkNGQ0Nzk5MTUwNiIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiMmRjMzJlMmYtZTE0Yi00MGY1LTkzMzgtNGIxMTAxN2JhNDE5IiwidCI6ImQyZGZkYjc0LWZiNDItNGMzYi04ZGFkLTZiNzg1NzlmMmM4ZCIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiYzEyY2UzNmEtZjg2Ny00YTIzLThlN2YtY2NjYWJkNDFlNGE0IiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiMDcyNDI2ZjgtYzQ5MS00MjEyLTliNjAtMTQ3MDI1YTFiMTJhIiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiODYzODMwYzctZDAzZS00NDEzLWEzYzEtNjIxOWUzZGZkZTFmIiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiNmY0N2Q2NTktMjc4My00YmNjLTk4MjEtY2U3NmMxOWZhM2I0IiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiYWYyZWVhZTAtZDM4My00YWY4LWFmMmEtNTQxMjI5NGI2YTBhIiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiMzY2NjM0ZDgtNjYzMS00YjNiLTlmY2QtMDYyMTdhNzYxZjI5IiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiYjliMGVlYTQtYWFkYy00MmVhLTg5ZWItOTVkNmFkZjMyYTNiIiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiNTE4MzYyNDYtNmJiOC00ODczLTgyMTQtNTZmMjhiYjNjMjM4IiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiY2QwMjYxZWYtM2U1Yi00NGM2LWIxMjUtZjYyYjhmODY5NTc0IiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiMmMxYTljN2YtY2JmOC00ZGUzLThhNWUtNDJlZThjMjY3NDM1IiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiZDVhMmYzODUtOGU1NS00NjM0LTg1MTMtMGUxZjdhNmQ4NTNjIiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiZWMyMWYxNzgtZTkxNS00YzZiLWI3N2YtOTU5MmRmZDM1M2I0IiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiNWU0Mjk2OWMtMjVkNy00YmViLWIzNWMtODA5ZTZkNzZiNmY4IiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiNmFiODk1M2QtYWVkMi00MDdjLTlhNzktMjdjYTI3NDZjMjQ4IiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiN2M3ODE5NzctOWE3ZC00MDVmLTkwZmItMzU1N2EzM2NmZjVkIiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiNDBkMjhkYjktZjliYi00ZTA4LTk2YWUtYzg4MTMyOTQxMjhiIiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiN2JiODVlZmYtNzNjYi00YTM0LWI0MjUtZTRhOGJkZGVhNzlmIiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiNDQ4NDViNDktZGNjZS00NGI4LWE5NDAtNDMzMDVjZTkxZTE1IiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiNWQ1Zjk3YTMtZTA1Ny00OGM3LTliOTktYTQ4OThiZWM4ZGU5IiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiNWNjMGM1NTYtMDM4Ni00NGM1LTg5MjAtY2NkZDE3ZGJjN2M3IiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiNWQzOGMyNmYtZTU0ZS00ZDZlLTg0YmYtNDFiYmVlYTE2ODYyIiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiYWVlOWM4YmQtNTYxZi00YThkLTlmNTctNzQwYWZhMzA3NzMzIiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiMDVhMmZjMWYtZjFlMS00NTNmLTkzOGItMzk2ZWU0YjUxZTlhIiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiYTgwNGE2ZWItMDA4ZC00YmZjLWE5YTctNGFiZGQ3YzdlYWZmIiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiZDg1OTQ4MTAtNDQzYS00OGQxLTg4ZGItZjNkYmYyOGE5ZDY2IiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiN2MzOGQ5NzItYzcwMy00NjkxLTkzYzQtNTA2ZjYwYjE0YmEyIiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiZDZjNzhlYzQtZTM3YS00NmNiLTk1MzYtNDUwNWYxYjRjYzVjIiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiODhiZTUyYzMtNjY4Yy00NzQ3LWE0ODMtYTRiOGIyZGU4YWUzIiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiMmM4NjE0YTYtYjkwMi00ODhjLWJkZTktZDE1ZGY4YTUyODMwIiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiOGViZWY3NDktZTEzYy00OTY2LTlkNjYtZWE3MThhOTMzZDQ3IiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiMDUzMzU1NGQtZjljMy00OTBkLTliNWEtODM5ZTk2NmRlMDdmIiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiN2QzMzY0OGQtOTU5MS00YzM1LTgzY2YtMmQxODcwODViOGVjIiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiOGUyZjk1ZWItMzMxNi00MWU1LWE5MmQtZThjYjgyMWQ0NWVjIiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiMjYyYWZmYTktMjA4YS00N2NjLWI4ODctYTAzMzQ1NzhjNmEzIiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
  "https://app.powerbi.com/view?r=eyJrIjoiYTZlZDJhY2QtM2MyOS00NzY5LWI5MGUtOGEyMjgwMzBhNDY5IiwidCI6IjBkNmM4ZjBjLTI5ZWQtNDYwMy1iMGQ0LTdjNGY1NzYyZmFjMSIsImMiOjR9",
];

const COLLECTIONS: PowerBIReport["collection"][] = [
  "Finanzas & Gestión",
  "Operaciones & KPIs",
  "Analítica Comercial",
];

export const POWERBI_REPORTS: PowerBIReport[] = RAW_POWERBI_URLS.map((url, idx) => {
  const num = String(idx + 1).padStart(2, "0");
  return {
    id: `pbi-${num}`,
    indexLabel: `BI-${num}`,
    title: `Tablero Power BI Publicado #${num}`,
    collection: COLLECTIONS[idx % COLLECTIONS.length],
    embedUrl: url,
  };
});
