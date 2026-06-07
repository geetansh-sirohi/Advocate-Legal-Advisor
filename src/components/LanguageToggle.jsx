/**
 * LanguageToggle — LAW design system
 * Pure CSS, no styled-components. Gold handle with cubic-bezier spring.
 * Usage: <LanguageToggle lang={lang} onChange={setLang} />
 */

const LanguageToggle = ({ lang, onChange }) => {
  const checked = lang === 'hi';

  return (
    <>
      <div
        className="law-lang-switch"
        onClick={() => onChange(checked ? 'en' : 'hi')}
        role="switch"
        aria-checked={checked}
        aria-label="Toggle language between English and Hindi"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onChange(checked ? 'en' : 'hi');
          }
        }}
      >
        <span
          className="law-lang-txt law-lang-en"
          style={{
            opacity: checked ? 0.28 : 1,
            transform: `translateY(-50%) scale(${checked ? 0.93 : 1})`,
          }}
        >
          EN
        </span>
        <span
          className="law-lang-txt law-lang-hi"
          style={{
            opacity: checked ? 1 : 0.28,
            transform: `translateY(-50%) scale(${checked ? 1 : 0.93})`,
          }}
        >
          हिं
        </span>
        <div
          className="law-lang-handle"
          style={{ left: checked ? '43px' : '2px' }}
        />
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@800&family=Tiro+Devanagari+Hindi&display=swap');

        .law-lang-switch {
          background-color: rgba(255, 255, 255, 0.07);
          border-radius: 30px;
          border: 3px solid rgba(218, 107, 10, 0.30);
          box-shadow: inset 0 0 8px rgba(0, 0, 0, 0.55),
                      0 0 0 1px rgba(218, 107, 10, 0.08);
          height: 38px;
          width: 88px;
          position: relative;
          display: inline-block;
          user-select: none;
          cursor: pointer;
          overflow: hidden;
          flex-shrink: 0;
          transition: border-color 0.2s ease;
        }

        .law-lang-switch:hover {
          border-color: rgba(218, 107, 10, 0.65);
        }

        .law-lang-switch:focus-visible {
          outline: 2px solid rgba(218, 107, 10, 0.6);
          outline-offset: 3px;
        }

        .law-lang-txt {
          position: absolute;
          top: 50%;
          font-weight: 800;
          font-size: 10px;
          z-index: 5;
          transition: all 0.25s ease;
          user-select: none;
          letter-spacing: 0.04em;
          color: #DA6B0A;
        }

        .law-lang-en {
          left: 9px;
          font-family: 'DM Sans', sans-serif;
        }

        .law-lang-hi {
          right: 10px;
          font-family: 'Tiro Devanagari Hindi', 'DM Sans', serif;
          font-size: 12px;
        }

        .law-lang-handle {
          background: linear-gradient(160deg, #DA6B0A, #A84E07);
          border-radius: 30px;
          border: 1px solid #7A3805;
          box-shadow:
            0 1px 3px rgba(0, 0, 0, 0.5),
            inset 0 1px 1px rgba(255, 255, 255, 0.18),
            inset 0 -1.5px 0 rgba(0, 0, 0, 0.3);
          display: block;
          height: 28px;
          width: 37px;
          position: absolute;
          top: 2px;
          transition: left 0.28s cubic-bezier(0.25, 0.8, 0.25, 1.15);
          user-select: none;
          z-index: 10;
        }

        .law-lang-handle::before {
          background: linear-gradient(to right, rgba(255, 255, 255, 0.06), rgba(0, 0, 0, 0.15));
          border-radius: 30px 10px 10px 30px;
          box-shadow: -1px 0 2px rgba(0, 0, 0, 0.2) inset;
          content: "";
          display: block;
          height: 22px;
          left: 2px;
          position: absolute;
          top: 3px;
          width: 14px;
        }

        .law-lang-handle::after {
          background: linear-gradient(to left, rgba(255, 255, 255, 0.06), rgba(0, 0, 0, 0.15));
          border-radius: 10px 30px 30px 10px;
          box-shadow: 1px 0 2px rgba(0, 0, 0, 0.2) inset;
          content: "";
          display: block;
          height: 22px;
          position: absolute;
          right: 2px;
          top: 3px;
          width: 14px;
        }
      `}</style>
    </>
  );
};

export default LanguageToggle;