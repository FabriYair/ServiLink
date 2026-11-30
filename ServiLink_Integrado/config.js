/* ServiLink: centraliza la URL de la API. Reemplazar por la URL HTTPS real al publicar.
   NO contiene secretos ni credenciales de usuarios. */
window.ServiLinkAPIConfig = Object.freeze({
  baseURL: 'http://127.0.0.1:8000/api',
  timeoutMs: 12000,
  // Estado de integración: frontend actual sigue en demostración hasta completar el backend.
  integrationReady: false
});
