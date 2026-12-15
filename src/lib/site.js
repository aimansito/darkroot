import { PROJECTS, CATEGORIES } from '../data/projects.js'

export const SITE = {
  name: 'DARKROOT',
  title: 'DARKROOT — Proyectos de ciberseguridad práctica en español',
  description:
    'Base de conocimiento de ciberseguridad práctica: 30+ proyectos con instalación paso a paso, ' +
    'verificación y casos de uso reales. Redes, malware, cripto, web, forense, WiFi, IoT, cloud y más.',
  lang: 'es',
  locale: 'es_ES',
  author: 'DARKROOT',
}

export function slugify(str) {
  return String(str)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[()./]/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export const LEVELS = {
  beginner: 'Principiante',
  intermediate: 'Intermedio',
  advanced: 'Avanzado',
}

// Introducción editorial por categoría (para /categorias/[cat]).
export const CATEGORY_INTRO = {
  redes: 'Reconocimiento, monitorización y defensa a nivel de red: desde el escaneo con Nmap hasta IDS que inspeccionan cada paquete.',
  malware: 'Análisis estático y dinámico de código malicioso en entornos aislados, ingeniería inversa y creación de firmas de detección.',
  cripto: 'Criptografía aplicada: cifrado simétrico y asimétrico, infraestructura de clave pública, hashing y por qué las decisiones de diseño importan.',
  web: 'Seguridad de aplicaciones web siguiendo el OWASP Top 10: proxies de interceptación, fuzzing, y auditoría de contratos y APIs.',
  forense: 'Adquisición y análisis de evidencias digitales: imágenes de disco, volcados de RAM y correlación de logs a escala.',
  wifi: 'Auditoría de redes inalámbricas: captura de handshakes, ataques a WPS, detección de rogue APs y defensa con WPA3.',
  iot: 'Seguridad de dispositivos conectados: análisis de firmware, protocolos BLE y descubrimiento de superficie de exposición.',
  cloud: 'Seguridad en la nube y DevSecOps: auditoría de configuración, escaneo de infraestructura como código y contenedores.',
  re: 'Ingeniería inversa de binarios y aplicaciones: desensamblado, depuración dinámica y análisis de apps móviles.',
  social: 'Ingeniería social y concienciación: simulación de campañas de phishing y OSINT en entornos autorizados.',
}

export function allProjects() {
  return [...PROJECTS].sort((a, b) => a.id - b.id)
}

export function projectSlug(p) {
  return slugify(p.title)
}

export function projectPath(p) {
  return `/proyectos/${projectSlug(p)}`
}

export function categoryLabel(id) {
  return CATEGORIES.find((c) => c.id === id)?.label ?? id
}

export function categoryPath(id) {
  return `/categorias/${id}`
}

// Lista única de herramientas con los proyectos que las usan.
export function toolIndex() {
  const map = new Map()
  for (const p of PROJECTS) {
    for (const tool of p.tools ?? []) {
      const slug = slugify(tool)
      if (!map.has(slug)) map.set(slug, { name: tool, slug, projects: [] })
      map.get(slug).projects.push(p)
    }
  }
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name, 'es'))
}

export function toolPath(slug) {
  return `/herramientas/${slug}`
}

export { PROJECTS, CATEGORIES }
