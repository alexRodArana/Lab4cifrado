import CryptoJS from "crypto-js";

export function cifrar(texto, clave) {
  return CryptoJS.AES.encrypt(texto, clave).toString();
}

export function descifrar(textoCifrado, clave) {
  const bytes = CryptoJS.AES.decrypt(textoCifrado, clave);
  return bytes.toString(CryptoJS.enc.Utf8);
}