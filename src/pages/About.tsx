import { Link } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';

const marquee = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

const PageContainer = styled.div`
  width: 100%;
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.darkText};
`;

const HeroSection = styled.section`
  max-width: 1160px;
  margin: 0 auto;
  padding: 5rem 4rem 2.5rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 3.5rem 2rem 2rem;
  }
`;

const Eyebrow = styled.p`
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.grayText};
  margin-bottom: 1.25rem;
`;

const HeroTitle = styled.h1`
  font-size: 3.4rem;
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.02em;
  max-width: 900px;

  span {
    color: ${({ theme }) => theme.colors.primaryGreen};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 2.25rem;
  }
`;

const FoundationSection = styled.section`
  max-width: 1160px;
  margin: 0 auto;
  padding: 2rem 4rem 4rem;
  display: grid;
  grid-template-columns: 0.95fr 1.05fr;
  gap: 3rem;
  align-items: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    padding: 1.5rem 2rem 3rem;
  }
`;

const AccentBlock = styled.div`
  border-left: 3px solid ${({ theme }) => theme.colors.primaryGreen};
  padding-left: 1.5rem;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    left: -6px;
    top: 0;
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.primaryGreen};
  }

  h2 {
    font-size: 2rem;
    font-weight: 800;
    line-height: 1.2;
    margin-bottom: 1rem;
  }

  p {
    font-size: 1.02rem;
    line-height: 1.75;
    color: ${({ theme }) => theme.colors.grayText};
  }
`;

const MediaCard = styled.div`
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.1);
  aspect-ratio: 16 / 10;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

const PillarsSection = styled.section`
  max-width: 1160px;
  margin: 0 auto;
  padding: 1rem 4rem 4rem;
  display: grid;
  grid-template-columns: 1fr 1fr auto;
  gap: 2.5rem;
  align-items: start;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    padding: 1rem 2rem 3rem;
  }
`;

const Pillar = styled.div`
  h3 {
    font-size: 1.45rem;
    font-weight: 800;
    margin-bottom: 0.4rem;
  }

  .sub {
    color: ${({ theme }) => theme.colors.primaryGreen};
    font-weight: 600;
    margin-bottom: 0.9rem;
    font-size: 0.98rem;
  }

  p {
    color: ${({ theme }) => theme.colors.grayText};
    line-height: 1.7;
    font-size: 0.98rem;
  }
`;

const StatBox = styled.div`
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 18px;
  padding: 1.75rem 2.25rem;
  text-align: center;
  min-width: 190px;

  .value {
    font-size: 2.75rem;
    font-weight: 800;
    color: ${({ theme }) => theme.colors.primaryGreen};
    line-height: 1.1;
  }

  .label {
    margin-top: 0.4rem;
    font-size: 0.92rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.grayText};
  }
`;

const ServicesBlock = styled.section`
  max-width: 1160px;
  margin: 0 auto;
  padding: 2rem 4rem 4rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 2rem;
  }
`;

const SectionHeading = styled.h2`
  font-size: 2.1rem;
  font-weight: 800;
  margin-bottom: 0.6rem;

  span {
    color: ${({ theme }) => theme.colors.primaryGreen};
  }
`;

const SectionSub = styled.p`
  color: ${({ theme }) => theme.colors.grayText};
  margin-bottom: 2.2rem;
  font-size: 1.03rem;
`;

const ServiceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 1.75rem;
  transition: transform 0.2s ease, border-color 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: ${({ theme }) => theme.colors.primaryGreen};
  }

  h3 {
    font-size: 1.18rem;
    font-weight: 700;
    margin-bottom: 0.65rem;
  }

  p {
    color: ${({ theme }) => theme.colors.grayText};
    line-height: 1.65;
    font-size: 0.95rem;
  }
`;

const StackBand = styled.section`
  background: #f8fafc;
  padding: 3.5rem 0;
  overflow: hidden;
`;

const StackInner = styled.div`
  max-width: 1160px;
  margin: 0 auto 1.75rem;
  padding: 0 4rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 0 2rem;
  }
`;

const MarqueeTrack = styled.div`
  display: flex;
  gap: 0.9rem;
  width: max-content;
  animation: ${marquee} 28s linear infinite;
`;

const Pill = styled.span`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  padding: 0.6rem 1.25rem;
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.92rem;
  white-space: nowrap;
`;

const CTASection = styled.section`
  max-width: 1160px;
  margin: 4rem auto;
  padding: 3rem 4rem;
  background: #0b132b;
  border-radius: 24px;
  color: #ffffff;
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: 2.5rem;
  align-items: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    margin: 3rem 2rem;
    padding: 2.25rem;
  }

  h2 {
    font-size: 2.2rem;
    font-weight: 800;
    margin-bottom: 0.75rem;

    span {
      color: ${({ theme }) => theme.colors.primaryGreen};
    }
  }

  p {
    color: #cbd5e1;
    line-height: 1.7;
    margin-bottom: 1.5rem;
  }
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

const coreServices = [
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

const stackItems = [
  'Flutter', 'Dart', 'React Native', 'Kotlin', 'Swift', 'Firebase',
  'Figma', 'Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'REST API',
  'Git', 'GitHub', 'TypeScript', 'Play Console', 'App Store Connect'
];

const About = () => {
  const repeatedStack = [...stackItems, ...stackItems];

  return (
    <PageContainer>
      <HeroSection>
        <Eyebrow>About Badri Innovation Lab — App-Only Studio</Eyebrow>
        <HeroTitle>
          From <span>idea to live</span>
          <br />
          apps built to last.
        </HeroTitle>
      </HeroSection>

      <FoundationSection>
        <AccentBlock>
          <h2>Innovation is our foundation.</h2>
          <p>
            Badri Innovation Lab is an app-focused engineering studio built for new app launches,
            existing app upgrades, any-app bug fixes, store graphics, and lifetime bug support.
            We focus exclusively on applications so your product ships fast and stays reliable.
          </p>
        </AccentBlock>

        <MediaCard>
          <img
            src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=80"
            alt="Mobile App Development Studio"
          />
        </MediaCard>
      </FoundationSection>

      <PillarsSection>
        <Pillar>
          <h3>App UI/UX &amp; Architecture</h3>
          <div className="sub">Built for mobile &amp; cross-platform scale.</div>
          <p>
            From Flutter and native builds to backend APIs and release pipelines, we deliver
            clean interfaces and dependable engineering tailored to your app goals.
          </p>
        </Pillar>

        <Pillar>
          <h3>Bug Fixing &amp; Reliability</h3>
          <div className="sub">Trusted for upgrades &amp; ongoing care.</div>
          <p>
            We help founders and teams resolve crashes, auth issues, API failures, and store
            rejections — backed by long-term maintenance and lifetime bug support.
          </p>
        </Pillar>

        <StatBox>
          <div className="value">91%</div>
          <div className="label">Client Satisfaction</div>
        </StatBox>
      </PillarsSection>

      <ServicesBlock>
        <SectionHeading>
          Core <span>App Services</span>
        </SectionHeading>
        <SectionSub>
          Every service is structured around launching, upgrading, fixing, and supporting apps.
        </SectionSub>

        <ServiceGrid>
          {coreServices.map((item) => (
            <Card key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </Card>
          ))}
        </ServiceGrid>
      </ServicesBlock>

      <StackBand>
        <StackInner>
          <SectionHeading>
            Built for the <span>app stack</span> you ship on.
          </SectionHeading>
          <SectionSub style={{ marginBottom: 0 }}>
            Modern frameworks, APIs, design tools, and store pipelines.
          </SectionSub>
        </StackInner>

        <MarqueeTrack>
          {repeatedStack.map((tech, idx) => (
            <Pill key={`${tech}-${idx}`}>{tech}</Pill>
          ))}
        </MarqueeTrack>
      </StackBand>

      <CTASection>
        <div>
          <h2>
            Ready to launch or fix your <span>app</span>?
          </h2>
          <p>
            Share your idea, existing project, or bug report and get a clear action plan.
          </p>
          <CTAButton to="/contact">Start Your App Project</CTAButton>
        </div>

        <MediaCard>
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80"
            alt="App Engineering Team"
          />
        </MediaCard>
      </CTASection>
    </PageContainer>
  );
};

export default About;