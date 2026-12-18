// Affiche la photo sélectionnée dans la grande zone.
function upDate(previewPic) {
  const featuredImage = document.getElementById("image");

  console.log("Image sélectionnée :", previewPic.alt);

  featuredImage.style.backgroundImage = `url("${previewPic.src}")`;
  featuredImage.classList.add("has-image");

  // On remplace le texte de la zone par une légende accessible.
  featuredImage.innerHTML = "";

  const caption = document.createElement("p");
  caption.className = "featured-caption";
  caption.textContent = previewPic.dataset.caption || previewPic.alt;

  featuredImage.appendChild(caption);
}

// Remet la grande zone dans son état initial.
function undo() {
  const featuredImage = document.getElementById("image");

  console.log("Retour à l'affichage initial");

  featuredImage.style.backgroundImage = "";
  featuredImage.classList.remove("has-image");
  featuredImage.innerHTML =
    '<p class="featured-message">Choisissez une photo pour la découvrir ici.</p>';
}

// Rend les images accessibles au clavier et ajoute les événements.
function addTabFocus() {
  const images = document.querySelectorAll(".preview");

  for (let i = 0; i < images.length; i++) {
    // tabindex="0" permet d'atteindre chaque image avec la touche Tab.
    images[i].setAttribute("tabindex", "0");

    // Événements de la souris.
    images[i].addEventListener("mouseover", function () {
      upDate(this);
    });

    images[i].addEventListener("mouseout", undo);

    // Événements du clavier.
    images[i].addEventListener("focus", function () {
      upDate(this);
    });

    images[i].addEventListener("blur", undo);
  }
}

// Exécute la fonction lorsque la page et ses éléments sont chargés.
window.addEventListener("load", addTabFocus);
