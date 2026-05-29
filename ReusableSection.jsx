function ReusableSection({
  type,
  title,
  image,
  images,
  imageAlt,
  cards,
}) {
  return (
    <div className="container py-5 text-center text-white">

      {/* TITLE */}
      <h1 className="text-3xl md:text-5xl fw-bold mb-5">
        {title}
      </h1>

      {/* HOME IMAGE */}
      {type === "home" && image && (
        <div className="d-flex justify-content-center mb-5">

          <img
            src={image}
            alt={imageAlt}
            className="
              img-fluid
              rounded-circle
              border
              border-warning
              border-4
              shadow-lg
            "
            style={{
              width: "250px",
              height: "250px",
              objectFit: "cover",
            }}
          />

        </div>
      )}

      {/* GALLERY GRID */}
      {type === "gallery" && images && (
        <div className="row g-4 justify-content-center">

          {images.map((img, index) => (
            <div
              key={index}
              className="
                col-12
                col-sm-6
                col-lg-3
                d-flex
                justify-content-center
              "
            >

              <div
                className="
                  bg-dark
                  border
                  border-warning
                  border-4
                  rounded-4
                  overflow-hidden
                  shadow-lg
                  p-2
                  w-100
                  max-w-sm
                  hover:scale-105
                  transition-all
                  duration-300
                "
              >

                <img
                  src={img}
                  alt={imageAlt}
                  className="
                    img-fluid
                    rounded-4
                    w-100
                  "
                  style={{
                    height: "300px",
                    objectFit: "cover",
                  }}
                />

              </div>

            </div>
          ))}

        </div>
      )}

      {/* CARDS */}
      {cards && (
        <div className="row g-4 justify-content-center mt-5">

          {cards.map((card, index) => (
            <div
              key={index}
              className="col-12 col-md-4"
            >

              <div
                className="
                  bg-dark
                  border
                  border-warning
                  border-3
                  rounded-4
                  shadow-lg
                  p-4
                  h-100
                  hover:scale-105
                  transition-all
                  duration-300
                "
              >

                <h2 className="text-warning text-4xl fw-bold mb-3">
                  {card.number}
                </h2>

                <p className="text-lg">
                  {card.text}
                </p>

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default ReusableSection;