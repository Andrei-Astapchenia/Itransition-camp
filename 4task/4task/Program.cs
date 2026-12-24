using _4task.Operations;
using _4task.Services;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton<HmacService>();
builder.Services.AddSingleton<GameRules>();
builder.Services.AddSingleton<GameService>();
var app = builder.Build();
app.UseDefaultFiles();
app.UseStaticFiles();
app.MapEndpoints();

app.Run();

