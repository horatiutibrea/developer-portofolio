import { Box, Paper, Stack, Typography } from '@mui/material';
import { PathEnum } from '@types';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { PageContainer, PageTransition, Reveal, SectionTitle, TechChip } from './PortfolioCommon';
import { usePageMetadata } from './usePageMetadata';
import { usePublishedPortfolio } from './usePublishedPortfolio';

const focusAreas = ['backend', 'fullStack', 'databases', 'devops', 'linux', 'cicd', 'cloud'] as const;

export const AboutPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { technologies } = usePublishedPortfolio();
  usePageMetadata(t('about.metaTitle'), t('about.metaDescription'));

  return (
    <PageTransition>
      <PageContainer>
        <Box component="header" sx={{ pt: { xs: 4, md: 6 }, pb: { xs: 2, md: 3 } }}>
          <SectionTitle eyebrow={t('about.eyebrow')} title={t('about.title')} description={t('about.intro')} />
        </Box>
        <Reveal>
          <Box
            component="section"
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
              gap: 2,
              mb: { xs: 6, md: 8 },
            }}
          >
            {[
              [t('about.buildTitle'), t('about.buildDescription')],
              [t('about.workTitle'), t('about.workDescription')],
            ].map(([title, description]) => (
              <Paper
                key={title}
                sx={{
                  p: { xs: 2.5, md: 3 },
                  minWidth: 0,
                  borderTop: '3px solid',
                  borderTopColor: 'primary.main',
                  transition: 'transform 200ms ease',
                  '&:hover': { transform: 'translateY(-3px)' },
                }}
              >
                <Typography variant="h5" sx={{ mb: 1.25, fontSize: '1.45rem' }}>
                  {title}
                </Typography>
                <Typography color="text.secondary" sx={{ lineHeight: 1.75 }}>
                  {description}
                </Typography>
              </Paper>
            ))}
          </Box>
        </Reveal>
        <Reveal>
          <Box component="section" sx={{ mb: { xs: 6, md: 8 }, borderTop: '1px solid', borderColor: 'divider', pt: { xs: 4, md: 5 } }}>
            <SectionTitle eyebrow={t('about.stackEyebrow')} title={t('about.stackTitle')} />
            <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1.25 }}>
              {technologies.map((technology) => (
                <TechChip
                  key={technology}
                  label={technology}
                  onClick={() => navigate(`${PathEnum.Projects}?tech=${encodeURIComponent(technology)}`)}
                />
              ))}
            </Stack>
          </Box>
        </Reveal>
        <Reveal>
          <Box component="section">
            <SectionTitle eyebrow={t('about.interestsEyebrow')} title={t('about.interestsTitle')} />
            <Stack component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
              {focusAreas.map((area) => (
                <Typography
                  key={area}
                  component="li"
                  sx={{ py: 1.25, borderTop: '1px solid', borderColor: 'divider', '&:last-of-type': { borderBottom: '1px solid', borderColor: 'divider' } }}
                >
                  {t(`about.interests.${area}`)}
                </Typography>
              ))}
            </Stack>
          </Box>
        </Reveal>
      </PageContainer>
    </PageTransition>
  );
};
