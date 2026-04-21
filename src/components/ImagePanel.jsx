export default function ImagePanel({ src, alt = '', className = '' }) {
  return (
    <div className={`image-panel ${className}`}>
      {src && <img src={src} alt={alt} />}
    </div>
  )
}