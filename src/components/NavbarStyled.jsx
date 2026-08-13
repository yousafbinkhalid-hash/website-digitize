import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import styled, { css } from 'styled-components'
import { navLinks } from '../data/navLinks'

// Variant 3: styled-components
// CSS lives inside the JS file as tagged template literals ("CSS-in-JS").
const Nav = styled.nav`
  position: sticky;
  top: 0;
  z-index: 50;
  background: linear-gradient(90deg, #6d28d9 0%, #c026d3 55%, #f97316 100%);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15);
`

const Inner = styled.div`
  max-width: 80rem;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 4rem;
  padding: 0 1.5rem;
`

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #fff;
  font-weight: 800;
  font-size: 1.25rem;
  text-decoration: none;
`

const LogoBadge = styled.span`
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border-radius: 0.5rem;
  background: rgba(255, 255, 255, 0.2);
`

const DesktopLinks = styled.div`
  display: none;
  align-items: center;
  gap: 0.25rem;
  @media (min-width: 768px) {
    display: flex;
  }
`

const linkStyles = css`
  border-radius: 999px;
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.15);
    color: #fff;
  }
`

const StyledLink = styled(NavLink)`
  ${linkStyles}
  &.active {
    background: rgba(255, 255, 255, 0.2);
    color: #fff;
  }
`

const Cta = styled(NavLink)`
  margin-left: 0.5rem;
  border-radius: 999px;
  padding: 0.5rem 1.25rem;
  font-size: 0.875rem;
  font-weight: 700;
  background: #fff;
  color: #6d28d9;
  text-decoration: none;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    background: #fbbf24;
    color: #fff;
  }
`

const Burger = styled.button`
  position: relative;
  width: 2.5rem;
  height: 2.5rem;
  border: none;
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  @media (min-width: 768px) {
    display: none;
  }
`

const BurgerLine = styled.span`
  position: absolute;
  width: 1.5rem;
  height: 2px;
  background: #fff;
  transition: transform 0.3s ease, opacity 0.3s ease;

  &:nth-child(1) {
    transform: ${({ $open }) => ($open ? 'rotate(45deg)' : 'translateY(-8px)')};
  }
  &:nth-child(2) {
    opacity: ${({ $open }) => ($open ? 0 : 1)};
  }
  &:nth-child(3) {
    transform: ${({ $open }) => ($open ? 'rotate(-45deg)' : 'translateY(8px)')};
  }
`

const MobilePanel = styled.div`
  max-height: ${({ $open }) => ($open ? '28rem' : '0')};
  overflow: hidden;
  transition: max-height 0.3s ease-in-out;
`

const MobileLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.25rem 1rem 1rem;
`

const MobileLink = styled(NavLink)`
  border-radius: 0.5rem;
  padding: 0.6rem 0.75rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;

  &:hover {
    background: rgba(255, 255, 255, 0.15);
  }
  &.active {
    background: rgba(255, 255, 255, 0.2);
    color: #fff;
  }
`

const MobileCta = styled(NavLink)`
  margin-top: 0.5rem;
  text-align: center;
  border-radius: 999px;
  padding: 0.6rem 1rem;
  font-weight: 700;
  background: #fff;
  color: #6d28d9;
  text-decoration: none;
`

export default function NavbarStyled() {
  const [open, setOpen] = useState(false)

  return (
    <Nav>
      <Inner>
        <Logo to="/">
          <LogoBadge>✦</LogoBadge>
          YourBrand
        </Logo>

        <DesktopLinks>
          {navLinks.map((link) =>
            link.label === 'Contact' ? (
              <Cta key={link.path} to={link.path}>
                {link.label}
              </Cta>
            ) : (
              <StyledLink key={link.path} to={link.path} end={link.path === '/'}>
                {link.label}
              </StyledLink>
            ),
          )}
        </DesktopLinks>

        <Burger
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          <BurgerLine $open={open} />
          <BurgerLine $open={open} />
          <BurgerLine $open={open} />
        </Burger>
      </Inner>

      <MobilePanel $open={open}>
        <MobileLinks>
          {navLinks.map((link) =>
            link.label === 'Contact' ? (
              <MobileCta key={link.path} to={link.path} onClick={() => setOpen(false)}>
                {link.label}
              </MobileCta>
            ) : (
              <MobileLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </MobileLink>
            ),
          )}
        </MobileLinks>
      </MobilePanel>
    </Nav>
  )
}
