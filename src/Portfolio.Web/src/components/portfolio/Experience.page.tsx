import { Box, Paper, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { EmptyState, PageContainer, PageTransition, Reveal, SectionTitle, TechChip } from './PortfolioCommon';
import { usePageMetadata } from './usePageMetadata';
import { usePublishedPortfolio } from './usePublishedPortfolio';

export const ExperiencePage = () => {
  const { t } = useTranslation();
  const { experiences } = usePublishedPortfolio();
  usePageMetadata(t('experience.metaTitle'), t('experience.metaDescription'));

  return (
    <PageTransition>
      <PageContainer>
        <Box component="header" sx={{ pt: { xs: 4, md: 6 }, pb: { xs: 2, md: 3 } }}>
          <SectionTitle eyebrow={t('experience.eyebrow')} title={t('experience.title')} description={t('experience.description')} />
        </Box>
        {experiences.length === 0 ? (
          <Reveal>
            <EmptyState title={t('experience.emptyTitle')} description={t('experience.emptyDescription')} />
          </Reveal>
        ) : (
          <Stack component="ol" spacing={2} sx={{ listStyle: 'none', p: 0, m: 0 }}>
            {experiences.map((experience, index) => (
              <Reveal key={`${experience.company}-${experience.startDate}`} component="li" delay={index * 90}>
                <Paper
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '160px minmax(0, 1fr)' },
                    gap: { xs: 1, md: 3 },
                    p: { xs: 2.5, md: 3 },
                    minWidth: 0,
                    borderTop: '3px solid',
                    borderTopColor: index % 2 === 0 ? 'primary.main' : 'secondary.main',
                    transition: 'transform 200ms ease, border-color 200ms ease',
                    '&:hover': { transform: 'translateY(-3px)' },
                  }}
                >
                  <Typography variant="body2" color="text.secondary">
                    {experience.startDate}
                    {' — '}
                    {experience.isCurrent ? t('experience.present') : experience.endDate}
                  </Typography>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="h5" sx={{ fontSize: '1.45rem', lineHeight: 1.25 }}>
                      {experience.position}
                    </Typography>
                    <Typography sx={{ mt: 0.5, color: 'primary.main' }}>{experience.company}</Typography>
                    {experience.location && (
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                        {experience.location}
                      </Typography>
                    )}
                    {experience.description && (
                      <Typography color="text.secondary" sx={{ mt: 2, lineHeight: 1.75, whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>
                        {experience.description}
                      </Typography>
                    )}
                    {experience.technologies && (
                      <Stack direction="row" sx={{ mt: 2, flexWrap: 'wrap', gap: 1 }}>
                        {experience.technologies.map((technology) => (
                          <TechChip key={technology} label={technology} />
                        ))}
                      </Stack>
                    )}
                  </Box>
                </Paper>
              </Reveal>
            ))}
          </Stack>
        )}
      </PageContainer>
    </PageTransition>
  );
};
