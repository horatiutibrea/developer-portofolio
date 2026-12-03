import { Box, Button, Card, CardActionArea, CardActions, CardContent, Stack, Typography } from '@mui/material';
import { PathEnum } from '@types';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { Project } from './portfolio.models';
import { TechChip } from './PortfolioCommon';

const covers = [
  'linear-gradient(145deg, #0c1628, #0196ea)',
  'linear-gradient(145deg, #13223a, #d98a4e)',
  'linear-gradient(145deg, #0e1829, #3fb6a8)',
  'linear-gradient(145deg, #1f3150, #7fb9e6)',
];

const coverFor = (slug: string) => covers[slug.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0) % covers.length];

export const ProjectCard = ({ project }: { project: Project }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        minWidth: 0,
        overflow: 'clip',
        transition: 'transform 200ms ease, box-shadow 200ms ease, border-color 200ms ease',
        '&:hover': { transform: 'translateY(-3px)', borderColor: 'primary.main', boxShadow: '0 16px 36px rgba(1,150,234,.16)' },
      }}
    >
      <CardActionArea onClick={() => navigate(`${PathEnum.Projects}/${project.slug}`)} sx={{ flex: 1, alignItems: 'stretch' }}>
        {project.imageUrl ? (
          <Box component="img" src={project.imageUrl} alt="" loading="lazy" sx={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover', display: 'block' }} />
        ) : (
          <Box sx={{ height: 92, background: coverFor(project.slug) }} />
        )}
        <CardContent sx={{ p: 2.5, flex: 1 }}>
          {project.isFeatured && (
            <Typography variant="overline" color="primary" sx={{ fontWeight: 600, letterSpacing: '.08em' }}>
              {t('projects.featured')}
            </Typography>
          )}
          <Typography component="h3" variant="h5" sx={{ mb: 1, fontSize: '1.45rem' }}>
            {project.title}
          </Typography>
          <Typography color="text.secondary" sx={{ lineHeight: 1.65, mb: 2 }}>
            {project.shortDescription}
          </Typography>
          <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
            {project.technologies.map((technology) => (
              <TechChip key={technology} label={technology} />
            ))}
          </Stack>
        </CardContent>
      </CardActionArea>
      <CardActions sx={{ px: 2.5, pb: 2, pt: 0, gap: 1, flexWrap: 'wrap' }}>
        <Button onClick={() => navigate(`${PathEnum.Projects}/${project.slug}`)}>{t('projects.details')}</Button>
        {project.repositoryUrl && (
          <Button component="a" href={project.repositoryUrl} target="_blank" rel="noreferrer" color="inherit">
            {t('projects.repository')}
          </Button>
        )}
        {project.liveUrl && (
          <Button component="a" href={project.liveUrl} target="_blank" rel="noreferrer" color="inherit">
            {t('projects.live')}
          </Button>
        )}
      </CardActions>
    </Card>
  );
};
