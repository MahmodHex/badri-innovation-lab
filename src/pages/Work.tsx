import styled from 'styled-components';
import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.lightBg};
`;

const HeroBanner = styled.section`
  padding: 4.5rem 4rem 3rem;
  background: ${({ theme }) => theme.colors.white};
  border-bottom: 1px solid #e2e8f0;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 3rem 2rem 2rem;
  }
`;

const Badge = styled.span`
  display: inline-block;
  font-size: 0.85rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primaryGreen};
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
  margin-bottom: 1rem;
`;

const Title = styled.h1`
  font-size: 2.8rem;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.darkText};
  margin-bottom: 0.8rem;

  span {
    color: ${({ theme }) => theme.colors.primaryGreen};
  }
`;

const Subtitle = styled.p`
  max-width: 720px;
  color: ${({ theme }) => theme.colors.grayText};
  font-size: 1.1rem;
  line-height: 1.65;
`;

const ShowcaseSection = styled.section`
  padding: 3.5rem 4rem;
  flex: 1;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 2.5rem 2rem;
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

const Card = styled.article`
  background: ${({ theme }) => theme.colors.white};
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.25rem;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;

  &:hover {
    transform: translateY(-5px);
    border-color: ${({ theme }) => theme.colors.primaryGreen};
    box-shadow: 0 14px 30px rgba(0, 168, 107, 0.12);
  }
`;

const PackageId = styled.span`
  font-size: 0.78rem;
  font-weight: 600;
  color: #475569;
  background: #f1f5f9;
  padding: 0.25rem 0.65rem;
  border-radius: 8px;
  display: inline-block;
  margin-bottom: 0.75rem;
`;

const CardTitle = styled.h2`
  font-size: 1.3rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.darkText};
  margin-bottom: 0.5rem;
`;

const CardDesc = styled.p`
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.grayText};
  line-height: 1.6;
`;

const LiveLink = styled(Link)`
  font-weight: 700;
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.primaryGreen};
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;

  &:hover {
    text-decoration: underline;
  }
`;

const ProofBar = styled.section`
  margin: 0 4rem 4rem;
  padding: 2.25rem 2.5rem;
  border-radius: 24px;
  background: #0b132b;
  color: #ffffff;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    margin: 0 2rem 3rem;
  }
`;

const PrimaryCta = styled(Link)`
  background: ${({ theme }) => theme.colors.primaryGreen};
  color: #ffffff;
  padding: 0.9rem 1.8rem;
  border-radius: 999px;
  font-weight: 700;
`;

interface WorkItem {
  id: string;
  title: string;
  packageName: string;
  desc: string;
  to: string;
}

const workItems: WorkItem[] = [
  {
    id: 'creator-stock-smriti-pata',
    title: 'Creator Stock App & Smriti Pata',
    packageName: 'com.smritirpata',
    desc: 'Creator media & memory app suite — built, upgraded, and backed with store graphics and bug fixes.',
    to: '/products',
  },
  {
    id: 'code-editor',
    title: 'Code Editor',
    packageName: 'com.CodeEditor',
    desc: 'Mobile code editing & preview utility with fast syntax handling and ongoing crash support.',
    to: '/products',
  },
  {
    id: 'all-media-downloader',
    title: 'All Media Downloader',
    packageName: 'com.badri.mediadownloader',
    desc: 'High-speed Android media utility engineered for reliability, clean UI, and OS upgrades.',
    to: '/products',
  },
  {
    id: 'advanced-qr-suite',
    title: 'Advanced QR Suite',
    packageName: 'com.badri.qrsuite',
    desc: 'Scanner and generator app with camera stability fixes, custom branding, and ASO assets.',
    to: '/products',
  },
  {
    id: 'maktabatut-tasnif',
    title: 'Maktabatut Tasnif',
    packageName: 'com.badri.maktabatuttasnif',
    desc: 'Structured mobile reading & indexing app with offline search and lifetime bug support.',
    to: '/products',
  },
  {
    id: 'awc-platform',
    title: 'AWC All-in-One App',
    packageName: 'com.badri.awcapp',
    desc: 'Unified mobile workflow app delivered from concept to store release with continuous patches.',
    to: '/products',
  },
];

const Work = () => {
  return (
    <PageWrapper>
      <Header />

      <HeroBanner>
        <Badge>Showcase Team • Badri Innovation Lab</Badge>
        <Title>
          Our <span>App Work</span>.
        </Title>
        <Subtitle>
          Over 100+ mobile launches, upgrades, bug fixes, and store-ready releases. 100%
          app-focused engineering backed by lifetime bug support.
        </Subtitle>
      </HeroBanner>

      <ShowcaseSection>
        <Grid>
          {workItems.map((item) => (
            <Card key={item.id}>
              <div>
                <PackageId>{item.packageName}</PackageId>
                <CardTitle>{item.title}</CardTitle>
                <CardDesc>{item.desc}</CardDesc>
              </div>
              <LiveLink to={item.to}>Visit Live →</LiveLink>
            </Card>
          ))}
        </Grid>
      </ShowcaseSection>

      <ProofBar>
        <div>
          <p style={{ color: '#00a86b', fontWeight: 700, fontSize: '0.85rem' }}>
            REVIEWED ON CLUTCH • ★★★★★ 4.9 RATING
          </p>
          <h2 style={{ fontSize: '1.75rem', marginTop: '0.35rem' }}>
            Ready to launch, upgrade, or fix your app?
          </h2>
          <p style={{ color: '#cbd5e1', marginTop: '0.35rem' }}>
            Book a Discovery Call or Tech Strategy Meeting for your mobile build.
          </p>
        </div>
        <PrimaryCta to="/contact">Book a Discovery Call</PrimaryCta>
      </ProofBar>

      <Footer />
    </PageWrapper>
  );
};

export default Work;