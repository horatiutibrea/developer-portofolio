using Microsoft.EntityFrameworkCore;
using Portfolio.Api.Data;
using Portfolio.Api.DTOs.Portfolio;
using Portfolio.Api.Models.Portfolio;

namespace Portfolio.Api.Services.Portfolio;

public class PortfolioContentService(DataContext dataContext)
{
    private readonly DataContext _dataContext = dataContext;

    public async Task<IReadOnlyList<ExperienceResponse>> GetExperiencesAsync(bool publishedOnly)
    {
        var query = _dataContext.Experiences.AsNoTracking().AsQueryable();
        if (publishedOnly)
            query = query.Where(item => item.IsPublished);
        var items = await query.OrderBy(item => item.DisplayOrder).ThenByDescending(item => item.StartDate).ToListAsync();
        return items.Select(MapExperience).ToList();
    }

    public async Task<ExperienceResponse> SaveExperienceAsync(int? id, ExperienceWriteDto request)
    {
        if (request.IsCurrent)
            request.EndDate = null;
        else if (request.EndDate is not null && request.EndDate < request.StartDate)
            throw new ContentRuleException(400, "api.validationFailed");

        var experience = id is null
            ? new Experience { Company = request.Company.Trim(), Position = request.Position.Trim() }
            : await _dataContext.Experiences.SingleOrDefaultAsync(item => item.Id == id.Value)
                ?? throw new ContentRuleException(404, "api.contentNotFound");
        if (id is null)
            _dataContext.Experiences.Add(experience);

        experience.Company = request.Company.Trim();
        experience.Position = request.Position.Trim();
        experience.Location = Clean(request.Location);
        experience.StartDate = request.StartDate;
        experience.EndDate = request.EndDate;
        experience.IsCurrent = request.IsCurrent;
        experience.Description = Clean(request.Description);
        experience.DisplayOrder = request.DisplayOrder;
        experience.IsPublished = request.IsPublished;
        await _dataContext.SaveChangesAsync();
        return MapExperience(experience);
    }

    public async Task DeleteExperienceAsync(int id)
    {
        var experience = await _dataContext.Experiences.SingleOrDefaultAsync(item => item.Id == id)
            ?? throw new ContentRuleException(404, "api.contentNotFound");
        _dataContext.Experiences.Remove(experience);
        await _dataContext.SaveChangesAsync();
    }

    public async Task<IReadOnlyList<ProjectResponse>> GetProjectsAsync(bool publishedOnly)
    {
        var query = _dataContext.Projects.AsNoTracking()
            .Include(item => item.ProjectTechnologies).ThenInclude(item => item.Technology)
            .AsQueryable();
        if (publishedOnly)
            query = query.Where(item => item.IsPublished);
        var items = await query.OrderBy(item => item.DisplayOrder).ThenBy(item => item.Title).ToListAsync();
        return items.Select(MapProject).ToList();
    }

    public async Task<ProjectResponse> SaveProjectAsync(int? id, ProjectWriteDto request)
    {
        var slug = DataContext.NormalizeSlug(string.IsNullOrWhiteSpace(request.Slug) ? request.Title : request.Slug);
        if (string.IsNullOrWhiteSpace(slug))
            throw new ContentRuleException(400, "api.validationFailed");
        if (await _dataContext.Projects.AnyAsync(item => item.Slug == slug && item.Id != id))
            throw new ContentRuleException(409, "api.slugTaken");

        var technologyIds = request.TechnologyIds.Distinct().ToArray();
        var technologies = await _dataContext.Technologies.Where(item => technologyIds.Contains(item.Id)).ToListAsync();
        if (technologies.Count != technologyIds.Length)
            throw new ContentRuleException(400, "api.validationFailed");

        var project = id is null
            ? new Project { Title = request.Title.Trim(), Slug = slug, ShortDescription = request.ShortDescription.Trim() }
            : await _dataContext.Projects.Include(item => item.ProjectTechnologies)
                .SingleOrDefaultAsync(item => item.Id == id.Value)
                ?? throw new ContentRuleException(404, "api.contentNotFound");
        if (id is null)
            _dataContext.Projects.Add(project);

        project.Title = request.Title.Trim();
        project.Slug = slug;
        project.ShortDescription = request.ShortDescription.Trim();
        project.Description = Clean(request.Description);
        project.ImageUrl = Clean(request.ImageUrl);
        project.RepositoryUrl = Clean(request.RepositoryUrl);
        project.LiveUrl = Clean(request.LiveUrl);
        project.DisplayOrder = request.DisplayOrder;
        project.IsFeatured = request.IsFeatured;
        project.IsPublished = request.IsPublished;
        project.ProjectTechnologies.Clear();
        foreach (var technology in technologies)
            project.ProjectTechnologies.Add(new ProjectTechnology { Technology = technology });

        await _dataContext.SaveChangesAsync();
        await _dataContext.Entry(project).Collection(item => item.ProjectTechnologies).Query().Include(item => item.Technology).LoadAsync();
        return MapProject(project);
    }

    public async Task DeleteProjectAsync(int id)
    {
        var project = await _dataContext.Projects.SingleOrDefaultAsync(item => item.Id == id)
            ?? throw new ContentRuleException(404, "api.contentNotFound");
        _dataContext.Projects.Remove(project);
        await _dataContext.SaveChangesAsync();
    }

    public async Task<IReadOnlyList<TechnologyResponse>> GetTechnologiesAsync(bool visibleOnly)
    {
        var query = _dataContext.Technologies.AsNoTracking().AsQueryable();
        if (visibleOnly)
            query = query.Where(item => item.IsVisible);
        var items = await query.OrderBy(item => item.DisplayOrder).ThenBy(item => item.Name).ToListAsync();
        return items.Select(MapTechnology).ToList();
    }

    public async Task<TechnologyResponse> SaveTechnologyAsync(int? id, TechnologyWriteDto request)
    {
        var name = request.Name.Trim();
        if (await _dataContext.Technologies.AnyAsync(item => item.Name == name && item.Id != id))
            throw new ContentRuleException(409, "api.nameTaken");

        var technology = id is null
            ? new Technology { Name = name, Category = request.Category.Trim() }
            : await _dataContext.Technologies.SingleOrDefaultAsync(item => item.Id == id.Value)
                ?? throw new ContentRuleException(404, "api.contentNotFound");
        if (id is null)
            _dataContext.Technologies.Add(technology);

        technology.Name = name;
        technology.Category = request.Category.Trim();
        technology.Icon = Clean(request.Icon);
        technology.DisplayOrder = request.DisplayOrder;
        technology.IsVisible = request.IsVisible;
        await _dataContext.SaveChangesAsync();
        return MapTechnology(technology);
    }

    public async Task DeleteTechnologyAsync(int id)
    {
        var technology = await _dataContext.Technologies.SingleOrDefaultAsync(item => item.Id == id)
            ?? throw new ContentRuleException(404, "api.contentNotFound");
        _dataContext.Technologies.Remove(technology);
        await _dataContext.SaveChangesAsync();
    }

    public static async Task SeedPublishedCatalogAsync(DataContext context)
    {
        var technologies = await context.Technologies.ToListAsync();
        var byName = technologies.ToDictionary(item => item.Name, StringComparer.OrdinalIgnoreCase);
        var nextOrder = technologies.Count == 0 ? 0 : technologies.Max(item => item.DisplayOrder) + 1;
        foreach (var name in CatalogTechnologyNames)
        {
            if (byName.ContainsKey(name))
                continue;
            var technology = new Technology { Name = name, Category = "Stack", DisplayOrder = nextOrder++, IsVisible = true };
            context.Technologies.Add(technology);
            byName[name] = technology;
        }

        await context.SaveChangesAsync();
        var existingSlugs = await context.Projects.Select(item => item.Slug).ToListAsync();
        var slugs = existingSlugs.ToHashSet(StringComparer.OrdinalIgnoreCase);
        foreach (var item in CatalogProjects)
        {
            if (!slugs.Add(item.Slug))
                continue;
            var project = new Project
            {
                Title = item.Title,
                Slug = item.Slug,
                ShortDescription = item.ShortDescription,
                Description = item.Description,
                RepositoryUrl = item.RepositoryUrl,
                DisplayOrder = item.DisplayOrder,
                IsFeatured = true,
                IsPublished = true,
            };
            context.Projects.Add(project);
            await context.SaveChangesAsync();
            foreach (var name in item.Technologies)
            {
                if (byName.TryGetValue(name, out var technology))
                    project.ProjectTechnologies.Add(new ProjectTechnology { TechnologyId = technology.Id });
            }

            await context.SaveChangesAsync();
        }
    }

    private static readonly string[] CatalogTechnologyNames =
    [
        ".NET", "C#", "React", "TypeScript", "REST APIs", "PostgreSQL", "Docker", "Linux", "CI/CD", "SQL Server", "Hangfire", "MediatR", "MUI",
    ];

    private static readonly CatalogProject[] CatalogProjects =
    [
        new("Developer Portfolio", "developer-portfolio",
            "A full-stack portfolio platform built to present projects, experience and technical work.",
            "This website is developed as an end-to-end application, with a React and TypeScript interface, a .NET API and PostgreSQL persistence, prepared for Linux deployment.",
            null, 0, [".NET", "React", "TypeScript", "PostgreSQL", "Linux"]),
        new("CampaignFlow Platform", "campaignflow-platform",
            "A secure platform for bulk communication campaigns, background jobs and operational monitoring.",
            "CampaignFlow separates a React client from an ASP.NET Core API. Campaigns, templates and recipients are stored in SQL Server, while Hangfire runs scheduled delivery and retention work.\n\nMail, document storage and telemetry stay behind configuration switches. The published edition ships with demo settings and fictitious recipient data.\n\nCampaign preview, scheduling, retry and delivery status.\n\nRole-based access, antiforgery, rate limiting, audit records and health checks.\n\nOptional background jobs for delivery and retention.",
            "https://github.com/horatiutibrea/campaignflow-platform", 1, [".NET", "C#", "React", "TypeScript", "SQL Server", "Hangfire"]),
        new("Global Admissions Portal", "global-admissions-portal",
            "An admissions portal for candidate applications, document review, committees and payment validation.",
            "The portal follows a candidate from registration through document upload, committee review, a ministry decision and payment confirmation. The API uses Entity Framework Core and MediatR, and the client is available in English, Romanian and French.\n\nUploaded files stay in a local demo folder. Payment and mail providers remain disabled until a local secret is supplied.\n\nCandidate accounts, catalogues and study options.\n\nDocument validation, committee corrections and ministry batches.\n\nPayment-proof review and role-based administration.",
            "https://github.com/horatiutibrea/global-admissions-portal", 2, [".NET", "C#", "React", "TypeScript", "SQL Server", "MediatR"]),
        new("Travel & Delegation Workflow", "travel-delegation-workflow",
            "A multi-stage travel request system with document generation and schedule checks.",
            "Employees submit a travel request, approvers move it through configurable stages, and the API generates the PDF and Excel paperwork. Schedule checks are isolated behind an integration service so the demo does not call an external system.\n\nDestinations, expense types and approval flows are maintained as reference data.\n\nConfigurable approval stages and delegation requests.\n\nPDF and Excel document generation.\n\nBackground e-mail processing and an audit trail.",
            "https://github.com/horatiutibrea/travel-delegation-workflow", 3, [".NET", "C#", "React", "TypeScript", "SQL Server", "MediatR"]),
        new("Leave Management Platform", "leave-management-platform",
            "Leave planning and administration with document generation, reporting and organizational workflows.",
            "The platform records available, planned and completed leave against an organizational structure. Public-holiday rules feed the calculation, and administrators export leave forms and spreadsheets.\n\nThe demo seed uses fictitious employees. No production leave records are included.\n\nAvailable, planned and completed leave days.\n\nOrganizational structures and public-holiday rules.\n\nPDF requests, Excel reports and role-based access.",
            "https://github.com/horatiutibrea/leave-management-platform", 4, [".NET", "C#", "React", "TypeScript", "SQL Server"]),
        new("Resource & Room Scheduling Portal", "resource-room-scheduling",
            "A scheduling portal for rooms, employees, time slots and organizational reporting.",
            "Schedulers assign rooms and employees to configurable days and intervals. The API stores the organizational structure and exports booking reports to Excel.\n\nReminder e-mails are sent through a replaceable notification service. The published sample contains fictitious rooms and bookings.\n\nRoom and employee scheduling across days and intervals.\n\nOrganizational structures and administrative imports.\n\nExcel reports and role-based access.",
            "https://github.com/horatiutibrea/resource-room-scheduling", 5, [".NET", "C#", "React", "TypeScript", "SQL Server", "MUI"]),
    ];

    private sealed record CatalogProject(
        string Title,
        string Slug,
        string ShortDescription,
        string Description,
        string? RepositoryUrl,
        int DisplayOrder,
        string[] Technologies);

    private static ExperienceResponse MapExperience(Experience item) => new()
    {
        Id = item.Id,
        Company = item.Company,
        Position = item.Position,
        Location = item.Location,
        StartDate = item.StartDate,
        EndDate = item.EndDate,
        IsCurrent = item.IsCurrent,
        Description = item.Description,
        DisplayOrder = item.DisplayOrder,
        IsPublished = item.IsPublished,
    };

    private static ProjectResponse MapProject(Project item)
    {
        var technologies = item.ProjectTechnologies
            .Select(link => link.Technology)
            .Where(technology => technology is not null)
            .OrderBy(technology => technology.DisplayOrder)
            .ThenBy(technology => technology.Name)
            .ToList();
        return new ProjectResponse
        {
            Id = item.Id,
            Title = item.Title,
            Slug = item.Slug,
            ShortDescription = item.ShortDescription,
            Description = item.Description,
            ImageUrl = item.ImageUrl,
            RepositoryUrl = item.RepositoryUrl,
            LiveUrl = item.LiveUrl,
            DisplayOrder = item.DisplayOrder,
            IsFeatured = item.IsFeatured,
            IsPublished = item.IsPublished,
            TechnologyIds = technologies.Select(technology => technology.Id).ToArray(),
            Technologies = technologies.Select(technology => technology.Name).ToArray(),
        };
    }

    private static TechnologyResponse MapTechnology(Technology item) => new()
    {
        Id = item.Id,
        Name = item.Name,
        Category = item.Category,
        Icon = item.Icon,
        DisplayOrder = item.DisplayOrder,
        IsVisible = item.IsVisible,
    };

    private static string? Clean(string? value)
    {
        var trimmed = value?.Trim();
        return string.IsNullOrWhiteSpace(trimmed) ? null : trimmed;
    }
}
