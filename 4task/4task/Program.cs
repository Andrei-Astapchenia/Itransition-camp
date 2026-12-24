using _4task.Operations;
using _4task.Services;

var builder = WebApplication.CreateBuilder(args);
var port = Environment.GetEnvironmentVariable("PORT") ?? "10000";
builder.WebHost.UseUrls($"http://0.0.0.0:{port}");
builder.Services.AddSingleton<HmacService>();
builder.Services.AddSingleton<GameRules>();
builder.Services.AddSingleton<GameService>();
var app = builder.Build();
app.UseDefaultFiles();
app.UseStaticFiles();
app.MapEndpoints();

app.Run();

