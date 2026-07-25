import "./ProjectSections.css";

function TextBlock({ block }) {
  return (
    <div className="proj-block proj-block--text">
      {block.eyebrow && <p className="eyebrow">{block.eyebrow}</p>}
      {block.heading && <h2>{block.heading}</h2>}
      {block.body && <p className="proj-block__body">{block.body}</p>}
    </div>
  );
}

function ImageBlock({ block }) {
  const image = (
    <img
      src={block.src}
      alt={block.alt || ""}
      loading="lazy"
      className={`proj-block__img ${block.portrait ? "is-portrait" : ""}`}
    />
  );

  return (
    <div className="proj-block proj-block--image">
      {block.link ? (
        <a href={block.link} target="_blank" rel="noreferrer">
          {image}
        </a>
      ) : (
        image
      )}
    </div>
  );
}

function GalleryBlock({ block }) {
  const content = (
    <div
      className="proj-gallery"
      style={{ "--cols": block.columns || 3 }}
    >
      {block.images.map((image, idx) => (
        <img
          key={idx}
          src={image.src}
          alt={image.alt || ""}
          loading="lazy"
          className={`proj-gallery__img ${image.portrait ? "is-portrait" : ""}`}
        />
      ))}
    </div>
  );

  return (
    <div className="proj-block proj-block--gallery">
      {block.link ? (
        <a href={block.link} target="_blank" rel="noreferrer">
          {content}
        </a>
      ) : (
        content
      )}
    </div>
  );
}

function LinksBlock({ block }) {
  return (
    <div className="proj-block proj-block--links">
      {block.links.map((link) => (
        <a
          key={link.url}
          href={link.url}
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline"
        >
          {link.label} &rarr;
        </a>
      ))}
    </div>
  );
}

export default function ProjectSections({ sections }) {
  return (
    <div className="proj-sections">
      {sections.map((block, idx) => {
        switch (block.type) {
          case "text":
            return <TextBlock key={idx} block={block} />;
          case "image":
            return <ImageBlock key={idx} block={block} />;
          case "gallery":
            return <GalleryBlock key={idx} block={block} />;
          case "links":
            return <LinksBlock key={idx} block={block} />;
          default:
            return null;
        }
      })}
    </div>
  );
}
