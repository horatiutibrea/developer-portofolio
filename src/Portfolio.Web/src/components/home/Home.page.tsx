import { Box, Button, Stack, Typography } from '@mui/material';
import { PathEnum } from '@types';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { PageContainer, PageTransition, Reveal, SectionTitle, TechChip } from '../portfolio/PortfolioCommon';
import { ProjectCard } from '../portfolio/ProjectCard';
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
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1.25fr) minmax(260px, .8fr)' },
            gap: { xs: 4, md: 6 },
            alignItems: 'center',
            py: { xs: 4, md: 8 },
            position: 'relative',
            overflow: 'clip',
          }}
        >
          <Box
            aria-hidden
            sx={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              backgroundImage: (theme) => {
                const line = theme.palette.mode === 'dark' ? 'rgba(31,49,80,.55)' : 'rgba(12,22,40,.08)';
                const rule = `linear-gradient(to right, ${line} 1px, transparent 1px)`;
                const column = `linear-gradient(to bottom, ${line} 1px, transparent 1px)`;
                return `${rule}, ${column}`;
              },
              backgroundSize: '56px 56px',
              maskImage: 'radial-gradient(at 72% 28%, #000 12%, transparent 70%)',
              WebkitMaskImage: 'radial-gradient(at 72% 28%, #000 12%, transparent 70%)',
            }}
          />
          <Box
            aria-hidden
            sx={{
              position: 'absolute',
              width: { xs: 180, md: 280 },
              height: { xs: 180, md: 280 },
              right: { xs: 0, md: '4%' },
              top: { xs: 220, md: 12 },
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(1,150,234,.32), transparent 68%)',
              animation: 'glow-pulse 7s ease-in-out infinite',
              pointerEvents: 'none',
            }}
          />
          <Box
            aria-hidden
            sx={{
              position: 'absolute',
              width: { xs: 120, md: 180 },
              height: { xs: 120, md: 180 },
              left: 0,
              bottom: 0,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(217,138,78,.22), transparent 68%)',
              animation: 'glow-pulse 9s ease-in-out infinite',
              pointerEvents: 'none',
            }}
          />
          <Stack spacing={2.5} sx={{ minWidth: 0, position: 'relative', zIndex: 1 }}>
            <Typography
              variant="overline"
              color="primary"
              sx={{ fontWeight: 700, letterSpacing: '.12em', animation: 'rise 640ms cubic-bezier(.2,.7,.2,1) both' }}
            >
              {t('home.eyebrow')}
            </Typography>
            <Typography
              component="h1"
              variant="h1"
              sx={{
                fontSize: { xs: '2.8rem', md: '4.4rem' },
                fontWeight: 600,
                letterSpacing: '-0.04em',
                lineHeight: 1.08,
                maxWidth: 680,
                animation: 'rise 700ms cubic-bezier(.2,.7,.2,1) 80ms both',
              }}
            >
              Horațiu Țibrea
            </Typography>
            <Box
              aria-hidden
              sx={{
                width: 72,
                height: 3,
                borderRadius: 99,
                bgcolor: 'secondary.main',
                transformOrigin: 'left center',
                animation: 'grow-bar 700ms cubic-bezier(.2,.7,.2,1) 220ms both',
              }}
            />
            <Typography
              color="text.secondary"
              sx={{ maxWidth: 540, fontSize: '1.12rem', lineHeight: 1.7, animation: 'rise 700ms cubic-bezier(.2,.7,.2,1) 140ms both' }}
            >
              {t('home.intro')}
            </Typography>
            <Stack direction="row" spacing={1} sx={{ pt: 1, flexWrap: 'wrap', animation: 'rise 700ms cubic-bezier(.2,.7,.2,1) 200ms both' }}>
              <Button variant="contained" onClick={() => navigate(PathEnum.Projects)}>
                {t('home.viewProjects')}
              </Button>
              <Button color="inherit" onClick={() => navigate(PathEnum.Contact)}>
                {t('home.contactMe')}
              </Button>
            </Stack>
          </Stack>

          {experiences.length > 0 && (
            <Box
              component="aside"
              sx={{
                minWidth: 0,
                position: 'relative',
                zIndex: 1,
                p: { xs: 2.5, md: 3 },
                borderRadius: 4,
                color: '#e9eef6',
                borderTop: '3px solid #d98a4e',
                background: 'linear-gradient(160deg, #13223a, #0e1829 72%)',
                boxShadow: '0 18px 40px rgba(7,13,24,.28)',
                animation: 'rise 760ms cubic-bezier(.2,.7,.2,1) 160ms both',
              }}
            >
              <Typography variant="overline" sx={{ fontWeight: 700, letterSpacing: '.12em', color: '#d98a4e' }}>
                {t('home.experienceEyebrow')}
              </Typography>
              <Stack component="ul" spacing={1.75} sx={{ listStyle: 'none', p: 0, m: 0, mt: 1.5 }}>
                {experiences.slice(0, 3).map((experience) => (
                  <Box component="li" key={`${experience.company}-${experience.startDate}`} sx={{ minWidth: 0 }}>
                    <Typography sx={{ fontFamily: '"Sora", "Segoe UI", sans-serif', fontWeight: 600, fontSize: '1.02rem', lineHeight: 1.3, color: '#e9eef6' }}>
                      {experience.position}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(233,238,246,.72)', overflowWrap: 'anywhere' }}>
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
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' }, gap: 2.5 }}>
              {featured.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </Box>
          </Box>
        </Reveal>

        <Box
          component="section"
          sx={{
            my: { xs: 2, md: 4 },
            p: { xs: 3, md: 5 },
            borderRadius: 4,
            color: '#e9eef6',
            overflow: 'clip',
            background: 'linear-gradient(120deg, #015a94, #0196ea 42%, #0e1829 78%)',
            backgroundSize: '200% 200%',
            animation: 'wash 14s ease infinite',
            boxShadow: '0 18px 40px rgba(1,150,234,.18)',
          }}
        >
          <Typography variant="h3" sx={{ fontSize: { xs: '2rem', md: '2.6rem' }, color: '#e9eef6', mb: 1.5 }}>
            {t('home.ctaTitle')}
          </Typography>
          <Typography sx={{ color: 'rgba(233,238,246,.82)', maxWidth: 560, mb: 3 }}>{t('home.ctaDescription')}</Typography>
          <Button
            variant="contained"
            onClick={() => navigate(PathEnum.Contact)}
            sx={{ bgcolor: '#e9eef6', color: '#070d18', '&:hover': { bgcolor: '#fff' } }}
          >
            {t('navigation.contact')}
          </Button>
        </Box>
      </PageContainer>
    </PageTransition>
  );
};
