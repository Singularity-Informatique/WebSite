import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

const baseUrl = import.meta.env.BASE_URL;
const basePath = baseUrl.replace(/\/$/, "");

/* Les anciennes URL à ancre (#/services/…) sont redirigées vers l'URL propre
   avant le montage de React. Les ancres simples (#contenu) ne sont pas
   concernées. */
if (window.location.hash.startsWith("#/")) {
  window.history.replaceState(
    null,
    "",
    `${basePath}${window.location.hash.slice(1)}`
  );
}

/* Les chemins d'images et de vidéos sont relatifs (« images/… ») : la balise
   <base> les résout depuis la racine du site, y compris sur une page profonde
   (/services/…) et sous un sous-chemin GitHub Pages. */
const baseElement = document.createElement("base");
baseElement.href = baseUrl;
document.head.prepend(baseElement);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
