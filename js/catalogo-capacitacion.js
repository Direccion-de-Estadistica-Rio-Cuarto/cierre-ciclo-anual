/* ==========================================================================
   catalogo-capacitacion.js — Catálogo ÚNICO de temas de capacitación.
   Lo usan el Modelo A (relevamiento de necesidades, P4 y P6) y el Modelo B
   (cierre de ciclo anual, P23), y el tablero cruza la demanda por estos códigos.
   Grupos G (generales) y E (específicas). Si cambia un tema, cambia en ambas.
   ========================================================================== */
window.CATALOGO_CAPACITACION = [
  { grupo: 'G. Capacitaciones generales (transversales a cualquier área)', ejes: [
    { eje: 'G1. Habilidades humanas, gestión y liderazgo', temas: [
      ['G1.1', 'Atención al ciudadano y trabajo en equipo'],
      ['G1.2', 'Comunicación asertiva y resolución de conflictos'],
      ['G1.3', 'Liderazgo y gestión de equipos'],
      ['G1.4', 'Manejo del tiempo, estrés laboral y bienestar'],
      ['G1.5', 'Gestión del cambio y resiliencia organizacional'],
      ['G1.6', 'Capacitaciones entre jefes y colaboradores del área']] },
    { eje: 'G2. Competencias digitales e inteligencia artificial', temas: [
      ['G2.1', 'Iniciación a la IA (prompts, IA generativa)'],
      ['G2.2', 'Gestión y colaboración digital / automatizaciones'],
      ['G2.3', 'Herramientas informáticas (Excel, Word, sistemas)'],
      ['G2.4', 'Seguridad y gestión responsable de datos e información']] },
    { eje: 'G3. Formación normativa, cumplimiento y redacción', temas: [
      ['G3.1', 'Derecho administrativo, procedimientos y normativa municipal'],
      ['G3.2', 'Transparencia, ética profesional y acceso a la información'],
      ['G3.3', 'Redacción de documentos e informes oficiales']] },
    { eje: 'G4. Gestión de proyectos e innovación', temas: [
      ['G4.1', 'Metodologías ágiles (Scrum, Kanban, Design Thinking)'],
      ['G4.2', 'Diseño e implementación de procesos y simplificación'],
      ['G4.3', 'Innovación pública y modernización']] },
    { eje: 'G5. Idiomas e inclusión comunicativa', temas: [
      ['G5.1', 'Idiomas extranjeros (inglés profesional, portugués, etc.)'],
      ['G5.2', 'Lengua de Señas Argentina (LSA) y comunicación inclusiva']] },
    { eje: 'G6. Seguridad e higiene laboral', temas: [
      ['G6.1', 'Seguridad, higiene laboral, riesgos y primeros auxilios']] }
  ] },
  { grupo: 'E. Capacitaciones específicas (propias de cada sector)', ejes: [
    { eje: 'E1. Especialización sectorial', temas: [
      ['E1.1', 'Capacitaciones específicas del área de trabajo (las que exige el puesto o la actividad; por ejemplo, manipulación de alimentos, manejo defensivo, trabajo en altura)']] }
  ] }
];
