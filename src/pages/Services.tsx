import { Link } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';

const marquee = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

const PageContainer = styled.div`
  width: 100%;
  background: ${({ theme }) => theme.colors.white};
`;

const HeroSection = styled.section`
  padding: 5rem 4rem 3rem;
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 3rem;
  align-items: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    padding: 3.5rem 2rem 2rem;
  }
`;

const SmallLabel = styled.p`
  color: ${({ theme }) => theme.colors.primaryGreen};
  text-transform: uppercase;
  letter-spacing: 2px;
  font-size: 0.85rem;
  font-weight: 700;
  margin-bottom: 0.8rem;
`;

const HeroTitle = styled.h1`
  font-size: 3.2rem;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.darkText};
  line-height: 1.15;
  margin-bottom: 1.2rem;

  span { color: ${({ theme }) => theme.colors.primaryGreen}; }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 2.2rem;
  }
`;

const HeroSub = styled.p`
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.grayText};
  line-height: 1.7;
`;

const HeroImageWrap = styled.div`
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
  height: 320px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const ServicesSection = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 3rem 4rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 2.5rem 2rem;
  }
`;

const SectionTitle = styled.h2`
  font-size: 2.2rem;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.darkText};
  margin-bottom: 2.5rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.8rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const ServiceCard = styled(Link)`
  display: block;
  text-decoration: none;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 18px;
  padding: 2rem;
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-6px);
    border-color: ${({ theme }) => theme.colors.primaryGreen};
    box-shadow: 0 14px 30px rgba(0, 168, 107, 0.12);
  }
`;

const CardTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.darkText};
  margin-bottom: 0.75rem;
`;

const CardDesc = styled.p`
  font-size: 0.98rem;
  line-height: 1.65;
  color: ${({ theme }) => theme.colors.grayText};
`;

const TechStackSection = styled.section`
  background: #f8fafc;
  padding: 3.5rem 0;
  margin-top: 2rem;
`;

const TechHeader = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 4rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 0 2rem;
  }
`;

const TechTitle = styled.h2`
  font-size: 2rem;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.darkText};
  span { color: ${({ theme }) => theme.colors.primaryGreen}; }
`;

const TechSub = styled.p`
  color: ${({ theme }) => theme.colors.grayText};
  margin-top: 0.5rem;
`;

const MarqueeTrack = styled.div`
  display: flex;
  gap: 1rem;
  width: max-content;
  animation: ${marquee} 28s linear infinite;
`;

const TechItem = styled.span`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  color: ${({ theme }) => theme.colors.darkText};
  padding: 0.65rem 1.3rem;
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.95rem;
  white-space: nowrap;
`;

const CTASection = styled.section`
  max-width: 1200px;
  margin: 4rem auto;
  padding: 3rem 4rem;
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 2.5rem;
  align-items: center;
  background: #0b132b;
  border-radius: 24px;
  color: #ffffff;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    margin: 3rem 2rem;
    padding: 2.5rem 2rem;
  }
`;

const CTATitle = styled.h2`
  font-size: 2.3rem;
  font-weight: 800;
  margin-bottom: 0.8rem;
  span { color: ${({ theme }) => theme.colors.primaryGreen}; }
`;

const CTADesc = styled.p`
  color: #cbd5e1;
  margin-bottom: 1.5rem;
  line-height: 1.65;
`;

const CTAButton = styled(Link)`
  display: inline-block;
  background: ${({ theme }) => theme.colors.primaryGreen};
  color: #ffffff;
  text-decoration: none;
  font-weight: 700;
  padding: 0.9rem 1.8rem;
  border-radius: 999px;
`;

const CTAImageWrap = styled.div`
  border-radius: 16px;
  overflow: hidden;
  height: 240px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const Services = () => {
  const serviceList = [
    {
      title: 'Idea to Live App',
      desc: 'From raw idea to Play Store & App Store launch. Planning, UI/UX, development, QA testing, and deployment for Android, iOS, and Flutter apps.'
    },
    {
      title: 'Existing App Upgrade',
      desc: 'Add new features, modernize outdated UI, optimize speed, and keep your current app compatible with the latest OS versions.'
    },
    {
      title: 'Any App Bug Fixing',
      desc: 'Fast troubleshooting for any app — we fix crashes, login failures, API errors, payment glitches, and memory leaks.'
    },
    {
      title: 'UI/UX & Store Graphics',
      desc: 'Mobile app screens, Play Store & App Store icons, feature banners, promotional graphics, and store screenshots.'
    },
    {
      title: 'Play Store & App Store Launch',
      desc: 'End-to-end store setup, ASO listing, compliance checks, versioning, and smooth release management.'
    },
    {
      title: 'Lifetime Bug Support',
      desc: 'Ongoing reliability backing for the apps we build and fix — whenever a bug appears, we step in to resolve it.'
    }
  ];

  const techStack = [
    'Flutter', 'Dart', 'React Native', 'Kotlin', 'Swift', 'Firebase',
    'Figma', 'Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'REST API',
    'Git', 'GitHub', 'TypeScript', 'Play Console', 'App Store Connect'
  ];
  const marqueeTechs = [...techStack, ...techStack];

  return (
    <PageContainer>
      <HeroSection>
        <div>
          <SmallLabel>App-Only Studio</SmallLabel>
          <HeroTitle>From <span>idea to live</span><br /> apps built to last.</HeroTitle>
          <HeroSub>
            We focus exclusively on applications — new app launches, existing app upgrades, any-app bug fixes, store graphics, and lifetime bug support.
          </HeroSub>
        </div>
        <HeroImageWrap>
          <img
            src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80"
            alt="Mobile App Development Studio"
          />
        </HeroImageWrap>
      </HeroSection>

      <ServicesSection>
        <SectionTitle>Core App Services</SectionTitle>
        <Grid>
          {serviceList.map((s, idx) => (
            <ServiceCard key={idx} to="/contact">
              <CardTitle>{s.title}</CardTitle>
              <CardDesc>{s.desc}</CardDesc>
            </ServiceCard>
          ))}
        </Grid>
      </ServicesSection>

      <TechStackSection>
        <TechHeader>
          <TechTitle>Built for the <span>app stack</span> you ship on.</TechTitle>
          <TechSub>Modern frameworks, APIs, design tools, and store pipelines.</TechSub>
        </TechHeader>
        <div style={{ width: '100%', overflow: 'hidden', padding: '2rem 0' }}>
          <MarqueeTrack>
            {marqueeTechs.map((tech, i) => (
              <TechItem key={i}>{tech}</TechItem>
            ))}
          </MarqueeTrack>
        </div>
      </TechStackSection>

      <CTASection>
        <div>
          <CTATitle>Ready to launch or fix your <span>app</span>?</CTATitle>
          <CTADesc>Share your idea, existing project, or bug report and get a clear action plan.</CTADesc>
          <CTAButton to="/contact">Start Your App Project</CTAButton>
        </div>
        <CTAImageWrap>
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
            alt="App Engineering Team"
          />
        </CTAImageWrap>
      </CTASection>
    </PageContainer>
  );
};

export default Services;