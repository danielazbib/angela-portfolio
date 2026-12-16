function TextBlock({ block }) {
  return (
    <div className="pblock pblock--text">
      {block.eyebrow && <span className="lbl">{block.eyebrow}</span>}
      {block.heading && <h2 className="h2">{block.heading}</h2>}
      {block.body && <p className="pblock__body">{block.body}</p>}
    </div>
  );
}

function Maybelink({ href, children }) {
  return href ? (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  ) : (
    children
  );
}

function ImageBlock({ block }) {
  return (
    <figure className={`pblock pblock--image${block.portrait ? " is-portrait" : ""}`}>
      <Maybelink href={block.link}>
        <img src={block.src} alt={block.alt || ""} loading="lazy" />
      </Maybelink>
    </figure>
  );
}

function GalleryBlock({ block }) {
  return (
    <div className="pblock pblock--gallery">
      <Maybelink href={block.link}>
        <div className="pgallery" style={{ "--cols": block.columns || 3 }}>
          {block.images.map((image, idx) => (
            <img key={idx} src={image.src} alt={image.alt || ""} loading="lazy" style={{ "--tilt": `${[-1.5, 1, -0.5, 1.5][idx % 4]}deg` }} />
          ))}
        </div>
      </Maybelink>
    </div>
  );
}

function LinksBlock({ block }) {
  return (
    <div className="pblock pblock--links">
      {block.links.map((link) => (
        <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="btn btn--outline">
          {link.label} →
        </a>
      ))}
    </div>
  );
}

const blocks = { text: TextBlock, image: ImageBlock, gallery: GalleryBlock, links: LinksBlock };

export default function ProjectSections({ sections }) {
  return (
    <div className="psections">
      {sections.map((block, idx) => {
        const Block = blocks[block.type];
        return Block ? <Block key={idx} block={block} /> : null;
      })}
    </div>
  );
}
