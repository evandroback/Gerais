// Medidas das cadernetas. Uma linha por medida; datas no formato AAAA-MM-DD, peso em kg, estatura e PC em cm.
// data_aprox: consulta informada só pela idade, datada no dia do mês do nascimento.
window.DADOS = {
  criancas: [
    {"crianca": "Helena", "nascimento": "2023-11-29", "fonte": "Informada pelo pai"},
    {"crianca": "Luísa", "nascimento": "2026-08-21", "fonte": "Estimada: 28 dias em 18/09/26 na caderneta"},
  ],
  medidas: [
    {"id": "H-2023-12-29", "crianca": "Helena", "data": "2023-12-29", "data_aprox": true, "origem": "Consulta (idade informada)", "peso_kg": 3.185, "estatura_cm": 51, "pc_cm": 34.5},
    {"id": "H-2024-01-29", "crianca": "Helena", "data": "2024-01-29", "data_aprox": true, "origem": "Consulta (idade informada)", "peso_kg": 4.2, "estatura_cm": 54.5, "pc_cm": null},
    {"id": "H-2024-02-26", "crianca": "Helena", "data": "2024-02-26", "data_aprox": false, "origem": "Caderneta", "peso_kg": 4.63, "estatura_cm": 57.5, "pc_cm": 37},
    {"id": "H-2024-03-29", "crianca": "Helena", "data": "2024-03-29", "data_aprox": true, "origem": "Consulta (idade informada)", "peso_kg": 5.05, "estatura_cm": 60, "pc_cm": 38},
    {"id": "H-2024-04-29", "crianca": "Helena", "data": "2024-04-29", "data_aprox": false, "origem": "Caderneta", "peso_kg": 5.915, "estatura_cm": 62, "pc_cm": 39.5},
    {"id": "H-2024-05-29", "crianca": "Helena", "data": "2024-05-29", "data_aprox": true, "origem": "Consulta (idade informada)", "peso_kg": 6.425, "estatura_cm": 63.5, "pc_cm": 40.2},
    {"id": "H-2024-08-02", "crianca": "Helena", "data": "2024-08-02", "data_aprox": false, "origem": "Caderneta", "peso_kg": 7.345, "estatura_cm": 67.5, "pc_cm": 41},
    {"id": "H-2024-08-29", "crianca": "Helena", "data": "2024-08-29", "data_aprox": true, "origem": "Consulta (idade informada)", "peso_kg": 7.795, "estatura_cm": 68.5, "pc_cm": 42},
    {"id": "H-2024-09-30", "crianca": "Helena", "data": "2024-09-30", "data_aprox": false, "origem": "Caderneta", "peso_kg": 8.165, "estatura_cm": 70.5, "pc_cm": 43},
    {"id": "H-2024-10-28", "crianca": "Helena", "data": "2024-10-28", "data_aprox": false, "origem": "Caderneta", "peso_kg": 8.075, "estatura_cm": 71, "pc_cm": null},
    {"id": "H-2024-11-29", "crianca": "Helena", "data": "2024-11-29", "data_aprox": true, "origem": "Consulta (idade informada)", "peso_kg": 8.305, "estatura_cm": 73.5, "pc_cm": 43.6},
    {"id": "H-2025-01-28", "crianca": "Helena", "data": "2025-01-28", "data_aprox": false, "origem": "Caderneta", "peso_kg": 8.85, "estatura_cm": 76, "pc_cm": 44},
    {"id": "H-2025-03-12", "crianca": "Helena", "data": "2025-03-12", "data_aprox": false, "origem": "Caderneta", "peso_kg": 9.18, "estatura_cm": 76.5, "pc_cm": null},
    {"id": "H-2025-03-28", "crianca": "Helena", "data": "2025-03-28", "data_aprox": false, "origem": "Caderneta", "peso_kg": 9.34, "estatura_cm": 79, "pc_cm": 45},
    {"id": "H-2025-05-29", "crianca": "Helena", "data": "2025-05-29", "data_aprox": true, "origem": "Consulta (idade informada)", "peso_kg": 9.425, "estatura_cm": 80.5, "pc_cm": 45.5},
    {"id": "H-2025-07-17", "crianca": "Helena", "data": "2025-07-17", "data_aprox": false, "origem": "Caderneta", "peso_kg": 9.35, "estatura_cm": null, "pc_cm": null},
    {"id": "H-2025-11-29", "crianca": "Helena", "data": "2025-11-29", "data_aprox": true, "origem": "Consulta (idade informada)", "peso_kg": 9.685, "estatura_cm": 85.5, "pc_cm": 46},
    {"id": "H-2026-03-25", "crianca": "Helena", "data": "2026-03-25", "data_aprox": false, "origem": "Caderneta", "peso_kg": 10.6, "estatura_cm": 87, "pc_cm": null},
    {"id": "L-2026-09-18", "crianca": "Luísa", "data": "2026-09-18", "data_aprox": false, "origem": "Caderneta", "peso_kg": 3.315, "estatura_cm": 49.5, "pc_cm": 35},
    {"id": "L-2026-10-21", "crianca": "Luísa", "data": "2026-10-21", "data_aprox": false, "origem": "Caderneta", "peso_kg": 4.57, "estatura_cm": 53.5, "pc_cm": 38},
    {"id": "L-2026-11-19", "crianca": "Luísa", "data": "2026-11-19", "data_aprox": false, "origem": "Caderneta", "peso_kg": 5.345, "estatura_cm": 57, "pc_cm": 39},
    {"id": "L-2026-12-18", "crianca": "Luísa", "data": "2026-12-18", "data_aprox": false, "origem": "Consulta", "peso_kg": 6.115, "estatura_cm": 60, "pc_cm": 40},
  ],
};
