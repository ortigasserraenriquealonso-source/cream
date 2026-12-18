'use strict';

const sumaEndpoint = 'https://suma-encuesta-822856806752.us-central1.run.app';

globalThis.sumaApi = async (path, data, token = '') => {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = 'Bearer ' + token;
  let response;
  let payload;
  try {
    response = await fetch(sumaEndpoint + path, {
      method: 'POST', headers, body: JSON.stringify(data), signal: AbortSignal.timeout(25000),
    });
    payload = await response.json();
  } catch {
    throw new Error('No se pudo conectar. Revisa tu conexión y vuelve a intentar.');
  }
  if (!response.ok) {
    const error = new Error(payload.error || 'No se pudo completar la solicitud.');
    error.status = response.status;
    throw error;
  }
  return payload;
};
