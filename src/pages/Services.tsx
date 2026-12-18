import { Link } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';

const marquee = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

interface ServiceItem {
  id: string;
  title: string;
  tag: string;
  image: string;
  desc: string;
  deliverables: string[];
}

const PageWrapper = styled.main`
  width: 100%;
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.darkText};
`;

const HeroSection = styled.section`
  max-width: 1160px;
  margin: 0 auto;
  padding: 4.5rem 4rem 2.5rem;
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: 2.5rem;
  align-items: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    padding: 3rem 2rem 2rem;
  }
`;

const Eyebrow = styled.p`
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.primaryGreen};
  margin-bottom: 0.9rem;
`;

const HeroTitle = styled.h1`
  font-size: 3rem;
  font-weight: 800;
  line-height: 1.15;
  margin-bottom: 1rem;

  span {
    color: ${({ theme }) => theme.colors.primaryGreen};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 2.1rem;
  }
`;

const HeroSubtitle = styled.p`
  color: ${({ theme }) => theme.colors.grayText};
  font-size: 1.05rem;
  line-height: 1.7;
  margin-bottom: 1.8rem;
`;

const HeroStatCard = styled.div`
  background: #0b132b;
  color: #ffffff;
  border-radius: 22px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.08);

  .num {
    font-size: 2.6rem;
    font-weight: 800;
    color: ${({ theme }) => theme.colors.primaryGreen};
    line-height: 1.1;
  }

  .label {
    font-weight: 700;
    margin-top: 0.4rem;
    font-size: 1rem;
  }

  .note {
    color: #cbd5e1;
    font-size: 0.9rem;
    line-height: 1.6;
    margin-top: 0.65rem;
  }
`;

const PrimaryButton = styled(Link)`
  display: inline-block;
  background: ${({ theme }) => theme.colors.primaryGreen};
  color: #ffffff;
  font-weight: 700;
  padding: 0.85rem 1.75rem;
  border-radius: 999px;
  text-decoration: none;
  text-align: center;
`;

const ServicesSection = styled.section`
  max-width: 1160px;
  margin: 0 auto;
  padding: 1.5rem 4rem 4.5rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 1rem 2rem 3rem;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.75rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const ServiceCard = styled.article`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: ${({ theme }) => theme.colors.primaryGreen};
    box-shadow: 0 14px 30px rgba(0, 168, 107, 0.12);
  }
`;

const CardImage = styled.img`
  width: 100%;
  height: 175px;
  object-fit: cover;
  display: block;
`;

const CardBody = styled.div`
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex: 1;
  gap: 1.25rem;
`;

const Tag = styled.span`
  display: inline-block;
  font-size: 0.76rem;
  font-weight: 700;
  color: #15803d;
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  padding: 0.25rem 0.7rem;
  border-radius: 999px;
  margin-bottom: 0.7rem;
`;

const CardTitle = styled.h2`
  font-size: 1.28rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
`;

const CardDesc = styled.p`
  color: ${({ theme }) => theme.colors.grayText};
  font-size: 0.94rem;
  line-height: 1.6;
  margin-bottom: 0.9rem;
`;

const BulletList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.87rem;
  color: #334155;

  li::before {
    content: '• ';
    color: ${({ theme }) => theme.colors.primaryGreen};
    font-weight: 700;
  }
`;

const StackBand = styled.section`
  background: #f8fafc;
  border-top: 1px solid #e2e8f0;
  border-bottom: 1px solid #e2e8f0;
  padding: 3.5rem 0;
  overflow: hidden;
`;

const StackHeader = styled.div`
  max-width: 1160px;
  margin: 0 auto 1.6rem;
  padding: 0 4rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 0 2rem;
  }

  h2 {
    font-size: 2.05rem;
    font-weight: 800;
    margin-bottom: 0.4rem;

    span {
      color: ${({ theme }) => theme.colors.primaryGreen};
    }
  }

  p {
    color: ${({ theme }) => theme.colors.grayText};
  }
`;

const MarqueeTrack = styled.div`
  display: flex;
  gap: 0.9rem;
  width: max-content;
  animation: ${marquee} 28s linear infinite;
`;

const StackPill = styled.span`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  padding: 0.6rem 1.25rem;
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.92rem;
  white-space: nowrap;
`;

const BottomCta = styled.section`
  max-width: 1160px;
  margin: 4rem auto;
  padding: 3rem 4rem;
  border-radius: 24px;
  background: #0b132b;
  color: #ffffff;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    margin: 3rem 2rem;
    padding: 2.25rem;
  }

  h2 {
    font-size: 2.05rem;
    font-weight: 800;
    margin-bottom: 0.5rem;

    span {
      color: ${({ theme }) => theme.colors.primaryGreen};
    }
  }

  p {
    color: #cbd5e1;
    max-width: 600px;
    line-height: 1.65;
  }
`;

const services: ServiceItem[] = [
  {
    id: 'idea-to-live-app',
    title: 'Idea to Live App',
    tag: 'New Launch',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80',
    desc: 'From raw idea to Play Store & App Store launch with Flutter-first engineering and QA.',
    deliverables: ['Scope & architecture', 'Flutter UI & state setup', 'Store-ready release build'],
  },
  {
    id: 'existing-app-upgrade',
    title: 'Existing App Upgrade',
    tag: 'Upgrade',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
    desc: 'Add new features, refresh outdated screens, boost speed, and stay compatible with OS updates.',
    deliverables: ['Feature rollouts', 'UI modernization', 'Performance & SDK upgrades'],
  },
  {
    id: 'any-app-bug-fixing',
    title: 'Any App Bug Fixing',
    tag: 'Fast Triage',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80',
    desc: 'Targeted troubleshooting for crashes, login failures, API errors, payment bugs, and leaks.',
    deliverables: ['Root-cause diagnostics', 'API & auth repair', 'Verified patch build'],
  },
  {
    id: 'ui-ux-store-graphics',
    title: 'UI/UX & Store Graphics',
    tag: 'Design & ASO',
    image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=900&q=80',
    desc: 'Mobile app screens, Play Store & App Store icons, feature banners, and store screenshots.',
    deliverables: ['Figma screen kits', 'App icon & banner sets', 'Store screenshot frames'],
  },
  {
    id: 'store-launch',
    title: 'Play Store & App Store Launch',
    tag: 'Release Ops',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
    desc: 'End-to-end store setup, ASO listing, policy/compliance checks, and version rollout.',
    deliverables: ['Play Console setup', 'ASO metadata & tags', 'Submission & review support'],
  },
  {
    id: 'lifetime-bug-support',
    title: 'Lifetime Bug Support',
    tag: 'Reliability',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
    desc: 'Ongoing bug backing for apps we build and fix — whenever issues surface, we step in.',
    deliverables: ['Crash monitoring', 'Regression patches', 'Priority fix response'],
  },
];

const stackItems = [
  'Flutter', 'Dart', 'Firebase', 'Figma',
  'Node.js', 'Python', 'FastAPI', 'MySQL', 'REST API',
  'Git', 'GitHub', 'Play Console', 'App Store Connect',
];

const Services = () => {
  const repeatedStack = [...stackItems, ...stackItems];

  return (
    <PageWrapper>
      <HeroSection>
        <div>
          <Eyebrow>App-Only Studio • Flutter Services</Eyebrow>
          <HeroTitle>
            Services built for <span>apps</span> that ship &amp; scale.
          </HeroTitle>
          <HeroSubtitle>
            No websites or e-commerce builds — only mobile app launches, upgrades, bug fixes,
            store graphics, store publishing, and lifetime bug support.
          </HeroSubtitle>
          <PrimaryButton to="/contact">Schedule a Call</PrimaryButton>
        </div>

        <HeroStatCard>
          <div className="num">15+</div>
          <div className="label">Apps Delivered &amp; Supported</div>
          <div className="note">
            Focused Play Console releases, upgrades, and crash fixes with lifetime bug support.
          </div>
        </HeroStatCard>
      </HeroSection>

      <ServicesSection>
        <Grid>
          {services.map((service) => (
            <ServiceCard key={service.id}>
              <CardImage src={service.image} alt={service.title} />
              <CardBody>
                <div>
                  <Tag>{service.tag}</Tag>
                  <CardTitle>{service.title}</CardTitle>
                  <CardDesc>{service.desc}</CardDesc>
                  <BulletList>
                    {service.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </BulletList>
                </div>
                <PrimaryButton to="/contact">Request This Service</PrimaryButton>
              </CardBody>
            </ServiceCard>
          ))}
        </Grid>
      </ServicesSection>

      <StackBand>
        <StackHeader>
          <h2>
            Built for the <span>Flutter &amp; backend</span> stack.
          </h2>
          <p>Frameworks, APIs, MySQL data layers, design tools, and store pipelines.</p>
        </StackHeader>
        <MarqueeTrack>
          {repeatedStack.map((tech, idx) => (
            <StackPill key={`${tech}-${idx}`}>{tech}</StackPill>
          ))}
        </MarqueeTrack>
      </StackBand>

      <BottomCta>
        <div>
          <h2>
            Need a launch, upgrade, or <span>bug fix</span>?
          </h2>
          <p>
            Share your Flutter project, Play Console link, or crash log to get a clear action plan.
          </p>
        </div>
        <PrimaryButton to="/contact">Start Your App Project</PrimaryButton>
      </BottomCta>
    </PageWrapper>
  );
};

export default Services;