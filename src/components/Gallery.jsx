import React, { useState } from "react";

const Gallery = () => {
  const images = [
    "https://lh3.googleusercontent.com/p/AF1QipMN8xVYH-_zUpIl0TIjYgBfBXOwUk4mvW7980tI=w203-h152-k-no",
    "https://lh3.googleusercontent.com/p/AF1QipOMis_0wUe_yD8cNA87-SdwpA9lF1AmNXMtdV12=s489-k-no",
    "https://lh3.googleusercontent.com/p/AF1QipPceeLo__fcek34DJw046233kCSAU1zfYNbWytF=s489-k-no",
    "https://lh3.googleusercontent.com/gps-cs-s/AHVAweoImurhjBmcJQ9AfDFlME98RmG_-1dn_SrYC-0rqwuvpfF_1TJmGLXsNa034TGPnwLZNhbHcBozdStKMx46ERbSjn9zgaSrPoGRnxOt1UMEQ5s__iVRHkqAx812C85tjr6LTNw=s577-k-no",
    "https://lh3.googleusercontent.com/gps-cs-s/AHVAwep-bmzhjagwglIquFUanma5d4T4emuCPWLpCp1pIohML-Ni-_VJdtqOSTyujDeSeix74BDASfNDZGEZaNfWnNnag7DtOI9erdmaGloLbJEprtwk44ni0D4ySf-pPFirDiem2cNP=w203-h270-k-no",
    "https://lh3.googleusercontent.com/gps-cs-s/AHVAweoYiLObtmK-8pYGEpnWNzaBY-gYtFCG0FmGtHJemEov4CkvMzclKVoj2705oCoLcNUN6mz157ZrvqVqttn-xjvCG4SBcasWLb_hMyoDV9C__B3kRSghGCJcdKqdTrBXq8b340H4=s507-k-no",
    "https://lh3.googleusercontent.com/p/AF1QipNVV93Z7epZ1er7sZt_s2CB6sjc8bwJJ20hMCNX=w203-h135-k-no",
  ];

  const [modalOpen, setModalOpen] = useState(false);
  const [currentImg, setCurrentImg] = useState("");

  const openModal = (imgSrc) => {
    setCurrentImg(imgSrc);
    setModalOpen(true);
  };

  const closeModal = (e) => {
    if (
      e.target.classList.contains("modal") ||
      e.target.classList.contains("modal-close")
    ) {
      setModalOpen(false);
    }
  };

  return (
    <section className="gallery reveal" id="gallery">
      <h2 className="title-cond text-center" style={{ textAlign: "center" }}>
        Our Gym Gallery
      </h2>
      <div className="gallery-grid">
        {images.map((img, index) => (
          <div
            className="gallery-item"
            key={index}
            onClick={() => openModal(img)}
          >
            <img src={img} alt={`Gallery ${index + 1}`} />
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="modal" onClick={closeModal}>
          <span className="modal-close">&times;</span>
          <img src={currentImg} alt="Expanded" />
        </div>
      )}
    </section>
  );
};

export default Gallery;
