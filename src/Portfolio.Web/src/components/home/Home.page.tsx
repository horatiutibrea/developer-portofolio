import { Box, Button, Stack, Typography } from '@mui/material';
import { PathEnum } from '@types';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { PageContainer, PageTransition, Reveal, SectionTitle, TechChip } from '../portfolio/PortfolioCommon';
import { usePageMetadata } from '../portfolio/usePageMetadata';
import { usePublishedPortfolio } from '../portfolio/usePublishedPortfolio';

export const HomePage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { projects, technologies, experiences } = usePublishedPortfolio();
  usePageMetadata(t('home.metaTitle'), t('home.metaDescription'));
  const featured = projects.filter((project) => project.isFeatured);

  return (
    <PageTransition>
      <PageContainer>
        <Box
          component="section"
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1.4fr) minmax(220px, .75fr)' },
            gap: { xs: 5, md: 8 },
            alignItems: 'end',
            py: { xs: 5, md: 9 },
          }}
        >
          <Stack spacing={2.5} sx={{ minWidth: 0 }}>
            <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 600, letterSpacing: '.08em' }}>
              {t('home.eyebrow')}
            </Typography>
            <Typography component="h1" sx={{ fontSize: { xs: '3.1rem', md: '4.6rem' }, fontWeight: 500, lineHeight: 0.98, maxWidth: 640 }}>
              Horațiu Țibrea
            </Typography>
            <Typography color="text.secondary" sx={{ maxWidth: 540, fontSize: '1.12rem', lineHeight: 1.7 }}>
              {t('home.intro')}
            </Typography>
            <Stack direction="row" spacing={1} sx={{ pt: 1, flexWrap: 'wrap' }}>
              <Button variant="contained" onClick={() => navigate(PathEnum.Projects)}>
                {t('home.viewProjects')}
              </Button>
              <Button color="inherit" onClick={() => navigate(PathEnum.Contact)}>
                {t('home.contactMe')}
              </Button>
            </Stack>
          </Stack>

          {experiences.length > 0 && (
            <Box component="aside" sx={{ minWidth: 0, borderTop: '1px solid', borderColor: 'divider', pt: 2 }}>
              <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 600, letterSpacing: '.08em' }}>
                {t('home.experienceEyebrow')}
              </Typography>
              <Stack component="ul" spacing={1.75} sx={{ listStyle: 'none', p: 0, m: 0, mt: 1.5 }}>
                {experiences.slice(0, 3).map((experience) => (
                  <Box component="li" key={`${experience.company}-${experience.startDate}`} sx={{ minWidth: 0 }}>
                    <Typography sx={{ fontFamily: '"Newsreader", Georgia, serif', fontSize: '1.05rem', lineHeight: 1.35 }}>
                      {experience.position}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ overflowWrap: 'anywhere' }}>
                      {experience.company}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Box>
          )}
        </Box>

        <Reveal>
          <Box component="section" sx={{ py: { xs: 5, md: 7 }, borderTop: '1px solid', borderColor: 'divider' }}>
            <SectionTitle eyebrow={t('home.aboutEyebrow')} title={t('home.aboutTitle')} description={t('home.aboutDescription')} />
            <Button color="inherit" onClick={() => navigate(PathEnum.About)}>
              {t('home.readMore')}
            </Button>
          </Box>
        </Reveal>

        <Reveal>
          <Box component="section" sx={{ py: { xs: 5, md: 7 }, borderTop: '1px solid', borderColor: 'divider' }}>
            <SectionTitle eyebrow={t('home.stackEyebrow')} title={t('home.stackTitle')} description={t('home.stackDescription')} />
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              {t('home.stackHint')}
            </Typography>
            <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
              {technologies.map((technology) => (
                <TechChip key={technology} label={technology} onClick={() => navigate(`${PathEnum.Projects}?tech=${encodeURIComponent(technology)}`)} />
              ))}
            </Stack>
          </Box>
        </Reveal>

        <Reveal>
          <Box component="section" sx={{ py: { xs: 5, md: 7 }, borderTop: '1px solid', borderColor: 'divider' }}>
            <SectionTitle eyebrow={t('home.projectsEyebrow')} title={t('home.projectsTitle')} description={t('home.projectsDescription')} />
            <Stack component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
              {featured.map((project) => (
                <Box
                  component="li"
                  key={project.slug}
                  sx={{ borderTop: '1px solid', borderColor: 'divider', '&:last-of-type': { borderBottom: '1px solid', borderColor: 'divider' } }}
                >
                  <Box
                    component="button"
                    type="button"
                    onClick={() => navigate(`${PathEnum.Projects}/${project.slug}`)}
                    sx={{
                      width: '100%',
                      display: 'grid',
                      gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'minmax(0, 220px) minmax(0, 1fr)' },
                      gap: { xs: 0.5, sm: 3 },
                      textAlign: 'left',
                      border: 0,
                      bgcolor: 'transparent',
                      color: 'inherit',
                      cursor: 'pointer',
                      py: 2,
                      px: 0,
                    }}
                  >
                    <Typography sx={{ fontFamily: '"Newsreader", Georgia, serif', fontSize: '1.25rem' }}>{project.title}</Typography>
                    <Typography color="text.secondary" sx={{ lineHeight: 1.6 }}>
                      {project.shortDescription}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Stack>
          </Box>
        </Reveal>

        <Box component="section" sx={{ py: { xs: 5, md: 7 }, borderTop: '1px solid', borderColor: 'divider' }}>
          <SectionTitle title={t('home.ctaTitle')} description={t('home.ctaDescription')} />
          <Button variant="contained" onClick={() => navigate(PathEnum.Contact)}>
            {t('navigation.contact')}
          </Button>
        </Box>
      </PageContainer>
    </PageTransition>
  );
};
