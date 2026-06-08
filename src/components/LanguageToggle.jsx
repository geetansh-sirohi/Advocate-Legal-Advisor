import React from 'react';
import styled from 'styled-components';

export default function LanguageToggle({ lang, onChange, theme }) {
  const checked = lang === 'hi';
  const isLight = theme === 'light';

  const handleToggle = () => {
    onChange(checked ? 'en' : 'hi');
  };

  return (
    <StyledWrapper $checked={checked} $isLight={isLight}>
      <div className="switch" onClick={handleToggle} aria-label="Toggle Language">
        <span className="lang-txt lang-en">EN</span>
        <span className="lang-txt lang-hi">हि</span>
        <div className="switch-handle" />
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  .switch {
    background-color: ${props => props.$isLight ? 'rgba(0, 0, 0, 0.22)' : 'rgba(255, 255, 255, 0.15)'};
    border-radius: 30px;
    border: 4px solid ${props => props.$isLight ? 'rgba(26, 26, 26, 0.28)' : 'rgba(255, 255, 255, 0.22)'};
    box-shadow: ${props => props.$isLight ? 'inset 0 0 6px rgba(0, 0, 0, 0.22)' : 'inset 0 0 8px rgba(0, 0, 0, 0.7)'};
    height: 40px;
    position: relative;
    width: 90px;
    display: inline-block;
    user-select: none;
    cursor: pointer;
    overflow: hidden;
    backdrop-blur: md;
  }

  .lang-txt {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    font-weight: 800;
    font-size: 11px;
    z-index: 5;
    transition: all 0.25s ease;
    user-select: none;
  }

  .lang-en {
    left: 10px;
    font-family: "Quicksand", sans-serif;
    color: ${props => props.$isLight ? '#1a1a1a' : '#FED0BB'};
    opacity: ${props => props.$checked ? 1 : 0.25};
    transform: translateY(-50%) scale(${props => props.$checked ? 1 : 0.95});
  }

  .lang-hi {
    right: 12px;
    font-family: "Baloo 2", sans-serif;
    font-size: 13px;
    color: ${props => props.$isLight ? '#1a1a1a' : '#FED0BB'};
    opacity: ${props => props.$checked ? 0.25 : 1};
    transform: translateY(-50%) scale(${props => props.$checked ? 0.95 : 1});
  }

  .switch-handle {
    background: ${props => props.$isLight 
      ? 'linear-gradient(#2a2a2a, #121212)' 
      : 'linear-gradient(#ffffff, #f0f0f0)'};
    border-radius: 30px;
    border: 1px solid ${props => props.$isLight ? '#000000' : '#dcdcdc'};
    box-shadow: ${props => props.$isLight 
      ? '0 1px 3px rgba(0, 0, 0, 0.4), inset 0 1px 1px rgba(255, 255, 255, 0.15), inset 0 -1.5px 0 rgba(0, 0, 0, 0.3)' 
      : '0 1px 3px rgba(0, 0, 0, 0.25), inset 0 1px 1px rgba(255, 255, 255, 0.9), inset 0 -1.5px 0 rgba(0, 0, 0, 0.08)'};
    display: block;
    height: 30px;
    left: ${props => props.$checked ? '42px' : '1px'};
    position: absolute;
    top: 1px;
    transition: all 0.28s cubic-bezier(0.25, 0.8, 0.25, 1.15);
    width: 39px;
    user-select: none;
    z-index: 10;
  }

  /* Ridges on the handle */
  .switch-handle:before {
    background: ${props => props.$isLight 
      ? 'linear-gradient(to right, rgba(255, 255, 255, 0.04), rgba(0, 0, 0, 0.12))' 
      : 'linear-gradient(to right, rgba(180, 180, 180, 0.25), rgba(140, 140, 140, 0.25))'};
    border-radius: 30px 10px 10px 30px;
    box-shadow: ${props => props.$isLight ? '-1px 0 2px rgba(0, 0, 0, 0.15) inset' : '-1px 0 1px rgba(255, 255, 255, 0.4) inset'};
    content: "";
    display: block;
    height: 24px;
    left: 2px;
    position: absolute;
    top: 3px;
    width: 15px;
    user-select: none;
  }

  .switch-handle:after {
    background: ${props => props.$isLight 
      ? 'linear-gradient(to left, rgba(255, 255, 255, 0.04), rgba(0, 0, 0, 0.12))' 
      : 'linear-gradient(to left, rgba(180, 180, 180, 0.25), rgba(140, 140, 140, 0.25))'};
    border-radius: 10px 30px 30px 10px;
    box-shadow: ${props => props.$isLight ? '1px 0 2px rgba(0, 0, 0, 0.15) inset' : '1px 0 1px rgba(255, 255, 255, 0.4) inset'};
    content: "";
    display: block;
    height: 24px;
    position: absolute;
    right: 2px;
    top: 3px;
    width: 15px;
    user-select: none;
  }
`;