using System.ComponentModel.DataAnnotations;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using System.Collections.Concurrent;

var builder = WebApplication.CreateBuilder(args);

var jwtKey = builder.Configuration["Jwt:Key"]
    ?? throw new InvalidOperationException("Configuration value 'Jwt:Key' is required.");
if (Encoding.UTF8.GetByteCount(jwtKey) < 32)
{
    throw new InvalidOperationException("'Jwt:Key' must be at least 32 bytes long.");
}

var jwtIssuer = builder.Configuration["Jwt:Issuer"]
    ?? throw new InvalidOperationException("Configuration value 'Jwt:Issuer' is required.");
var jwtAudience = builder.Configuration["Jwt:Audience"]
    ?? throw new InvalidOperationException("Configuration value 'Jwt:Audience' is required.");
var signingKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey));

builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.MapInboundClaims = false;
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuerSigningKey = true,
            IssuerSigningKey = signingKey,
            ValidateIssuer = true,
            ValidIssuer = jwtIssuer,
            ValidateAudience = true,
            ValidAudience = jwtAudience,
            ValidateLifetime = true,
            ClockSkew = TimeSpan.Zero
        };
    });
builder.Services.AddAuthorization();
builder.Services.AddSingleton<ConcurrentDictionary<string, StoredUser>>(
    new ConcurrentDictionary<string, StoredUser>(StringComparer.OrdinalIgnoreCase));
builder.Services.AddSingleton<IPasswordHasher<StoredUser>, PasswordHasher<StoredUser>>();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v1", new OpenApiInfo { Title = "Zachet ASP API", Version = "v1" });
    options.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Name = "Authorization",
        Type = SecuritySchemeType.Http,
        Scheme = "bearer",
        BearerFormat = "JWT",
        In = ParameterLocation.Header,
        Description = "Введите JWT-токен."
    });
    options.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference
                {
                    Type = ReferenceType.SecurityScheme,
                    Id = "Bearer"
                }
            },
            Array.Empty<string>()
        }
    });
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseAuthentication();
app.UseAuthorization();

var users = app.Services.GetRequiredService<ConcurrentDictionary<string, StoredUser>>();
var passwordHasher = app.Services.GetRequiredService<IPasswordHasher<StoredUser>>();

IResult Register(RegisterRequest? request)
{
    if (request is null || string.IsNullOrWhiteSpace(request.Email)
        || string.IsNullOrWhiteSpace(request.Password))
    {
        return Results.BadRequest(new { error = "Укажите электронную почту и пароль." });
    }

    var email = request.Email.Trim();
    if (!new EmailAddressAttribute().IsValid(email))
    {
        return Results.BadRequest(new { error = "Укажите корректный адрес электронной почты." });
    }
    if (request.Password.Length < 6)
    {
        return Results.BadRequest(new { error = "Пароль должен содержать не менее 6 символов." });
    }

    var user = new StoredUser(Guid.NewGuid(), email, string.Empty);
    var storedUser = user with { PasswordHash = passwordHasher.HashPassword(user, request.Password) };
    if (!users.TryAdd(email, storedUser))
    {
        return Results.Conflict(new { error = "Пользователь с таким адресом уже зарегистрирован." });
    }

    return Results.Created("/api/profile", new { email });
}

IResult Login(LoginRequest? request)
{
    if (request is null || string.IsNullOrWhiteSpace(request.Email)
        || string.IsNullOrEmpty(request.Password))
    {
        return Results.Unauthorized();
    }

    if (!users.TryGetValue(request.Email.Trim(), out var user)
        || passwordHasher.VerifyHashedPassword(user, user.PasswordHash, request.Password)
            == PasswordVerificationResult.Failed)
    {
        return Results.Unauthorized();
    }

    var expiresAt = DateTime.UtcNow.AddMinutes(60);
    var token = new JwtSecurityToken(
        issuer: jwtIssuer,
        audience: jwtAudience,
        claims:
        [
            new Claim(JwtRegisteredClaimNames.Sub, user.Id.ToString()),
            new Claim(JwtRegisteredClaimNames.Email, user.Email)
        ],
        expires: expiresAt,
        signingCredentials: new SigningCredentials(signingKey, SecurityAlgorithms.HmacSha256));

    return Results.Ok(new
    {
        token = new JwtSecurityTokenHandler().WriteToken(token),
        expiresAt
    });
}

app.MapPost("/api/auth/register", Register)
    .WithTags("Authentication")
    .WithSummary("Register a user");
app.MapPost("/api/auth/login", Login)
    .WithTags("Authentication")
    .WithSummary("Log in and receive a JWT");
app.MapGet("/api/profile", (ClaimsPrincipal principal) =>
    Results.Ok(new { email = principal.FindFirst(JwtRegisteredClaimNames.Email)!.Value }))
    .RequireAuthorization()
    .WithTags("Profile")
    .WithSummary("Get the authenticated user's email");

app.Run();

internal sealed record RegisterRequest(string? Email, string? Password);
internal sealed record LoginRequest(string? Email, string? Password);
internal sealed record StoredUser(Guid Id, string Email, string PasswordHash);
