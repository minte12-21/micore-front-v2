import './Logo.css';

export default function Logo({ tagline = '', className = '' }) {
  return (
    <span className={`logo ${className}`}>
      <span className="logo__row">
        {/* dark version = exact logo colors; light version = same icon with a gold V (used on the white navbar) */}
        <img className="logo__mark logo__mark--dark" src="/images/logo-mark.png" alt="" width="44" height="44" />
        <img className="logo__mark logo__mark--light" src="/images/logo-mark-light.png" alt="" width="44" height="44" />
        <span className="logo__text"><b>Micore</b><i>Solutions</i></span>
      </span>
      {tagline && <small className="logo__tag">{tagline}</small>}
    </span>
  );
}