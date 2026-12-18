import { useState, type FormEvent } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const FooterWrapper = styled.footer`
  background: #0b132b;
  color: #e2e8f0;
  padding: 4rem 4rem 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 3rem 2rem 1.75rem;
  }
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: 1.4fr 1fr 1.2fr;
  gap: 3rem;
  margin-bottom: 3rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const BrandName = styled.div`
  font-size: 1.35rem;
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 0.75rem;

  span {
    color: ${({ theme }) => theme.colors.primaryGreen};
  }
`;

const BrandDesc = styled.p`
  color: #94a3b8;
  font-size: 0.95rem;
  line-height: 1.65;
  max-width: 380px;
  margin-bottom: 1.25rem;
`;

const SocialRow = styled.div`
  display: flex;
  gap: 0.65rem;
`;

const SocialLink = styled.a`
  width: 36px;
  height: 36px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  font-size: 0.85rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s ease, color 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.primaryGreen};
    color: #ffffff;
  }
`;

const ColumnTitle = styled.h3`
  font-size: 0.95rem;
  font-weight: 700;
  color: #ffffff;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 1rem;
`;

const LinksList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.65rem 1.25rem;

  a {
    color: #cbd5e1;
    font-size: 0.92rem;
    transition: color 0.2s ease;

    &:hover {
      color: ${({ theme }) => theme.colors.primaryGreen};
    }
  }
`;

const NewsletterText = styled.p`
  color: #94a3b8;
  font-size: 0.92rem;
  line-height: 1.6;
  margin-bottom: 1rem;
`;

const FormRow = styled.form`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

const EmailInput = styled.input`
  flex: 1 1 200px;
  padding: 0.75rem 1rem;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.06);
  color: #ffffff;
  font-size: 0.92rem;
  outline: none;

  &::placeholder {
    color: #94a3b8;
  }

  &:focus {
    border-color: ${({ theme }) => theme.colors.primaryGreen};
  }
`;

const SubmitButton = styled.button`
  padding: 0.75rem 1.25rem;
  border-radius: 10px;
  border: none;
  background: ${({ theme }) => theme.colors.primaryGreen};
  color: #ffffff;
  font-weight: 700;
  font-size: 0.92rem;
  cursor: pointer;

  &:hover {
    opacity: 0.92;
  }
`;

const StatusMsg = styled.p`
  margin-top: 0.6rem;
  font-size: 0.85rem;
  color: #4ade80;
`;

const BottomBar = styled.div`
  padding-top: 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  font-size: 0.88rem;
  color: #94a3b8;
`;

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <FooterWrapper>
      <FooterGrid>
        <div>
          <BrandName>
            Badri Innovation <span>Lab</span>
          </BrandName>
          <BrandDesc>
            100% app-focused studio for launches, upgrades, bug fixes, store graphics, and
            lifetime bug support.
          </BrandDesc>
          <SocialRow>
            <SocialLink href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              in
            </SocialLink>
            <SocialLink href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              f
            </SocialLink>
            <SocialLink href="https://x.com" target="_blank" rel="noreferrer" aria-label="X">
              x
            </SocialLink>
            <SocialLink href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              ig
            </SocialLink>
          </SocialRow>
        </div>

        <div>
          <ColumnTitle>Quick Links</ColumnTitle>
          <LinksList>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/products">Our Apps</Link></li>
            <li><Link to="/work">Our Work</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/contact">Support</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms of Service</Link></li>
          </LinksList>
        </div>

        <div>
          <ColumnTitle>Get app notes from the lab</ColumnTitle>
          <NewsletterText>
            Subscribe for mobile engineering, store launches, and bug-fix guides.
          </NewsletterText>
          <FormRow onSubmit={handleSubmit}>
            <EmailInput
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (subscribed) setSubscribed(false);
              }}
              placeholder="name@email.com"
              aria-label="Email address"
            />
            <SubmitButton type="submit">Subscribe</SubmitButton>
          </FormRow>
          {subscribed && <StatusMsg>Subscribed — thanks for joining the lab notes.</StatusMsg>}
        </div>
      </FooterGrid>

      <BottomBar>
        <span>© 2026 Badri Innovation Lab. All rights reserved.</span>
        <span>Android • Play Console • Lifetime Bug Support</span>
      </BottomBar>
    </FooterWrapper>
  );
};

export default Footer;