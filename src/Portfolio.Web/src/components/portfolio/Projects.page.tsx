import { Box, Button, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router';
import { EmptyState, PageContainer, PageTransition, Reveal, SectionTitle, TechChip } from './PortfolioCommon';
import { usePageMetadata } from './usePageMetadata';
import { ProjectCard } from './ProjectCard';
import { usePublishedPortfolio } from './usePublishedPortfolio';

export const ProjectsPage = () => {
  const { t } = useTranslation();
  const { projects, technologies } = usePublishedPortfolio();
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get('tech');
  const activeTechnology = technologies.includes(requested ?? '') ? requested : null;
  const visibleProjects = activeTechnology ? projects.filter((project) => project.technologies.includes(activeTechnology)) : projects;
  usePageMetadata(t('projects.metaTitle'), t('projects.metaDescription'));

  const selectTechnology = (technology: string | null) => {
    const next = new URLSearchParams(searchParams);
    if (technology) next.set('tech', technology);
    else next.delete('tech');
    setSearchParams(next, { replace: true });
  };

  return (
    <PageTransition>
      <PageContainer>
        <Box component="header" sx={{ pt: { xs: 4, md: 6 }, pb: { xs: 3, md: 4 } }}>
          <SectionTitle eyebrow={t('projects.eyebrow')} title={t('projects.title')} description={t('projects.description')} />
          <Stack direction="row" role="group" aria-label={t('projects.filterLabel')} sx={{ flexWrap: 'wrap', gap: 1.25 }}>
            <TechChip label={t('projects.filterAll')} selected={!activeTechnology} onClick={() => selectTechnology(null)} />
            {technologies.map((technology) => (
              <TechChip key={technology} label={technology} selected={activeTechnology === technology} onClick={() => selectTechnology(technology)} />
            ))}
          </Stack>
          <Typography aria-live="polite" variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            {t('projects.showing', { count: visibleProjects.length })}
          </Typography>
        </Box>
        {visibleProjects.length === 0 ? (
          <EmptyState
            title={t('projects.filterEmpty')}
            description={t('projects.filterEmptyDescription')}
            action={
              <Button variant="outlined" onClick={() => selectTechnology(null)}>
                {t('projects.clearFilter')}
              </Button>
            }
          />
        ) : (
          <Box
            component="section"
            sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' }, gap: 2 }}
          >
            {visibleProjects.map((project, index) => (
              <Reveal key={project.slug} delay={Math.min(index, 6) * 70}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </Box>
        )}
      </PageContainer>
    </PageTransition>
  );
};
