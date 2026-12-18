import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import styled from 'styled-components';

interface BlogPost {
  id: number;
  title: string;
  desc: string;
  image?: string;
  date?: string;
}

const Container = styled.div`
  max-width: 820px;
  margin: 0 auto;
  padding: 4rem 2rem;
  min-height: 70vh;
`;

const BackLink = styled(Link)`
  display: inline-block;
  margin-bottom: 1.5rem;
  color: ${({ theme }) => theme.colors.primaryGreen};
  font-weight: 700;
  text-decoration: none;
`;

const Title = styled.h1`
  font-size: 2.3rem;
  color: ${({ theme }) => theme.colors.darkText};
  margin-bottom: 1rem;
`;

const CoverImage = styled.img`
  width: 100%;
  max-height: 420px;
  object-fit: cover;
  border-radius: 16px;
  margin-bottom: 2rem;
`;

const BodyText = styled.p`
  font-size: 1.08rem;
  line-height: 1.8;
  color: #334155;
  white-space: pre-line;
`;

const SingleBlog = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || 'https://badri-innovation-lab.onrender.com';
    fetch(`${apiUrl}/api/blogs`)
      .then((res) => res.json())
      .then((data: BlogPost[]) => {
        const foundBlog = Array.isArray(data) ? data.find((b) => b.id === Number(id)) || null : null;
        setBlog(foundBlog);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <Container><p>Loading article...</p></Container>;
  }

  if (!blog) {
    return (
      <Container>
        <BackLink to="/blog">Back to Blog</BackLink>
        <Title>Article not found</Title>
      </Container>
    );
  }

  return (
    <Container>
      <BackLink to="/blog">Back to Blog</BackLink>
      <Title>{blog.title}</Title>
      {blog.image && <CoverImage src={blog.image} alt={blog.title} />}
      <BodyText>{blog.desc}</BodyText>
    </Container>
  );
};

export default SingleBlog;