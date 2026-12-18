import styled from 'styled-components';

interface AppItem {
  id: string;
  title: string;
  packageName: string;
  status: string;
  desc: string;
  playUrl: string;
}

const PageWrapper = styled.main`
  min-height: 75vh;
  padding: 4rem 4rem;
  background: ${({ theme }) => theme.colors.lightBg};
  color: ${({ theme }) => theme.colors.darkText};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 2.5rem 1.5rem;
  }
`;

const HeaderBlock = styled.div`
  max-width: 780px;
  margin-bottom: 2.5rem;
`;

const Eyebrow = styled.span`
  display: inline-block;
  font-size: 0.85rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primaryGreen};
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
  margin-bottom: 0.9rem;
`;

const Title = styled.h1`
  font-size: 2.6rem;
  font-weight: 800;
  margin-bottom: 0.6rem;

  span {
    color: ${({ theme }) => theme.colors.primaryGreen};
  }
`;

const Subtitle = styled.p`
  color: ${({ theme }) => theme.colors.grayText};
  font-size: 1.05rem;
  line-height: 1.65;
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
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: ${({ theme }) => theme.colors.primaryGreen};
    box-shadow: 0 14px 28px rgba(0, 168, 107, 0.12);
  }
`;

const MetaRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
`;

const PackagePill = styled.span`
  font-size: 0.78rem;
  font-weight: 600;
  color: #475569;
  background: #f1f5f9;
  padding: 0.25rem 0.65rem;
  border-radius: 8px;
`;

const StatusPill = styled.span`
  font-size: 0.78rem;
  font-weight: 700;
  color: #15803d;
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  padding: 0.25rem 0.65rem;
  border-radius: 8px;
`;

const CardTitle = styled.h2`
  font-size: 1.3rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
`;

const CardDesc = styled.p`
  color: ${({ theme }) => theme.colors.grayText};
  font-size: 0.95rem;
  line-height: 1.6;
`;

const PlayLink = styled.a`
  font-weight: 700;
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.primaryGreen};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const apps: AppItem[] = [
  {
    id: 'smriti-pata',
    title: 'স্মৃতির পাতা',
    packageName: 'com.smritirpata',
    status: 'Open testing',
    desc: 'Personal memory & journaling app on Google Play with active updates and bug support.',
    playUrl: 'https://play.google.com/store/apps/details?id=com.smritirpata',
  },
  {
    id: 'code-editor',
    title: 'Code Editor . Preview .& More',
    packageName: 'com.CodeEditor',
    status: 'Production',
    desc: 'Mobile code editor and live preview app in production with crash fixes and support.',
    playUrl: 'https://play.google.com/store/apps/details?id=com.CodeEditor',
  },
  {
    id: 'creator-stock',
    title: 'Creator Stock',
    packageName: 'com.creatorstock.app',
    status: 'Production',
    desc: 'Creator asset app in production with store graphics, upgrades, and lifetime bug support.',
    playUrl: 'https://play.google.com/store/apps/details?id=com.creatorstock.app',
  },
];

const Work = () => {
  return (
    <PageWrapper>
      <HeaderBlock>
        <Eyebrow>Google Play Console • Badri Innovation Lab</Eyebrow>
        <Title>
          Our <span>Apps</span>.
        </Title>
        <Subtitle>
          Live and testing apps from our Play Console lineup — launches, upgrades, bug fixes, store
          graphics, and lifetime bug support.
        </Subtitle>
      </HeaderBlock>

      <Grid>
        {apps.map((app) => (
          <Card key={app.id}>
            <div>
              <MetaRow>
                <PackagePill>{app.packageName}</PackagePill>
                <StatusPill>{app.status}</StatusPill>
              </MetaRow>
              <CardTitle>{app.title}</CardTitle>
              <CardDesc>{app.desc}</CardDesc>
            </div>
            <PlayLink href={app.playUrl} target="_blank" rel="noopener noreferrer">
              View on Play Store →
            </PlayLink>
          </Card>
        ))}
      </Grid>
    </PageWrapper>
  );
};

export default Work;